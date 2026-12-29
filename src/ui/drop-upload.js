import { showToast, t } from './state.js';

export const MEDIA_EXT_RE = /\.(png|jpe?g|gif|webp)$/i;
const ZIP_EXT_RE = /\.zip$/i;
const STATIC_SHEET_EXT_RE = /\.(png|jpe?g)$/i;
const MEDIA_OR_ZIP_RE = /\.(png|jpe?g|gif|webp|zip)$/i;
const ZIP_MIMES = new Set(['application/zip', 'application/x-zip-compressed']);
const MIME_TO_EXT = Object.freeze({
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
});
const MAX_AUTO_PROBE_FILES = 30;
const MIN_AUTO_PROBE_BYTES = 4 * 1024;
let lastPasteTs = 0;

function nextPasteTimestamp() {
  const now = Date.now();
  lastPasteTs = now > lastPasteTs ? now : lastPasteTs + 1;
  return lastPasteTs;
}

function isJunkEntryName(name) {
  const trimmed = String(name || '').trim();
  return trimmed.startsWith('.') || /^thumbs\.db$/i.test(trimmed) || trimmed === '__MACOSX';
}

function toByteView(input) {
  if (!input) return null;
  if (input instanceof Uint8Array) return input;
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  if (input instanceof ArrayBuffer || Object.prototype.toString.call(input) === '[object ArrayBuffer]') {
    return new Uint8Array(input);
  }
  return null;
}

export function detectFileMagicFromBytes(input) {
  const bytes = toByteView(input);
  if (!bytes || bytes.byteLength < 3) return null;
  const b = bytes;
  const len = b.byteLength;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    len >= 8 &&
    b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
    b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a
  ) {
    return 'png';
  }
  // JPEG: FF D8 FF
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    return 'jpg';
  }
  // GIF: GIF87a or GIF89a
  if (
    len >= 6 &&
    b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38 &&
    (b[4] === 0x37 || b[4] === 0x39) && b[5] === 0x61
  ) {
    return 'gif';
  }
  // WebP: RIFF....WEBP
  if (
    len >= 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  ) {
    return 'webp';
  }
  // ZIP: 50 4B 03 04
  if (len >= 4 && b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04) {
    return 'zip';
  }
  return null;
}

export async function sniffFileKind(file) {
  if (!file || typeof file.slice !== 'function') return null;
  let head;
  try {
    head = file.slice(0, 16);
  } catch {
    return null;
  }
  if (!head) return null;
  if (typeof head.arrayBuffer === 'function') {
    try {
      const ab = await head.arrayBuffer();
      return detectFileMagicFromBytes(ab);
    } catch {
      return null;
    }
  }
  if (typeof FileReader !== 'function') return null;
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = () => {
        try { resolve(detectFileMagicFromBytes(reader.result)); } catch { resolve(null); }
      };
      reader.onerror = () => resolve(null);
      reader.onabort = () => resolve(null);
      reader.readAsArrayBuffer(head);
    } catch {
      resolve(null);
    }
  });
}

