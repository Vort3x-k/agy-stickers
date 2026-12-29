import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { atomicWriteFileSync, withFileLockSync } from './fs-lock.mjs';
import { detectSystemLang, normalizeCategoryKey, normalizeLang } from './i18n.mjs';
import {
  inspectUsageStateFile,
  isValidAiPolicy,
  normalizeAiPolicy,
  normalizeCooldownLevel,
  pruneUsageOrphans,
} from './usage.mjs';

export { atomicWriteFileSync, withFileLockSync };

export const SCHEMA_VERSION = 1;
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MiB per sticker
export const MAX_PACK_BYTES = 64 * 1024 * 1024; // 64 MiB per ZIP pack
export const MAX_PACK_COUNT = 512;
export const MAX_LORE_CHARS = 80;

export const DEFAULT_CATEGORIES = [
  '开心大笑',
  '可爱卖萌',
  '疑惑思考',
  '无语吐槽',
  '震惊离谱',
  '点赞收到',
  '委屈崩溃',
  '调侃阴阳',
  '敷衍摸鱼',
  '日常反应',
];

const VALID_SORT_BY = new Set(['newest', 'popular', 'pending', 'oldest', 'name']);
const VALID_BUBBLE_SIZE = new Set(['small', 'medium', 'large']);

function normalizeSortBy(raw) {
  const s = String(raw || '').trim().toLowerCase();
  return VALID_SORT_BY.has(s) ? s : 'newest';
}

export function normalizeBubbleSize(raw) {
  const s = String(raw || '').trim().toLowerCase();
  return VALID_BUBBLE_SIZE.has(s) ? s : 'medium';
}

const DEFAULT_PREFS = Object.freeze({
  surface: 'auto',
  density: 'cozy',
  bubbleSize: 'medium',
  clickMode: 'attach',
  lang: 'auto',
  sortBy: 'newest',
  autoTagGuided: false,
  aiCooldownLevel: 'balanced',
  customAliases: Object.freeze({}),
});

function sliceCodePoints(str, max) {
  const s = String(str ?? '');
  if (s.length <= max) return s;
  return Array.from(s).slice(0, max).join('');
}

export function sanitizeCustomAliases(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  const cleanTerm = (v) =>
    sliceCodePoints(
      String(v ?? '')
        .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
      32,
    );
  let count = 0;
  for (const [k, v] of Object.entries(raw)) {
    if (count >= 64) break;
    const key = sliceCodePoints(
      String(k ?? '')
        .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
      48,
    );
    if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    if (Array.isArray(v)) {
      if (v.some((item) => Array.isArray(item))) {
        const branches = [];
        for (const br of v) {
          if (branches.length >= 8) break;
          if (!Array.isArray(br)) continue;
          const terms = [];
          for (const t of br) {
            if (terms.length >= 12) break;
            const ct = cleanTerm(t);
            if (ct && !terms.includes(ct)) terms.push(ct);
          }
          if (terms.length > 0) branches.push(terms);
        }
        if (branches.length > 0) {
          out[key] = branches;
          count++;
        }
      } else {
        const terms = [];
        for (const t of v) {
          if (terms.length >= 24) break;
          const ct = cleanTerm(t);
          if (ct && !terms.includes(ct)) terms.push(ct);
        }
        if (terms.length > 0) {
          out[key] = terms;
          count++;
        }
      }
    } else if (typeof v === 'string') {
      const terms = v
        .split(/[,，、\s]+/)
        .map(cleanTerm)
        .filter(Boolean)
        .slice(0, 24);
      if (terms.length > 0) {
        out[key] = Array.from(new Set(terms));
        count++;
      }
    }
  }
  return out;
}

const MIME_BY_EXT = {
  png: 'image/png',
  jpg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
};

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function cleanKey(raw) {
  return String(raw ?? '').trim().replace(/^:+|:+$/g, '');
}

function isIgnorableMediaEntry(entry) {
  return entry.endsWith('.tmp') || entry.startsWith('.') || /^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(entry);
}

export function resolveDataDir(explicitDir) {
  const raw =
    explicitDir ||
    process.env.AGY_STICKERS_DATA ||
    process.env.PLUGIN_DATA ||
    path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
  return path.resolve(raw);
}

export function detectImageFormat(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  if (buf.subarray(0, 8).equals(PNG_SIG)) return 'png';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (
    buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 &&
    buf[3] === 0x38 && (buf[4] === 0x37 || buf[4] === 0x39) && buf[5] === 0x61
  ) {
    return 'gif';
  }
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

export function mimeForExt(ext) {
  return MIME_BY_EXT[ext] || 'application/octet-stream';
}

export function sanitizeName(raw) {
  const cleaned = cleanKey(raw)
    .replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) throw new Error('Sticker name cannot be empty');
  return cleaned.length > 32 ? sliceCodePoints(cleaned, 32).trim() : cleaned;
}

const FORMAT_NOISE_KW_RE = /^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;

export function sanitizeKeywords(raw, { stripFormatNoise = false } = {}) {
  const cleaned = sliceCodePoints(
    String(raw ?? '')
      .replace(/[\x00-\x1f\x7f]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
    500,
  );
  if (!stripFormatNoise || !cleaned) return cleaned;
  const kept = cleaned
    .split(/[\s,，、/+|]+/)
    .filter((tok) => tok && !FORMAT_NOISE_KW_RE.test(tok));
  return kept.length > 0 ? kept.join(' ') : cleaned;
}

export function mergeBilingualKeywords(primaryKw, secondaryKw) {
  const seen = new Set();
  const out = [];
  for (const src of [primaryKw, secondaryKw]) {
    const clean = sanitizeKeywords(src || '', { stripFormatNoise: true });
    if (!clean) continue;
    for (const tok of clean.split(/[\s,，、/+|]+/)) {
      if (!tok) continue;
      const key = tok.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(tok);
    }
  }
  return sanitizeKeywords(out.join(' '), { stripFormatNoise: true });
}

function isTransientIoErr(err) {
  const c = err && err.code;
  return c === 'EBUSY' || c === 'EPERM' || c === 'EACCES';
}

function sleepSyncMs(ms) {
  try {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  } catch {
    const end = Date.now() + ms;
    while (Date.now() < end) {}
  }
}

function statPathStrict(filePath) {
  const delays = [15, 40, 80];
  for (let i = 0; i <= delays.length; i++) {
    try {
      const stat = fs.lstatSync(filePath);
      return { exists: true, ioError: false, stat, code: null };
    } catch (err) {
      if (err && err.code === 'ENOENT') return { exists: false, ioError: false, stat: null, code: 'ENOENT' };
      if (isTransientIoErr(err) && i < delays.length) {
        sleepSyncMs(delays[i]);
        continue;
      }
      return { exists: true, ioError: true, stat: null, code: err?.code || 'EIO' };
    }
  }
  return { exists: true, ioError: true, stat: null, code: 'EIO' };
}

function readFileWithRetry(filePath, encoding) {
  const delays = [15, 40, 80];
  for (let i = 0; i <= delays.length; i++) {
    try {
      return encoding ? fs.readFileSync(filePath, encoding) : fs.readFileSync(filePath);
    } catch (err) {
      if (isTransientIoErr(err) && i < delays.length) {
        sleepSyncMs(delays[i]);
        continue;
      }
      throw err;
    }
  }
}

function unlinkWithRetry(filePath) {
  const delays = [15, 40, 80];
  for (let i = 0; i <= delays.length; i++) {
    try {
      fs.unlinkSync(filePath);
      return { ok: true, code: null };
    } catch (err) {
      if (err && err.code === 'ENOENT') return { ok: true, code: 'ENOENT' };
      if (isTransientIoErr(err) && i < delays.length) {
        sleepSyncMs(delays[i]);
        continue;
      }
      return { ok: false, code: err?.code || 'EIO' };
    }
  }
  return { ok: false, code: 'EIO' };
}

function readBasicImageDims(buf, ext) {
  if (!Buffer.isBuffer(buf)) return { width: 0, height: 0 };
  if (ext === 'gif' && buf.length >= 10) {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  if (ext === 'png' && buf.length >= 24 && buf.toString('ascii', 12, 16) === 'IHDR') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  return { width: 0, height: 0 };
}

export function getBundledStarterHashes(pluginRoot) {
  const hashes = new Set();
  if (!pluginRoot) return hashes;
  const demoDir = path.join(pluginRoot, 'assets', 'demo-pack');
  const manifestPath = path.join(demoDir, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      for (const item of Array.isArray(parsed?.stickers) ? parsed.stickers : []) {
        const relFile = String(item?.file || '').trim();
        if (!relFile) continue;
        const imgPath = path.resolve(demoDir, relFile);
        const rel = path.relative(demoDir, imgPath);
        if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) continue;
        if (fs.existsSync(imgPath)) {
          hashes.add(sha256Hex(fs.readFileSync(imgPath)).toLowerCase());
        }
      }
    } catch {}
  }
  for (const legacyFile of ['welcome_sticker.png', 'welcome_sticker_en.png']) {
    const legacyPath = path.join(pluginRoot, 'assets', 'starter', legacyFile);
    if (fs.existsSync(legacyPath)) {
      try {
        hashes.add(sha256Hex(fs.readFileSync(legacyPath)).toLowerCase());
      } catch {}
    }
  }
  return hashes;
}

export const LORE_PLACEHOLDER_RE = /^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;

export function sanitizeLore(raw, { stripPlaceholders = false } = {}) {
  const cleaned = sliceCodePoints(
    String(raw ?? '')
      .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
    MAX_LORE_CHARS,
  );
  if (stripPlaceholders && LORE_PLACEHOLDER_RE.test(cleaned)) return '';
  return cleaned;
}

export function normalizeSafetyRisk(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'high' || s === 'edgy' || s === 'safe') return s;
  return 'safe';
}

export function aiPolicyFromRisk(risk) {
  const r = normalizeSafetyRisk(risk);
  if (r === 'high') return 'manual_only';
  if (r === 'edgy') return 'dampen';
  return 'normal';
}

export function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function nextMonotonicIso(prevIso, floorMs = Date.now()) {
  const prevMs = prevIso ? Date.parse(prevIso) : 0;
  const base = Number.isFinite(prevMs) && prevMs > 0 ? Math.max(floorMs, prevMs + 1) : floorMs;
  return new Date(base).toISOString();
}

