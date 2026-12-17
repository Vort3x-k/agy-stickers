import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeCategoryKey, normalizeLang } from './i18n.mjs';

export const SCHEMA_VERSION = 1;
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MiB per sticker
export const MAX_PACK_BYTES = 64 * 1024 * 1024; // 64 MiB per ZIP pack
export const MAX_PACK_COUNT = 512;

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
  // PNG
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return 'png';
  }
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'jpg';
  }
  // GIF87a / GIF89a
  if (
    buf[0] === 0x47 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) &&
    buf[5] === 0x61
  ) {
    return 'gif';
  }
  // RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return 'webp';
  }
  return null;
}

export function mimeForExt(ext) {
  switch (ext) {
    case 'png':
      return 'image/png';
    case 'jpg':
      return 'image/jpeg';
    case 'gif':
      return 'image/gif';
    case 'webp':
      return 'image/webp';
    default:
      return 'application/octet-stream';
  }
}

export function sanitizeName(raw) {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/^:+|:+$/g, '')
    .replace(/[\r\n\t\0<>:"/\\|?*]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) {
    throw new Error('Sticker name cannot be empty');
  }
  if (cleaned.length > 32) {
    return cleaned.slice(0, 32).trim();
  }
  return cleaned;
}

export function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function sleepSync(ms) {
  const sab = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(sab), 0, 0, ms);
}

export function atomicWriteFileSync(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2, 8)}.tmp`;
  fs.writeFileSync(tmpPath, data);
  let lastErr = null;
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      fs.renameSync(tmpPath, filePath);
      lastErr = null;
      break;
    } catch (err) {
      lastErr = err;
      if (err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES')) {
        sleepSync(35 * (attempt + 1));
        continue;
      }
      break;
    }
  }
  if (lastErr) {
    try {
      fs.unlinkSync(tmpPath);
    } catch {}
    throw lastErr;
  }
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === 'EPERM';
  }
}

export function withFileLockSync(lockPath, fn, { timeoutMs = 8000 } = {}) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const token = `${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  let fd = null;
  const deadline = Date.now() + timeoutMs;
  while (fd === null) {
    try {
      fd = fs.openSync(lockPath, 'wx');
      fs.writeSync(fd, `${process.pid}\n${Date.now()}\n${token}\n`);
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      try {
        const st = fs.statSync(lockPath);
        const ageMs = Date.now() - st.mtimeMs;
        let ownerPid = 0;
        try {
          const firstLine = fs.readFileSync(lockPath, 'utf8').split(/\r?\n/, 1)[0];
          ownerPid = Number.parseInt(firstLine, 10);
        } catch {}
        const ownerDead = Number.isInteger(ownerPid) && ownerPid > 0 && !isPidAlive(ownerPid);
        const staleDeadLock = ownerDead && ageMs > 250;
        const staleCorruptLock = (!Number.isInteger(ownerPid) || ownerPid <= 0) && ageMs > 15000;
        const staleHardCeiling = ageMs > 120000;
        if (staleDeadLock || staleCorruptLock || staleHardCeiling) {
          fs.unlinkSync(lockPath);
          continue;
        }
      } catch {}
      if (Date.now() > deadline) {
        throw new Error('图库锁超时，请稍后重试');
      }
      sleepSync(25);
    }
  }
  try {
    return fn();
  } finally {
    try {
      fs.closeSync(fd);
    } catch {}
    try {
      const content = fs.readFileSync(lockPath, 'utf8');
      if (content.includes(token)) {
        fs.unlinkSync(lockPath);
      }
    } catch {}
  }
}