export async function classifyTransferFiles(fileList) {
  // Snapshot synchronously so live FileList/DataTransferItemList clears cannot mutate iteration
  const snapshot = Array.from(fileList || []);
  const zips = [];
  const images = [];
  for (const file of snapshot) {
    if (!file || !(Number(file.size) > 0)) continue;
    const rawName = String(file.name || '').trim();
    const mime = String(file.type || '').trim().toLowerCase();
    if (ZIP_EXT_RE.test(rawName) || ZIP_MIMES.has(mime)) {
      zips.push(file);
      continue;
    }
    if (MEDIA_EXT_RE.test(rawName) || mime.startsWith('image/')) {
      images.push(file);
      continue;
    }
    if (rawName === '' || (!rawName.includes('.') && !isJunkEntryName(rawName))) {
      const kind = await sniffFileKind(file);
      if (kind === 'zip') zips.push(file);
      else if (kind === 'png' || kind === 'jpg' || kind === 'gif' || kind === 'webp') images.push(file);
    }
  }
  return { zips, images };
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Failed to read ${file?.name || 'clipboard image'}`));
    reader.readAsDataURL(file);
  });
}

function probeDataUrlDims(dataUrl) {
  return new Promise((resolve) => {
    if (typeof Image !== 'function') return resolve({ width: 999, height: 999 });
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth || 0, height: img.naturalHeight || 0 });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = dataUrl;
  });
}

function readAllDirEntries(dirReader) {
  return new Promise((resolve) => {
    const out = [];
    const step = () =>
      dirReader.readEntries(
        (batch) => {
          if (!batch || batch.length === 0) return resolve(out);
          out.push(...batch);
          step();
        },
        () => resolve(out),
      );
    step();
  });
}

/** Unified recursive walker supporting both webkitGetAsEntry (with >100 paging) and FileSystemHandle. */
async function collectDropNode(node, out, depth = 0, limit = 2000, parentPath = '') {
  if (!node || depth > 8 || out.length >= limit) return;
  const rawName = String(node.name || '');
  const name = rawName.trim();
  if (isJunkEntryName(name)) return;
  const isFile = Boolean(node.isFile || node.kind === 'file');
  const cleanParent = parentPath ? parentPath.replace(/\/+$/, '') : '';
  const nodePath =
    typeof node.fullPath === 'string' && node.fullPath
      ? node.fullPath
      : cleanParent
        ? `${cleanParent}/${name}`
        : `/${name}`;
  if (isFile) {
    if (!MEDIA_OR_ZIP_RE.test(name) && name.includes('.')) return;
    try {
      const f =
        typeof node.getFile === 'function'
          ? await node.getFile()
          : await new Promise((r) => node.file(r, () => r(null)));
      if (f && f.size > 0 && out.length < limit) {
        if (!MEDIA_OR_ZIP_RE.test(name)) {
          const mime = String(f.type || '').trim().toLowerCase();
          const knownMime = mime.startsWith('image/') || ZIP_MIMES.has(mime);
          if (!knownMime) {
            const kind = await sniffFileKind(f);
            if (!kind) return;
          }
        }
        out.push({ file: f, relPath: nodePath || f.webkitRelativePath });
      }
    } catch {}
    return;
  }
  if (node.isDirectory && typeof node.createReader === 'function') {
    for (const child of await readAllDirEntries(node.createReader())) {
      if (out.length >= limit) break;
      await collectDropNode(child, out, depth + 1, limit, nodePath);
    }
  } else if (node.kind === 'directory' && typeof node.values === 'function') {
    try {
      for await (const child of node.values()) {
        if (out.length >= limit) break;
        await collectDropNode(child, out, depth + 1, limit, nodePath);
      }
    } catch {}
  }
}

export function snapshotDropSources(dt) {
  const dropItems = [];
  let hasDir = false;
  for (const it of Array.from(dt?.items || [])) {
    if (it.kind !== 'file') continue;
    let entry = null;
    if (typeof it.webkitGetAsEntry === 'function') {
      try {
        entry = it.webkitGetAsEntry();
        if (entry?.isDirectory) hasDir = true;
      } catch {}
    }
    let handlePromise = null;
    if (typeof it.getAsFileSystemHandle === 'function') {
      try { handlePromise = it.getAsFileSystemHandle().catch(() => null); } catch {}
    }
    if (entry || handlePromise) dropItems.push({ entry, handlePromise });
  }
  return { dropItems, fallbackFiles: Array.from(dt?.files || []).filter((f) => f && f.size > 0), hasDir };
}

export async function resolveDroppedFiles(snapshot) {
  const collected = [];
  const seen = new Set();
  const pushUnique = (list, scopePrefix) => {
    for (let idx = 0; idx < list.length; idx++) {
      const item = list[idx];
      const f = item && item.file ? item.file : item;
      if (!f) continue;
      // Scope by drop item + relative path (backend SHA-256 + 4-stage pixel dedup handles content duplicates)
      const rel = item && item.relPath ? item.relPath : f.webkitRelativePath || `#${idx}/${f.name}`;
      const sig = `${scopePrefix}|${rel}`;
      if (!seen.has(sig)) {
        seen.add(sig);
        collected.push(f);
      }
    }
  };
  for (let i = 0; i < snapshot.dropItems.length; i++) {
    const item = snapshot.dropItems[i];
    const perItem = [];
    if (item.entry) await collectDropNode(item.entry, perItem);
    if (perItem.length === 0 && item.handlePromise) {
      const h = await item.handlePromise;
      if (h) await collectDropNode(h, perItem);
    }
    pushUnique(perItem, `item:${i}`);
  }
  if (collected.length === 0) pushUnique(snapshot.fallbackFiles, 'fallback');
  return collected;
}

