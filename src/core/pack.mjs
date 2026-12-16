import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { zipSync, Unzip, UnzipInflate, UnzipPassThrough, strToU8, strFromU8 } from 'fflate';
import {
  MAX_IMAGE_BYTES,
  MAX_PACK_BYTES,
  MAX_PACK_COUNT,
  atomicWriteFileSync,
  detectImageFormat,
  sha256Hex,
} from './store.mjs';
import { inspectImage } from './media.mjs';
import { DEFAULT_DEDUP_THRESHOLDS, DedupIndex } from './dedup.mjs';

export const PACK_FORMAT = 'agy-stickers/1';
const SUPPORTED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp']);

function safeZipRelPath(rel) {
  const norm = String(rel || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!norm || norm.includes('..') || /^[a-zA-Z]:/.test(norm)) {
    throw new Error(`非法压缩包路径: ${rel}`);
  }
  return norm;
}

export function buildDedupIndexFromStore(
  store,
  { includePerceptual = true, thresholds = DEFAULT_DEDUP_THRESHOLDS } = {},
) {
  const existing = store.listAll();
  const fps = includePerceptual ? store.readFingerprints() : {};
  let fpsUpgraded = false;
  const idx = new DedupIndex([], thresholds);

  for (const s of existing) {
    if (!includePerceptual) {
      idx.add(null, s.hash);
      continue;
    }
    let fp = fps[s.hash];
    if (!fp && s.hash && s.ext && s.ext !== 'webp') {
      try {
        const meta = inspectImage(store.readMediaBytes(s), { includeFingerprint: true, fullGifKeyframes: false });
        if (meta.fingerprint) {
          fp = meta.fingerprint;
          fps[s.hash] = fp;
          fpsUpgraded = true;
        }
      } catch {}
    }
    if (!fp && s.dhash) {
      fp = {
        dhash: s.dhash,
        aspect: s.height > 0 ? Math.round((s.width / s.height) * 1000) : 0,
        animated: Boolean(s.animated),
        frameCount: 1,
        fullKeyframes: !s.animated,
        grids: [],
      };
    }
    idx.add(fp, s.hash, s.animated ? () => store.readMediaBytes(s) : null);
  }

  if (fpsUpgraded) {
    try {
      store.writeFingerprints(fps);
    } catch {}
  }
  return idx;
}

/**
 * Single unified 4-stage dedup + staging helper shared across folder import, ZIP import & UI upload.
 * Stage 0: O(1) SHA-256 skip BEFORE pixel decode; Stages 1-3: 128-bit dHash + 16x16 RGB + lazy 3-frame GIF check.
 */
export function stageStickerCandidate(dedup, buf, { dedupePerceptual = true, ...fields } = {}) {
  if (!detectImageFormat(buf) || buf.length > MAX_IMAGE_BYTES) {
    return { status: 'unsupported' };
  }
  const hash = sha256Hex(buf);
  if (dedup.hasExactHash(hash)) {
    return { status: 'exact_dup' };
  }
  const meta = inspectImage(buf, { includeFingerprint: true, fullGifKeyframes: false });
  if (dedupePerceptual && meta.fingerprint) {
    const check = dedup.findDuplicate(meta.fingerprint, hash, {
      getCandidateBuffer: () => buf,
      upgradeGifFp: (b) => inspectImage(b, { includeFingerprint: true, fullGifKeyframes: true }).fingerprint,
    });
    if (check.duplicate) {
      return { status: 'perceptual_dup' };
    }
  }
  dedup.add(meta.fingerprint, hash, meta.animated ? () => buf : null);
  return {
    status: 'ok',
    entry: {
      category: '日常反应',
      keywords: '',
      annotated: false,
      pendingTag: true,
      dedupeByHash: true,
      autoRename: true,
      ...fields,
      buffer: buf,
      hash,
      meta,
    },
  };
}

