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
  sanitizeLore,
  sha256Hex,
  withFileLockSync,
} from './store.mjs';
import { isValidAiPolicy, normalizeAiPolicy } from './usage.mjs';
import { inspectImage } from './media.mjs';
import { DEFAULT_DEDUP_THRESHOLDS, DedupIndex } from './dedup.mjs';

export const PACK_FORMAT = 'agy-stickers/1';
const SUPPORTED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp']);

function safeZipRelPath(rel) {
  const norm = String(rel || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!norm || norm.includes('..') || /^[a-zA-Z]:/.test(norm)) {
    throw new Error(`Invalid archive path: ${rel}`);
  }
  return norm;
}

function isZipJunkEntry(normPath) {
  const segs = String(normPath || '').split('/').filter(Boolean);
  if (segs.length === 0) return true;
  if (segs.some((seg) => seg === '__MACOSX' || seg.startsWith('.'))) return true;
  const base = segs[segs.length - 1].toLowerCase();
  return base === 'thumbs.db' || base === 'ehthumbs.db' || base === 'desktop.ini';
}

function resolveRealWithMissingTail(targetPath) {
  const abs = path.resolve(String(targetPath || ''));
  const tail = [];
  let cur = abs;
  while (true) {
    try {
      const real = fs.realpathSync(cur);
      return tail.length > 0 ? path.join(real, ...tail.reverse()) : real;
    } catch {
      const parent = path.dirname(cur);
      if (parent === cur) return abs;
      tail.push(path.basename(cur));
      cur = parent;
    }
  }
}

function normalizePathForCompare(p) {
  const abs = path.resolve(String(p || ''));
  return process.platform === 'win32' || process.platform === 'darwin' ? abs.toLowerCase() : abs;
}

function isSameOrInsideDir(childPath, parentDir) {
  const child = normalizePathForCompare(childPath);
  const parent = normalizePathForCompare(parentDir);
  if (child === parent) return true;
  const sep = path.sep;
  const prefix = parent.endsWith(sep) ? parent : parent + sep;
  return child.startsWith(prefix);
}

const PROTECTED_CORE_FILES = new Set([
  'library.json',
  'usage-state.json',
  'fingerprints.json',
  'desktop-state.json',
  '.library.lock',
  '.usage.lock',
  '.sidecar-lease.json',
]);

function validateExportOutPath(store, outPath) {
  const raw = String(outPath ?? '').trim();
  if (!raw) throw new Error('Export pack path cannot be empty');
  const targetPath = path.resolve(raw);
  const realTarget = resolveRealWithMissingTail(targetPath);
  const dataDirReal = resolveRealWithMissingTail(store.dataDir);
  const mediaDirReal = resolveRealWithMissingTail(store.mediaDir);
  const batchesDirReal = resolveRealWithMissingTail(store.batchesDir);

  if (isSameOrInsideDir(realTarget, mediaDirReal) || isSameOrInsideDir(realTarget, batchesDirReal)) {
    throw new Error(`Refusing to export pack inside protected library media/batches directory: ${targetPath}`);
  }
  if (
    normalizePathForCompare(path.dirname(realTarget)) === normalizePathForCompare(dataDirReal) &&
    PROTECTED_CORE_FILES.has(path.basename(realTarget).toLowerCase())
  ) {
    throw new Error(`Refusing to overwrite protected library core file: ${targetPath}`);
  }
  if (path.extname(targetPath).toLowerCase() !== '.zip') {
    throw new Error(`Export pack path must have a .zip extension: ${targetPath}`);
  }
  let exists = false;
  try {
    fs.lstatSync(targetPath);
    exists = true;
  } catch (err) {
    if (err?.code !== 'ENOENT') throw err;
  }
  if (exists) {
    throw new Error(`Refusing to overwrite existing file: ${targetPath}`);
  }
  return targetPath;
}

function writeExclusiveFileSync(filePath, buf) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  let fd = null;
  try {
    fd = fs.openSync(filePath, 'wx');
  } catch (err) {
    if (err?.code === 'EEXIST') throw new Error(`Refusing to overwrite existing file: ${filePath}`);
    throw err;
  }
  try {
    let offset = 0;
    while (offset < buf.length) {
      const written = fs.writeSync(fd, buf, offset, buf.length - offset);
      if (written <= 0) throw new Error('Failed to write complete export archive');
      offset += written;
    }
  } catch (err) {
    try { fs.closeSync(fd); } catch {}
    fd = null;
    try { fs.unlinkSync(filePath); } catch {}
    throw err;
  } finally {
    if (fd !== null) {
      try { fs.closeSync(fd); } catch {}
    }
  }
}