export function createDropUploader({ callTool, refreshLibrary, onSheetsDetected = null }) {
  let uploadChain = Promise.resolve();

  async function resolveUploadFilename(file, detectedKind = null) {
    const rawName = String(file?.name || '').trim();
    if (rawName && MEDIA_EXT_RE.test(rawName)) return rawName;
    const mime = String(file?.type || '').trim().toLowerCase();
    let ext = detectedKind;
    if (!ext && (!rawName || !rawName.includes('.'))) {
      ext = MIME_TO_EXT[mime] || null;
      if (!ext) {
        const sniffed = await sniffFileKind(file);
        if (sniffed && sniffed !== 'zip') ext = sniffed;
      }
    }
    if (!rawName) return ext ? `pasted_${nextPasteTimestamp()}.${ext}` : `pasted_${nextPasteTimestamp()}`;
    if (ext && !rawName.includes('.')) return `${rawName}.${ext}`;
    return rawName;
  }

  async function uploadSingleOriginal(file, cachedDataUrl = '') {
    const L = t();
    try {
      const filename = await resolveUploadFilename(file);
      const data = cachedDataUrl || (await fileToBase64(file));
      const sc = await callTool('ui_upload_files', { files: [{ filename, data }] });
      await refreshLibrary();
      const errs = Array.isArray(sc?.errors) ? sc.errors : [];
      if (errs.length > 0 && (sc?.added || 0) === 0 && (sc?.duplicates || 0) === 0) {
        showToast(L.toastImportFail(errs[0]), 4000);
      } else if (errs.length > 0) {
        showToast(L.toastImportedPartial(sc?.added || 0, sc?.duplicates || 0, errs.length, errs[0]), 4500);
      } else {
        showToast(L.toastImported(sc?.added || 0, sc?.duplicates || 0), 3000);
      }
      return sc;
    } catch (err) {
      showToast(L.toastImportFail(err?.message || String(err)), 3600);
      return null;
    }
  }

  function uploadImageFiles(fileList) {
    const snapshot = Array.from(fileList || []);
    const task = uploadChain.then(() => runUploadImageFiles(snapshot));
    uploadChain = task.catch(() => {});
    return task;
  }

  async function runUploadImageFiles(fileList) {
    const accepted = [];
    for (const f of Array.from(fileList || [])) {
      if (!f || !(Number(f.size) > 0)) continue;
      const rawName = String(f.name || '').trim();
      const mime = String(f.type || '').trim().toLowerCase();
      const isKnownImg = MEDIA_EXT_RE.test(rawName) || mime.startsWith('image/');
      let detectedKind = null;
      if (!isKnownImg) {
        if (rawName !== '' && (rawName.includes('.') || isJunkEntryName(rawName))) continue;
        const sniffed = await sniffFileKind(f);
        if (sniffed !== 'png' && sniffed !== 'jpg' && sniffed !== 'gif' && sniffed !== 'webp') continue;
        detectedKind = sniffed;
      }
      const resolvedName = await resolveUploadFilename(f, detectedKind);
      const isStaticCandidate =
        f.size >= MIN_AUTO_PROBE_BYTES &&
        (STATIC_SHEET_EXT_RE.test(rawName) ||
          mime === 'image/png' ||
          mime === 'image/jpeg' ||
          detectedKind === 'png' ||
          detectedKind === 'jpg' ||
          (!MEDIA_EXT_RE.test(rawName) && STATIC_SHEET_EXT_RE.test(resolvedName)));
      accepted.push({ file: f, filename: resolvedName, isStaticCandidate });
    }
    if (accepted.length === 0) return { added: 0, duplicates: 0 };

    const L = t();
    const detectedSheets = [];
    const regularItems = [];
    const preReadMap = new Map();

    // Batch sticker-sheet / suspected-collage probe (up to 30 static PNG/JPGs; never slows down huge folder dumps).
    // High-confidence sheets AND uncertain suspected grids/comics are collected into ONE unified batch modal
    // instead of annoying one-by-one popups!
    if (typeof onSheetsDetected === 'function' && accepted.length <= MAX_AUTO_PROBE_FILES) {
      const staticCount = accepted.filter((it) => it.isStaticCandidate).length;
      let probedCount = 0;
      for (const item of accepted) {
        const { file: f, filename, isStaticCandidate } = item;
        if (!isStaticCandidate) {
          regularItems.push(item);
          continue;
        }
        try {
          probedCount++;
          showToast(
            staticCount > 1 ? L.toastSplitScanningProgress(probedCount, staticCount) : L.toastSplitAnalyzing,
            6000,
          );
          const dataUrl = await fileToBase64(f);
          preReadMap.set(f, dataUrl);
          const dims = await probeDataUrlDims(dataUrl);
          const aspect = dims.width / Math.max(1, dims.height);
          const is2dCandidate = dims.width >= 180 && dims.height >= 180 && aspect <= 3.5 && aspect >= 1 / 3.5;
          const isStripCandidate = dims.width >= 340 && dims.height >= 110 && aspect >= 2.2;
          if (is2dCandidate || isStripCandidate) {
            const analysis = await callTool('ui_analyze_sheet', { data: dataUrl, filename });
            if (analysis?.detected) {
              detectedSheets.push({ file: f, filename, dataUrl, analysis, tier: 'high' });
              continue;
            }
            if (analysis?.manualSuggestion) {
              detectedSheets.push({ file: f, filename, dataUrl, analysis, tier: 'uncertain' });
              continue;
            }
          }
        } catch {}
        regularItems.push(item);
      }
    } else {
      regularItems.push(...accepted);
    }

    let totalAdded = 0;
    let totalDup = 0;
    const failMsgs = [];
    if (regularItems.length > 0) {
      showToast(L.toastImporting(regularItems.length), 15000);
      for (let i = 0; i < regularItems.length; i += 8) {
        const slice = regularItems.slice(i, i + 8);
        try {
          const settled = await Promise.allSettled(
            slice.map(async (it) => ({
              filename: it.filename,
              data: preReadMap.get(it.file) || (await fileToBase64(it.file)),
            })),
          );
          const payload = [];
          for (const r of settled) {
            if (r.status === 'fulfilled') payload.push(r.value);
            else failMsgs.push(r.reason?.message || String(r.reason));
          }
          if (payload.length > 0) {
            const sc = await callTool('ui_upload_files', { files: payload });
            if (sc) {
              totalAdded += sc.added || 0;
              totalDup += sc.duplicates || 0;
              if (Array.isArray(sc.errors) && sc.errors.length > 0) failMsgs.push(...sc.errors);
            }
          }
        } catch (err) {
          failMsgs.push(err?.message || String(err));
        }
        const done = Math.min(regularItems.length, i + slice.length);
        if (regularItems.length > 8 && done < regularItems.length) showToast(L.toastImportingProgress(done, regularItems.length, totalAdded), 15000);
      }
      try { await refreshLibrary(); } catch {}
      if (failMsgs.length > 0 && totalAdded === 0 && totalDup === 0) {
        showToast(L.toastImportFail(failMsgs[0]), 4200);
      } else if (failMsgs.length > 0) {
        showToast(L.toastImportedPartial(totalAdded, totalDup, failMsgs.length, failMsgs[0]), 4500);
      } else {
        showToast(L.toastImported(totalAdded, totalDup), 3600);
      }
    }

    if (detectedSheets.length > 0 && typeof onSheetsDetected === 'function') {
      onSheetsDetected(detectedSheets);
    }
    return { added: totalAdded, duplicates: totalDup, detectedSheets: detectedSheets.length, errors: failMsgs };
  }

  function uploadZipFile(file) {
    if (!file) return Promise.resolve(null);
    const task = uploadChain.then(() => runUploadZipFile(file));
    uploadChain = task.catch(() => {});
    return task;
  }

  async function runUploadZipFile(file) {
    const L = t();
    showToast(L.toastImportZip(file.name || 'pack.zip'), 5000);
    try {
      const sc = await callTool('ui_import_zip', { data: await fileToBase64(file) });
      await refreshLibrary();
      const added = sc?.added || 0;
      const dup = sc?.skippedDuplicate || 0;
      const errs = Array.isArray(sc?.errors) ? sc.errors.filter(Boolean) : [];
      if (errs.length > 0 && added === 0 && dup === 0) {
        showToast(L.toastImportFail(errs[0]), 4200);
      } else if (errs.length > 0) {
        showToast(L.toastImportedPartial(added, dup, errs.length, errs[0]), 4500);
      } else if (added === 0 && dup > 0) {
        showToast(L.toastImported(added, dup), 3600);
      } else {
        showToast(L.toastImportZipOk(added));
      }
      return sc;
    } catch (err) {
      showToast(L.toastImportFail(err.message), 3500);
      return null;
    }
  }

  function uploadTransferBatch(fileList, { onEmpty = null, onMatched = null } = {}) {
    const snapshot = Array.from(fileList || []);
    const task = uploadChain.then(async () => {
      const { zips, images } = await classifyTransferFiles(snapshot);
      if (zips.length === 0 && images.length === 0) {
        if (typeof onEmpty === 'function') onEmpty();
        return { zips: 0, images: 0 };
      }
      if (typeof onMatched === 'function') onMatched({ zips, images });
      for (const z of zips) await runUploadZipFile(z);
      const imageResult = images.length > 0 ? await runUploadImageFiles(images) : null;
      return { zips: zips.length, images: images.length, imageResult };
    });
    uploadChain = task.catch(() => {});
    return task;
  }

  return { uploadImageFiles, uploadSingleOriginal, uploadZipFile, uploadTransferBatch };
}