export function exportStickerPack(store, { outPath } = {}) {
  const stickers = store.listAll();
  if (stickers.length === 0) throw new Error('图库为空，请先添加至少一张表情');
  if (stickers.length > MAX_PACK_COUNT) throw new Error(`单个图包最多导出 ${MAX_PACK_COUNT} 张表情`);

  const files = {};
  const manifestEntries = [];
  let totalBytes = 0;

  stickers.forEach((s, idx) => {
    const bytes = store.readMediaBytes(s);
    totalBytes += bytes.length;
    if (totalBytes > MAX_PACK_BYTES - 1024 * 1024) {
      throw new Error(`图包总大小超过上限（${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB）`);
    }
    const rel = `media/${idx}.${s.ext}`;
    files[rel] = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    manifestEntries.push({
      name: s.name,
      category: s.category,
      keywords: s.keywords,
      annotated: Boolean(s.annotated),
      pendingTag: Boolean(s.pendingTag),
      file: rel,
    });
  });

  files['manifest.json'] = strToU8(
    JSON.stringify({ format: PACK_FORMAT, exportedAt: new Date().toISOString(), count: manifestEntries.length, stickers: manifestEntries }, null, 2),
  );
  const zipped = Buffer.from(zipSync(files, { level: 6 }));
  const digest = crypto.createHash('sha256').update(zipped).digest('hex').slice(0, 12);
  const targetPath = outPath ? path.resolve(outPath) : path.join(store.exportsDir, `agy-stickers-${digest}.zip`);
  atomicWriteFileSync(targetPath, zipped);
  return { path: targetPath, count: manifestEntries.length, bytes: zipped.length };
}

export function safeUnzipLimited(zipBuffer, { maxEntries = MAX_PACK_COUNT + 5, maxTotalBytes = MAX_PACK_BYTES * 2, maxEntryBytes = MAX_IMAGE_BYTES } = {}) {
  const u8 = new Uint8Array(zipBuffer.buffer, zipBuffer.byteOffset, zipBuffer.byteLength);
  const entries = {};
  let entryCount = 0;
  let declaredTotal = 0;
  let totalUncompressed = 0;

  const unzip = new Unzip((file) => {
    const rawName = String(file.name || '');
    if (rawName.endsWith('/')) return;
    safeZipRelPath(rawName);
    entryCount++;
    if (entryCount > maxEntries) {
      throw new Error(`图包条目过多（上限 ${MAX_PACK_COUNT}）`);
    }
    const perEntryLimit =
      rawName === 'manifest.json' ? Math.min(maxEntryBytes, 4 * 1024 * 1024) : maxEntryBytes;
    if (typeof file.originalSize === 'number' && file.originalSize >= 0) {
      if (file.originalSize > perEntryLimit) {
        throw new Error(`${rawName} 超过单图大小限制`);
      }
      declaredTotal += file.originalSize;
      if (declaredTotal > maxTotalBytes) {
        throw new Error('图包解压后体积超出安全限制');
      }
    }

    const chunks = [];
    let entryBytes = 0;
    file.ondata = (err, chunk, final) => {
      if (err) throw err;
      if (chunk && chunk.byteLength > 0) {
        entryBytes += chunk.byteLength;
        totalUncompressed += chunk.byteLength;
        if (entryBytes > perEntryLimit) {
          throw new Error(`${rawName} 超过单图大小限制`);
        }
        if (totalUncompressed > maxTotalBytes) {
          throw new Error('图包解压后体积超出安全限制');
        }
        chunks.push(chunk);
      }
      if (final) {
        entries[rawName] = chunks.length === 1 ? chunks[0] : new Uint8Array(Buffer.concat(chunks));
      }
    };
    file.start();
  });

  unzip.register(UnzipInflate);
  unzip.register(UnzipPassThrough);

  const SLICE = 65536;
  for (let off = 0; off < u8.length; off += SLICE) {
    const end = Math.min(u8.length, off + SLICE);
    unzip.push(u8.subarray(off, end), end >= u8.length);
  }
  return entries;
}

