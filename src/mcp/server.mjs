import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import {
  CATEGORY_MAP,
  allowedCategoriesForPrompt,
  detectSystemLang,
  getStandardByokEnvStatus,
  normalizeCategoryKey,
} from '../core/i18n.mjs';
import {
  DEFAULT_CATEGORIES,
  MAX_IMAGE_BYTES,
  MAX_PACK_BYTES,
  StickerStore,
  atomicWriteFileSync,
  mergeBilingualKeywords,
  resolveDataDir,
  sanitizeKeywords,
  sanitizeLore,
  sanitizeName,
  sha256Hex,
} from '../core/store.mjs';
import { searchStickers } from '../core/search.mjs';
import {
  AI_POLICIES,
  COOLDOWN_ACTIONS,
  applyCooldownActionInState,
  isEligibleForAi,
  isValidAiPolicy,
  isValidCooldownAction,
  normalizeAiPolicy,
  normalizeCooldownLevel,
  readUsageState,
  resetAllCooldownsInState,
  summarizeStickerCooldown,
  updateUsageState,
} from '../core/usage.mjs';
import { buildContactSheet, encodeFrameToPng, inspectImage } from '../core/media.mjs';
import { analyzeStickerSheetBuffer, splitStickerSheetBuffer } from '../core/splitter.mjs';
import {
  buildDedupIndexFromStore,
  exportStickerPack,
  importLocalFolder,
  importStickerPack,
  stageStickerCandidate,
} from '../core/pack.mjs';
import {
  listByokVisionModels,
  normalizeTagMode,
  runByokTagBatch,
  sanitizeContextHint,
  sanitizeErrorSnippet,
} from '../core/vlm.mjs';
import { APP_VERSION } from '../core/version.mjs';
import { isMainEntry, samePath } from '../core/runtime.mjs';

const BATCH_TEMP_FILE_RE = /^(?:tag_(?:batch|hero)_[a-z0-9_]+\.png|tag_batch_[a-z0-9_]+\.snap\.json)$/i;
const BATCH_SHEET_FILE_RE = /^tag_batch_[a-z0-9_]+\.png$/i;
const BATCH_SNAP_FILE_RE = /^tag_batch_[a-z0-9_]+\.snap\.json$/i;
const BATCH_SHEET_STAMP_RE = /^tag_batch_(\d+_[a-f0-9]{6})\.png$/i;
const MAX_TRACKED_BATCHES = 64;
const MAX_CONSUMED_BATCH_KEYS = 256;
const CONSUMED_BATCH_SENTINEL = '\0__CONSUMED_BATCH__';

export const APP_URI = 'ui://agy-stickers/studio.html';
export const APP_MIME = 'text/html;profile=mcp-app';
export const SERVER_INFO = { name: 'agy-stickers', version: APP_VERSION };
export const PROTOCOL_VERSION = '2025-03-26';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePluginRoot() {
  for (const dir of [path.resolve(__dirname, '..'), path.resolve(__dirname, '..', '..')]) {
    if (fs.existsSync(path.join(dir, 'plugin.json'))) return dir;
  }
  return path.resolve(__dirname, '..');
}

function loadStudioHtml(pluginRoot) {
  const override = process.env.AGY_STICKERS_UI_HTML;
  if (override && fs.existsSync(override)) return fs.readFileSync(override, 'utf8');
  const built = path.join(pluginRoot, 'dist', 'studio.html');
  if (fs.existsSync(built)) return fs.readFileSync(built, 'utf8');
  return '<!doctype html><html><body><h3>AGY Stickers Studio is not built yet. Run "npm run build".</h3></body></html>';
}

function decodeBase64Limited(b64, maxBytes) {
  const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '').trim();
  if (clean.length > Math.ceil((maxBytes * 4) / 3) + 16) {
    throw new Error('Uploaded payload exceeds maximum size limit');
  }
  return Buffer.from(clean, 'base64');
}

const prop = (type, description) => (description ? { type, description } : { type });
const P_STR = (d) => prop('string', d);
const P_INT = (d) => prop('integer', d);
const P_BOOL = (d) => prop('boolean', d);

const ANN_RO_LOCAL = Object.freeze({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false });
const ANN_RO_REMOTE = Object.freeze({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true });
const ANN_WRITE_IDEM = Object.freeze({ readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false });
const ANN_WRITE_NONIDEM = Object.freeze({ readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false });
const ANN_WRITE_REMOTE = Object.freeze({ readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true });
const ANN_DESTRUCTIVE = Object.freeze({ readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false });

function makeTool(name, description, properties = {}, required = [], meta = undefined, annotations = undefined) {
  const def = {
    name,
    description,
    inputSchema: { type: 'object', properties, required, additionalProperties: false },
  };
  if (meta) def._meta = meta;
  if (annotations) def.annotations = annotations;
  return def;
}

const APP_ONLY = { ui: { visibility: ['app'] } };
const STUDIO_META = {
  ui: { resourceUri: APP_URI },
  'com.google.antigravity/ui': {
    entrypoints: [
      { type: 'aux_pane', title: 'AGY Stickers' },
      { type: 'global', title: 'AGY Stickers' },
    ],
  },
};

const BYOK_BASE_PROPS = {
  provider: P_STR(),
  keySource: P_STR(),
  envKeyName: P_STR(),
  apiKey: P_STR(),
  baseUrl: P_STR(),
};