export class StickerStore {
  constructor(dataDir) {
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
    this._ensureDirs();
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
      prefs: { surface: 'auto', density: 'cozy', clickMode: 'attach', lang: 'auto' },
      stickers: [],
    };
  }

  getPrefs() {
    const doc = this.readIndex();
    return {
      surface: 'auto',
      density: 'cozy',
      clickMode: 'attach',
      lang: 'auto',
      ...(doc.prefs || {}),
    };
  }

  savePrefs(partial = {}) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const next = {
        surface: 'auto',
        density: 'cozy',
        clickMode: 'attach',
        lang: 'auto',
        ...(doc.prefs || {}),
        ...partial,
      };
      if (partial.lang !== undefined) {
        next.lang = normalizeLang(partial.lang);
      }
      doc.prefs = next;
      this._writeIndex(doc);
      return doc.prefs;
    });
  }

  _rebuildCache(doc, mtimeMs = -1, size = -1) {
    const byId = new Map();
    const byName = new Map();
    const byHash = new Map();
    const categories = {};
    let animated = 0;
    let annotated = 0;
    let pendingTag = 0;
    let pinned = 0;

    for (const s of doc.stickers) {
      byId.set(s.id, s);
      byName.set(s.name, s);
      if (s.hash && !byHash.has(s.hash)) byHash.set(s.hash, s);
      categories[s.category] = (categories[s.category] || 0) + 1;
      if (s.animated) animated++;
      if (s.annotated) annotated++;
      if (s.pendingTag) pendingTag++;
      if (s.pinned) pinned++;
    }

    this._cache = {
      checkedAt: Date.now(),
      mtimeMs,
      size,
      doc,
      byId,
      byName,
      byHash,
      stats: {
        total: doc.stickers.length,
        animated,
        annotated,
        pendingTag,
        pinned,
        categories,
      },
    };
    return this._cache;
  }

  _loadCache(forceFresh = false) {
    const now = Date.now();
    if (!forceFresh && this._cache && now - this._cache.checkedAt < 100) {
      return this._cache;
    }
    let st;
    try {
      st = fs.statSync(this.indexPath);
    } catch {
      return this._rebuildCache(this._emptyIndex(), -1, -1);
    }
    if (!forceFresh && this._cache && this._cache.mtimeMs === st.mtimeMs && this._cache.size === st.size) {
      this._cache.checkedAt = now;
      return this._cache;
    }
    try {
      const raw = fs.readFileSync(this.indexPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.stickers)) {
        return this._rebuildCache(this._emptyIndex(), st.mtimeMs, st.size);
      }
      return this._rebuildCache(parsed, st.mtimeMs, st.size);
    } catch {
      return this._rebuildCache(this._emptyIndex(), st.mtimeMs, st.size);
    }
  }

  readIndex({ fresh = false } = {}) {
    return this._loadCache(fresh).doc;
  }

  _writeIndex(doc) {
    doc.schemaVersion = SCHEMA_VERSION;
    doc.updatedAt = new Date().toISOString();
    const json = JSON.stringify(doc, null, 2);
    atomicWriteFileSync(this.indexPath, json);
    let mtimeMs = Date.now();
    let size = Buffer.byteLength(json, 'utf8');
    try {
      const st = fs.statSync(this.indexPath);
      mtimeMs = st.mtimeMs;
      size = st.size;
    } catch {}
    this._rebuildCache(doc, mtimeMs, size);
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
    atomicWriteFileSync(this.fingerprintsPath, JSON.stringify(map));
  }

  mediaPathFor(sticker) {
    return path.join(this.mediaDir, `${sticker.hash}.${sticker.ext}`);
  }

  mediaUriFor(sticker) {
    return pathToFileURL(this.mediaPathFor(sticker)).href;
  }

  formatReply(sticker) {
    const uri = this.mediaUriFor(sticker);
    return `![](${uri})`;
  }

  listAll() {
    return this._loadCache().doc.stickers;
  }

  getById(id) {
    return this._loadCache().byId.get(id) || null;
  }

  getByName(name) {
    const clean = String(name ?? '').trim().replace(/^:+|:+$/g, '');
    return this._loadCache().byName.get(clean) || null;
  }

  getByHash(hash) {
    return this._loadCache().byHash.get(hash) || null;
  }

  readMediaBytes(sticker) {
    const fp = this.mediaPathFor(sticker);
    if (!fs.existsSync(fp)) {
      throw new Error(`找不到本地媒体文件: ${sticker.name}`);
    }
    return fs.readFileSync(fp);
  }

  readMediaDataUrl(sticker) {
    const key = `${sticker.hash}.${sticker.ext}`;
    const hit = this._mediaLru.get(key);
    if (hit) {
      // Refresh LRU order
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
        const oldestKey = this._mediaLru.keys().next().value;
        const oldestVal = this._mediaLru.get(oldestKey);
        this._mediaLru.delete(oldestKey);
        this._mediaLruBytes -= oldestVal ? oldestVal.length : 0;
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
      ext: sticker.ext,
      animated: Boolean(sticker.animated),
      width: sticker.width || 0,
      height: sticker.height || 0,
      annotated: Boolean(sticker.annotated),
      pendingTag: Boolean(sticker.pendingTag),
      pinned: Boolean(sticker.pinned),
      useCount: Number(sticker.useCount || 0),
      token: `:${sticker.name}:`,
      original: uri,
      reply: this.formatReply(sticker),
    };
  }

  _allocateUniqueName(stickers, baseName, excludeId = null) {
    const existing = new Set(
      stickers.filter((s) => s.id !== excludeId).map((s) => s.name.toLowerCase()),
    );
    let candidate = sanitizeName(baseName);
    if (!existing.has(candidate.toLowerCase())) return candidate;
    for (let i = 2; i < 10000; i++) {
      const suffix = `_${i}`;
      const trimmed = candidate.slice(0, Math.max(1, 32 - suffix.length)) + suffix;
      if (!existing.has(trimmed.toLowerCase())) return trimmed;
    }
    return `stk_${crypto.randomBytes(4).toString('hex')}`;
  }

  addSticker(options) {
    const res = this.addStickersBatch([
      {
        autoRename: false,
        dedupeByHash: true,
        ...options,
      },
    ]);
    if (res.errors.length > 0) {
      throw new Error(res.errors[0]);
    }
    if (res.added.length > 0) {
      return { added: true, duplicate: false, sticker: res.added[0] };
    }
    return { added: false, duplicate: true, sticker: res.duplicates[0] };
  }

  /**
   * Single-transaction batch insert (also backs single addSticker):
   * 1 lock, 1 library.json write, 1 fingerprints.json write.
   * Eliminates O(N^2) JSON rewrite & file-lock churn during folder / ZIP / UI bulk imports.
   */
  addStickersBatch(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return { added: [], duplicates: [], errors: [] };
    }
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const existingByName = new Map();
      const existingIds = new Set();
      const existingByHash = new Map();
      for (const s of doc.stickers) {
        existingByName.set(s.name.toLowerCase(), s);
        existingIds.add(s.id);
        if (s.hash && !existingByHash.has(s.hash)) existingByHash.set(s.hash, s);
      }

      const fps = this.readFingerprints();
      let fpsDirty = false;
      const added = [];
      const duplicates = [];
      const errors = [];
      const now = new Date().toISOString();

      for (const item of items) {
        try {
          const {
            name,
            category = '日常反应',
            keywords = '',
            buffer,
            meta = {},
            annotated = false,
            pendingTag = false,
            dedupeByHash = true,
            autoRename = true,
          } = item;

          if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
            throw new Error('Image buffer is empty');
          }
          if (buffer.length > MAX_IMAGE_BYTES) {
            throw new Error(`Sticker exceeds maximum size of ${Math.round(MAX_IMAGE_BYTES / 1024 / 1024)} MiB`);
          }
          const ext = meta.ext || detectImageFormat(buffer);
          if (!ext) throw new Error('Only PNG, JPEG, GIF, and WebP images are supported');

          const hash = item.hash || sha256Hex(buffer);
          if (dedupeByHash && existingByHash.has(hash)) {
            duplicates.push(existingByHash.get(hash));
            continue;
          }

          let finalName = sanitizeName(name || (autoRename ? `sticker_${hash.slice(0, 6)}` : ''));
          const sameName = existingByName.get(finalName.toLowerCase());
          if (sameName) {
            if (!autoRename) {
              if (sameName.hash === hash) {
                duplicates.push(sameName);
                continue;
              }
              throw new Error(`Sticker name "${finalName}" already exists`);
            }
            let allocated = null;
            for (let i = 2; i < 10000; i++) {
              const suffix = `_${i}`;
              const cand = finalName.slice(0, Math.max(1, 32 - suffix.length)) + suffix;
              if (!existingByName.has(cand.toLowerCase())) {
                allocated = cand;
                break;
              }
            }
            finalName = allocated || `stk_${crypto.randomBytes(4).toString('hex')}`;
          }

          const mediaFile = path.join(this.mediaDir, `${hash}.${ext}`);
          if (!fs.existsSync(mediaFile)) {
            atomicWriteFileSync(mediaFile, buffer);
          }

          let uniqueId = `stk_${hash.slice(0, 12)}`;
          if (existingIds.has(uniqueId)) {
            uniqueId = `stk_${hash.slice(0, 8)}_${crypto.randomBytes(2).toString('hex')}`;
          }

          const record = {
            id: uniqueId,
            name: finalName,
            category: normalizeCategoryKey(category || '日常反应'),
            keywords: String(keywords || '').trim().slice(0, 500),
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
            useCount: 0,
            createdAt: now,
            updatedAt: now,
          };

          doc.stickers.push(record);
          existingByName.set(finalName.toLowerCase(), record);
          existingIds.add(uniqueId);
          existingByHash.set(hash, record);
          added.push(record);

          if (meta.fingerprint) {
            fps[hash] = meta.fingerprint;
            fpsDirty = true;
          }
        } catch (err) {
          errors.push(err.message);
        }
      }

      if (added.length > 0) {
        this._writeIndex(doc);
      }
      if (fpsDirty) {
        this.writeFingerprints(fps);
      }
      return { added, duplicates, errors };
    });
  }

  updateSticker(identifier, { newName, category, keywords, annotated = true, pendingTag } = {}) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = String(identifier ?? '').trim().replace(/^:+|:+$/g, '');
      const idx = doc.stickers.findIndex((s) => s.id === key || s.name === key);
      if (idx === -1) {
        throw new Error(`Sticker not found: "${key}"`);
      }
      const cur = doc.stickers[idx];
      const oldName = cur.name;

      let targetName = cur.name;
      if (newName !== undefined && String(newName).trim()) {
        targetName = sanitizeName(newName);
        if (targetName.toLowerCase() !== cur.name.toLowerCase()) {
          const conflict = doc.stickers.find(
            (s) => s.id !== cur.id && s.name.toLowerCase() === targetName.toLowerCase(),
          );
          if (conflict) {
            throw new Error(`Sticker name "${targetName}" already exists`);
          }
        }
      }

      const targetCat =
        category !== undefined
          ? normalizeCategoryKey(category)
          : cur.category;
      const targetKw =
        keywords !== undefined ? String(keywords).trim().slice(0, 500) : cur.keywords;

      cur.name = targetName;
      cur.category = targetCat;
      cur.keywords = targetKw;
      if (annotated !== undefined) cur.annotated = Boolean(annotated);
      if (pendingTag !== undefined) cur.pendingTag = Boolean(pendingTag);
      else if (targetKw.length > 0) cur.pendingTag = false;
      cur.updatedAt = new Date().toISOString();

      this._writeIndex(doc);
      return { oldName, sticker: cur };
    });
  }

  applyBatchTags(items, { markAnnotated = false } = {}) {
    if (!Array.isArray(items) || items.length === 0) {
      return { updated: 0, errors: [] };
    }
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      let updated = 0;
      const errors = [];
      for (const item of items) {
        const key = String(item?.id || item?.name || '').trim().replace(/^:+|:+$/g, '');
        const rec = doc.stickers.find((s) => s.id === key || s.name === key);
        if (!rec) {
          errors.push(`Sticker not found: ${key}`);
          continue;
        }
        try {
          if (item.name && String(item.name).trim()) {
            rec.name = this._allocateUniqueName(doc.stickers, item.name, rec.id);
          }
          if (item.category && String(item.category).trim()) {
            rec.category = normalizeCategoryKey(item.category);
          }
          if (item.keywords !== undefined) {
            rec.keywords = String(item.keywords).trim().slice(0, 500);
          }
          rec.pendingTag = false;
          if (markAnnotated) rec.annotated = true;
          rec.updatedAt = new Date().toISOString();
          updated++;
        } catch (err) {
          errors.push(`${key}: ${err.message}`);
        }
      }
      if (updated > 0) {
        this._writeIndex(doc);
      }
      return { updated, errors };
    });
  }

  togglePin(identifier) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = String(identifier ?? '').trim().replace(/^:+|:+$/g, '');
      const rec = doc.stickers.find((s) => s.id === key || s.name === key);
      if (!rec) throw new Error(`未找到表情「${key}」`);
      rec.pinned = !rec.pinned;
      rec.updatedAt = new Date().toISOString();
      this._writeIndex(doc);
      return rec;
    });
  }

  recordUsage(identifier, { defer = false } = {}) {
    const key = String(identifier ?? '').trim().replace(/^:+|:+$/g, '');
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
      const rec = doc.stickers.find((s) => s.id === key || s.name === key);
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

  deleteSticker(identifier) {
    return withFileLockSync(this.lockPath, () => {
      const doc = this.readIndex({ fresh: true });
      const key = String(identifier ?? '').trim().replace(/^:+|:+$/g, '');
      const idx = doc.stickers.findIndex((s) => s.id === key || s.name === key);
      if (idx === -1) {
        throw new Error(`未找到表情「${key}」`);
      }
      const [removed] = doc.stickers.splice(idx, 1);
      this._writeIndex(doc);

      const stillUsed = doc.stickers.some((s) => s.hash === removed.hash && s.ext === removed.ext);
      if (!stillUsed) {
        this._mediaLru.delete(`${removed.hash}.${removed.ext}`);
        try {
          fs.unlinkSync(this.mediaPathFor(removed));
        } catch {}
        try {
          const fps = this.readFingerprints();
          if (fps[removed.hash]) {
            delete fps[removed.hash];
            this.writeFingerprints(fps);
          }
        } catch {}
      }
      return removed;
    });
  }

  stats() {
    const s = this._loadCache().stats;
    return { ...s, categories: { ...s.categories } };
  }

  /**
   * Seeds the friendly 1-sticker starter placeholder ONCE for brand-new installs where
   * library.json does not yet exist. Never touches existing libraries and never resurrects
   * once deleted by the user.
   */
  ensureStarterSeeded(pluginRoot) {
    if (!pluginRoot || fs.existsSync(this.indexPath)) return false;
    const starterImg = path.join(pluginRoot, 'assets', 'starter', 'welcome_sticker.png');
    if (!fs.existsSync(starterImg)) return false;
    return withFileLockSync(this.lockPath, () => {
      if (fs.existsSync(this.indexPath)) return false;
      const buf = fs.readFileSync(starterImg);
      const ext = detectImageFormat(buf);
      if (!ext) return false;
      const hash = sha256Hex(buf);
      const mediaFile = path.join(this.mediaDir, `${hash}.${ext}`);
      if (!fs.existsSync(mediaFile)) {
        atomicWriteFileSync(mediaFile, buf);
      }
      const now = new Date().toISOString();
      const doc = this._emptyIndex();
      doc.seededStarter = true;
      doc.stickers.push({
        id: `stk_${hash.slice(0, 12)}`,
        name: '快传你的图',
        category: '日常反应',
        keywords: '欢迎 新手引导 占位 示例 提示 导入 传图 个人表情库 开箱 welcome starter',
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
    });
  }
}