function allocateUniqueNameFromLookup(hasLower, baseName) {
  const candidate = sanitizeName(baseName);
  if (!hasLower(candidate.toLowerCase())) return candidate;
  for (let i = 2; i < 10000; i++) {
    const suffix = `_${i}`;
    const trimmed = sliceCodePoints(candidate, Math.max(1, 32 - suffix.length)).trim() + suffix;
    if (!hasLower(trimmed.toLowerCase())) return trimmed;
  }
  return `stk_${crypto.randomBytes(4).toString('hex')}`;
}

export class StickerStore {
  constructor(dataDir, { createDirs = true } = {}) {
    this.dataDir = resolveDataDir(dataDir);
    this.indexPath = path.join(this.dataDir, 'library.json');
    this.fingerprintsPath = path.join(this.dataDir, 'fingerprints.json');
    this.mediaDir = path.join(this.dataDir, 'media');
    this.batchesDir = path.join(this.dataDir, 'batches');
    this.exportsDir = path.join(this.dataDir, 'exports');
    this.lockPath = path.join(this.dataDir, '.library.lock');
    this._cache = null;
    this._mediaLru = new Map();
    this._mediaLruBytes = 0;
    this._pendingUsage = new Map();
    this._usageTimer = null;
    if (createDirs) this._ensureDirs();
  }

  _ensureDirs() {
    fs.mkdirSync(this.mediaDir, { recursive: true });
    fs.mkdirSync(this.batchesDir, { recursive: true });
    fs.mkdirSync(this.exportsDir, { recursive: true });
  }

  _emptyIndex() {
    return {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      prefs: { ...DEFAULT_PREFS, customAliases: {} },
      stickers: [],
    };
  }

  getPrefs({ fresh = false } = {}) {
    const rawPrefs = this.readIndex({ fresh }).prefs || {};
    return {
      ...DEFAULT_PREFS,
      ...rawPrefs,
      bubbleSize: normalizeBubbleSize(rawPrefs.bubbleSize),
      sortBy: normalizeSortBy(rawPrefs.sortBy),
      customAliases: sanitizeCustomAliases(rawPrefs.customAliases),
    };
  }