export const TOOLS = [
  makeTool(
    'open_studio',
    'Open the interactive AGY Stickers sidebar studio (bilingual EN/ZH gallery, drag-and-drop import, live GIF preview, inline annotation, built-in/BYOK/manual tagging).',
    {},
    [],
    STUDIO_META,
    ANN_RO_LOCAL,
  ),
  makeTool(
    'pick_sticker',
    'Single-step lookup returning matching candidates and ready-to-paste zero-image-token Markdown replies (![](file:///...)). Use only when the silent instant palette does not contain a specific rare sticker.',
    {
      query: P_STR('Short mood, action, or scene keywords (EN or ZH)'),
      category: P_STR('Optional mood category filter (EN or ZH)'),
      limit: P_INT('Max candidates to return (1-10, default 5)'),
    },
    ['query'],
    undefined,
    ANN_RO_LOCAL,
  ),
  makeTool(
    'search_stickers',
    'Zero-image-token metadata search returning up to 15 text entries ranked by relevance (human-annotated entries boosted).',
    {
      query: P_STR('Mood, action, or scene keywords (omit to list top stickers)'),
      category: P_STR('Optional mood category filter (EN or ZH)'),
      limit: P_INT('Max entries (1-30, default 15)'),
      include_pending: P_BOOL('Include untagged stickers, default false'),
    },
    [],
    undefined,
    ANN_RO_LOCAL,
  ),
  makeTool(
    'get_sticker',
    'Look up meaning, local path, and captionless Markdown reply (![](file:///...)) by exact name, :cue:, or ID.',
    { name: P_STR('Sticker name, :cue:, or ID') },
    ['name'],
    undefined,
    ANN_RO_LOCAL,
  ),
  makeTool(
    'update_sticker',
    'Rename, recategorize, refine meaning/keywords, set AI frequency policy (boost/normal/dampen/manual_only), or adjust runtime cooldown (ban_temp_7d/cooldown_now/reset) for one or more stickers.',
    {
      name: P_STR('Existing sticker name or ID (omit when using names[])'),
      names: {
        type: 'array',
        items: P_STR(),
        description: 'Optional batch sticker names or IDs (when applying ai_policy or cooldown_action to multiple stickers)',
      },
      new_name: P_STR('Optional new short cue name (single sticker only)'),
      category: P_STR('Optional new mood category (EN or ZH)'),
      keywords: P_STR('Optional updated meaning & chat trigger keywords'),
      lore: P_STR('Optional short meme lore / subtext / usage boundary (<=80 chars; empty string clears lore)'),
      ai_policy: {
        type: 'string',
        enum: [...AI_POLICIES],
        description: 'Optional AI auto-reply frequency policy: boost, normal, dampen, or manual_only',
      },
      cooldown_action: {
        type: 'string',
        enum: [...COOLDOWN_ACTIONS],
        description: 'Optional runtime cooldown action (ban_temp_7d, cooldown_now, reset; writes usage-state.json only)',
      },
    },
    [],
    undefined,
    ANN_WRITE_NONIDEM,
  ),
  makeTool(
    'collect_sticker',
    'Import a single local image file (PNG/JPG/GIF/WebP) into the personal sticker library.',
    {
      path: P_STR('Absolute path to local image file'),
      name: P_STR('Optional short cue name'),
      category: P_STR('Mood category (EN or ZH, default Daily)'),
      keywords: P_STR('Meaning & trigger keywords (omit to queue for tagging)'),
      lore: P_STR('Optional short meme lore / subtext / usage boundary (<=80 chars)'),
    },
    ['path'],
    undefined,
    ANN_WRITE_IDEM,
  ),
  makeTool(
    'delete_sticker',
    'Delete a sticker by exact name or ID and clean up orphaned media files.',
    { name: P_STR('Sticker name or ID to delete') },
    ['name'],
    undefined,
    ANN_DESTRUCTIVE,
  ),
  makeTool(
    'import_folder',
    'Recursively scan a local folder with 4-stage pixel cross-verification deduplication and queue untagged memes for batch vision or manual tagging.',
    {
      path: P_STR('Absolute path to local meme folder'),
      recursive: P_BOOL('Scan subdirectories recursively, default true'),
      dedupe_perceptual: P_BOOL('Enable 4-stage perceptual pixel dedup, default true'),
      limit: P_INT('Max stickers to import in one scan, default 300'),
    },
    ['path'],
    undefined,
    ANN_WRITE_NONIDEM,
  ),
  makeTool(
    'prepare_tag_batch',
    'Step 1 of zero-API-key vision tagging: pack up to 16 untagged stickers into one high-resolution numbered 4x4 contact sheet PNG (expanding true animated GIFs into a large Hero keyframe + chronological F1>F2>F3 motion strip). Supports mode="fast" (default: 0 zooms, 0 searches, 1-shot pure vision) and mode="precision" (exports HD Hero PNG zoom_path for GIFs + up to 2 controlled parallel verification rounds).',
    {
      batch_size: P_INT('Batch size (1-16, default 16)'),
      lang: P_STR('Target tag language: "en" or "zh" (defaults to user preference/locale)'),
      mode: {
        type: 'string',
        enum: ['fast', 'precision'],
        description: 'Tagging depth: "fast" (default: 0 zooms, 0 searches, 1-shot pure vision for pets/daily/emotions) or "precision" (exports HD Hero PNG zoom_path for GIFs + up to 2 controlled parallel verification rounds for faces/characters/niche lore)',
      },
      context_hint: P_STR('Optional one-time batch context hint (e.g. specific K-pop group, esports team, anime, or streamer; never persisted to library.json)'),
    },
    [],
    undefined,
    ANN_WRITE_NONIDEM,
  ),
  makeTool(
    'apply_tag_batch',
    'Step 2 of zero-API-key vision tagging: save tagged names, categories, keywords, optional lore, and risk safety tier in one transaction and clean up temporary contact sheet PNGs.',
    {
      items: {
        type: 'array',
        description: 'Tagged sticker metadata array',
        items: {
          type: 'object',
          properties: {
            id: P_STR(),
            name: P_STR(),
            category: P_STR(),
            keywords: P_STR(),
            lore: P_STR('Optional compact meme subtext (<=18 CJK / <=35 EN chars, concise context cue; omit for ordinary memes)'),
            risk: { type: 'string', enum: ['safe', 'edgy', 'high'], description: 'Optional safety tier: high->manual_only, edgy->dampen, safe->normal' },
            ai_policy: { type: 'string', enum: ['normal', 'dampen', 'manual_only'], description: 'Optional safety override (AI batch tagging may only keep normal or restrict frequency)' },
          },
          required: ['id', 'name', 'category', 'keywords'],
        },
      },
      cleanup_sheet_path: P_STR('Optional temporary contact sheet PNG path to delete after saving'),
    },
    ['items'],
    undefined,
    ANN_WRITE_IDEM,
  ),
  makeTool(
    'export_pack',
    'Export the personal sticker library as a portable agy-stickers/1 ZIP pack and return its local path.',
    { out_path: P_STR('Optional custom output ZIP path') },
    [],
    undefined,
    ANN_WRITE_NONIDEM,
  ),
  makeTool(
    'import_pack',
    'Import an agy-stickers/1 ZIP pack or plain image ZIP with streaming ZIP-bomb and path-traversal protection.',
    {
      path: P_STR('Absolute path to ZIP file'),
      dedupe_perceptual: P_BOOL('Enable 4-stage perceptual dedup, default false'),
    },
    ['path'],
    undefined,
    ANN_WRITE_IDEM,
  ),

  // App-only Studio RPC tools (hidden from LLM context via visibility: ["app"])
  makeTool('ui_list', 'Fetch sticker metadata, stats, prefs, i18n map, and BYOK env status.', {}, [], APP_ONLY, ANN_RO_LOCAL),
  makeTool('ui_media', 'Fetch a single sticker as Base64 Data URL.', { id: P_STR() }, ['id'], APP_ONLY, ANN_RO_LOCAL),
  makeTool('ui_media_batch', 'Fetch up to 24 sticker thumbnails in one RPC.', { ids: { type: 'array', items: P_STR() } }, ['ids'], APP_ONLY, ANN_RO_LOCAL),
  makeTool(
    'ui_upload_files',
    'Upload local sticker files dropped or picked inside Studio.',
    {
      files: {
        type: 'array',
        items: {
          type: 'object',
          properties: { filename: P_STR(), name: P_STR(), category: P_STR(), keywords: P_STR(), lore: P_STR(), data: P_STR() },
          required: ['data'],
        },
      },
    },
    ['files'],
    APP_ONLY,
    ANN_WRITE_NONIDEM,
  ),
  makeTool('ui_update', 'Save inline annotation edits, lore, and AI frequency policy from Studio.', { id: P_STR(), new_name: P_STR(), category: P_STR(), keywords: P_STR(), lore: P_STR(), ai_policy: P_STR() }, ['id'], APP_ONLY, ANN_WRITE_NONIDEM),
  makeTool('ui_delete', 'Delete a sticker from Studio.', { id: P_STR() }, ['id'], APP_ONLY, ANN_DESTRUCTIVE),
  makeTool('ui_delete_batch', 'Batch-delete selected stickers or clear the entire library.', { ids: { type: 'array', items: P_STR() }, clearAll: P_BOOL() }, [], APP_ONLY, ANN_DESTRUCTIVE),
  makeTool('ui_import_zip', 'Import a ZIP pack selected inside Studio.', { data: P_STR() }, ['data'], APP_ONLY, ANN_WRITE_NONIDEM),
  makeTool('ui_export_zip', 'Export a portable ZIP pack from Studio.', {}, [], APP_ONLY, ANN_WRITE_NONIDEM),
  makeTool('ui_toggle_pin', 'Pin or unpin a favorite sticker in Studio.', { id: P_STR() }, ['id'], APP_ONLY, ANN_WRITE_NONIDEM),
  makeTool('ui_save_prefs', 'Persist Studio preferences (never stores API keys).', { surface: P_STR(), density: P_STR(), bubbleSize: P_STR(), clickMode: P_STR(), lang: P_STR(), sortBy: P_STR(), autoTagGuided: P_BOOL(), aiCooldownLevel: P_STR(), customAliases: { type: 'object' } }, [], APP_ONLY, ANN_WRITE_IDEM),
  makeTool('ui_cooldown_reset', 'Reset runtime cooldown for one sticker or all stickers (usage-state.json only).', { id: P_STR(), clearAll: P_BOOL() }, [], APP_ONLY, ANN_WRITE_IDEM),
  makeTool('ui_load_demo_pack', 'Load 16 bundled original CC0 animated watercolor ice-cube starter GIF stickers.', { lang: P_STR() }, [], APP_ONLY, ANN_WRITE_IDEM),
  makeTool('ui_remove_demo_pack', 'Remove only bundled starter ice-cube stickers (and legacy starter placeholders) without touching user-imported memes.', {}, [], APP_ONLY, ANN_DESTRUCTIVE),
  makeTool('ui_recover_orphans', 'Scan media/ for unindexed orphan images and recover valid stickers into the untagged queue.', {}, [], APP_ONLY, ANN_WRITE_NONIDEM),
  makeTool('ui_byok_env', 'Inspect allowlisted standard Vision API env vars in memory (names only).', {}, [], APP_ONLY, ANN_RO_LOCAL),
  makeTool('ui_byok_models', 'Fetch live multimodal vision model IDs via GET /models.', BYOK_BASE_PROPS, ['provider'], APP_ONLY, ANN_RO_REMOTE),
  makeTool('ui_byok_tag', 'Run one contact-sheet batch via external vision API (zero-disk keys; fast=16/batch or precision=8/batch HD).', { ...BYOK_BASE_PROPS, model: P_STR(), lang: P_STR(), mode: P_STR(), batchSize: P_INT(), contextHint: P_STR() }, ['provider'], APP_ONLY, ANN_WRITE_REMOTE),
  makeTool('ui_analyze_sheet', 'Analyze a static image (by sticker id or base64 data) for high-confidence sticker-sheet grid lines.', { id: P_STR(), data: P_STR(), filename: P_STR() }, [], APP_ONLY, ANN_RO_LOCAL),
  makeTool(
    'ui_split_sheet',
    'Slice a static sticker sheet into individual PNG stickers and import them with 4-stage dedup.',
    {
      id: P_STR(),
      data: P_STR(),
      filename: P_STR(),
      rows: P_INT(),
      cols: P_INT(),
      colCuts: { type: 'array', items: P_INT() },
      rowCuts: { type: 'array', items: P_INT() },
      excludedCells: { type: 'array', items: P_STR() },
      marginPct: { type: 'number' },
      trimMargins: P_BOOL(),
      skipEmpty: P_BOOL(),
      deleteOriginal: P_BOOL(),
    },
    ['rows', 'cols'],
    APP_ONLY,
    ANN_DESTRUCTIVE,
  ),
];