export function importStickerPack(store, zipBuffer, { dedupePerceptual = false } = {}) {
  if (!Buffer.isBuffer(zipBuffer) || zipBuffer.length === 0) throw new Error('图包数据为空');
  if (zipBuffer.length > MAX_PACK_BYTES) {
    throw new Error(`图包过大（上限 ${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB）`);
  }

  const entries = safeUnzipLimited(zipBuffer);
  const names = Object.keys(entries);

  const manifestKey = entries['manifest.json'] ? 'manifest.json' : null;
  const sourceItems = manifestKey
    ? (JSON.parse(strFromU8(entries[manifestKey]))?.stickers || []).map((item) => ({
        rel: safeZipRelPath(item.file),
        name: item.name,
        category: item.category || '日常反应',
        keywords: String(item.keywords || '').trim(),
        annotated: Boolean(item.annotated),
        pendingTag: item.pendingTag !== undefined ? Boolean(item.pendingTag) : !String(item.keywords || '').trim(),
      }))
    : names
        .filter((k) => SUPPORTED_EXTS.has(path.extname(k).toLowerCase()))
        .map((k) => ({
          rel: k,
          name: `待打标_${path.parse(k).name.slice(0, 18)}`,
          category: '日常反应',
          keywords: '',
          annotated: false,
          pendingTag: true,
        }));

  const dedup = buildDedupIndexFromStore(store, { includePerceptual: dedupePerceptual });
  const staged = [];
  let skippedDuplicate = 0;
  let skippedExact = 0;
  let skippedPerceptual = 0;
  let pendingTagCount = 0;
  const errors = [];

  for (const item of sourceItems) {
    try {
      const raw = entries[item.rel];
      if (!raw) throw new Error(`缺失图片文件 ${item.rel}`);
      const buf = Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength);
      if (buf.length > MAX_IMAGE_BYTES) throw new Error(`${item.rel} 超过单图大小限制`);
      const res = stageStickerCandidate(dedup, buf, {
        dedupePerceptual,
        name: item.name || path.parse(item.rel).name,
        category: item.category,
        keywords: item.keywords,
        annotated: item.annotated,
        pendingTag: item.pendingTag,
      });
      if (res.status === 'ok') {
        if (item.pendingTag) pendingTagCount++;
        staged.push(res.entry);
      } else if (res.status === 'exact_dup') {
        skippedDuplicate++;
        skippedExact++;
      } else if (res.status === 'perceptual_dup') {
        skippedDuplicate++;
        skippedPerceptual++;
      }
    } catch (err) {
      errors.push(err.message);
    }
  }

  const batchRes = store.addStickersBatch(staged);
  skippedDuplicate += batchRes.duplicates.length;
  errors.push(...batchRes.errors);
  return {
    added: batchRes.added.length,
    skippedDuplicate,
    skippedExact,
    skippedPerceptual,
    pendingTag: pendingTagCount,
    total: sourceItems.length,
    errors,
  };
}

function walkImages(dir, recursive = true, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (recursive) walkImages(full, true, out);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTS.has(ext) || ext === '') out.push(full);
    }
  }
  return out;
}

export function importLocalFolder(
  store,
  folderPath,
  { recursive = true, dedupePerceptual = true, limit = 300 } = {},
) {
  const absDir = path.resolve(folderPath);
  if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
    throw new Error(`找不到文件夹: ${absDir}`);
  }
  const files = walkImages(absDir, recursive);
  const dedup = buildDedupIndexFromStore(store, { includePerceptual: dedupePerceptual });

  let scanned = 0;
  let skippedDuplicate = 0;
  let skippedExact = 0;
  let skippedPerceptual = 0;
  let skippedUnsupported = 0;
  const staged = [];
  const errors = [];

  for (const file of files) {
    if (staged.length >= limit) break;
    scanned++;
    try {
      const st = fs.statSync(file);
      if (st.size === 0 || st.size > MAX_IMAGE_BYTES) {
        skippedUnsupported++;
        continue;
      }
      const buf = fs.readFileSync(file);
      const base = path.parse(file).name.replace(/^[0-9a-f]{16,}$/i, '').trim();
      const res = stageStickerCandidate(dedup, buf, {
        dedupePerceptual,
        name: base ? base.slice(0, 20) : `待打标_${staged.length + 1}`,
      });
      if (res.status === 'ok') staged.push(res.entry);
      else if (res.status === 'exact_dup') {
        skippedDuplicate++;
        skippedExact++;
      } else if (res.status === 'perceptual_dup') {
        skippedDuplicate++;
        skippedPerceptual++;
      } else {
        skippedUnsupported++;
      }
    } catch (err) {
      errors.push(`${path.basename(file)}: ${err.message}`);
    }
  }

  const batchRes = store.addStickersBatch(staged);
  skippedDuplicate += batchRes.duplicates.length;
  errors.push(...batchRes.errors);
  return {
    folder: absDir,
    scanned,
    added: batchRes.added.length,
    skippedDuplicate,
    skippedExact,
    skippedPerceptual,
    skippedUnsupported,
    pendingTagTotal: store.stats().pendingTag,
    errors: errors.slice(0, 20),
  };
}