export function buildDedupIndexFromStore(
  store,
  { includePerceptual = true, thresholds = DEFAULT_DEDUP_THRESHOLDS } = {},
) {
  const existing = store.listAll({ fresh: true });
  const fps = includePerceptual ? store.readFingerprints() : {};
  const newlyComputedFps = {};
  let fpsUpgraded = false;
  const idx = new DedupIndex([], thresholds);

  for (const s of existing) {
    if (!store.hasLiveMedia(s)) continue;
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
          newlyComputedFps[s.hash] = fp;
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
      withFileLockSync(store.lockPath, () => {
        const liveHashes = new Set(store.listAll({ fresh: true }).map((s) => s.hash).filter(Boolean));
        const freshFps = store.readFingerprints();
        let changed = false;
        for (const [h, fp] of Object.entries(newlyComputedFps)) {
          if (liveHashes.has(h) && !freshFps[h]) {
            freshFps[h] = fp;
            changed = true;
          }
        }
        if (changed) store.writeFingerprints(freshFps);
      });
    } catch {}
  }
  return idx;
}

/**
 * Unified 4-stage dedup + staging helper shared across folder import, ZIP import & UI upload.
 */
export function stageStickerCandidate(dedup, buf, { dedupePerceptual = true, ...fields } = {}) {
  const ext = detectImageFormat(buf);
  if (!ext || buf.length > MAX_IMAGE_BYTES) return { status: 'unsupported' };
  const hash = sha256Hex(buf);
  if (dedup.hasExactHash(hash)) return { status: 'exact_dup', hash };
  const meta = inspectImage(buf, { includeFingerprint: true, fullGifKeyframes: false });
  if (!meta.width || !meta.height) return { status: 'unsupported' };
  if (dedupePerceptual && meta.fingerprint) {
    const check = dedup.findDuplicate(meta.fingerprint, hash, {
      getCandidateBuffer: () => buf,
      upgradeGifFp: (b) => inspectImage(b, { includeFingerprint: true, fullGifKeyframes: true }).fingerprint,
    });
    if (check.duplicate) return { status: 'perceptual_dup' };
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

function recordStagedResult(res, counts, staged, countPending = false) {
  if (res.status === 'ok') {
    if (countPending && res.entry.pendingTag) counts.pendingTag++;
    staged.push(res.entry);
  } else if (res.status === 'exact_dup') {
    counts.skippedDuplicate++;
    counts.skippedExact++;
  } else if (res.status === 'perceptual_dup') {
    counts.skippedDuplicate++;
    counts.skippedPerceptual++;
  } else {
    counts.skippedUnsupported++;
  }
}

export function exportStickerPack(store, { outPath } = {}) {
  const customTarget = outPath !== undefined && outPath !== null && String(outPath).trim() !== ''
    ? validateExportOutPath(store, outPath)
    : null;
  const stickers = store.listAll();
  if (stickers.length === 0) throw new Error('Library is empty; add at least one sticker first');
  if (stickers.length > MAX_PACK_COUNT) throw new Error(`A pack can contain at most ${MAX_PACK_COUNT} stickers`);

  const files = {};
  const manifestEntries = [];
  let totalBytes = 0;

  stickers.forEach((s, idx) => {
    const bytes = store.readMediaBytes(s);
    totalBytes += bytes.length;
    if (totalBytes > MAX_PACK_BYTES - 1024 * 1024) {
      throw new Error(`Pack size exceeds limit (${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB)`);
    }
    const rel = `media/${idx}.${s.ext}`;
    files[rel] = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const policy = normalizeAiPolicy(s.aiPolicy);
    manifestEntries.push({
      name: s.name,
      category: s.category,
      keywords: s.keywords,
      ...(s.lore ? { lore: s.lore } : {}),
      ...(policy !== 'normal' ? { aiPolicy: policy } : {}),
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
  if (customTarget) {
    writeExclusiveFileSync(customTarget, zipped);
    return { path: customTarget, count: manifestEntries.length, bytes: zipped.length };
  }
  const targetPath = path.join(store.exportsDir, `agy-stickers-${digest}.zip`);
  atomicWriteFileSync(targetPath, zipped);
  return { path: targetPath, count: manifestEntries.length, bytes: zipped.length };
}

export function safeUnzipLimited(
  zipBuffer,
  {
    maxEntries = MAX_PACK_COUNT + 5,
    maxTotalBytes = MAX_PACK_BYTES * 2,
    maxEntryBytes = MAX_IMAGE_BYTES,
    maxRawEntries = Math.max(maxEntries * 8, 4096),
  } = {},
) {
  const u8 = new Uint8Array(zipBuffer.buffer, zipBuffer.byteOffset, zipBuffer.byteLength);
  const entries = Object.create(null);
  let entryCount = 0;
  let rawEntryCount = 0;
  let declaredTotal = 0;
  let totalUncompressed = 0;

  const unzip = new Unzip((file) => {
    if (++rawEntryCount > maxRawEntries) throw new Error(`Too many entries in pack (limit ${MAX_PACK_COUNT})`);
    const rawName = String(file.name || '');
    if (rawName.endsWith('/')) return;
    const normName = safeZipRelPath(rawName);
    const isJunk = isZipJunkEntry(normName);
    if (!isJunk && ++entryCount > maxEntries) throw new Error(`Too many entries in pack (limit ${MAX_PACK_COUNT})`);
    const isManifest = normName === 'manifest.json' || normName.endsWith('/manifest.json');
    const perEntryLimit = isManifest ? Math.min(maxEntryBytes, 4 * 1024 * 1024) : maxEntryBytes;
    if (typeof file.originalSize === 'number' && file.originalSize >= 0) {
      if (file.originalSize > perEntryLimit) throw new Error(`${normName} exceeds per-image size limit`);
      declaredTotal += file.originalSize;
      if (declaredTotal > maxTotalBytes) throw new Error('Uncompressed pack size exceeds safety limit');
    }

    const chunks = isJunk ? null : [];
    let entryBytes = 0;
    file.ondata = (err, chunk, final) => {
      if (err) throw err;
      if (chunk && chunk.byteLength > 0) {
        entryBytes += chunk.byteLength;
        totalUncompressed += chunk.byteLength;
        if (entryBytes > perEntryLimit) throw new Error(`${normName} exceeds per-image size limit`);
        if (totalUncompressed > maxTotalBytes) throw new Error('Uncompressed pack size exceeds safety limit');
        if (chunks) chunks.push(chunk);
      }
      if (final && chunks) entries[normName] = chunks.length === 1 ? chunks[0] : new Uint8Array(Buffer.concat(chunks));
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

function readPackManifest(entries) {
  if (Object.hasOwn(entries, 'manifest.json')) {
    return { prefix: '', parsed: JSON.parse(strFromU8(entries['manifest.json'])) };
  }

  // Re-zipping an extracted folder adds a common prefix. Keep mixed archives and
  // unrelated manifests on the plain-image import path.
  const paths = Object.keys(entries);
  const manifests = paths.filter((p) => p.endsWith('/manifest.json'));
  if (manifests.length !== 1) return null;
  const [manifestPath] = manifests;
  const prefix = path.posix.dirname(manifestPath) + '/';
  if (!paths.every((p) => p.startsWith(prefix))) return null;

  let parsed;
  try {
    parsed = JSON.parse(strFromU8(entries[manifestPath]));
  } catch {
    return null;
  }
  return parsed?.format === PACK_FORMAT ? { prefix, parsed } : null;
}

export function importStickerPack(store, zipBuffer, { dedupePerceptual = false } = {}) {
  if (!Buffer.isBuffer(zipBuffer) || zipBuffer.length === 0) throw new Error('Pack archive is empty');
  if (zipBuffer.length > MAX_PACK_BYTES) {
    throw new Error(`Pack archive is too large (limit ${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB)`);
  }

  const entries = safeUnzipLimited(zipBuffer);
  const cleanField = (v) => String(v || '').replace(/[\x00-\x1f\x7f]+/g, ' ').trim();
  const errors = [];
  let sourceItems = [];
  const manifest = readPackManifest(entries);
  if (manifest) {
    const { prefix, parsed } = manifest;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.stickers)) {
      throw new Error('Invalid pack manifest: stickers must be an array');
    }
    if (parsed.stickers.length > MAX_PACK_COUNT) {
      throw new Error(`Pack manifest exceeds limit (${MAX_PACK_COUNT} stickers)`);
    }
    for (const item of parsed.stickers) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        errors.push('Skipped invalid non-object manifest entry');
        continue;
      }
      sourceItems.push({
        rel: prefix + safeZipRelPath(item.file),
        name: cleanField(item.name),
        category: cleanField(item.category) || '日常反应',
        keywords: cleanField(item.keywords),
        lore: sanitizeLore(item.lore),
        aiPolicy: item.aiPolicy !== undefined && isValidAiPolicy(item.aiPolicy) ? normalizeAiPolicy(item.aiPolicy) : undefined,
        annotated: Boolean(item.annotated),
        pendingTag: item.pendingTag !== undefined ? Boolean(item.pendingTag) : !cleanField(item.keywords),
      });
    }
  } else {
    sourceItems = Object.keys(entries)
      .filter((k) => SUPPORTED_EXTS.has(path.extname(k).toLowerCase()))
      .map((k) => ({
        rel: k,
        name: `untagged_${path.parse(k).name.slice(0, 18)}`,
        category: '日常反应',
        keywords: '',
        annotated: false,
        pendingTag: true,
      }));
  }

  const dedup = buildDedupIndexFromStore(store, { includePerceptual: dedupePerceptual });
  const staged = [];
  const counts = { skippedDuplicate: 0, skippedExact: 0, skippedPerceptual: 0, skippedUnsupported: 0, pendingTag: 0 };

  for (const item of sourceItems) {
    try {
      const raw = Object.hasOwn(entries, item.rel) ? entries[item.rel] : null;
      if (!raw) throw new Error(`Missing image file ${item.rel}`);
      const buf = Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength);
      if (buf.length > MAX_IMAGE_BYTES) throw new Error(`${item.rel} exceeds per-image size limit`);
      const res = stageStickerCandidate(dedup, buf, {
        dedupePerceptual,
        name: item.name || path.parse(item.rel).name,
        category: item.category,
        keywords: item.keywords,
        ...(item.lore ? { lore: item.lore } : {}),
        ...(item.aiPolicy ? { aiPolicy: item.aiPolicy } : {}),
        annotated: item.annotated,
        pendingTag: item.pendingTag,
      });
      recordStagedResult(res, counts, staged, true);
      if (res.status === 'unsupported') {
        errors.push(`${item.rel}: unsupported or corrupted image`);
      }
    } catch (err) {
      errors.push(err.message);
    }
  }

  const batchRes = store.addStickersBatch(staged);
  counts.skippedDuplicate += batchRes.duplicates.length;
  errors.push(...batchRes.errors);
  return {
    added: batchRes.added.length,
    ...(batchRes.repaired > 0 ? { repaired: batchRes.repaired } : {}),
    skippedDuplicate: counts.skippedDuplicate,
    skippedExact: counts.skippedExact,
    skippedPerceptual: counts.skippedPerceptual,
    skippedUnsupported: counts.skippedUnsupported,
    pendingTag: counts.pendingTag,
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
    throw new Error(`Folder not found: ${absDir}`);
  }
  const files = walkImages(absDir, recursive);
  const dedup = buildDedupIndexFromStore(store, { includePerceptual: dedupePerceptual });

  let scanned = 0;
  const counts = { skippedDuplicate: 0, skippedExact: 0, skippedPerceptual: 0, skippedUnsupported: 0, pendingTag: 0 };
  const staged = [];
  const errors = [];

  for (const file of files) {
    if (staged.length >= limit) break;
    scanned++;
    try {
      const st = fs.statSync(file);
      if (st.size === 0 || st.size > MAX_IMAGE_BYTES) {
        counts.skippedUnsupported++;
        continue;
      }
      const buf = fs.readFileSync(file);
      const base = path.parse(file).name.replace(/^[0-9a-f]{16,}$/i, '').trim();
      const res = stageStickerCandidate(dedup, buf, {
        dedupePerceptual,
        name: base ? base.slice(0, 20) : `untagged_${staged.length + 1}`,
      });
      recordStagedResult(res, counts, staged);
    } catch (err) {
      errors.push(`${path.basename(file)}: ${err.message}`);
    }
  }

  const batchRes = store.addStickersBatch(staged);
  counts.skippedDuplicate += batchRes.duplicates.length;
  errors.push(...batchRes.errors);
  return {
    folder: absDir,
    folderHint: path.basename(absDir),
    scanned,
    added: batchRes.added.length,
    ...(batchRes.repaired > 0 ? { repaired: batchRes.repaired } : {}),
    skippedDuplicate: counts.skippedDuplicate,
    skippedExact: counts.skippedExact,
    skippedPerceptual: counts.skippedPerceptual,
    skippedUnsupported: counts.skippedUnsupported,
    pendingTagTotal: store.stats().pendingTag,
    errors: errors.slice(0, 20),
  };
}