const jsonRes = (out, pretty = false) => ({
  structuredContent: out,
  text: pretty ? JSON.stringify(out, null, 2) : JSON.stringify(out),
});
const okRes = (out, text = 'ok') => ({ structuredContent: out, text });

export function createMcpHandler({ dataDir, pluginRoot, seedStarter = true, fetchImpl } = {}) {
  const root = pluginRoot || resolvePluginRoot();
  const store = new StickerStore(resolveDataDir(dataDir));
  if (seedStarter) {
    try {
      store.ensureStarterSeeded(root, {
        inspectBuffer: (buf) => inspectImage(buf, { includeFingerprint: true }),
      });
    } catch {}
  }

  function safeGetPrefs() {
    try {
      return store.getPrefs();
    } catch {
      return {
        surface: 'auto',
        density: 'cozy',
        bubbleSize: 'medium',
        clickMode: 'attach',
        lang: 'auto',
        sortBy: 'newest',
        autoTagGuided: false,
        aiCooldownLevel: 'balanced',
        customAliases: {},
      };
    }
  }

  const activeControllers = new Map();
  const preparedBatchSnapshots = new Map();
  const consumedBatchKeys = new Set();
  const batchHeroArtifacts = new Map();
  let lastBatchTs = 0;

  function nextBatchStamp() {
    const now = Date.now();
    lastBatchTs = now > lastBatchTs ? now : lastBatchTs + 1;
    let stamp = `${lastBatchTs}_${crypto.randomBytes(3).toString('hex')}`;
    while (
      fs.existsSync(path.join(store.batchesDir, `tag_batch_${stamp}.png`)) ||
      fs.existsSync(path.join(store.batchesDir, `tag_batch_${stamp}.snap.json`)) ||
      preparedBatchSnapshots.has(`direct_${stamp}`)
    ) {
      stamp = `${++lastBatchTs}_${crypto.randomBytes(3).toString('hex')}`;
    }
    return stamp;
  }

  function setBoundedMap(map, key, value, maxSize) {
    if (map.has(key)) map.delete(key);
    while (map.size >= maxSize) {
      const oldest = map.keys().next().value;
      if (oldest === undefined) break;
      map.delete(oldest);
    }
    map.set(key, value);
  }

  function rememberConsumedBatchKey(key) {
    if (!key) return;
    if (consumedBatchKeys.has(key)) consumedBatchKeys.delete(key);
    while (consumedBatchKeys.size >= MAX_CONSUMED_BATCH_KEYS) {
      const oldest = consumedBatchKeys.values().next().value;
      if (oldest === undefined) break;
      consumedBatchKeys.delete(oldest);
    }
    consumedBatchKeys.add(key);
  }

  function readCompanionBatchSnapshot(absSheetPath) {
    const baseName = path.basename(absSheetPath);
    if (!BATCH_SHEET_FILE_RE.test(baseName)) return { status: 'missing', snapshot: null };
    const snapName = baseName.replace(/\.png$/i, '.snap.json');
    const snapPath = path.join(store.batchesDir, snapName);
    if (!isDirectBatchTempFile(snapPath, BATCH_SNAP_FILE_RE)) return { status: 'missing', snapshot: null };
    try {
      const parsed = JSON.parse(fs.readFileSync(snapPath, 'utf8'));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { status: 'corrupt', snapshot: null };
      }
      const clean = Object.create(null);
      for (const [k, v] of Object.entries(parsed)) {
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
        if (typeof v === 'string') clean[k] = v;
      }
      return { status: 'ok', snapshot: clean };
    } catch {
      return { status: 'corrupt', snapshot: null };
    }
  }

  function buildConsumedSentinelSnapshot() {
    const sentinel = Object.create(null);
    for (const s of store.listAll({ fresh: true })) sentinel[s.id] = CONSUMED_BATCH_SENTINEL;
    return sentinel;
  }

  function parseBatchStampMs(key) {
    const m = String(key || '').match(/^(?:tag_batch|direct)_(\d+)_/i);
    return m ? Number(m[1]) : Number.MAX_SAFE_INTEGER;
  }

  function buildConservativeAggregatedSnapshot() {
    const sources = [];
    const seenKeys = new Set();
    let seq = 0;

    for (const [bKey, snap] of preparedBatchSnapshots.entries()) {
      if (consumedBatchKeys.has(bKey)) continue;
      seenKeys.add(bKey);
      sources.push({ ts: parseBatchStampMs(bKey), order: seq++, snap });
    }

    // Always merge uncleaned disk .snap.json files as well so a post-restart batch cannot shadow an earlier pre-restart batch
    if (fs.existsSync(store.batchesDir)) {
      try {
        for (const entry of fs.readdirSync(store.batchesDir)) {
          if (!BATCH_SNAP_FILE_RE.test(entry)) continue;
          const bKey = entry.replace(/\.snap\.json$/i, '.png').toLowerCase();
          if (seenKeys.has(bKey) || consumedBatchKeys.has(bKey)) continue;
          const sheetEquiv = path.join(store.batchesDir, entry.replace(/\.snap\.json$/i, '.png'));
          const st = readCompanionBatchSnapshot(sheetEquiv);
          if (st.status === 'ok' && st.snapshot) {
            seenKeys.add(bKey);
            sources.push({ ts: parseBatchStampMs(entry), order: seq++, snap: st.snapshot });
          }
        }
      } catch {}
    }

    sources.sort((a, b) => (a.ts !== b.ts ? a.ts - b.ts : a.order - b.order));
    const merged = Object.create(null);
    for (const { snap } of sources) {
      for (const [id, updatedAt] of Object.entries(snap)) {
        if (!Object.prototype.hasOwnProperty.call(merged, id)) {
          merged[id] = updatedAt;
        }
      }
    }
    return merged;
  }

  function pruneUpdatedIdsFromActiveSnapshots(ids) {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const doneSet = new Set(ids);
    for (const [bKey, snap] of Array.from(preparedBatchSnapshots.entries())) {
      for (const uid of doneSet) {
        if (Object.prototype.hasOwnProperty.call(snap, uid)) {
          delete snap[uid];
        }
      }
      if (Object.keys(snap).length === 0) {
        preparedBatchSnapshots.delete(bKey);
        rememberConsumedBatchKey(bKey);
      }
    }
  }

  function cleanupOldBatches() {
    try {
      const now = Date.now();
      for (const name of fs.readdirSync(store.batchesDir)) {
        if (!BATCH_TEMP_FILE_RE.test(name)) continue;
        const fp = path.join(store.batchesDir, name);
        try {
          const st = fs.lstatSync(fp);
          if (st.isFile() && now - st.mtimeMs > 24 * 60 * 60 * 1000) fs.unlinkSync(fp);
        } catch {}
      }
    } catch {}
  }

  function isDirectBatchTempFile(absTarget, pattern = BATCH_TEMP_FILE_RE) {
    if (!samePath(path.dirname(absTarget), store.batchesDir)) return false;
    if (!pattern.test(path.basename(absTarget))) return false;
    try {
      return fs.lstatSync(absTarget).isFile();
    } catch {
      return false;
    }
  }

  function safeUnlinkInBatches(targetPath, pattern = BATCH_TEMP_FILE_RE) {
    const absTarget = path.resolve(String(targetPath || ''));
    if (!isDirectBatchTempFile(absTarget, pattern)) return false;
    try {
      fs.unlinkSync(absTarget);
      return true;
    } catch {
      return false;
    }
  }

  function resolveEffectiveLang(explicit) {
    if (explicit && explicit !== 'auto') return detectSystemLang(explicit);
    const prefLang = safeGetPrefs().lang;
    return detectSystemLang(prefLang && prefLang !== 'auto' ? prefLang : undefined);
  }

  function byokArgs(args, signal) {
    return {
      provider: args.provider || 'openai',
      keySource: args.keySource || 'auto',
      envKeyName: args.envKeyName || '',
      apiKey: args.apiKey,
      baseUrl: args.baseUrl,
      fetchImpl,
      signal,
    };
  }

  function toLlmPublicDetail(rec) {
    const detail = store.toPublicDetail(rec);
    if (normalizeAiPolicy(rec?.aiPolicy) === 'manual_only') {
      delete detail.reply;
      delete detail.original;
    }
    return detail;
  }

  function invokeTool(toolName, args = {}, options = {}) {
    switch (toolName) {
      case 'open_studio': {
        let stats;
        let indexError = '';
        try {
          stats = store.stats();
        } catch (err) {
          indexError = err?.message || String(err);
          stats = { total: 0, animated: 0, annotated: 0, pendingTag: 0, pinned: 0, starterCount: 0, categories: {} };
        }
        return okRes(
          { stats, categories: DEFAULT_CATEGORIES, dataDir: store.dataDir, ...(indexError ? { indexError } : {}) },
          indexError
            ? `Opened AGY Stickers Studio (index warning: ${indexError} — use Recover Orphan Images to rebuild).`
            : `Opened AGY Stickers Studio (${stats.total} stickers, ${stats.animated} GIFs, ${stats.pendingTag} pending tags).`,
        );
      }

      case 'pick_sticker': {
        const usageState = readUsageState(store.dataDir);
        const result = searchStickers(store.listAll({ fresh: true }), {
          query: args.query,
          category: args.category,
          limit: Math.max(1, Math.min(10, Number(args.limit) || 5)),
          includePending: false,
          formatReply: (s) => store.formatReply(s),
          usageState,
          prefs: store.getPrefs({ fresh: true }),
          excludeManualOnly: true,
        });
        return jsonRes(result);
      }

      case 'search_stickers': {
        const usageState = readUsageState(store.dataDir);
        const result = searchStickers(store.listAll({ fresh: true }), {
          query: args.query,
          category: args.category,
          limit: args.limit,
          includePending: Boolean(args.include_pending),
          formatReply: (s) => (normalizeAiPolicy(s.aiPolicy) === 'manual_only' ? undefined : store.formatReply(s)),
          usageState,
          prefs: store.getPrefs({ fresh: true }),
        });
        for (const item of result.stickers) {
          if (item.reply === undefined) delete item.reply;
        }
        return jsonRes(result);
      }

      case 'get_sticker': {
        store.readIndex({ fresh: true });
        const rec = store.getById(args.name) || store.getByName(args.name);
        if (!rec) throw new Error(`Sticker not found in library: "${args.name}"`);
        return jsonRes(toLlmPublicDetail(rec));
      }

      case 'update_sticker': {
        if (args.names !== undefined && !Array.isArray(args.names)) {
          throw new Error('names must be an array');
        }
        const rawTargets = [];
        if (typeof args.name === 'string' && args.name.trim()) rawTargets.push(args.name.trim());
        if (Array.isArray(args.names)) {
          for (const n of args.names) {
            if (typeof n === 'string' && n.trim()) rawTargets.push(n.trim());
          }
        }
        if (rawTargets.length === 0) throw new Error('Provide either "name" or a non-empty "names" array');
        if (args.ai_policy !== undefined && !isValidAiPolicy(args.ai_policy)) {
          throw new Error(`Invalid ai_policy: "${args.ai_policy}"`);
        }
        if (args.cooldown_action !== undefined && !isValidCooldownAction(args.cooldown_action)) {
          throw new Error(`Invalid cooldown_action: "${args.cooldown_action}"`);
        }

        const hasMetaEdit =
          args.new_name !== undefined ||
          args.category !== undefined ||
          args.keywords !== undefined ||
          args.lore !== undefined;
        const hasLibraryEdit = hasMetaEdit || args.ai_policy !== undefined;
        if (!hasLibraryEdit && args.cooldown_action === undefined) {
          throw new Error('Provide at least one field to update');
        }

        store.readIndex({ fresh: true });
        const resolved = [];
        const seenIds = new Set();
        for (const key of rawTargets) {
          const rec = store.getById(key) || store.getByName(key);
          if (!rec) throw new Error(`Sticker not found: "${key}"`);
          if (!seenIds.has(rec.id)) {
            seenIds.add(rec.id);
            resolved.push(rec);
          }
        }

        if (hasLibraryEdit && resolved.length > 1 && args.new_name !== undefined) {
          throw new Error('Cannot apply new_name to multiple stickers at once');
        }

        const updatedDetails = [];
        let firstOldName = resolved[0].name;
        if (hasLibraryEdit) {
          for (let i = 0; i < resolved.length; i++) {
            const { oldName, sticker } = store.updateSticker(resolved[i].id, {
              newName: args.new_name,
              category: args.category,
              keywords: args.keywords,
              lore: args.lore,
              aiPolicy: args.ai_policy,
            });
            if (i === 0) firstOldName = oldName;
            updatedDetails.push(toLlmPublicDetail(sticker));
          }
        } else {
          for (const rec of resolved) updatedDetails.push(toLlmPublicDetail(rec));
        }

        const targetIds = updatedDetails.map((s) => s.id);
        let usageAfter = null;
        if (args.cooldown_action !== undefined) {
          const poolSize = Math.max(1, store.listAll().filter(isEligibleForAi).length);
          const upd = updateUsageState(
            store.dataDir,
            (st) => {
              applyCooldownActionInState(st, targetIds, args.cooldown_action, { poolSize });
            },
            { timeoutMs: 2000, failOpen: false },
          );
          if (!upd.saved) throw new Error('Cooldown state lock busy; please retry');
          usageAfter = upd.state;
        }

        if (updatedDetails.length === 1 && !(Array.isArray(args.names) && args.names.length > 0)) {
          const extra = {};
          if (args.cooldown_action !== undefined) {
            extra.cooldown_action = args.cooldown_action;
            extra.cooldown = summarizeStickerCooldown(updatedDetails[0].id, usageAfter, {
              poolSize: Math.max(1, store.listAll().filter(isEligibleForAi).length),
              cooldownLevel: normalizeCooldownLevel(store.getPrefs().aiCooldownLevel),
            });
          }
          return jsonRes({ updated: true, old_name: firstOldName, ...updatedDetails[0], ...extra }, true);
        }

        return jsonRes(
          {
            updated: true,
            count: updatedDetails.length,
            stickers: updatedDetails,
            ...(args.cooldown_action !== undefined ? { cooldown_action: args.cooldown_action } : {}),
          },
          true,
        );
      }

      case 'collect_sticker': {
        const abs = path.resolve(String(args.path || ''));
        let st;
        try { st = fs.statSync(abs); } catch { st = null; }
        if (!st || !st.isFile()) throw new Error(`Local image file not found: ${abs}`);
        if (st.size > MAX_IMAGE_BYTES) throw new Error(`Image exceeds ${Math.round(MAX_IMAGE_BYTES / 1024 / 1024)} MiB limit`);
        const buf = fs.readFileSync(abs);
        const meta = inspectImage(buf);
        const fmt = meta?.ext || '';
        if (!fmt || !meta.width || !meta.height) {
          throw new Error('Corrupted or unreadable image file');
        }
        const kw = String(args.keywords || '').trim();
        const lore = sanitizeLore(args.lore);
        const res = store.addSticker({
          name: args.name || path.parse(abs).name,
          category: args.category || '日常反应',
          keywords: kw,
          lore,
          buffer: buf,
          meta,
          annotated: kw.length > 0,
          pendingTag: kw.length === 0,
          dedupeByHash: true,
          autoRename: true,
        });
        return jsonRes({ added: res.added, duplicate: res.duplicate, ...toLlmPublicDetail(res.sticker) }, true);
      }

      case 'delete_sticker': {
        const removed = store.deleteSticker(args.name);
        return jsonRes({ deleted: true, id: removed.id, name: removed.name }, true);
      }

      case 'import_folder':
        return jsonRes(
          importLocalFolder(store, args.path, {
            recursive: args.recursive !== false,
            dedupePerceptual: args.dedupe_perceptual !== false,
            limit: Number(args.limit) || 300,
          }),
          true,
        );

      case 'prepare_tag_batch': {
        cleanupOldBatches();
        const rawSize = Number(args.batch_size);
        const size = Number.isFinite(rawSize) && rawSize >= 1 ? Math.max(1, Math.min(16, Math.floor(rawSize))) : 16;
        const targetLang = resolveEffectiveLang(args.lang);
        const tagMode = normalizeTagMode(args.mode);
        const isPrecision = tagMode === 'precision';
        const contextHint = sanitizeContextHint(args.context_hint);
        const pending = store.listAll({ fresh: true }).filter((s) => s.pendingTag && !s.annotated);
        if (pending.length === 0) {
          return jsonRes({ done: true, mode: tagMode, pending_total: 0, message: 'All stickers are already tagged.' }, true);
        }
        const batch = pending.slice(0, size);
        const batchSnapshot = Object.create(null);
        for (const s of batch) batchSnapshot[s.id] = s.updatedAt || '';
        const entries = batch.map((s) => ({
          id: s.id,
          name: s.name,
          animated: Boolean(s.animated),
          mediaPath: store.mediaPathFor(s),
          buffer: store.readMediaBytes(s),
        }));
        const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, { cellSize: 400, cols: 4 });
        const batchStamp = nextBatchStamp();
        let sheetPath = null;
        if (pngBuffer) {
          sheetPath = path.join(store.batchesDir, `tag_batch_${batchStamp}.png`);
          fs.writeFileSync(sheetPath, pngBuffer);
          const snapPath = path.join(store.batchesDir, `tag_batch_${batchStamp}.snap.json`);
          try {
            atomicWriteFileSync(snapPath, JSON.stringify(batchSnapshot));
          } catch {}
        }
        const batchKey = sheetPath ? path.basename(sheetPath).toLowerCase() : `direct_${batchStamp}`;
        consumedBatchKeys.delete(batchKey);
        setBoundedMap(preparedBatchSnapshots, batchKey, batchSnapshot, MAX_TRACKED_BATCHES);

        const heroPaths = [];
        if (isPrecision) {
          for (const it of sheetItems) {
            const isGifItem = Boolean(it.decoded?.animated || it.decoded?.ext === 'gif' || /\.gif$/i.test(String(it.mediaPath || '')));
            if (isGifItem) {
              if (it.heroFrame) {
                try {
                  const heroPng = encodeFrameToPng(it.heroFrame, { maxEdge: 1024 });
                  if (heroPng) {
                    const heroPath = path.join(store.batchesDir, `tag_hero_${batchStamp}_c${it.cellNumber}.png`);
                    fs.writeFileSync(heroPath, heroPng);
                    it.zoomPath = heroPath;
                    heroPaths.push(heroPath);
                    continue;
                  }
                } catch {}
              }
              it.zoomPath = '';
              it.zoomError = 'HD Hero PNG export failed for this GIF; inspect contact_sheet_path instead of reading raw .gif.';
              continue;
            }
            it.zoomPath = it.mediaPath;
          }
          if (sheetPath && heroPaths.length > 0) {
            setBoundedMap(batchHeroArtifacts, batchKey, heroPaths, MAX_TRACKED_BATCHES);
          }
        }

        const hintNoteZh = contextHint
          ? isPrecision
            ? `【圈子参考】${contextHint}。积极在圈内认准人物/角色/梗，但对小脸、模糊或易撞脸格仍须先放大 zoom_path 核实，绝不凭小格草率定名；明显无关或仅外观略似者保持客观并留空 lore，若提示列有多个团/队/作品严禁硬套近似成员。`
            : `【圈子参考】${contextHint}。积极在圈内认准人物/角色/梗；明显无关或仅外观略似者保持客观并留空 lore，若提示列有多个团/队/作品严禁硬套近似成员（快速模式仍锁 0 放图 0 搜网）。`
          : '';
        const hintNoteEn = contextHint
          ? isPrecision
            ? `[Circle hint] ${contextHint}. Actively identify matching in-circle figures/characters/memes, yet still zoom small/blurry/lookalike faces via zoom_path instead of rushing a 1-shot guess; keep clearly unrelated or merely lookalike cells objective with no lore, and if multiple groups/teams/titles are listed NEVER force-fit a partially similar member.`
            : `[Circle hint] ${contextHint}. Actively identify matching in-circle figures/characters/memes; keep clearly unrelated or merely lookalike cells objective with no lore, and if multiple groups/teams/titles are listed NEVER force-fit a partially similar member (stay 0 zooms, 0 searches in fast mode).`
          : '';

        const modeRuleZh = isPrecision
          ? '【精准模式·受控两轮核验】动图已预导出高清主帧 PNG 至 sheet_items[].zoom_path（静图指向原图）——放大务必读 zoom_path，严禁裸读 .gif。纯宠物/黄豆/纯字及高置信已叫出具体人名/角色/梗名者免放图免搜（严禁对已叫出名字的格再发 search_web 冗余验证；整批均确信可 1 轮直出）。凡出现真人、动漫/二游/虚拟主播或影视/赛事截帧却脸小、模糊、易撞脸或仅看出外貌/队名而叫不出具体名字者，第 1 轮须并行合并发起 ≤6 张 read_file(zoom_path) 与 ≤5 条 search_web（单格最多 1 搜，切勿无故多拆轮次）。仅放大看清新字/水印/队徽/赞助商或需中英换轨时允许第 2 轮补刀（≤3 张 zoom_path 与/或 ≤2 条 search_web，禁复读第 1 轮失败外貌词，单格累计最多 2 搜），严禁第 3 轮！写词纪律：仅完整原字台词加 ""，外貌/生僻词禁加引号；按语境选中文或英文（无字卡通/3D 梗图优先中文查或第 2 轮换中文）；可借队徽/胸口肩部赞助商文字/台词/标志性动作搜清具体名场面人物（搜出特定名场面对应的唯一人物可直接定名），但仅凭普通赛场/定妆照搜出战队/团体多人名单（无配图）且视觉仍未认出脸时，严禁从名单挑名盲猜，诚实标「战队/作品+人物描述」。'
          : '【快速模式·1 轮直出】严格 0 放图、0 search_web，仅读 contact_sheet_path 一轮纯视觉直出，拿不准的人物/梗保持客观描述并留空 lore。';
        const modeRuleEn = isPrecision
          ? '[Precision Mode · Controlled 2-Round Verify] Animated/single-frame GIFs already have HD Hero keyframe PNGs at sheet_items[].zoom_path (static images point to their original file)—ALWAYS read zoom_path, NEVER raw .gif. Plain pets/emojis/text-only memes or cells whose exact person/character/meme name you already know with high confidence need 0 zooms and 0 searches (NEVER fire redundant search_web checks for already-named cells; finish in 1 shot if the whole batch is named). For real faces, anime/VTuber characters, or film/esports frames that are small, blurry, lookalike-prone, or only recognized by appearance/team so far, merge Round 1 in parallel: <=6 read_file(zoom_path) + <=5 search_web (max 1 search per cell; avoid splitting turns unnecessarily). Allow AT MOST Round 2 targeted follow-up (<=3 zoom_path and/or <=2 search_web ONLY for new zoom text/logo/sponsor clues or EN<->ZH switch; NEVER repeat failed Round 1 appearance queries; max 2 searches per cell total), NEVER Round 3! Query discipline: wrap only verbatim on-screen dialogue in "", NEVER hard-quote appearance/obscure clues; match ZH/EN to image context (for textless 3D/cartoon memes in Chinese libraries, prefer Chinese or switch EN->ZH in Round 2); use team logos, chest/shoulder sponsor text, captions, or iconic meme actions to identify exact scenes/people, yet for generic match/portrait photos where text-only search only returns a multi-member roster (no photos) and you cannot visually recognize the face, NEVER guess a teammate name from the roster—output "<team/show> + objective appearance".'
          : '[Fast Mode · 1-Shot Pure Vision] Strictly 0 single-cell zooms and 0 search_web calls—inspect contact_sheet_path (and any direct_items) once and finish in one shot; stay objective and omit lore when uncertain.';

        return jsonRes(
          {
            done: false,
            mode: tagMode,
            target_lang: targetLang,
            ...(contextHint ? { context_hint: contextHint } : {}),
            pending_total: pending.length,
            batch_count: batch.length,
            remaining_after_batch: Math.max(0, pending.length - batch.length),
            contact_sheet_path: sheetPath,
            ...(isPrecision && heroPaths.length > 0 ? { hero_zoom_count: heroPaths.length } : {}),
            sheet_items: sheetItems.map((it) => {
              const isAnim = Boolean(it.decoded?.animated);
              const frameCount = it.decoded?.frameCount || 1;
              const shownFrames = it.displayFrames?.length || 1;
              const heroIdx = Number(it.heroFrame?.frameIdx ?? 0);
              const item = {
                cell: it.cellNumber,
                id: it.id,
                current_name: it.name,
              };
              if (isAnim) {
                item.animated = true;
                if (frameCount > 1) item.frame_count = frameCount;
                if (shownFrames > 1) item.shown_frames = shownFrames;
              }
              if (isPrecision) {
                if (it.zoomPath) item.zoom_path = it.zoomPath;
                else if (it.zoomError) item.zoom_error = it.zoomError;
                else item.zoom_path = it.mediaPath;
                if (isAnim || heroIdx > 0) item.hero_frame_index = heroIdx;
              }
              return item;
            }),
            ...(directItems.length > 0
              ? { direct_items: directItems.map((it) => ({ id: it.id, current_name: it.name, path: it.mediaPath })) }
              : {}),
            allowed_categories: allowedCategoriesForPrompt(targetLang),
            next_step:
              targetLang === 'zh'
                ? `先用 read_file 查看 contact_sheet_path（推荐轻量 Low 视觉档）。粉色 GIF 格内金框大主帧与相邻 F1>F2>F3 连帧同属 1 张动图禁数成多物体。认人优先：可辨识真人/动漫/游戏/虚拟主播/影视名场面或热梗务必写入准确人名/角色名/出处（绝不只抄台词或只写剧名）；多位人物同框时 name 聚焦核心主角或组合，keywords 覆盖关键同框人物与作品/组合名；撞脸无确凿证据宁可标战队/作品+外貌，绝不张冠李戴或把虚拟主播认成其他动漫角色。${modeRuleZh} keywords 禁写“动图/GIF/静态图/表情包”等格式废词（系统已自动标记动图），知名热梗补 2~4 个聊天触发词；高置信知名梗选填简洁 lore（≤18字，普通图留空）。安全边界从宽（这是用户自选图库）：自嘲黑色幽默/夸张发飙吐槽/中二抽象/普通恶搞均属正常放行（省略 risk）；仅现实仇恨/种族地域歧视/针对具体真人的恶性人身攻击标 risk="high"（自动 manual_only），仅涉性取向敏感/指名粉黑引战/真灾祸地狱梗标 risk="edgy"（自动 dampen，lore 简写适用场合如“熟人调侃·看场合”）。${hintNoteZh}最后调 apply_tag_batch（传 cleanup_sheet_path）保存并清理临时图${isPrecision ? '与高清关键帧' : ''}。`
                : `Inspect contact_sheet_path via read_file (prefer a lightweight Low vision tier). Pink GIF cells pair a gold-bordered enlarged Hero keyframe with a chronological F1>F2>F3 strip—all ONE sticker (never count multiples). Identity-first: put accurate person/character/source names in name or keywords for recognizable real people, anime/game characters, VTubers, film/TV scenes, or known memes (never stop at only captions or show names); when multiple recognizable people appear together, focus name on the lead subject or group and cover key co-stars plus group/title in keywords; never misattribute lookalikes or misidentify a VTuber as another anime character. ${modeRuleEn} Never put format filler words like "gif/animated/动图" in keywords (animation is tracked automatically); include 2-4 chat catchphrases for famous memes. Optional lore <=35 chars for high-confidence memes (omit for ordinary ones). Pragmatic safety valve (user's own chosen library): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody normal (omit risk); reserve risk="high" (auto manual_only) strictly for real hate speech/racism/extremism/slurs/malicious personal attacks, and risk="edgy" (auto dampen, brief context cue in lore) ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor. ${hintNoteEn} Save via apply_tag_batch with cleanup_sheet_path${isPrecision ? ' to clean up the sheet and HD Hero PNGs' : ''}.`,
          },
          false,
        );
      }

      case 'apply_tag_batch': {
        let validSheetAbs = null;
        let validSheetBase = '';
        let validBatchKey = '';
        if (args.cleanup_sheet_path) {
          const abs = path.resolve(String(args.cleanup_sheet_path));
          const baseName = path.basename(abs);
          // Only act on direct children of store.batchesDir matching tag_batch_*.png (blocks traversal, junctions, and external-path spoofing)
          if (samePath(path.dirname(abs), store.batchesDir) && BATCH_SHEET_FILE_RE.test(baseName)) {
            validSheetAbs = abs;
            validSheetBase = baseName;
            validBatchKey = baseName.toLowerCase();
          }
        }

        const hasItems = Array.isArray(args.items) && args.items.length > 0;
        let expectedUpdatedAt = null;
        if (hasItems) {
          if (validBatchKey) {
            if (consumedBatchKeys.has(validBatchKey)) {
              expectedUpdatedAt = buildConsumedSentinelSnapshot();
            } else if (preparedBatchSnapshots.has(validBatchKey)) {
              expectedUpdatedAt = preparedBatchSnapshots.get(validBatchKey);
            } else {
              const snapState = readCompanionBatchSnapshot(validSheetAbs);
              if (snapState.status === 'ok') {
                expectedUpdatedAt = snapState.snapshot;
              } else if (snapState.status === 'corrupt' || !isDirectBatchTempFile(validSheetAbs, BATCH_SHEET_FILE_RE)) {
                expectedUpdatedAt = buildConsumedSentinelSnapshot();
              }
            }
          } else {
            expectedUpdatedAt = buildConservativeAggregatedSnapshot();
          }
        }

        const updatedIds = [];
        const res = store.applyBatchTags(args.items, {
          markAnnotated: false,
          onlyPending: true,
          expectedUpdatedAt,
          updatedIds,
        });

        if (validSheetAbs) {
          safeUnlinkInBatches(validSheetAbs, BATCH_SHEET_FILE_RE);
          const snapName = validSheetBase.replace(/\.png$/i, '.snap.json');
          safeUnlinkInBatches(path.join(store.batchesDir, snapName), BATCH_SNAP_FILE_RE);
          const linkedHeroes = batchHeroArtifacts.get(validBatchKey);
          if (linkedHeroes) {
            for (const hp of linkedHeroes) safeUnlinkInBatches(hp, BATCH_TEMP_FILE_RE);
            batchHeroArtifacts.delete(validBatchKey);
          }
          // Process-restart fallback: require the full timestamp+6hex batch stamp so short prefixes cannot delete sibling batches
          const stampMatch = validSheetBase.match(BATCH_SHEET_STAMP_RE);
          if (stampMatch && fs.existsSync(store.batchesDir)) {
            const heroPrefix = `tag_hero_${stampMatch[1]}_`;
            try {
              for (const f of fs.readdirSync(store.batchesDir)) {
                if (f.startsWith(heroPrefix) && f.endsWith('.png')) {
                  safeUnlinkInBatches(path.join(store.batchesDir, f), BATCH_TEMP_FILE_RE);
                }
              }
            } catch {}
          }
          preparedBatchSnapshots.delete(validBatchKey);
          rememberConsumedBatchKey(validBatchKey);
        }

        if (updatedIds.length > 0) {
          pruneUpdatedIdsFromActiveSnapshots(updatedIds);
        }

        const remaining = store.stats().pendingTag;
        if (remaining === 0 && fs.existsSync(store.batchesDir)) {
          for (const k of preparedBatchSnapshots.keys()) rememberConsumedBatchKey(k);
          preparedBatchSnapshots.clear();
          batchHeroArtifacts.clear();
          try {
            for (const f of fs.readdirSync(store.batchesDir)) {
              if (BATCH_TEMP_FILE_RE.test(f)) {
                safeUnlinkInBatches(path.join(store.batchesDir, f), BATCH_TEMP_FILE_RE);
              }
            }
          } catch {}
        }
        return jsonRes(
          {
            updated: res.updated,
            errors: res.errors,
            safety_protected: res.safetyProtected || { manual_only: [], dampen: [] },
            remaining_pending: remaining,
          },
          true,
        );
      }

      case 'export_pack':
        return jsonRes(exportStickerPack(store, { outPath: args.out_path }), true);

      case 'import_pack': {
        const abs = path.resolve(String(args.path || ''));
        let st;
        try { st = fs.statSync(abs); } catch { st = null; }
        if (!st || !st.isFile()) throw new Error(`ZIP pack file not found: ${abs}`);
        if (st.size > MAX_PACK_BYTES) throw new Error(`ZIP pack exceeds ${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB limit`);
        return jsonRes(importStickerPack(store, fs.readFileSync(abs), { dedupePerceptual: Boolean(args.dedupe_perceptual) }), true);
      }

      // ── App-only UI handlers ──
      case 'ui_list': {
        let allRaw = [];
        let prefs = safeGetPrefs();
        let stats = { total: 0, animated: 0, annotated: 0, pendingTag: 0, pinned: 0, starterCount: 0, categories: {} };
        let updatedAt = '';
        let indexError = '';
        try {
          allRaw = store.listAll();
          prefs = store.getPrefs();
          stats = store.stats();
          updatedAt = store.readIndex().updatedAt || '';
        } catch (err) {
          indexError = err?.message || String(err);
        }
        const usageState = readUsageState(store.dataDir);
        const poolSize = Math.max(1, allRaw.filter(isEligibleForAi).length);
        const cooldownLevel = normalizeCooldownLevel(prefs.aiCooldownLevel);
        let coolingCount = 0;
        let mutedCount = 0;
        const coolingTokens = [];
        const stickers = allRaw.map((s) => {
          const detail = store.toPublicDetail(s);
          const cd = summarizeStickerCooldown(s.id, usageState, { poolSize, cooldownLevel });
          if (cd.cooling) coolingCount++;
          if (cd.muted) mutedCount++;
          if (cd.cooling || cd.muted) coolingTokens.push(`${s.id}:${cd.muted ? 1 : 0}`);
          detail.cooldown = cd;
          return detail;
        });
        const coolingSig =
          coolingTokens.length > 0
            ? crypto.createHash('sha256').update(coolingTokens.sort().join('|')).digest('hex').slice(0, 8)
            : '';
        return okRes(
          {
            stickers,
            stats,
            prefs,
            ...(indexError ? { indexError } : {}),
            usageSummary: {
              coolingCount,
              mutedCount,
              globalTau: Number(usageState.globalTau) || 0,
              coolingSig,
            },
            updatedAt,
            systemLang: detectSystemLang(),
            categories: Array.from(new Set([...DEFAULT_CATEGORIES, ...allRaw.map((s) => s.category).filter(Boolean)])),
            categoryMap: CATEGORY_MAP.map(({ key, en, zh }) => ({ key, en, zh })),
            byokEnv: getStandardByokEnvStatus(),
            dataDir: store.dataDir,
          },
          indexError ? `Index warning: ${indexError}` : `${stickers.length} stickers`,
        );
      }

      case 'ui_toggle_pin':
        return okRes({ sticker: store.toPublicDetail(store.togglePin(args.id)), stats: store.stats() });

      case 'ui_save_prefs':
        return okRes({
          prefs: store.savePrefs({
            ...(args.surface ? { surface: args.surface } : {}),
            ...(args.density ? { density: args.density } : {}),
            ...(args.bubbleSize ? { bubbleSize: args.bubbleSize } : {}),
            ...(args.clickMode ? { clickMode: args.clickMode } : {}),
            ...(args.lang ? { lang: args.lang } : {}),
            ...(args.sortBy ? { sortBy: args.sortBy } : {}),
            ...(args.autoTagGuided !== undefined ? { autoTagGuided: Boolean(args.autoTagGuided) } : {}),
            ...(args.aiCooldownLevel ? { aiCooldownLevel: args.aiCooldownLevel } : {}),
            ...(args.customAliases !== undefined ? { customAliases: args.customAliases } : {}),
          }),
        });

      case 'ui_cooldown_reset': {
        if (args.clearAll === true) {
          const upd = updateUsageState(
            store.dataDir,
            (st) => resetAllCooldownsInState(st),
            { timeoutMs: 2000, failOpen: false },
          );
          if (!upd.saved) throw new Error('Cooldown state lock busy; please retry');
          return okRes({ resetAll: true });
        }
        const rec = store.getById(args.id) || store.getByName(args.id);
        if (!rec) throw new Error('Sticker not found');
        const upd = updateUsageState(
          store.dataDir,
          (st) => applyCooldownActionInState(st, [rec.id], 'reset'),
          { timeoutMs: 2000, failOpen: false },
        );
        if (!upd.saved) throw new Error('Cooldown state lock busy; please retry');
        return okRes({ resetId: rec.id });
      }

      case 'ui_media': {
        const rec = store.getById(args.id) || store.getByName(args.id);
        if (!rec) throw new Error('Sticker not found');
        return okRes({ id: rec.id, dataUrl: store.readMediaDataUrl(rec), animated: Boolean(rec.animated) });
      }

      case 'ui_media_batch': {
        const ids = Array.isArray(args.ids) ? args.ids.slice(0, 24) : [];
        const items = {};
        for (const id of ids) {
          const rec = store.getById(id) || store.getByName(id);
          if (!rec) continue;
          try { items[rec.id] = store.readMediaDataUrl(rec); } catch {}
        }
        return okRes({ items });
      }

      case 'ui_upload_files': {
        const files = Array.isArray(args.files) ? args.files : [];
        const dedup = buildDedupIndexFromStore(store, { includePerceptual: true });
        const staged = [];
        let duplicates = 0;
        const errors = [];
        for (const f of files) {
          try {
            const buf = decodeBase64Limited(f.data, MAX_IMAGE_BYTES);
            const kw = String(f.keywords || '').trim();
            const baseName =
              String(f.name || '').trim() ||
              path.parse(String(f.filename || 'sticker')).name.slice(0, 20) ||
              'sticker';
            const res = stageStickerCandidate(dedup, buf, {
              dedupePerceptual: true,
              name: baseName,
              category: f.category || '日常反应',
              keywords: kw,
              lore: sanitizeLore(f.lore),
              annotated: kw.length > 0,
              pendingTag: kw.length === 0,
            });
            if (res.status === 'ok') staged.push(res.entry);
            else if (res.status === 'exact_dup' || res.status === 'perceptual_dup') duplicates++;
            else errors.push(`${f.filename || 'file'}: unsupported image format or exceeds size limit`);
          } catch (err) {
            errors.push(`${f.filename || 'file'}: ${err.message}`);
          }
        }
        const batchRes = store.addStickersBatch(staged);
        return jsonRes({
          added: batchRes.added.length,
          ...(batchRes.repaired > 0 ? { repaired: batchRes.repaired } : {}),
          duplicates: duplicates + batchRes.duplicates.length,
          errors: [...errors, ...batchRes.errors],
          stats: store.stats(),
        });
      }

      case 'ui_analyze_sheet': {
        let buf = null;
        let previewDataUrl = '';
        let filename = String(args.filename || 'sheet').trim() || 'sheet';
        let stickerId = '';
        if (args.id) {
          const rec = store.getById(args.id, { fresh: true });
          if (!rec) throw new Error('Sticker not found');
          buf = store.readMediaBytes(rec);
          previewDataUrl = store.readMediaDataUrl(rec);
          filename = rec.name;
          stickerId = rec.id;
        } else if (args.data) {
          buf = decodeBase64Limited(args.data, MAX_IMAGE_BYTES);
        } else {
          throw new Error('Provide sticker id or image data');
        }
        const analysis = analyzeStickerSheetBuffer(buf);
        return okRes({
          id: stickerId || undefined,
          filename,
          previewDataUrl: previewDataUrl || undefined,
          ...analysis,
        });
      }

      case 'ui_split_sheet': {
        let buf = null;
        let origRec = null;
        let baseName = 'sticker';
        if (args.id) {
          origRec = store.getById(args.id, { fresh: true });
          if (!origRec) throw new Error('Sticker not found');
          buf = store.readMediaBytes(origRec);
          baseName = String(origRec.name || 'sticker').slice(0, 18) || 'sticker';
        } else if (args.data) {
          buf = decodeBase64Limited(args.data, MAX_IMAGE_BYTES);
          baseName = path.parse(String(args.filename || 'sheet')).name.slice(0, 18) || 'sheet';
        } else {
          throw new Error('Provide sticker id or image data');
        }

        const sliced = splitStickerSheetBuffer(buf, {
          rows: args.rows,
          cols: args.cols,
          colCuts: Array.isArray(args.colCuts) ? args.colCuts : null,
          rowCuts: Array.isArray(args.rowCuts) ? args.rowCuts : null,
          excludedCells: Array.isArray(args.excludedCells) ? args.excludedCells : null,
          marginPct: Number(args.marginPct) || 0,
          trimMargins: args.trimMargins !== false,
          skipEmpty: args.skipEmpty !== false,
        });

        const dedup = buildDedupIndexFromStore(store, { includePerceptual: true });
        const staged = [];
        const cellHashes = [];
        let exactDups = 0;
        let perceptualDups = 0;
        const errors = [];
        for (const cell of sliced.cells) {
          try {
            const name = `${baseName}_${cell.row + 1}_${cell.col + 1}`;
            const res = stageStickerCandidate(dedup, cell.buffer, {
              dedupePerceptual: true,
              name,
              category: '日常反应',
              keywords: '',
              annotated: false,
              pendingTag: true,
            });
            if (res.status === 'ok') {
              staged.push(res.entry);
              cellHashes.push(res.entry.hash);
            } else if (res.status === 'exact_dup') {
              exactDups++;
              cellHashes.push(res.hash || sha256Hex(cell.buffer));
            } else if (res.status === 'perceptual_dup') {
              perceptualDups++;
            } else {
              errors.push(`${name}: ${res.status}`);
            }
          } catch (err) {
            errors.push(`${baseName}_${cell.row + 1}_${cell.col + 1}: ${err.message}`);
          }
        }
        const batchRes = store.addStickersBatch(staged);
        let deletedOriginal = false;
        const hasNewOrRepaired = batchRes.added.length > 0 || (batchRes.repaired || 0) > 0;
        let canDeleteOriginal =
          args.deleteOriginal === true &&
          Boolean(origRec) &&
          hasNewOrRepaired &&
          sliced.cells.length > 0 &&
          cellHashes.length === sliced.cells.length &&
          errors.length === 0 &&
          batchRes.errors.length === 0 &&
          perceptualDups === 0 &&
          batchRes.added.length + exactDups + batchRes.duplicates.length === sliced.cells.length &&
          (sliced.skippedEmpty === 0 || args.skipEmpty !== false);
        if (canDeleteOriginal) {
          const freshDoc = store.readIndex({ fresh: true });
          const liveHashes = new Set();
          for (const rec of freshDoc.stickers) {
            if (rec.id !== origRec.id && rec.hash && store.hasLiveMedia(rec)) {
              liveHashes.add(rec.hash);
            }
          }
          canDeleteOriginal = cellHashes.every((h) => liveHashes.has(h));
        }
        if (canDeleteOriginal) {
          try {
            store.deleteSticker(origRec.id, { strictId: true });
            deletedOriginal = true;
          } catch {}
        }
        return jsonRes({
          added: batchRes.added.length,
          ...(batchRes.repaired > 0 ? { repaired: batchRes.repaired } : {}),
          duplicates: exactDups + perceptualDups + batchRes.duplicates.length,
          exactDuplicates: exactDups + batchRes.duplicates.length,
          perceptualDuplicates: perceptualDups,
          skippedEmpty: sliced.skippedEmpty,
          skippedExcluded: sliced.skippedExcluded || 0,
          totalSliced: sliced.cells.length,
          deletedOriginal,
          errors: [...errors, ...batchRes.errors],
          stats: store.stats(),
        });
      }

      case 'ui_update': {
        const cur = store.getById(args.id) || store.getByName(args.id);
        if (!cur) throw new Error(`Sticker not found: "${args.id}"`);
        const { sticker } = store.updateSticker(cur.id, {
          newName: args.new_name,
          category: args.category,
          keywords: args.keywords,
          lore: args.lore,
          aiPolicy: args.ai_policy,
          promoteAnnotatedOnMetaDiff: true,
        });
        return okRes({ sticker: store.toPublicDetail(sticker), stats: store.stats() });
      }

      case 'ui_delete':
        return okRes({ deleted: store.deleteSticker(args.id, { strictId: true }).id, stats: store.stats() });

      case 'ui_delete_batch': {
        if (args.clearAll !== undefined && typeof args.clearAll !== 'boolean') {
          throw new Error('clearAll must be a boolean');
        }
        const clearAll = args.clearAll === true;
        const ids = Array.isArray(args.ids) ? args.ids : [];
        if (clearAll && ids.length > 0) {
          throw new Error('Cannot specify both clearAll:true and ids');
        }
        return jsonRes({
          ...store.deleteStickersBatch({ ids, clearAll }),
          stats: store.stats(),
        });
      }

      case 'ui_import_zip':
        return jsonRes({ ...importStickerPack(store, decodeBase64Limited(args.data, MAX_PACK_BYTES)), stats: store.stats() });

      case 'ui_export_zip':
        return jsonRes(exportStickerPack(store));

      case 'ui_load_demo_pack': {
        const demoDir = path.join(root, 'assets', 'demo-pack');
        const demoManifestPath = path.join(demoDir, 'manifest.json');
        if (!fs.existsSync(demoManifestPath)) throw new Error('Bundled demo pack manifest not found');
        const targetLang = resolveEffectiveLang(args.lang);
        const doc = JSON.parse(fs.readFileSync(demoManifestPath, 'utf8'));
        const entries = Array.isArray(doc?.stickers) ? doc.stickers : [];
        const staged = [];
        const loadErrors = [];
        for (const item of entries) {
          const relFile = typeof item?.file === 'string' ? item.file.trim() : '';
          if (!relFile) continue;
          const imgPath = path.resolve(demoDir, relFile);
          const rel = path.relative(demoDir, imgPath);
          if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
            loadErrors.push(`Invalid demo asset path: ${relFile}`);
            continue;
          }
          let st;
          try { st = fs.lstatSync(imgPath); } catch { st = null; }
          if (!st || !st.isFile() || st.isSymbolicLink()) continue;
          try {
            const buf = fs.readFileSync(imgPath);
            staged.push({
              name: targetLang === 'en' && item.name_en ? item.name_en : item.name,
              category: item.category,
              keywords: mergeBilingualKeywords(
                targetLang === 'en' ? item.keywords_en : item.keywords,
                targetLang === 'en' ? item.keywords : item.keywords_en,
              ),
              buffer: buf,
              meta: inspectImage(buf, { includeFingerprint: true }),
              annotated: false,
              pendingTag: false,
              isStarter: true,
              dedupeByHash: true,
              autoRename: true,
            });
          } catch (err) {
            loadErrors.push(`${relFile}: ${err?.message || err}`);
          }
        }
        const batchRes = store.addStickersBatch(staged);
        const allErrors = [...loadErrors, ...(batchRes.errors || [])];
        return jsonRes({
          added: batchRes.added.length,
          ...(batchRes.repaired > 0 ? { repaired: batchRes.repaired } : {}),
          duplicates: batchRes.duplicates.length,
          ...(allErrors.length > 0 ? { errors: allErrors } : {}),
          ...(batchRes.warnings?.length > 0 ? { warnings: batchRes.warnings } : {}),
          stats: store.stats(),
        });
      }

      case 'ui_remove_demo_pack': {
        const res = store.removeStarterPack(root);
        return jsonRes({ ...res, stats: store.stats() });
      }

      case 'ui_recover_orphans': {
        const report = store.doctor({
          recover: true,
          inspectBuffer: (buf) => inspectImage(buf, { includeFingerprint: true }),
        });
        return jsonRes({
          recovered: report.repairedCounts?.recoveredOrphanMedia || 0,
          rebuiltIndex: Boolean(report.repairedCounts?.rebuiltIndexFromMedia),
          skipped: report.repairedCounts?.skippedInvalidOrphans || 0,
          recoveredStickers: report.recoveredStickers || [],
          healthy: report.healthy,
          stats: store.stats(),
        });
      }

      case 'ui_byok_env':
        return jsonRes(getStandardByokEnvStatus());

      case 'ui_byok_models':
        return listByokVisionModels(byokArgs(args, options.signal)).then((res) => jsonRes(res));

      case 'ui_byok_tag':
        return runByokTagBatch(store, {
          ...byokArgs(args, options.signal),
          model: args.model,
          lang: resolveEffectiveLang(args.lang),
          mode: args.mode,
          ...(args.batchSize !== undefined && args.batchSize !== null ? { batchSize: args.batchSize } : {}),
          contextHint: args.contextHint || '',
        }).then((res) => ({ structuredContent: { ...res, stats: store.stats() }, text: JSON.stringify(res) }));

      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return null;
    const { id, method, params = {} } = msg;
    const isNotification = id === undefined || id === null;
    const ok = (result) => (isNotification ? null : { jsonrpc: '2.0', id, result });
    const fail = (code, message) => (isNotification ? null : { jsonrpc: '2.0', id, error: { code, message } });

    try {
      if (method === 'notifications/cancelled' || method === '$/cancelRequest') {
        const reqKey = String(params.requestId ?? params.id ?? '');
        const ctrl = activeControllers.get(reqKey);
        if (ctrl) {
          ctrl.abort();
          activeControllers.delete(reqKey);
        }
        return null;
      }
      if (method === 'initialize') {
        return ok({
          protocolVersion: params.protocolVersion || PROTOCOL_VERSION,
          capabilities: { tools: {}, resources: {} },
          serverInfo: SERVER_INFO,
        });
      }
      if (method === 'notifications/initialized' || method === 'ping') return ok({});
      if (method === 'tools/list') {
        const uiTitle = detectSystemLang(safeGetPrefs().lang) === 'zh' ? '个人表情库' : 'AGY Stickers';
        const localizedTools = TOOLS.map((tool) => {
          const base = tool.annotations ? { ...tool, annotations: { ...tool.annotations } } : { ...tool };
          return tool.name !== 'open_studio'
            ? base
            : {
                ...base,
                _meta: {
                  ...tool._meta,
                  'com.google.antigravity/ui': {
                    entrypoints: [
                      { type: 'aux_pane', title: uiTitle },
                      { type: 'global', title: uiTitle },
                    ],
                  },
                },
              };
        });
        return ok({ tools: localizedTools });
      }
      if (method === 'resources/list') {
        const uiTitle = detectSystemLang(safeGetPrefs().lang) === 'zh' ? '个人表情库' : 'AGY Stickers Studio';
        return ok({
          resources: [
            {
              uri: APP_URI,
              name: uiTitle,
              description: 'Interactive bilingual personal meme & sticker studio with live GIF preview, inline annotation, and 16-in-1 vision tagging.',
              mimeType: APP_MIME,
              _meta: { ui: { prefersBorder: false } },
            },
          ],
        });
      }
      if (method === 'resources/read') {
        if (params.uri !== APP_URI) return fail(-32602, `Unknown resource URI: ${params.uri}`);
        return ok({
          contents: [{ uri: APP_URI, mimeType: APP_MIME, text: loadStudioHtml(root), _meta: { ui: { prefersBorder: false } } }],
        });
      }
      if (method === 'tools/call') {
        const reqKey = !isNotification ? String(id) : '';
        const controller = params.name === 'ui_byok_tag' || params.name === 'ui_byok_models' ? new AbortController() : null;
        if (controller && reqKey) activeControllers.set(reqKey, controller);
        const rawKey = params.arguments?.apiKey;
        const wrapOk = (r) => ok({ content: [{ type: 'text', text: r.text }], structuredContent: r.structuredContent });
        const wrapErr = (err) => ok({ isError: true, content: [{ type: 'text', text: `Error: ${sanitizeErrorSnippet(err?.message || err, rawKey)}` }] });
        try {
          const out = invokeTool(params.name, params.arguments || {}, { signal: controller?.signal });
          if (out && typeof out.then === 'function') {
            return out.then(wrapOk, wrapErr).finally(() => { if (reqKey) activeControllers.delete(reqKey); });
          }
          if (reqKey) activeControllers.delete(reqKey);
          return wrapOk(out);
        } catch (err) {
          if (reqKey) activeControllers.delete(reqKey);
          return wrapErr(err);
        }
      }
      return fail(-32601, `Method not found: ${method}`);
    } catch (err) {
      return fail(-32603, err.message || String(err));
    }
  }

  return { store, handleMessage, invokeTool };
}

function parseCliDataDir(argv) {
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--data-dir=')) return a.slice('--data-dir='.length);
    if (a === '--data-dir' && argv[i + 1]) return argv[i + 1];
  }
  return undefined;
}

export function startStdioServer(argv = process.argv.slice(2)) {
  const { store, handleMessage } = createMcpHandler({ dataDir: parseCliDataDir(argv), pluginRoot: resolvePluginRoot() });
  process.on('beforeExit', () => store.flushPendingUsage());
  process.on('SIGINT', () => {
    store.flushPendingUsage();
    process.exit(0);
  });

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try { parsed = JSON.parse(trimmed); } catch { return; }
    Promise.resolve(handleMessage(parsed))
      .then((resp) => { if (resp) process.stdout.write(JSON.stringify(resp) + '\n'); })
      .catch(() => {});
  });
}

if (isMainEntry(import.meta.url)) startStdioServer();
