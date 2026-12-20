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
  resolveDataDir,
  sanitizeKeywords,
  sanitizeLore,
  sanitizeName,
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

const BATCH_TEMP_FILE_RE = /^tag_(?:batch|hero)_[a-z0-9_]+\.png$/i;
const BATCH_SHEET_FILE_RE = /^tag_batch_[a-z0-9_]+\.png$/i;
const BATCH_SHEET_STAMP_RE = /^tag_batch_(\d+_[a-f0-9]{6})\.png$/i;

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

function makeTool(name, description, properties = {}, required = [], meta = undefined) {
  const def = {
    name,
    description,
    inputSchema: { type: 'object', properties, required, additionalProperties: false },
  };
  if (meta) def._meta = meta;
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
  ),
  makeTool(
    'get_sticker',
    'Look up meaning, local path, and captionless Markdown reply (![](file:///...)) by exact name, :cue:, or ID.',
    { name: P_STR('Sticker name, :cue:, or ID') },
    ['name'],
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
  ),
  makeTool(
    'delete_sticker',
    'Delete a sticker by exact name or ID and clean up orphaned media files.',
    { name: P_STR('Sticker name or ID to delete') },
    ['name'],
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
            lore: P_STR('Optional compact meme subtext (<=18 CJK / <=35 EN chars, safety boundary FIRST; omit for ordinary memes)'),
            risk: { type: 'string', enum: ['safe', 'edgy', 'high'], description: 'Optional safety tier: high->manual_only, edgy->dampen, safe->normal' },
            ai_policy: { type: 'string', enum: ['normal', 'dampen', 'manual_only'], description: 'Optional safety override (AI batch tagging may only keep normal or restrict frequency)' },
          },
          required: ['id', 'name', 'category', 'keywords'],
        },
      },
      cleanup_sheet_path: P_STR('Optional temporary contact sheet PNG path to delete after saving'),
    },
    ['items'],
  ),
  makeTool(
    'export_pack',
    'Export the personal sticker library as a portable agy-stickers/1 ZIP pack and return its local path.',
    { out_path: P_STR('Optional custom output ZIP path') },
  ),
  makeTool(
    'import_pack',
    'Import an agy-stickers/1 ZIP pack or plain image ZIP with streaming ZIP-bomb and path-traversal protection.',
    {
      path: P_STR('Absolute path to ZIP file'),
      dedupe_perceptual: P_BOOL('Enable 4-stage perceptual dedup, default false'),
    },
    ['path'],
  ),

  // App-only Studio RPC tools (hidden from LLM context via visibility: ["app"])
  makeTool('ui_list', 'Fetch sticker metadata, stats, prefs, i18n map, and BYOK env status.', {}, [], APP_ONLY),
  makeTool('ui_media', 'Fetch a single sticker as Base64 Data URL.', { id: P_STR() }, ['id'], APP_ONLY),
  makeTool('ui_media_batch', 'Fetch up to 24 sticker thumbnails in one RPC.', { ids: { type: 'array', items: P_STR() } }, ['ids'], APP_ONLY),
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
  ),
  makeTool('ui_update', 'Save inline annotation edits, lore, and AI frequency policy from Studio.', { id: P_STR(), new_name: P_STR(), category: P_STR(), keywords: P_STR(), lore: P_STR(), ai_policy: P_STR() }, ['id'], APP_ONLY),
  makeTool('ui_delete', 'Delete a sticker from Studio.', { id: P_STR() }, ['id'], APP_ONLY),
  makeTool('ui_delete_batch', 'Batch-delete selected stickers or clear the entire library.', { ids: { type: 'array', items: P_STR() }, clearAll: P_BOOL() }, [], APP_ONLY),
  makeTool('ui_import_zip', 'Import a ZIP pack selected inside Studio.', { data: P_STR() }, ['data'], APP_ONLY),
  makeTool('ui_export_zip', 'Export a portable ZIP pack from Studio.', {}, [], APP_ONLY),
  makeTool('ui_toggle_pin', 'Pin or unpin a favorite sticker in Studio.', { id: P_STR() }, ['id'], APP_ONLY),
  makeTool('ui_save_prefs', 'Persist Studio preferences (never stores API keys).', { surface: P_STR(), density: P_STR(), clickMode: P_STR(), lang: P_STR(), autoTagGuided: P_BOOL(), aiCooldownLevel: P_STR() }, [], APP_ONLY),
  makeTool('ui_cooldown_reset', 'Reset runtime cooldown for one sticker or all stickers (usage-state.json only).', { id: P_STR(), clearAll: P_BOOL() }, [], APP_ONLY),
  makeTool('ui_load_demo_pack', 'Load 4 bundled original CC0 demo stickers.', { lang: P_STR() }, [], APP_ONLY),
  makeTool('ui_byok_env', 'Inspect allowlisted standard Vision API env vars in memory (names only).', {}, [], APP_ONLY),
  makeTool('ui_byok_models', 'Fetch live multimodal vision model IDs via GET /models.', BYOK_BASE_PROPS, ['provider'], APP_ONLY),
  makeTool('ui_byok_tag', 'Run one contact-sheet batch via external vision API (zero-disk keys; fast=16/batch or precision=8/batch HD).', { ...BYOK_BASE_PROPS, model: P_STR(), lang: P_STR(), mode: P_STR(), batchSize: P_INT(), contextHint: P_STR() }, ['provider'], APP_ONLY),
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
    try { store.ensureStarterSeeded(root); } catch {}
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
    const prefLang = store.getPrefs().lang;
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

  function invokeTool(toolName, args = {}, options = {}) {
    switch (toolName) {
      case 'open_studio': {
        const stats = store.stats();
        return okRes(
          { stats, categories: DEFAULT_CATEGORIES, dataDir: store.dataDir },
          `Opened AGY Stickers Studio (${stats.total} stickers, ${stats.animated} GIFs, ${stats.pendingTag} pending tags).`,
        );
      }

      case 'pick_sticker': {
        const usageState = readUsageState(store.dataDir);
        const result = searchStickers(store.listAll(), {
          query: args.query,
          category: args.category,
          limit: Math.max(1, Math.min(10, Number(args.limit) || 5)),
          includePending: false,
          formatReply: (s) => store.formatReply(s),
          usageState,
          prefs: store.getPrefs(),
          excludeManualOnly: true,
        });
        return jsonRes(result);
      }

      case 'search_stickers': {
        const usageState = readUsageState(store.dataDir);
        const result = searchStickers(store.listAll(), {
          query: args.query,
          category: args.category,
          limit: args.limit,
          includePending: Boolean(args.include_pending),
          formatReply: (s) => (normalizeAiPolicy(s.aiPolicy) === 'manual_only' ? undefined : store.formatReply(s)),
          usageState,
          prefs: store.getPrefs(),
        });
        for (const item of result.stickers) {
          if (item.reply === undefined) delete item.reply;
        }
        return jsonRes(result);
      }

      case 'get_sticker': {
        const rec = store.getById(args.name) || store.getByName(args.name);
        if (!rec) throw new Error(`Sticker not found in library: "${args.name}"`);
        const detail = store.toPublicDetail(rec);
        if (normalizeAiPolicy(rec.aiPolicy) === 'manual_only') {
          delete detail.reply;
        }
        return jsonRes(detail);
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

        const toLlmPublicDetail = (rec) => {
          const detail = store.toPublicDetail(rec);
          if (normalizeAiPolicy(rec.aiPolicy) === 'manual_only') delete detail.reply;
          return detail;
        };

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
              annotated: hasMetaEdit ? true : undefined,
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
        if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) throw new Error(`Local image file not found: ${abs}`);
        const buf = fs.readFileSync(abs);
        const kw = String(args.keywords || '').trim();
        const lore = sanitizeLore(args.lore);
        const res = store.addSticker({
          name: args.name || path.parse(abs).name,
          category: args.category || '日常反应',
          keywords: kw,
          lore,
          buffer: buf,
          meta: inspectImage(buf),
          annotated: kw.length > 0 || lore.length > 0,
          pendingTag: kw.length === 0,
          dedupeByHash: true,
          autoRename: true,
        });
        return jsonRes({ added: res.added, duplicate: res.duplicate, ...store.toPublicDetail(res.sticker) }, true);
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
        const pending = store.listAll().filter((s) => s.pendingTag);
        if (pending.length === 0) {
          return jsonRes({ done: true, mode: tagMode, pending_total: 0, message: 'All stickers are already tagged.' }, true);
        }
        const batch = pending.slice(0, size);
        for (const s of batch) preparedSnapshots[s.id] = s.updatedAt || '';
        const entries = batch.map((s) => ({
          id: s.id,
          name: s.name,
          animated: Boolean(s.animated),
          mediaPath: store.mediaPathFor(s),
          buffer: store.readMediaBytes(s),
        }));
        const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, { cellSize: 400, cols: 4 });
        const batchStamp = `${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        let sheetPath = null;
        if (pngBuffer) {
          sheetPath = path.join(store.batchesDir, `tag_batch_${batchStamp}.png`);
          fs.writeFileSync(sheetPath, pngBuffer);
        }

        const heroPaths = [];
        if (isPrecision) {
          for (const it of sheetItems) {
            if ((it.decoded?.animated || it.decoded?.ext === 'gif') && it.heroFrame) {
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
            it.zoomPath = it.mediaPath;
          }
          if (sheetPath && heroPaths.length > 0) {
            const artifactKey = path.basename(sheetPath).toLowerCase();
            if (batchHeroArtifacts.size >= 64 && !batchHeroArtifacts.has(artifactKey)) {
              const firstKey = batchHeroArtifacts.keys().next().value;
              if (firstKey !== undefined) batchHeroArtifacts.delete(firstKey);
            }
            batchHeroArtifacts.set(artifactKey, heroPaths);
          }
        }

        const hintNoteZh = contextHint
          ? isPrecision
            ? `【一次性细分圈子参考】${contextHint}。请积极在该细分范围内辨认特征吻合的人物、角色与圈内梗并写入准确名字；对疑似属该圈但拼图仍拿不准的图，优先并行读取 zoom_path 放大并配合 search_web 核清；同时严守反锚点红线：仅对明显无关或仅外观略似的混入图/路人保持客观描述并留空 lore，绝不硬套错认；若提示列有多个团/队/作品，特征不完全吻合者严禁硬套列表内近似成员。`
            : `【一次性圈子参考】${contextHint}。请积极在该圈子范围内辨认特征吻合的人物、角色与圈内梗并写入准确名字；同时守住反锚点红线：仅对明显无关或仅外观略似的混入图/路人保持客观描述并留空 lore，绝不硬套错认；若提示列有多个团/队/作品，特征不完全吻合者严禁硬套列表内近似成员（快速模式下仍保持 0 放图、0 搜网）。`
          : '';
        const hintNoteEn = contextHint
          ? isPrecision
            ? `[One-time circle hint] ${contextHint}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; for uncertain in-circle cells, zoom via zoom_path and cross-check via search_web within the 2-round cap; uphold ANTI-ANCHORING RULE strictly for clearly unrelated or merely lookalike cells (tag objectively and omit lore—NEVER force-fit lookalikes; if the hint lists multiple groups/teams/titles, NEVER force-fit a partially similar member from that list).`
            : `[One-time circle hint] ${contextHint}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE strictly for clearly unrelated or merely lookalike cells (tag objectively and omit lore—NEVER force-fit lookalikes; if the hint lists multiple groups/teams/titles, NEVER force-fit a partially similar member from that list—stay 0 zooms, 0 searches in fast mode).`
          : '';

        const modeRuleZh = isPrecision
          ? '【精准模式·受控两轮核验】已为本批动图预先导出原分辨率高清 Hero 关键帧 PNG（即每项的 zoom_path，静图 zoom_path 为原图）——放大单格务必读 zoom_path，切勿裸读 .gif（裸读仅见第 0 帧）。仅对已明确叫出具体姓名/角色/梗名者免搜（高置信认出具体名字后严禁再发 search_web 冗余验证）；若整批均已明确认出可直接 1 轮直出。否则对只看出外貌而叫不出人名/梗名的难图最多允许 2 轮并行核验：第 1 轮（广度优先）合并发起 ≤6 张 read_file(zoom_path) 与/或 ≤5 条 search_web，且同一格第 1 轮最多 1 搜；第 2 轮（定向补刀）最多 ≤3 张 zoom_path 与/或 ≤2 条 search_web，严禁将第 1 轮搜空的纯外貌词换序或加引号复读，仅放大后新看清文字/水印/队标或需中英文换轨时才允许对该格补第 2 搜（单格累计最多 2 搜），严禁第 3 轮！写词纪律：仅画面完整原字台词可加双引号 ""，外貌/生僻线索禁套死引号；按图面文化/文字语境选中文或英文搜词（无字卡通/3D 梗图优先用中文加“表情包 梗”查，或英文搜空后第 2 轮换中文补查）；已辨认的队标/厂牌/作品线索必一并写入查询。仍拿不准时保持客观描述并留空 lore。'
          : '【快速模式·1 轮直出】严格 0 放图、0 search_web，仅读取 contact_sheet_path（与必要 direct_items）一轮纯视觉直接完成全部打标，耗时最稳、最省 Pro 额度；拿不准的人物/梗保持客观描述并留空 lore。';
        const modeRuleEn = isPrecision
          ? '[Precision Mode · Controlled 2-Round Verify] Animated GIFs already have full-res HD Hero keyframe PNGs exported at sheet_items[].zoom_path (static images use their original path)—ALWAYS read zoom_path instead of raw .gif (raw .gif only shows frame 0). Skip search_web ONLY once you already know the exact person/character/meme name (NEVER fire redundant search_web checks for already-named high-confidence cells); finish in 1 shot if the whole batch is already named. Otherwise, for recognizable people, characters, or cartoon memes that you can only describe by appearance so far, allow AT MOST 2 parallel verification rounds: Round 1 (breadth-first) up to <=6 read_file(zoom_path) calls and/or <=5 search_web queries, strictly max 1 search per cell in Round 1; Round 2 (targeted follow-up) up to <=3 zoom_path reads and/or <=2 search_web queries—NEVER repeat, reorder, or quote failed Round 1 appearance-only queries, and ONLY run a 2nd search on a cell when zoom reveals new text/watermark/team-logo clues or when switching between EN/ZH language tracks (max 2 searches per cell total), NEVER Round 3! Query discipline: only wrap exact verbatim on-screen dialogue in "", NEVER put hard quotes around appearance or obscure clues; pick ZH or EN query terms matching the image culture/caption context (for textless 3D/cartoon memes in Chinese libraries, search in Chinese or switch EN->ZH in Round 2); always include recognized team logos, labels, or title clues in the query. Stay objective and omit lore if still uncertain.'
          : '[Fast Mode · 1-Shot Pure Vision] Strictly 0 single-cell zooms and 0 search_web calls—inspect contact_sheet_path (and any direct_items) once and finish the entire batch in one shot for lowest latency and quota; stay objective and omit lore when uncertain.';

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
            ...(isPrecision ? { hero_zoom_count: heroPaths.length } : {}),
            sheet_items: sheetItems.map((it) => ({
              cell: it.cellNumber,
              id: it.id,
              current_name: it.name,
              animated: Boolean(it.decoded?.animated),
              has_motion: Boolean(it.hasMotion),
              frame_count: it.decoded?.frameCount || 1,
              shown_frames: it.displayFrames?.length || 1,
              media_path: it.mediaPath,
              ...(isPrecision
                ? {
                    zoom_path: it.zoomPath || it.mediaPath,
                    hero_frame_index: Number(it.heroFrame?.frameIdx ?? 0),
                  }
                : {}),
            })),
            direct_items: directItems.map((it) => ({ id: it.id, current_name: it.name, path: it.mediaPath })),
            allowed_categories: allowedCategoriesForPrompt(targetLang),
            next_step:
              targetLang === 'zh'
                ? `请先用 read_file 查看 contact_sheet_path（推荐轻量视觉档位，兼顾准度与配额）。粉色「GIF 1>2>3」/「GIF 1>2」格内金色边框大图（上方或左侧）是相邻 F1>F2>F3 连帧的高清主帧放大，整格同属 1 张动图禁数成多物体，兼读大主帧五官细节与连帧动作/字幕演变。认人/认角色优先：画面出现可辨识的真实人物（明星/歌手/爱豆/主播/选手）、动漫或游戏角色、虚拟主播、影视剧名场面或热梗原型时，务必识别并将准确姓名/角色名/作品名写入 name 或 keywords（即使画面已有台词字幕或已认出剧名，也绝不只抄字，必补具体人物/角色名与出处）；真人选手/爱豆/影视配角撞脸时，若无法同时确认脸部特征与队服/剧集/台词证据，宁可只写战队或作品名+外貌动作，严禁把同队或撞脸人物张冠李戴硬写成另一人，也绝不把虚拟主播误认成其他动漫角色；画面多位可辨识人物同框时，name 聚焦核心动作/台词主角或组合，keywords 兼顾同框关键人物与组合/作品名。${modeRuleZh} keywords 对知名热梗务必补入 2~4 个聊天常用接梗台词/触发词。双边界 lore 与安全阀：仅高置信知名梗填选填 lore（≤18字且禁忌前置，普通图必留空）；仇恨极端/种族歧视/地域黑/恶性人身攻击标 risk="high"（自动 manual_only），粉黑反讽/强阴阳或已高度解构的体育恶搞梗标 risk="edgy"（自动 dampen 且 lore 以“禁主动仅接梗；”开头，用户主动抛梗时可接招）。${hintNoteZh}最后调用 apply_tag_batch（传入 cleanup_sheet_path）一次性保存并清理临时拼图${isPrecision ? '与全部临时高清关键帧' : ''}。`
                : `Inspect contact_sheet_path with read_file (prefer a lightweight vision tier to balance accuracy and quota). Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1>F2>F3 strip—all ONE animated sticker (never count multiples); use the Hero frame for crisp faces/text and the strip for motion/caption changes. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (do NOT merely copy on-screen captions or stop at only the show name—include the specific character/actor/figure too); when live-action players/idols/actors look similar without matching face + jersey/show/quote proof, prefer team/show + objective appearance rather than misattributing a teammate or lookalike, and NEVER misidentify a VTuber as another anime character; when multiple recognizable people appear together, focus name on the lead subject of the action/caption or the group, and cover key co-stars plus group/title in keywords. ${modeRuleEn} For known memes, include 2-4 real chat catchphrases/trigger words in keywords. Dual-boundary lore & safety valve: optional lore <=35 chars with boundary FIRST (omit for ordinary memes); mark hate speech/racism/extremist/regional-hate/personal-attack risk="high" (auto manual_only) and fandom irony or widely deconstructed dark/sports parody memes risk="edgy" (auto dampen, start lore with "mirror-only;"). ${hintNoteEn} Save via apply_tag_batch with cleanup_sheet_path${isPrecision ? ' to clean up the sheet and all temporary HD Hero PNGs' : ''}.`,
          },
          true,
        );
      }

      case 'apply_tag_batch': {
        const res = store.applyBatchTags(args.items, {
          markAnnotated: false,
          onlyPending: true,
          expectedUpdatedAt: preparedSnapshots,
        });
        if (args.cleanup_sheet_path) {
          const abs = path.resolve(String(args.cleanup_sheet_path));
          const baseName = path.basename(abs);
          // Only act on direct children of store.batchesDir matching tag_batch_*.png (blocks traversal, junctions, and external-path spoofing)
          if (samePath(path.dirname(abs), store.batchesDir) && BATCH_SHEET_FILE_RE.test(baseName)) {
            safeUnlinkInBatches(abs, BATCH_SHEET_FILE_RE);
            const artifactKey = baseName.toLowerCase();
            const linkedHeroes = batchHeroArtifacts.get(artifactKey);
            if (linkedHeroes) {
              for (const hp of linkedHeroes) safeUnlinkInBatches(hp, BATCH_TEMP_FILE_RE);
              batchHeroArtifacts.delete(artifactKey);
            }
            // Process-restart fallback: require the full timestamp+6hex batch stamp so short prefixes cannot delete sibling batches
            const stampMatch = baseName.match(BATCH_SHEET_STAMP_RE);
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
          }
        }
        const remaining = store.stats().pendingTag;
        if (remaining === 0 && fs.existsSync(store.batchesDir)) {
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
        if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) throw new Error(`ZIP pack file not found: ${abs}`);
        return jsonRes(importStickerPack(store, fs.readFileSync(abs), { dedupePerceptual: Boolean(args.dedupe_perceptual) }), true);
      }

      // ── App-only UI handlers ──
      case 'ui_list': {
        const allRaw = store.listAll();
        const prefs = store.getPrefs();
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
            stats: store.stats(),
            prefs,
            usageSummary: {
              coolingCount,
              mutedCount,
              globalTau: Number(usageState.globalTau) || 0,
              coolingSig,
            },
            updatedAt: store.readIndex().updatedAt || '',
            systemLang: detectSystemLang(),
            categories: Array.from(new Set([...DEFAULT_CATEGORIES, ...allRaw.map((s) => s.category).filter(Boolean)])),
            categoryMap: CATEGORY_MAP.map(({ key, en, zh }) => ({ key, en, zh })),
            byokEnv: getStandardByokEnvStatus(),
            dataDir: store.dataDir,
          },
          `${stickers.length} stickers`,
        );
      }

      case 'ui_toggle_pin':
        return okRes({ sticker: store.toPublicDetail(store.togglePin(args.id)), stats: store.stats() });

      case 'ui_save_prefs':
        return okRes({
          prefs: store.savePrefs({
            ...(args.surface ? { surface: args.surface } : {}),
            ...(args.density ? { density: args.density } : {}),
            ...(args.clickMode ? { clickMode: args.clickMode } : {}),
            ...(args.lang ? { lang: args.lang } : {}),
            ...(args.autoTagGuided !== undefined ? { autoTagGuided: Boolean(args.autoTagGuided) } : {}),
            ...(args.aiCooldownLevel ? { aiCooldownLevel: args.aiCooldownLevel } : {}),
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
          duplicates: duplicates + batchRes.duplicates.length,
          errors: [...errors, ...batchRes.errors],
          stats: store.stats(),
        });
      }

      case 'ui_update': {
        const cur = store.getById(args.id) || store.getByName(args.id);
        if (!cur) throw new Error(`Sticker not found: "${args.id}"`);
        const nameChanged =
          args.new_name !== undefined &&
          (String(args.new_name).trim() ? sanitizeName(args.new_name) !== cur.name : false);
        const catChanged =
          args.category !== undefined &&
          normalizeCategoryKey(args.category) !== normalizeCategoryKey(cur.category || '日常反应');
        const kwChanged =
          args.keywords !== undefined &&
          sanitizeKeywords(args.keywords) !== sanitizeKeywords(cur.keywords || '');
        const loreChanged =
          args.lore !== undefined &&
          sanitizeLore(args.lore) !== sanitizeLore(cur.lore || '');
        const metaDiff = nameChanged || catChanged || kwChanged || loreChanged;
        const hasAnyMetaArg =
          args.new_name !== undefined ||
          args.category !== undefined ||
          args.keywords !== undefined ||
          args.lore !== undefined;
        const policyChanged =
          args.ai_policy !== undefined &&
          normalizeAiPolicy(args.ai_policy) !== normalizeAiPolicy(cur.aiPolicy);
        const hasMetaEdit = hasAnyMetaArg && (metaDiff || !policyChanged);
        const { sticker } = store.updateSticker(
          cur.id,
          hasMetaEdit
            ? {
                newName: args.new_name,
                category: args.category,
                keywords: args.keywords,
                lore: args.lore,
                aiPolicy: args.ai_policy,
                annotated: true,
              }
            : {
                aiPolicy: args.ai_policy,
              },
        );
        return okRes({ sticker: store.toPublicDetail(sticker), stats: store.stats() });
      }

      case 'ui_delete':
        return okRes({ deleted: store.deleteSticker(args.id).id, stats: store.stats() });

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
        const demoManifestPath = path.join(root, 'assets', 'demo-pack', 'manifest.json');
        if (!fs.existsSync(demoManifestPath)) throw new Error('Bundled demo pack manifest not found');
        const targetLang = resolveEffectiveLang(args.lang);
        const doc = JSON.parse(fs.readFileSync(demoManifestPath, 'utf8'));
        const staged = [];
        for (const item of doc.stickers || []) {
          const imgPath = path.join(root, 'assets', 'demo-pack', item.file);
          if (!fs.existsSync(imgPath)) continue;
          const buf = fs.readFileSync(imgPath);
          staged.push({
            name: targetLang === 'en' && item.name_en ? item.name_en : item.name,
            category: item.category,
            keywords: targetLang === 'en' && item.keywords_en ? item.keywords_en : item.keywords,
            buffer: buf,
            meta: inspectImage(buf, { includeFingerprint: true }),
            annotated: false,
            pendingTag: false,
            dedupeByHash: true,
            autoRename: true,
          });
        }
        const batchRes = store.addStickersBatch(staged);
        return jsonRes({ added: batchRes.added.length, duplicates: batchRes.duplicates.length, stats: store.stats() });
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

  const activeControllers = new Map();
  const preparedSnapshots = {};
  const batchHeroArtifacts = new Map();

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
        const uiTitle = detectSystemLang(store.getPrefs().lang) === 'zh' ? '个人表情库' : 'AGY Stickers';
        const localizedTools = TOOLS.map((tool) =>
          tool.name !== 'open_studio'
            ? tool
            : {
                ...tool,
                _meta: {
                  ...tool._meta,
                  'com.google.antigravity/ui': {
                    entrypoints: [
                      { type: 'aux_pane', title: uiTitle },
                      { type: 'global', title: uiTitle },
                    ],
                  },
                },
              },
        );
        return ok({ tools: localizedTools });
      }
      if (method === 'resources/list') {
        const uiTitle = detectSystemLang(store.getPrefs().lang) === 'zh' ? '个人表情库' : 'AGY Stickers Studio';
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