  savePrefs(partial = {}) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const prevAliases = sanitizeCustomAliases(doc.prefs?.customAliases);
      const next = { ...DEFAULT_PREFS, ...(doc.prefs || {}), ...partial };
      if (partial.lang !== undefined) next.lang = normalizeLang(partial.lang);
      next.bubbleSize = normalizeBubbleSize(partial.bubbleSize !== undefined ? partial.bubbleSize : next.bubbleSize);
      if (partial.sortBy !== undefined) next.sortBy = normalizeSortBy(partial.sortBy);
      else next.sortBy = normalizeSortBy(next.sortBy);
      if (partial.autoTagGuided !== undefined) next.autoTagGuided = Boolean(partial.autoTagGuided);
      if (partial.aiCooldownLevel !== undefined) next.aiCooldownLevel = normalizeCooldownLevel(partial.aiCooldownLevel);
      next.customAliases = partial.customAliases !== undefined ? sanitizeCustomAliases(partial.customAliases) : prevAliases;
      doc.prefs = next;
      this._writeIndex(doc);
      return doc.prefs;
    });
  }

  _rebuildCache(doc, mtimeMs = -1, size = -1, ino = -1, ctimeMs = -1) {
    const byId = new Map();
    const byName = new Map();
    const byHash = new Map();
    const categories = Object.create(null);
    let animated = 0;
    let annotated = 0;
    let pendingTag = 0;
    let pinned = 0;
    let starterCount = 0;

    for (const s of doc.stickers) {
      byId.set(s.id, s);
      byName.set(s.name, s);
      if (s.hash && !byHash.has(s.hash)) byHash.set(s.hash, s);
      const safeCat =
        !s.category || s.category === '__proto__' || s.category === 'constructor' || s.category === 'prototype'
          ? '日常反应'
          : s.category;
      categories[safeCat] = (categories[safeCat] || 0) + 1;
      if (s.animated) animated++;
      if (s.annotated) annotated++;
      if (s.pendingTag && !s.annotated) pendingTag++;
      if (s.pinned) pinned++;
      if (s.isStarter) starterCount++;
    }

    this._cache = {
      checkedAt: Date.now(),
      mtimeMs,
      size,
      ino,
      ctimeMs,
      doc,
      byId,
      byName,
      byHash,
      stats: { total: doc.stickers.length, animated, annotated, pendingTag, pinned, starterCount, categories },
    };
    return this._cache;
  }

  _loadCache(forceFresh = false) {
    const now = Date.now();
    if (!forceFresh && this._cache && now - this._cache.checkedAt < 100) return this._cache;
    let st;
    try {
      st = fs.statSync(this.indexPath);
    } catch (err) {
      if (err && err.code === 'ENOENT') return this._rebuildCache(this._emptyIndex(), -1, -1, -1, -1);
      const wrapped = new Error(`Unable to stat library.json (${err?.code || err?.message}); refusing to overwrite existing data`);
      if (err?.code) wrapped.code = err.code;
      throw wrapped;
    }
    if (
      !forceFresh &&
      this._cache &&
      this._cache.mtimeMs === st.mtimeMs &&
      this._cache.size === st.size &&
      this._cache.ino === st.ino &&
      this._cache.ctimeMs === st.ctimeMs
    ) {
      this._cache.checkedAt = now;
      return this._cache;
    }
    let raw;
    try {
      raw = readFileWithRetry(this.indexPath, 'utf8');
    } catch (err) {
      const wrapped = new Error(`Corrupted or unreadable library.json (${err?.code || err?.message || err}); refusing to overwrite existing data`);
      if (err?.code) wrapped.code = err.code;
      throw wrapped;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      throw new Error(`Corrupted or unreadable library.json (${err?.message || err}); refusing to overwrite existing data`);
    }
    if (!parsed || !Array.isArray(parsed.stickers)) {
      throw new Error('Malformed library.json (missing stickers array); refusing to overwrite existing data');
    }
    return this._rebuildCache(parsed, st.mtimeMs, st.size, st.ino, st.ctimeMs);
  }

  readIndex({ fresh = false } = {}) {
    return this._loadCache(fresh).doc;
  }

  _writeIndex(doc) {
    doc.schemaVersion = SCHEMA_VERSION;
    doc.updatedAt = nextMonotonicIso(doc.updatedAt);
    const json = JSON.stringify(doc, null, 2);
    try {
      atomicWriteFileSync(this.indexPath, json);
    } catch (err) {
      this._cache = null;
      throw err;
    }
    let mtimeMs = Date.now();
    let size = Buffer.byteLength(json, 'utf8');
    let ino = -1;
    let ctimeMs = -1;
    try {
      const st = fs.statSync(this.indexPath);
      mtimeMs = st.mtimeMs;
      size = st.size;
      ino = st.ino;
      ctimeMs = st.ctimeMs;
    } catch {}
    this._rebuildCache(doc, mtimeMs, size, ino, ctimeMs);
  }

  readFingerprints() {
    if (!fs.existsSync(this.fingerprintsPath)) return {};
    try {
      const parsed = JSON.parse(fs.readFileSync(this.fingerprintsPath, 'utf8'));
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  writeFingerprints(map) {
    const clean = {};
    for (const [hash, rec] of Object.entries(map || {})) {
      if (!rec || typeof rec !== 'object') continue;
      const out = {};
      for (const [k, v] of Object.entries(rec)) {
        if (!k.startsWith('_')) out[k] = v;
      }
      clean[hash] = out;
    }
    atomicWriteFileSync(this.fingerprintsPath, JSON.stringify(clean));
  }

  _safeMediaFilename(sticker) {
    const h = String(sticker?.hash || '');
    const e = String(sticker?.ext || '').toLowerCase();
    if (!/^[a-f0-9]{64}$/i.test(h) || !['png', 'jpg', 'gif', 'webp'].includes(e)) {
      throw new Error(`Invalid sticker media reference: "${sticker?.id || sticker?.name || 'unknown'}"`);
    }
    return `${h}.${e}`;
  }

  mediaPathFor(sticker) {
    const fp = path.resolve(this.mediaDir, this._safeMediaFilename(sticker));
    const rel = path.relative(this.mediaDir, fp);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
      throw new Error('Sticker media path escapes media directory');
    }
    return fp;
  }

  mediaUriFor(sticker) {
    return pathToFileURL(this.mediaPathFor(sticker)).href.replace(/\(/g, '%28').replace(/\)/g, '%29');
  }

  formatReply(sticker) {
    return `![](${this.mediaUriFor(sticker)})`;
  }

  listAll({ fresh = false } = {}) {
    return this._loadCache(fresh).doc.stickers;
  }

  getById(id, { fresh = false } = {}) {
    const hit = this._loadCache(fresh).byId.get(id) || null;
    if (hit || fresh) return hit;
    return this._loadCache(true).byId.get(id) || null;
  }

  getByName(name, { fresh = false } = {}) {
    const key = cleanKey(name);
    const hit = this._loadCache(fresh).byName.get(key) || null;
    if (hit || fresh) return hit;
    return this._loadCache(true).byName.get(key) || null;
  }

  getByHash(hash) {
    return this._loadCache().byHash.get(hash) || null;
  }

  hasLiveMedia(sticker) {
    try {
      const fp = this.mediaPathFor(sticker);
      const st = fs.statSync(fp);
      return st.isFile() && st.size > 0;
    } catch {
      return false;
    }
  }

  readMediaBytes(sticker) {
    const fp = this.mediaPathFor(sticker);
    if (!fs.existsSync(fp)) throw new Error(`Local media file not found: ${sticker.name}`);
    return fs.readFileSync(fp);
  }

  _evictMediaLru(key) {
    const val = this._mediaLru.get(key);
    if (val === undefined) return;
    this._mediaLru.delete(key);
    this._mediaLruBytes = Math.max(0, this._mediaLruBytes - val.length);
  }

  _cleanupOrphanMedia(keptStickers, removedStickers, existingFps = null, failedUnlinks = null) {
    if (removedStickers.length === 0) return false;
    const usedMedia = new Set(keptStickers.map((s) => `${s.hash}.${s.ext}`));
    const usedHashes = new Set(keptStickers.map((s) => s.hash));
    const fps = existingFps || this.readFingerprints();
    let fpsDirty = false;
    for (const r of removedStickers) {
      let safeName = '';
      try { safeName = this._safeMediaFilename(r); } catch { continue; }
      if (!usedMedia.has(safeName)) {
        this._evictMediaLru(safeName);
        const del = unlinkWithRetry(this.mediaPathFor(r));
        if (!del.ok && Array.isArray(failedUnlinks)) failedUnlinks.push(safeName);
      }
      if (r.hash && !usedHashes.has(r.hash) && fps[r.hash]) {
        delete fps[r.hash];
        fpsDirty = true;
      }
    }
    if (!existingFps && fpsDirty) {
      try { this.writeFingerprints(fps); } catch {}
    }
    return fpsDirty;
  }

  readMediaDataUrl(sticker) {
    const key = `${sticker.hash}.${sticker.ext}`;
    const hit = this._mediaLru.get(key);
    if (hit) {
      this._mediaLru.delete(key);
      this._mediaLru.set(key, hit);
      return hit;
    }
    const bytes = this.readMediaBytes(sticker);
    const dataUrl = `data:${mimeForExt(sticker.ext)};base64,${bytes.toString('base64')}`;
    const estBytes = dataUrl.length;
    const MAX_LRU_BYTES = 32 * 1024 * 1024;
    if (estBytes < 4 * 1024 * 1024) {
      while ((this._mediaLruBytes + estBytes > MAX_LRU_BYTES || this._mediaLru.size >= 256) && this._mediaLru.size > 0) {
        this._evictMediaLru(this._mediaLru.keys().next().value);
      }
      this._mediaLru.set(key, dataUrl);
      this._mediaLruBytes += estBytes;
    }
    return dataUrl;
  }

  toPublicDetail(sticker) {
    const uri = this.mediaUriFor(sticker);
    return {
      id: sticker.id,
      name: sticker.name,
      category: sticker.category,
      keywords: sticker.keywords,
      lore: sticker.lore || '',
      ext: sticker.ext,
      animated: Boolean(sticker.animated),
      width: sticker.width || 0,
      height: sticker.height || 0,
      annotated: Boolean(sticker.annotated),
      pendingTag: Boolean(sticker.pendingTag),
      pinned: Boolean(sticker.pinned),
      isStarter: Boolean(sticker.isStarter),
      aiPolicy: normalizeAiPolicy(sticker.aiPolicy),
      useCount: Number(sticker.useCount || 0),
      createdAt: sticker.createdAt || '',
      updatedAt: sticker.updatedAt || '',
      token: `:${sticker.name}:`,
      original: uri,
      reply: `![](${uri})`,
    };
  }

  _allocateUniqueName(stickers, baseName, excludeId = null) {
    const existing = new Set(stickers.filter((s) => s.id !== excludeId).map((s) => s.name.toLowerCase()));
    return allocateUniqueNameFromLookup((k) => existing.has(k), baseName);
  }

  addSticker(options) {
    const res = this.addStickersBatch([{ autoRename: false, dedupeByHash: true, ...options }]);
    if (res.errors.length > 0) throw new Error(res.errors[0]);
    if (res.added.length > 0) return { added: true, duplicate: false, repaired: false, sticker: res.added[0] };
    return { added: false, duplicate: true, repaired: res.repaired > 0, sticker: res.duplicates[0] };
  }

  /**
   * Single-transaction batch insert (1 lock, 1 library.json write, 1 fingerprints.json write).
   */
  addStickersBatch(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return { added: [], duplicates: [], repaired: 0, errors: [] };
    }
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const existingByName = new Map();
      const existingIds = new Set();
      const existingByHash = new Map();
      for (const s of doc.stickers) {
        existingByName.set(s.name.toLowerCase(), s);
        existingIds.add(s.id);
        if (s.hash) {
          if (!existingByHash.has(s.hash) || (!this.hasLiveMedia(existingByHash.get(s.hash)) && this.hasLiveMedia(s))) {
            existingByHash.set(s.hash, s);
          }
        }
      }

      const fps = this.readFingerprints();
      let indexDirty = false;
      let fpsDirty = false;
      let repaired = 0;
      const added = [];
      const duplicates = [];
      const errors = [];
      const baseMs = Date.now();
      let seq = 0;

      const healOrDedupeExisting = (existingRec, { buffer, ext, hash, meta }) => {
        if (this.hasLiveMedia(existingRec)) {
          duplicates.push(existingRec);
          return;
        }
        const oldExt = existingRec.ext;
        const oldMediaKey = `${existingRec.hash}.${oldExt}`;
        const targetMediaKey = `${hash}.${ext}`;
        const targetMediaFile = path.join(this.mediaDir, targetMediaKey);

        atomicWriteFileSync(targetMediaFile, buffer);

        this._evictMediaLru(oldMediaKey);
        if (targetMediaKey !== oldMediaKey) {
          this._evictMediaLru(targetMediaKey);
          if (oldExt && oldExt !== ext) {
            const oldFile = path.join(this.mediaDir, oldMediaKey);
            try {
              const stOld = fs.statSync(oldFile);
              if (
                stOld.isFile() &&
                stOld.size === 0 &&
                !doc.stickers.some((s) => s !== existingRec && s.hash === existingRec.hash && s.ext === oldExt)
              ) {
                fs.unlinkSync(oldFile);
              }
            } catch {}
          }
        }

        existingRec.hash = hash;
        if (existingRec.ext !== ext) existingRec.ext = ext;
        existingRec.bytes = buffer.length;
        existingRec.width = meta.width ? Number(meta.width) : Number(existingRec.width || 0);
        existingRec.height = meta.height ? Number(meta.height) : Number(existingRec.height || 0);
        existingRec.animated = Boolean(meta.animated ?? ext === 'gif');
        if (meta.dhash) existingRec.dhash = meta.dhash;
        else if (existingRec.dhash === undefined) existingRec.dhash = null;
        existingRec.updatedAt = nextMonotonicIso(existingRec.updatedAt, baseMs + seq);
        seq++;

        for (const other of doc.stickers) {
          if (other !== existingRec && other.hash === hash && !this.hasLiveMedia(other)) {
            other.ext = ext;
            other.bytes = buffer.length;
            if (meta.width) other.width = Number(meta.width);
            if (meta.height) other.height = Number(meta.height);
            other.animated = existingRec.animated;
            if (meta.dhash) other.dhash = meta.dhash;
            other.updatedAt = existingRec.updatedAt;
          }
        }

        if (meta.fingerprint) {
          fps[hash] = meta.fingerprint;
          fpsDirty = true;
        }
        indexDirty = true;
        repaired++;
        duplicates.push(existingRec);
      };

      for (const item of items) {
        try {
          const {
            name,
            category = '日常反应',
            keywords = '',
            lore = '',
            aiPolicy,
            buffer,
            meta = {},
            annotated = false,
            pendingTag = false,
            isStarter = false,
            dedupeByHash = true,
            autoRename = true,
          } = item;

          if (!Buffer.isBuffer(buffer) || buffer.length === 0) throw new Error('Image buffer is empty');
          if (buffer.length > MAX_IMAGE_BYTES) {
            throw new Error(`Sticker exceeds maximum size of ${Math.round(MAX_IMAGE_BYTES / 1024 / 1024)} MiB`);
          }
          const ext = meta.ext || detectImageFormat(buffer);
          if (!ext) throw new Error('Only PNG, JPEG, GIF, and WebP images are supported');

          const hash = item.hash || sha256Hex(buffer);
          if (dedupeByHash && existingByHash.has(hash)) {
            healOrDedupeExisting(existingByHash.get(hash), { buffer, ext, hash, meta });
            continue;
          }

          let finalName = sanitizeName(name || (autoRename ? `sticker_${hash.slice(0, 6)}` : ''));
          const sameName = existingByName.get(finalName.toLowerCase());
          if (sameName) {
            if (!autoRename) {
              if (sameName.hash === hash) {
                healOrDedupeExisting(sameName, { buffer, ext, hash, meta });
                continue;
              }
              throw new Error(`Sticker name "${finalName}" already exists`);
            }
            finalName = allocateUniqueNameFromLookup((k) => existingByName.has(k), finalName);
          }

          const mediaFile = path.join(this.mediaDir, `${hash}.${ext}`);
          let hasValidFile = false;
          try {
            const st = fs.statSync(mediaFile);
            hasValidFile = st.isFile() && st.size > 0;
          } catch {}
          if (!hasValidFile) {
            atomicWriteFileSync(mediaFile, buffer);
            this._evictMediaLru(`${hash}.${ext}`);
          }

          let uniqueId = `stk_${hash.slice(0, 12)}`;
          if (existingIds.has(uniqueId)) uniqueId = `stk_${hash.slice(0, 8)}_${crypto.randomBytes(2).toString('hex')}`;

          const cleanLore = sanitizeLore(lore);
          const normPolicy = aiPolicy !== undefined && isValidAiPolicy(aiPolicy) ? normalizeAiPolicy(aiPolicy) : 'normal';
          const record = {
            id: uniqueId,
            name: finalName,
            category: normalizeCategoryKey(category || '日常反应'),
            keywords: sanitizeKeywords(keywords),
            ...(cleanLore ? { lore: cleanLore } : {}),
            ...(normPolicy !== 'normal' ? { aiPolicy: normPolicy } : {}),
            hash,
            dhash: meta.dhash || null,
            ext,
            animated: Boolean(meta.animated ?? ext === 'gif'),
            width: Number(meta.width || 0),
            height: Number(meta.height || 0),
            bytes: buffer.length,
            annotated: Boolean(annotated),
            pendingTag: Boolean(pendingTag),
            pinned: false,
            ...(isStarter ? { isStarter: true } : {}),
            useCount: 0,
            createdAt: new Date(baseMs + seq).toISOString(),
            updatedAt: new Date(baseMs + seq).toISOString(),
          };
          seq++;

          doc.stickers.push(record);
          existingByName.set(finalName.toLowerCase(), record);
          existingIds.add(uniqueId);
          existingByHash.set(hash, record);
          added.push(record);
          indexDirty = true;

          if (meta.fingerprint) {
            fps[hash] = meta.fingerprint;
            fpsDirty = true;
          }
        } catch (err) {
          errors.push(err.message);
        }
      }

      const removedStarters = [];
      const warnings = [];
      if (added.length > 0) {
        const addedIds = new Set(added.map((s) => s.id));
        const kept = [];
        for (const s of doc.stickers) {
          // Auto-prune only legacy static starter placeholders; keep bundled animated starter GIFs
          // until the user explicitly removes them with 1-click "Remove Starter Pack".
          if (s.isStarter && !s.animated && !s.pinned && !s.annotated && !addedIds.has(s.id)) removedStarters.push(s);
          else kept.push(s);
        }
        if (removedStarters.length > 0) doc.stickers = kept;
      }
      if (indexDirty) {
        this._writeIndex(doc);
      }
      if (removedStarters.length > 0) {
        if (this._cleanupOrphanMedia(doc.stickers, removedStarters, fps)) fpsDirty = true;
        pruneUsageOrphans(this.dataDir, new Set(doc.stickers.map((s) => s.id)));
      }
      if (fpsDirty) {
        try {
          this.writeFingerprints(fps);
        } catch (err) {
          warnings.push(`Failed to persist fingerprints cache: ${err?.message || err}`);
        }
      }
      return {
        added,
        duplicates,
        repaired,
        errors,
        ...(warnings.length > 0 ? { warnings } : {}),
        removedStarter: removedStarters.length,
      };
    });
  }

  _findByKey(stickers, key) {
    return stickers.find((s) => s.id === key) || stickers.find((s) => s.name === key) || null;
  }

  updateSticker(
    identifier,
    { newName, category, keywords, lore, annotated, pendingTag, aiPolicy, promoteAnnotatedOnMetaDiff = false } = {},
  ) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = cleanKey(identifier);
      const cur = this._findByKey(doc.stickers, key);
      if (!cur) throw new Error(`Sticker not found: "${key}"`);
      const oldName = cur.name;

      if (aiPolicy !== undefined && !isValidAiPolicy(aiPolicy)) {
        throw new Error(`Invalid aiPolicy: "${aiPolicy}"`);
      }

      let targetName = cur.name;
      if (newName !== undefined && String(newName).trim()) {
        targetName = sanitizeName(newName);
        if (
          targetName.toLowerCase() !== cur.name.toLowerCase() &&
          doc.stickers.some((s) => s.id !== cur.id && s.name.toLowerCase() === targetName.toLowerCase())
        ) {
          throw new Error(`Sticker name "${targetName}" already exists`);
        }
      }

      const nameChanged = targetName !== cur.name;
      const targetCat = category !== undefined ? normalizeCategoryKey(category) : cur.category;
      const catChanged = category !== undefined && targetCat !== normalizeCategoryKey(cur.category || '日常反应');
      const targetKw = keywords !== undefined ? sanitizeKeywords(keywords) : cur.keywords;
      const kwChanged = keywords !== undefined && targetKw !== sanitizeKeywords(cur.keywords || '');
      const cleanLore = lore !== undefined ? sanitizeLore(lore) : undefined;
      const loreChanged = lore !== undefined && cleanLore !== sanitizeLore(cur.lore || '');
      const metaDiff = nameChanged || catChanged || kwChanged || loreChanged;
      const hasAnyMetaArg = newName !== undefined || category !== undefined || keywords !== undefined || lore !== undefined;
      const hasMetaEdit = promoteAnnotatedOnMetaDiff ? metaDiff : hasAnyMetaArg;

      const keepBlankPending =
        Boolean(cur.pendingTag) &&
        !cur.annotated &&
        annotated === undefined &&
        pendingTag === undefined &&
        !targetKw &&
        !catChanged &&
        !kwChanged;

      cur.name = targetName;
      cur.category = targetCat;
      cur.keywords = targetKw;
      if (lore !== undefined) {
        if (cleanLore) cur.lore = cleanLore;
        else delete cur.lore;
      }
      if (aiPolicy !== undefined) {
        const normPolicy = normalizeAiPolicy(aiPolicy);
        if (normPolicy === 'normal') delete cur.aiPolicy;
        else cur.aiPolicy = normPolicy;
      }
      const effectiveAnnotated = annotated !== undefined ? Boolean(annotated) : hasMetaEdit && !keepBlankPending ? true : undefined;
      if (effectiveAnnotated !== undefined) cur.annotated = effectiveAnnotated;
      if (pendingTag !== undefined) cur.pendingTag = Boolean(pendingTag);
      else if (!keepBlankPending && hasMetaEdit && (targetKw.length > 0 || effectiveAnnotated === true)) cur.pendingTag = false;
      cur.updatedAt = nextMonotonicIso(cur.updatedAt);

      this._writeIndex(doc);
      return { oldName, sticker: cur };
    });
  }

  applyBatchTags(items, { markAnnotated = false, onlyPending = false, expectedUpdatedAt = null, updatedIds = null } = {}) {
    if (!Array.isArray(items) || items.length === 0) {
      return { updated: 0, errors: [], safetyProtected: { manual_only: [], dampen: [] } };
    }
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      let updated = 0;
      const errors = [];
      const safetyProtected = { manual_only: [], dampen: [] };
      for (const item of items) {
        const key = cleanKey(item?.id || item?.name);
        const rec = this._findByKey(doc.stickers, key);
        if (!rec) {
          errors.push(`Sticker not found: ${key}`);
          continue;
        }
        if (onlyPending) {
          if (!rec.pendingTag || rec.annotated) continue;
          if (
            expectedUpdatedAt &&
            Object.prototype.hasOwnProperty.call(expectedUpdatedAt, rec.id) &&
            (rec.updatedAt || '') !== expectedUpdatedAt[rec.id]
          ) {
            continue;
          }
        }
        try {
          const cleanName = item.name && String(item.name).trim() ? sanitizeName(item.name) : '';
          const cleanKw = item.keywords !== undefined ? sanitizeKeywords(item.keywords, { stripFormatNoise: !markAnnotated }) : undefined;
          if (onlyPending && (!cleanName || !cleanKw)) {
            errors.push(`${key}: missing required name or keywords`);
            continue;
          }
          if (cleanName) rec.name = this._allocateUniqueName(doc.stickers, cleanName, rec.id);
          if (item.category && String(item.category).trim()) rec.category = normalizeCategoryKey(item.category);
          if (cleanKw !== undefined) rec.keywords = cleanKw;
          if (item.lore !== undefined) {
            const cleanLore = sanitizeLore(item.lore, { stripPlaceholders: !markAnnotated });
            if (cleanLore) rec.lore = cleanLore;
            else if (markAnnotated) delete rec.lore;
          }

          // Two-tier safety valve: auto-protect risky/edgy memes without overriding human-annotated stickers.
          // For unannotated stickers (!rec.annotated), AI batches always compare strict rank
          // (manual_only > dampen > normal > boost) and tighten whenever a stricter restriction applies,
          // including overriding externally imported boost/dampen, while never self-promoting or loosening.
          if (!rec.annotated || markAnnotated) {
            const rawExplicit = item.aiPolicy ?? item.ai_policy;
            const restrictRank = (p) => (p === 'manual_only' ? 3 : p === 'dampen' ? 2 : p === 'boost' ? 0 : 1);
            const hasExplicit = rawExplicit !== undefined && isValidAiPolicy(rawExplicit);
            const explicitPolicy = hasExplicit ? normalizeAiPolicy(rawExplicit) : 'normal';
            const riskPolicy = item.risk !== undefined ? aiPolicyFromRisk(item.risk) : 'normal';
            const existingPolicy = normalizeAiPolicy(rec.aiPolicy);
            if (markAnnotated) {
              if (hasExplicit) {
                if (explicitPolicy === 'normal') delete rec.aiPolicy;
                else rec.aiPolicy = explicitPolicy;
              } else if (!rec.aiPolicy && (riskPolicy === 'manual_only' || riskPolicy === 'dampen')) {
                rec.aiPolicy = riskPolicy;
                safetyProtected[riskPolicy].push({ id: rec.id, name: rec.name, lore: rec.lore || '' });
              }
            } else {
              const aiCandidate = restrictRank(riskPolicy) >= restrictRank(explicitPolicy) ? riskPolicy : explicitPolicy;
              if (
                (aiCandidate === 'manual_only' || aiCandidate === 'dampen') &&
                restrictRank(aiCandidate) > restrictRank(existingPolicy)
              ) {
                rec.aiPolicy = aiCandidate;
                safetyProtected[aiCandidate].push({ id: rec.id, name: rec.name, lore: rec.lore || '' });
              }
            }
          }

          rec.pendingTag = false;
          if (markAnnotated) rec.annotated = true;
          rec.updatedAt = nextMonotonicIso(rec.updatedAt);
          updated++;
          if (Array.isArray(updatedIds)) updatedIds.push(rec.id);
        } catch (err) {
          errors.push(`${key}: ${err.message}`);
        }
      }
      if (updated > 0) this._writeIndex(doc);
      return { updated, errors, safetyProtected };
    });
  }

  togglePin(identifier) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = cleanKey(identifier);
      const rec = this._findByKey(doc.stickers, key);
      if (!rec) throw new Error(`Sticker not found: "${key}"`);
      rec.pinned = !rec.pinned;
      rec.updatedAt = nextMonotonicIso(rec.updatedAt);
      this._writeIndex(doc);
      return rec;
    });
  }

  recordUsage(identifier, { defer = false } = {}) {
    const key = cleanKey(identifier);
    if (defer) {
      const rec = this.getById(key) || this.getByName(key);
      if (!rec) return null;
      rec.useCount = (rec.useCount || 0) + 1;
      rec.lastUsedAt = new Date().toISOString();
      this._pendingUsage.set(rec.id, (this._pendingUsage.get(rec.id) || 0) + 1);
      if (!this._usageTimer) {
        this._usageTimer = setTimeout(() => {
          this._usageTimer = null;
          this.flushPendingUsage();
        }, 1800);
        this._usageTimer.unref?.();
      }
      return rec;
    }
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const rec = this._findByKey(doc.stickers, key);
      if (!rec) return null;
      rec.useCount = (rec.useCount || 0) + 1;
      rec.lastUsedAt = new Date().toISOString();
      this._writeIndex(doc);
      return rec;
    });
  }

  flushPendingUsage() {
    if (this._pendingUsage.size === 0) return;
    const deltas = new Map(this._pendingUsage);
    this._pendingUsage.clear();
    try {
      withFileLockSync(this.lockPath, () => {
        const doc = this.readIndex({ fresh: true });
        let changed = false;
        const now = new Date().toISOString();
        for (const [id, inc] of deltas) {
          const rec = doc.stickers.find((s) => s.id === id);
          if (rec) {
            rec.useCount = (rec.useCount || 0) + inc;
            rec.lastUsedAt = now;
            changed = true;
          }
        }
        if (changed) this._writeIndex(doc);
      });
    } catch {}
  }

  deleteSticker(identifier, { strictId = false } = {}) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = strictId ? String(identifier ?? '').trim() : cleanKey(identifier);
      const target = strictId
        ? doc.stickers.find((s) => s.id === key) || null
        : this._findByKey(doc.stickers, key);
      const idx = target ? doc.stickers.indexOf(target) : -1;
      if (idx === -1) throw new Error(`Sticker not found: "${key}"`);
      const [removed] = doc.stickers.splice(idx, 1);
      this._writeIndex(doc);
      this._cleanupOrphanMedia(doc.stickers, [removed]);
      pruneUsageOrphans(this.dataDir, new Set(doc.stickers.map((s) => s.id)));
      return removed;
    });
  }

  /**
   * Single-transaction batch delete or full library clear with full orphan media & fingerprint cleanup.
   */
  deleteStickersBatch({ ids = [], clearAll = false } = {}) {
    const isClear = clearAll === true;
    const idSet = isClear
      ? null
      : new Set((Array.isArray(ids) ? ids : []).map((v) => String(v ?? '').trim()).filter(Boolean));
    if (!isClear && idSet.size === 0) return { deletedCount: 0, deletedIds: [] };
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const removed = [];
      const kept = [];
      for (const s of doc.stickers) {
        if (isClear || idSet.has(s.id)) removed.push(s);
        else kept.push(s);
      }
      if (removed.length === 0) return { deletedCount: 0, deletedIds: [] };
      doc.stickers = kept;
      this._writeIndex(doc);
      this._cleanupOrphanMedia(kept, removed);
      pruneUsageOrphans(this.dataDir, new Set(kept.map((s) => s.id)));
      return { deletedCount: removed.length, deletedIds: removed.map((r) => r.id) };
    });
  }

  /**
   * Removes ONLY stickers explicitly flagged `isStarter === true` (seeded or loaded starter packs)
   * while leaving all user-imported personal stickers 100% untouched (even if identical in bytes).
   */
  removeStarterPack(_pluginRoot) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const removed = [];
      const kept = [];
      for (const s of doc.stickers) {
        if (Boolean(s?.isStarter)) removed.push(s);
        else kept.push(s);
      }
      if (removed.length === 0) return { removedCount: 0, deletedIds: [] };
      doc.stickers = kept;
      doc.seededStarter = true;
      this._writeIndex(doc);
      const failedUnlinks = [];
      this._cleanupOrphanMedia(kept, removed, null, failedUnlinks);
      pruneUsageOrphans(this.dataDir, new Set(kept.map((s) => s.id)), { timeoutMs: 1500 });
      return {
        removedCount: removed.length,
        deletedIds: removed.map((r) => r.id),
        ...(failedUnlinks.length > 0 ? { cleanupWarnings: failedUnlinks } : {}),
      };
    });
  }

  stats() {
    const s = this._loadCache().stats;
    return { ...s, categories: { ...s.categories } };
  }

  /**
   * Audits library health (broken media links, orphan media files, stale fingerprints,
   * duplicate/invalid metadata, leftover temp sheets). In read-only mode (default), never touches disk.
   * With `repair: true`, backs up library.json before writing and NEVER deletes valid user stickers.
   * With `recover: true`, re-indexes valid orphan/unindexed media files into the untagged queue
   * (including rebuilding a missing or corrupted library.json after backing up any corrupt file).
   */
  doctor({ repair = false, recover = false, inspectBuffer = null } = {}) {
    const caseInsensitiveFs = process.platform === 'win32' || process.platform === 'darwin';
    const normFs = (name) => (caseInsensitiveFs ? String(name || '').toLowerCase() : String(name || ''));

    const inspectOnce = () => {
      const idxStat = statPathStrict(this.indexPath);
      let hasIndex = idxStat.exists;
      const mediaDirStat = statPathStrict(this.mediaDir);
      const hasMediaDir = mediaDirStat.exists && Boolean(mediaDirStat.stat?.isDirectory());
      const hasFps = statPathStrict(this.fingerprintsPath).exists;
      const hasBatchesDir = statPathStrict(this.batchesDir).exists;
      const usageInfo = inspectUsageStateFile(this.dataDir);
      const hasUsage = usageInfo.exists;

      if (!hasIndex && !hasMediaDir && !hasFps && !hasBatchesDir && !hasUsage) {
        return {
          empty: true,
          doc: null,
          hasIndex: false,
          corruptedIndex: false,
          indexIoError: false,
          missingIndexWithMedia: false,
          corruptedFingerprints: false,
          corruptedUsageState: false,
          stickers: [],
          keptStickers: [],
          fps: {},
          issues: {
            corruptedIndex: false,
            indexIoError: false,
            missingIndexWithMedia: false,
            corruptedFingerprints: false,
            corruptedUsageState: false,
            missingMedia: [],
            extMismatches: [],
            orphanMedia: [],
            staleFingerprints: [],
            bloatedFingerprints: [],
            staleUsageItems: [],
            duplicateNames: [],
            duplicateIds: [],
            invalidNames: [],
            staleBatches: [],
          },
          issueCount: 0,
        };
      }

      const mediaFiles = [];
      const mediaByHash = new Map();
      if (hasMediaDir) {
        let dirEntries = [];
        try {
          dirEntries = fs.readdirSync(this.mediaDir);
        } catch {}
        for (const entry of dirEntries) {
          if (isIgnorableMediaEntry(entry)) continue;
          const full = path.join(this.mediaDir, entry);
          try {
            const lst = fs.lstatSync(full);
            if (lst.isFile() && !lst.isSymbolicLink()) {
              mediaFiles.push(entry);
              const hm = entry.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);
              if (hm) {
                const hashLow = hm[1].toLowerCase();
                if (!mediaByHash.has(hashLow)) mediaByHash.set(hashLow, []);
                mediaByHash.get(hashLow).push(entry);
              }
            }
          } catch {}
        }
      }

      let corruptedIndex = false;
      let indexIoError = idxStat.ioError;
      let doc = null;
      if (hasIndex && !indexIoError) {
        let rawIndex = null;
        try {
          rawIndex = readFileWithRetry(this.indexPath, 'utf8');
        } catch (err) {
          if (err && err.code === 'ENOENT') {
            hasIndex = false;
          } else {
            indexIoError = true;
          }
        }
        if (rawIndex !== null) {
          try {
            const parsed = JSON.parse(rawIndex);
            if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.stickers)) {
              corruptedIndex = true;
            } else {
              doc = parsed;
            }
          } catch {
            corruptedIndex = true;
          }
        }
      }

      const missingIndexWithMedia = !hasIndex && !indexIoError && mediaFiles.length > 0;
      const stickers = doc && Array.isArray(doc.stickers) ? doc.stickers : [];

      const missingMedia = [];
      const extMismatches = [];
      const duplicateNames = [];
      const duplicateIds = [];
      const invalidNames = [];
      const keptStickers = [];
      const seenIds = new Set();
      const seenNamesLower = new Set();

      if (!corruptedIndex && !indexIoError && !missingIndexWithMedia && doc) {
        for (const s of stickers) {
          let safeFile = '';
          let mediaExists = false;
          try {
            safeFile = this._safeMediaFilename(s);
            const mst = fs.lstatSync(path.join(this.mediaDir, safeFile));
            mediaExists = mst.isFile() && !mst.isSymbolicLink() && mst.size > 0;
          } catch {
            mediaExists = false;
          }
          let repairedExt = null;
          let actualFile = null;
          if (!mediaExists && typeof s?.hash === 'string' && /^[a-f0-9]{64}$/i.test(s.hash)) {
            const candidates = mediaByHash.get(s.hash.toLowerCase()) || [];
            for (const cand of candidates) {
              try {
                const detected = detectImageFormat(fs.readFileSync(path.join(this.mediaDir, cand)));
                const candExt = path.extname(cand).slice(1).toLowerCase();
                if (detected && detected === candExt) {
                  repairedExt = candExt;
                  actualFile = cand;
                  mediaExists = true;
                  extMismatches.push({ id: s.id || '', name: s.name || '', hash: s.hash, oldExt: s.ext || '', actualExt: candExt });
                  break;
                }
              } catch {}
            }
          }
          if (!mediaExists) {
            missingMedia.push({ id: s.id || '', name: s.name || '', hash: s.hash || '', ext: s.ext || '' });
            continue;
          }
          keptStickers.push(
            repairedExt
              ? { ...s, hash: s.hash.toLowerCase(), ext: repairedExt, _repairedExt: true, _actualFile: actualFile, _origRecord: s }
              : s,
          );
          const idStr = String(s.id || '').trim();
          if (!idStr || seenIds.has(idStr)) duplicateIds.push({ id: idStr, name: s.name || '' });
          else seenIds.add(idStr);

          const rawName = String(s.name || '');
          let cleaned = '';
          let validName = false;
          try {
            cleaned = sanitizeName(rawName);
            validName = Boolean(rawName) && cleaned === rawName;
          } catch {
            cleaned = '';
            validName = false;
          }
          if (!validName) invalidNames.push({ id: idStr, name: rawName });

          if (cleaned) {
            const lowName = cleaned.toLowerCase();
            if (seenNamesLower.has(lowName)) duplicateNames.push({ id: idStr, name: rawName });
            else seenNamesLower.add(lowName);
          }
        }
      }

      const referencedMediaNorm = new Set();
      const referencedHashes = new Set();
      for (const s of keptStickers) {
        try {
          referencedMediaNorm.add(normFs(this._safeMediaFilename(s)));
        } catch {}
        if (s._actualFile) referencedMediaNorm.add(normFs(s._actualFile));
        if (s.hash) referencedHashes.add(String(s.hash).toLowerCase());
      }

      const indexUnusable = corruptedIndex || missingIndexWithMedia || indexIoError || !doc;
      // Never treat media files as orphans when library.json is missing, unreadable, or corrupted
      const orphanMedia = indexUnusable
        ? []
        : mediaFiles.filter((entry) => !referencedMediaNorm.has(normFs(entry)));

      let corruptedFingerprints = false;
      let fps = {};
      if (hasFps) {
        try {
          const parsed = JSON.parse(fs.readFileSync(this.fingerprintsPath, 'utf8'));
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) fps = parsed;
          else corruptedFingerprints = true;
        } catch {
          corruptedFingerprints = true;
        }
      }

      const staleFingerprints =
        indexUnusable || corruptedFingerprints
          ? []
          : Object.keys(fps).filter((h) => !referencedHashes.has(h));
      const bloatedFingerprints =
        indexUnusable || corruptedFingerprints
          ? []
          : Object.entries(fps)
              .filter(([h, rec]) => referencedHashes.has(h) && rec && typeof rec === 'object' && Object.keys(rec).some((k) => k.startsWith('_')))
              .map(([h]) => h);

      const staleBatches = [];
      if (hasBatchesDir) {
        for (const entry of fs.readdirSync(this.batchesDir)) {
          const full = path.join(this.batchesDir, entry);
          try {
            if (
              fs.statSync(full).isFile() &&
              (/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(entry) ||
                /^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(entry) ||
                entry.endsWith('.tmp'))
            ) {
              staleBatches.push(entry);
            }
          } catch {}
        }
      }

      const corruptedUsageState = hasUsage && usageInfo.corrupted && !usageInfo.ioError;
      const validUsageIds = new Set(keptStickers.map((s) => s.id));
      const staleUsageItems =
        indexUnusable || !hasUsage || corruptedUsageState || usageInfo.ioError
          ? []
          : Object.keys(usageInfo.state.items || {}).filter((id) => !validUsageIds.has(id));

      const issues = {
        corruptedIndex,
        indexIoError,
        missingIndexWithMedia,
        corruptedFingerprints,
        corruptedUsageState,
        missingMedia,
        extMismatches,
        orphanMedia,
        staleFingerprints,
        bloatedFingerprints,
        staleUsageItems,
        duplicateNames,
        duplicateIds,
        invalidNames,
        staleBatches,
      };
      const issueCount =
        (corruptedIndex ? 1 : 0) +
        (indexIoError ? 1 : 0) +
        (missingIndexWithMedia ? 1 : 0) +
        (corruptedFingerprints ? 1 : 0) +
        (corruptedUsageState ? 1 : 0) +
        missingMedia.length +
        extMismatches.length +
        orphanMedia.length +
        staleFingerprints.length +
        bloatedFingerprints.length +
        staleUsageItems.length +
        duplicateNames.length +
        duplicateIds.length +
        invalidNames.length +
        staleBatches.length;

      return {
        empty: false,
        doc,
        hasIndex,
        corruptedIndex,
        indexIoError,
        missingIndexWithMedia,
        corruptedFingerprints,
        corruptedUsageState,
        mediaFiles,
        stickers,
        keptStickers,
        fps,
        issues,
        issueCount,
      };
    };

    const runAudit = () => {
      const initial = inspectOnce();
      const repairedCounts = {
        removedBrokenEntries: 0,
        removedOrphanMedia: 0,
        recoveredOrphanMedia: 0,
        rebuiltIndexFromMedia: 0,
        skippedInvalidOrphans: 0,
        prunedFingerprints: 0,
        compactedFingerprints: 0,
        resetCorruptedFingerprints: 0,
        prunedUsageItems: 0,
        resetCorruptedUsageState: 0,
        fixedMetadata: 0,
        cleanedBatches: 0,
      };
      const recoveredStickers = [];

      if (initial.empty) {
        return {
          healthy: true,
          hadIssues: false,
          repaired: false,
          dataDir: this.dataDir,
          totalStickers: 0,
          issueCount: 0,
          issues: initial.issues,
          repairedCounts,
          recoveredStickers,
          backupPath: null,
          orphanBackupDir: null,
        };
      }

      let backupPath = null;
      let orphanBackupDir = null;
      let didRepair = false;

      if ((repair || recover) && initial.issueCount > 0) {
        const {
          doc: initDoc,
          hasIndex,
          corruptedIndex,
          indexIoError,
          missingIndexWithMedia,
          corruptedFingerprints,
          mediaFiles = [],
          keptStickers,
          fps: initFps,
          issues,
        } = initial;

        let workingDoc = initDoc;
        let workingFps = corruptedFingerprints ? {} : { ...(initFps || {}) };
        let fpsDirty = false;
        let indexDirty = false;
        const backupIndexOnce = () => {
          if (backupPath) return;
          const curIdx = statPathStrict(this.indexPath);
          if (curIdx.exists && !curIdx.ioError && curIdx.stat?.isFile()) {
            const stamp = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
            backupPath = path.join(this.dataDir, `library.json.bak.${stamp}`);
            atomicWriteFileSync(backupPath, readFileWithRetry(this.indexPath));
          }
        };

        // Preserve broken-media records by hash before repair drops them, so recover can heal them in-place!
        const brokenRecordsByHash = new Map();
        if (recover && !corruptedIndex && !indexIoError && !missingIndexWithMedia && initDoc && Array.isArray(initDoc.stickers)) {
          const missingIdSet = new Set(issues.missingMedia.map((m) => m.id));
          for (const s of initDoc.stickers) {
            const hashLow = typeof s?.hash === 'string' && /^[a-f0-9]{64}$/i.test(s.hash) ? s.hash.toLowerCase() : '';
            if (hashLow && (missingIdSet.has(s.id) || !this.hasLiveMedia(s)) && !brokenRecordsByHash.has(hashLow)) {
              brokenRecordsByHash.set(hashLow, s);
            }
          }
        }

        if (repair && !corruptedIndex && !indexIoError && !missingIndexWithMedia) {
          const needsIndexWrite =
            issues.missingMedia.length > 0 ||
            issues.extMismatches.length > 0 ||
            issues.duplicateIds.length > 0 ||
            issues.invalidNames.length > 0 ||
            issues.duplicateNames.length > 0;

          if (needsIndexWrite && workingDoc) {
            backupIndexOnce();
            const usedIds = new Set();
            const usedNamesLower = new Set();
            const finalStickers = [];
            for (const s of keptStickers) {
              const rec = { ...s };
              const actualFile = rec._actualFile || null;
              const origRecord = rec._origRecord || null;
              let metaFixed = Boolean(rec._repairedExt);
              delete rec._repairedExt;
              delete rec._actualFile;
              delete rec._origRecord;
              if (actualFile) {
                const canonicalFile = `${rec.hash}.${rec.ext}`;
                if (actualFile !== canonicalFile) {
                  const srcPath = path.join(this.mediaDir, actualFile);
                  const dstPath = path.join(this.mediaDir, canonicalFile);
                  if (!fs.existsSync(dstPath)) {
                    try {
                      fs.renameSync(srcPath, dstPath);
                      this._evictMediaLru(actualFile);
                    } catch {
                      const rawOrig = origRecord ? { ...origRecord } : { ...rec };
                      if (rawOrig.id) usedIds.add(String(rawOrig.id).trim());
                      if (rawOrig.name) usedNamesLower.add(String(rawOrig.name).toLowerCase());
                      finalStickers.push(rawOrig);
                      continue;
                    }
                  }
                }
              }
              const curId = String(rec.id || '').trim();
              if (!curId || usedIds.has(curId)) {
                rec.id = `stk_${crypto.randomBytes(6).toString('hex')}`;
                metaFixed = true;
              }
              usedIds.add(rec.id);

              let baseClean = '';
              try {
                baseClean = sanitizeName(rec.name || '');
              } catch {
                baseClean = `sticker_${rec.id.slice(-6)}`;
              }
              const uniqueName = allocateUniqueNameFromLookup((k) => usedNamesLower.has(k), baseClean);
              usedNamesLower.add(uniqueName.toLowerCase());
              if (uniqueName !== rec.name) {
                rec.name = uniqueName;
                metaFixed = true;
              }
              if (metaFixed) {
                rec.updatedAt = new Date().toISOString();
                repairedCounts.fixedMetadata++;
              }
              finalStickers.push(rec);
            }
            repairedCounts.removedBrokenEntries = issues.missingMedia.length;
            workingDoc.stickers = finalStickers;
            indexDirty = true;
          }
        }

        let orphansToBackup = !corruptedIndex && !indexIoError && !missingIndexWithMedia ? [...issues.orphanMedia] : [];
        const liveCanonicalNorm = new Set();
        if (workingDoc && Array.isArray(workingDoc.stickers)) {
          for (const s of workingDoc.stickers) {
            if (this.hasLiveMedia(s)) {
              try {
                liveCanonicalNorm.add(normFs(this._safeMediaFilename(s)));
              } catch {}
            }
          }
        }

        const isCanonicalName = (fn) => /^[a-f0-9]{64}\.(?:png|jpg|gif|webp)$/i.test(String(fn || ''));
        const sortRecoverOrder = (list) =>
          [...list].sort((a, b) => {
            const ca = isCanonicalName(a) ? 0 : 1;
            const cb = isCanonicalName(b) ? 0 : 1;
            return ca !== cb ? ca - cb : a.localeCompare(b);
          });
        const isVerifiedCanonicalFile = (filePath, expectedBuf, expectedHash) => {
          try {
            const cst = fs.lstatSync(filePath);
            if (!cst.isFile() || cst.isSymbolicLink() || cst.size !== expectedBuf.length) return false;
            return sha256Hex(fs.readFileSync(filePath)) === expectedHash;
          } catch {
            return false;
          }
        };

        if (recover && !indexIoError) {
          let recoverCandidates = [];
          const isRebuild = corruptedIndex || missingIndexWithMedia;
          if (isRebuild) {
            backupIndexOnce();
            workingDoc = this._emptyIndex();
            liveCanonicalNorm.clear();
            recoverCandidates = sortRecoverOrder(mediaFiles);
            repairedCounts.rebuiltIndexFromMedia = 1;
            indexDirty = true;
            orphansToBackup = [];
          } else if (issues.orphanMedia.length > 0 && workingDoc) {
            recoverCandidates = sortRecoverOrder(issues.orphanMedia);
            orphansToBackup = [];
          }

          let ioErrorOrphans = 0;
          if (recoverCandidates.length > 0 && workingDoc) {
            const existingIds = new Set(workingDoc.stickers.map((s) => s.id));
            const existingNamesLower = new Set(workingDoc.stickers.map((s) => String(s.name || '').toLowerCase()));
            const existingLiveHash = new Set();
            for (const s of workingDoc.stickers) {
              if (s.hash && this.hasLiveMedia(s)) existingLiveHash.add(String(s.hash).toLowerCase());
            }

            const baseMs = Date.now();
            let seq = 0;
            let displacedSeq = 0;
            const displacedFiles = new Set();
            const queue = [...recoverCandidates];
            const visited = new Set();

            while (queue.length > 0) {
              const file = queue.shift();
              const fileNorm = normFs(file);
              if (visited.has(fileNorm)) continue;
              visited.add(fileNorm);

              // Skip if an earlier iteration already canonicalized a valid file right onto this path
              if (!displacedFiles.has(file) && liveCanonicalNorm.has(fileNorm)) continue;

              const srcPath = path.join(this.mediaDir, file);
              const stRes = statPathStrict(srcPath);
              if (stRes.ioError) {
                ioErrorOrphans++;
                continue;
              }
              if (!stRes.exists) continue;
              const st = stRes.stat;
              if (!st || !st.isFile() || st.isSymbolicLink() || st.size <= 0 || st.size > MAX_IMAGE_BYTES) {
                if (displacedFiles.has(file)) {
                  unlinkWithRetry(srcPath);
                } else {
                  repairedCounts.skippedInvalidOrphans++;
                  if (!st?.isSymbolicLink() && !liveCanonicalNorm.has(fileNorm)) orphansToBackup.push(file);
                }
                continue;
              }
              let buf;
              try {
                buf = readFileWithRetry(srcPath);
              } catch (err) {
                if (isTransientIoErr(err)) {
                  ioErrorOrphans++;
                  continue;
                }
                if (displacedFiles.has(file)) {
                  unlinkWithRetry(srcPath);
                } else {
                  repairedCounts.skippedInvalidOrphans++;
                  if (!liveCanonicalNorm.has(fileNorm)) orphansToBackup.push(file);
                }
                continue;
              }
              const ext = detectImageFormat(buf);
              if (!ext) {
                if (displacedFiles.has(file)) {
                  unlinkWithRetry(srcPath);
                } else {
                  repairedCounts.skippedInvalidOrphans++;
                  if (!liveCanonicalNorm.has(fileNorm)) orphansToBackup.push(file);
                }
                continue;
              }
              const hash = sha256Hex(buf);
              if (existingLiveHash.has(hash)) {
                if (displacedFiles.has(file)) {
                  unlinkWithRetry(srcPath);
                } else if (!liveCanonicalNorm.has(fileNorm)) {
                  orphansToBackup.push(file);
                }
                continue;
              }

              // Validate full image decode BEFORE mutating canonicalPath or deleting srcPath!
              let meta = { width: 0, height: 0, animated: ext === 'gif', dhash: null, fingerprint: null };
              if (typeof inspectBuffer === 'function') {
                let inspected = null;
                try {
                  inspected = inspectBuffer(buf);
                } catch {
                  inspected = null;
                }
                if (!inspected || typeof inspected !== 'object' || !(Number(inspected.width) > 0 && Number(inspected.height) > 0)) {
                  if (displacedFiles.has(file)) {
                    unlinkWithRetry(srcPath);
                  } else {
                    repairedCounts.skippedInvalidOrphans++;
                    if (!liveCanonicalNorm.has(fileNorm)) orphansToBackup.push(file);
                  }
                  continue;
                }
                meta = { ...meta, ...inspected };
              }

              const canonicalFile = `${hash}.${ext}`;
              const canonicalPath = path.join(this.mediaDir, canonicalFile);
              if (fileNorm !== normFs(canonicalFile)) {
                if (!isVerifiedCanonicalFile(canonicalPath, buf, hash)) {
                  // Zero-overwrite protection: if an unrelated regular file occupies canonicalPath (e.g. swapped hash names),
                  // safely move the occupant to a staging filename and push it onto the recovery queue BEFORE writing!
                  const occ = statPathStrict(canonicalPath);
                  if (occ.exists && !occ.ioError && occ.stat?.isFile() && !occ.stat.isSymbolicLink()) {
                    const stagedName = `.recover_displaced_${++displacedSeq}_${crypto.randomBytes(3).toString('hex')}.${ext}`;
                    const stagedPath = path.join(this.mediaDir, stagedName);
                    try {
                      fs.renameSync(canonicalPath, stagedPath);
                      this._evictMediaLru(canonicalFile);
                      displacedFiles.add(stagedName);
                      queue.push(stagedName);
                    } catch {
                      // Could not safely displace occupant — skip overwriting to guarantee zero data loss!
                      ioErrorOrphans++;
                      continue;
                    }
                  }
                  atomicWriteFileSync(canonicalPath, buf);
                }
                this._evictMediaLru(canonicalFile);
                if (isVerifiedCanonicalFile(canonicalPath, buf, hash)) {
                  const del = unlinkWithRetry(srcPath);
                  if (del.ok) this._evictMediaLru(file);
                }
              }

              const iso = new Date(baseMs + seq).toISOString();
              seq++;

              // Heal an existing broken-media record matching this hash in place (preserving names, keywords & annotations)
              const brokenRec = brokenRecordsByHash.get(hash);
              if (brokenRec) {
                brokenRecordsByHash.delete(hash);
                let targetRec = workingDoc.stickers.find((s) => s.id === brokenRec.id);
                if (!targetRec) {
                  targetRec = { ...brokenRec };
                  workingDoc.stickers.push(targetRec);
                  existingIds.add(targetRec.id);
                  if (targetRec.name) existingNamesLower.add(String(targetRec.name).toLowerCase());
                  if (repairedCounts.removedBrokenEntries > 0) repairedCounts.removedBrokenEntries--;
                }
                targetRec.hash = hash;
                targetRec.ext = ext;
                targetRec.bytes = buf.length;
                targetRec.width = Number(meta.width || targetRec.width || 0);
                targetRec.height = Number(meta.height || targetRec.height || 0);
                targetRec.animated = Boolean(meta.animated ?? ext === 'gif');
                if (meta.dhash) targetRec.dhash = meta.dhash;
                targetRec.updatedAt = nextMonotonicIso(targetRec.updatedAt, baseMs + seq);
                existingLiveHash.add(hash);
                liveCanonicalNorm.add(normFs(canonicalFile));
                if (meta.fingerprint) {
                  workingFps[hash] = meta.fingerprint;
                  fpsDirty = true;
                }
                repairedCounts.recoveredOrphanMedia++;
                recoveredStickers.push({ id: targetRec.id, name: targetRec.name, file: canonicalFile, ext, healed: true });
                indexDirty = true;
                continue;
              }

              let uniqueId = `stk_${hash.slice(0, 12)}`;
              if (existingIds.has(uniqueId)) uniqueId = `stk_${hash.slice(0, 8)}_${crypto.randomBytes(2).toString('hex')}`;
              const uniqueName = allocateUniqueNameFromLookup((k) => existingNamesLower.has(k), `recovered_${hash.slice(0, 6)}`);

              const rec = {
                id: uniqueId,
                name: uniqueName,
                category: '日常反应',
                keywords: '',
                hash,
                dhash: meta.dhash || null,
                ext,
                animated: Boolean(meta.animated ?? ext === 'gif'),
                width: Number(meta.width || 0),
                height: Number(meta.height || 0),
                bytes: buf.length,
                annotated: false,
                pendingTag: true,
                pinned: false,
                useCount: 0,
                createdAt: iso,
                updatedAt: iso,
              };
              workingDoc.stickers.push(rec);
              existingIds.add(uniqueId);
              existingNamesLower.add(uniqueName.toLowerCase());
              existingLiveHash.add(hash);
              liveCanonicalNorm.add(normFs(canonicalFile));
              if (meta.fingerprint) {
                workingFps[hash] = meta.fingerprint;
                fpsDirty = true;
              }
              repairedCounts.recoveredOrphanMedia++;
              recoveredStickers.push({ id: uniqueId, name: uniqueName, file: canonicalFile, ext });
              indexDirty = true;
            }
          }

          // Do not overwrite/create an empty library.json if rebuild recovered 0 stickers due to transient I/O errors
          if (isRebuild && repairedCounts.recoveredOrphanMedia === 0 && ioErrorOrphans > 0) {
            repairedCounts.rebuiltIndexFromMedia = 0;
            indexDirty = false;
            workingDoc = initDoc;
          }
        }

        if (indexDirty && workingDoc && !indexIoError) {
          backupIndexOnce();
          this._writeIndex(workingDoc);
          didRepair = true;
        }

        if (repair && !indexIoError) {
          const safeOrphansToBackup = orphansToBackup.filter((f) => !liveCanonicalNorm.has(normFs(f)));
          if (safeOrphansToBackup.length > 0 && !(corruptedIndex && !recover) && !(missingIndexWithMedia && !recover)) {
            const stamp = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
            orphanBackupDir = path.join(this.dataDir, `orphan_media.bak.${stamp}`);
            fs.mkdirSync(orphanBackupDir, { recursive: true });
            for (const file of safeOrphansToBackup) {
              const srcPath = path.join(this.mediaDir, file);
              const dstPath = path.join(orphanBackupDir, file);
              try {
                const lst = fs.lstatSync(srcPath);
                if (lst.isSymbolicLink()) {
                  fs.unlinkSync(srcPath);
                  this._evictMediaLru(file);
                  repairedCounts.removedOrphanMedia++;
                  didRepair = true;
                  continue;
                }
                try {
                  fs.renameSync(srcPath, dstPath);
                } catch {
                  fs.copyFileSync(srcPath, dstPath);
                  fs.unlinkSync(srcPath);
                }
                this._evictMediaLru(file);
                repairedCounts.removedOrphanMedia++;
                didRepair = true;
              } catch {}
            }
          }

          if (corruptedFingerprints) {
            const stamp = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
            try {
              atomicWriteFileSync(path.join(this.dataDir, `fingerprints.json.bak.${stamp}`), readFileWithRetry(this.fingerprintsPath));
            } catch {}
            this.writeFingerprints(workingFps);
            fpsDirty = false;
            repairedCounts.resetCorruptedFingerprints = 1;
            didRepair = true;
          } else if (
            repairedCounts.rebuiltIndexFromMedia > 0 ||
            issues.staleFingerprints.length > 0 ||
            issues.bloatedFingerprints.length > 0
          ) {
            const liveHashesNow = new Set((workingDoc ? workingDoc.stickers : keptStickers).map((s) => s.hash));
            let actuallyPruned = 0;
            for (const h of Object.keys(workingFps)) {
              if (!liveHashesNow.has(h)) {
                delete workingFps[h];
                actuallyPruned++;
              }
            }
            if (actuallyPruned > 0 || issues.bloatedFingerprints.length > 0 || fpsDirty) {
              this.writeFingerprints(workingFps);
              fpsDirty = false;
              repairedCounts.prunedFingerprints = actuallyPruned;
              repairedCounts.compactedFingerprints = issues.bloatedFingerprints.length;
              didRepair = true;
            }
          }
        }

        if (fpsDirty) {
          if (corruptedFingerprints && statPathStrict(this.fingerprintsPath).exists) {
            const stamp = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
            try {
              atomicWriteFileSync(path.join(this.dataDir, `fingerprints.json.bak.${stamp}`), readFileWithRetry(this.fingerprintsPath));
            } catch {}
          }
          this.writeFingerprints(workingFps);
          didRepair = true;
        }

        if (
          repair &&
          !indexIoError &&
          (issues.corruptedUsageState ||
            repairedCounts.rebuiltIndexFromMedia > 0 ||
            (!corruptedIndex && !missingIndexWithMedia && issues.staleUsageItems.length > 0))
        ) {
          const validIdsNow =
            (corruptedIndex || missingIndexWithMedia) && !recover
              ? null
              : new Set((workingDoc ? workingDoc.stickers : keptStickers).map((s) => s.id));
          const usageFix = pruneUsageOrphans(this.dataDir, validIdsNow, {
            resetOnCorrupt: Boolean(issues.corruptedUsageState),
            timeoutMs: 1500,
          });
          if (usageFix.resetCorrupted) {
            repairedCounts.resetCorruptedUsageState = 1;
            didRepair = true;
          }
          if (usageFix.pruned > 0) {
            repairedCounts.prunedUsageItems = usageFix.pruned;
            didRepair = true;
          }
        }

        if (repair) {
          for (const file of issues.staleBatches) {
            try {
              fs.unlinkSync(path.join(this.batchesDir, file));
              repairedCounts.cleanedBatches++;
              didRepair = true;
            } catch {}
          }
        }
      }

      // Re-audit after repair/recover so partial failures or unrecoverable index damage NEVER report false healthy: true
      const post = (repair || recover) && didRepair ? inspectOnce() : initial;
      return {
        healthy: post.issueCount === 0,
        hadIssues: initial.issueCount > 0,
        repaired: didRepair,
        dataDir: this.dataDir,
        totalStickers: post.stickers.length,
        issueCount: post.issueCount,
        issues: post.issues,
        repairedCounts,
        recoveredStickers,
        backupPath,
        orphanBackupDir,
      };
    };

    if (repair || recover) {
      this._ensureDirs();
      return withFileLockSync(this.lockPath, runAudit);
    }
    return runAudit();
  }

  _hasExistingMediaFiles() {
    const dirStat = statPathStrict(this.mediaDir);
    if (!dirStat.exists) return false;
    if (dirStat.ioError) return true; // Conservative: refuse to overwrite on transient/permission error
    try {
      for (const entry of fs.readdirSync(this.mediaDir)) {
        if (isIgnorableMediaEntry(entry)) continue;
        const stRes = statPathStrict(path.join(this.mediaDir, entry));
        if (stRes.ioError) return true;
        if (stRes.exists && stRes.stat?.isFile()) return true;
      }
    } catch (err) {
      if (err && err.code !== 'ENOENT') return true;
    }
    return false;
  }

  /**
   * Seeds the bundled 16 animated watercolor ice-cube starter GIFs (CC0, bilingual EN+ZH pre-tagged)
   * ONCE for brand-new installs without library.json (falling back to the legacy single placeholder
   * only if assets/demo-pack/manifest.json is absent).
   * Refuses to seed if library.json exists, hits any non-ENOENT I/O error, or media/ already holds files.
   * Rolls back newly written media files if committing library.json fails so seeding never strands empty media/.
   */
  ensureStarterSeeded(pluginRoot, { lang, inspectBuffer, lockTimeoutMs } = {}) {
    if (!pluginRoot) return false;
    const preIdx = statPathStrict(this.indexPath);
    if (preIdx.exists || preIdx.ioError || this._hasExistingMediaFiles()) return false;
    const resolvedLang = detectSystemLang(lang);
    const demoDir = path.join(pluginRoot, 'assets', 'demo-pack');
    const demoManifestPath = path.join(demoDir, 'manifest.json');
    const hasDemoPack = fs.existsSync(demoManifestPath);
    const preferredLegacy = path.join(
      pluginRoot,
      'assets',
      'starter',
      resolvedLang === 'zh' ? 'welcome_sticker.png' : 'welcome_sticker_en.png',
    );
    const fallbackLegacy = path.join(pluginRoot, 'assets', 'starter', 'welcome_sticker.png');
    const starterImg = fs.existsSync(preferredLegacy) ? preferredLegacy : fallbackLegacy;
    if (!hasDemoPack && !fs.existsSync(starterImg)) return false;

    const lockOpts = Number.isFinite(Number(lockTimeoutMs)) && Number(lockTimeoutMs) > 0 ? { timeoutMs: Number(lockTimeoutMs) } : undefined;
    return withFileLockSync(
      this.lockPath,
      () => {
        const curIdx = statPathStrict(this.indexPath);
        if (curIdx.exists || curIdx.ioError || this._hasExistingMediaFiles()) return false;
        this._ensureDirs();
        const doc = this._emptyIndex();
        doc.seededStarter = true;
        const baseMs = Date.now();
        let seq = 0;
        const newlyWrittenMedia = [];

        try {
          if (hasDemoPack) {
            let parsed = null;
            try {
              parsed = JSON.parse(readFileWithRetry(demoManifestPath, 'utf8'));
            } catch {}
            const entries = Array.isArray(parsed?.stickers) ? parsed.stickers : [];
            // Stage all buffers in memory first so any read failure aborts cleanly BEFORE touching media/!
            const staged = [];
            for (const item of entries) {
              const relFile = typeof item?.file === 'string' ? item.file.trim() : '';
              if (!relFile) continue;
              const imgPath = path.resolve(demoDir, relFile);
              const rel = path.relative(demoDir, imgPath);
              if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) continue;
              const stRes = statPathStrict(imgPath);
              if (!stRes.exists || stRes.ioError || !stRes.stat?.isFile() || stRes.stat.isSymbolicLink()) continue;
              const buf = readFileWithRetry(imgPath);
              const ext = detectImageFormat(buf);
              if (!ext) continue;
              staged.push({ item, buf, ext, hash: sha256Hex(buf) });
            }

            if (staged.length > 0) {
              const fps = {};
              let fpsDirty = false;
              const usedNames = new Set();
              const usedIds = new Set();

              for (const { item, buf, ext, hash } of staged) {
                const mediaFile = path.join(this.mediaDir, `${hash}.${ext}`);
                if (!fs.existsSync(mediaFile)) {
                  atomicWriteFileSync(mediaFile, buf);
                  newlyWrittenMedia.push(mediaFile);
                }

                let meta = null;
                if (typeof inspectBuffer === 'function') {
                  try { meta = inspectBuffer(buf); } catch {}
                }
                const basicDims = meta?.width && meta?.height ? { width: meta.width, height: meta.height } : readBasicImageDims(buf, ext);
                const primaryName = resolvedLang === 'en' && item.name_en ? item.name_en : item.name || `ice_${seq + 1}`;
                const finalName = allocateUniqueNameFromLookup((k) => usedNames.has(k), primaryName);
                usedNames.add(finalName.toLowerCase());

                let uniqueId = `stk_${hash.slice(0, 12)}`;
                if (usedIds.has(uniqueId)) uniqueId = `stk_${hash.slice(0, 8)}_${crypto.randomBytes(2).toString('hex')}`;
                usedIds.add(uniqueId);

                const kw = mergeBilingualKeywords(
                  resolvedLang === 'en' ? item.keywords_en : item.keywords,
                  resolvedLang === 'en' ? item.keywords : item.keywords_en,
                );
                const ts = new Date(baseMs + seq).toISOString();
                seq++;

                doc.stickers.push({
                  id: uniqueId,
                  name: finalName,
                  category: normalizeCategoryKey(item.category || '日常反应'),
                  keywords: kw,
                  hash,
                  dhash: meta?.dhash || null,
                  ext,
                  animated: Boolean(meta?.animated ?? ext === 'gif'),
                  width: Number(basicDims.width || 0),
                  height: Number(basicDims.height || 0),
                  bytes: buf.length,
                  annotated: false,
                  pendingTag: false,
                  pinned: false,
                  isStarter: true,
                  useCount: 0,
                  createdAt: ts,
                  updatedAt: ts,
                });
                if (meta?.fingerprint) {
                  fps[hash] = meta.fingerprint;
                  fpsDirty = true;
                }
              }

              this._writeIndex(doc);
              if (fpsDirty) {
                try { this.writeFingerprints(fps); } catch {}
              }
              return true;
            }
          }

          if (!fs.existsSync(starterImg)) return false;
          const buf = readFileWithRetry(starterImg);
          const ext = detectImageFormat(buf);
          if (!ext) return false;
          const hash = sha256Hex(buf);
          const mediaFile = path.join(this.mediaDir, `${hash}.${ext}`);
          if (!fs.existsSync(mediaFile)) {
            atomicWriteFileSync(mediaFile, buf);
            newlyWrittenMedia.push(mediaFile);
          }
          const now = new Date().toISOString();
          doc.stickers.push({
            id: `stk_${hash.slice(0, 12)}`,
            name: resolvedLang === 'zh' ? '快传你的图' : 'Drop Memes',
            category: '日常反应',
            keywords:
              resolvedLang === 'zh'
                ? '欢迎 新手引导 占位 示例 提示 导入 传图 个人表情库 开箱 welcome starter drop memes'
                : 'welcome starter placeholder drop memes import upload tutorial hello 欢迎 新手引导',
            hash,
            dhash: null,
            ext,
            animated: false,
            width: 256,
            height: 256,
            bytes: buf.length,
            annotated: false,
            pendingTag: false,
            pinned: false,
            isStarter: true,
            useCount: 0,
            createdAt: now,
            updatedAt: now,
          });
          this._writeIndex(doc);
          return true;
        } catch (err) {
          // Roll back any newly written media files so an interrupted/failed seed never strands empty media/
          for (const fp of newlyWrittenMedia) unlinkWithRetry(fp);
          throw err;
        }
      },
      lockOpts,
    );
  }
}
