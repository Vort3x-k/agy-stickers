import { showToast, t } from './state.js';

export const MEDIA_EXT_RE = /\.(png|jpe?g|gif|webp)$/i;
const STATIC_SHEET_EXT_RE = /\.(png|jpe?g)$/i;
const MEDIA_OR_ZIP_RE = /\.(png|jpe?g|gif|webp|zip)$/i;
const MAX_AUTO_PROBE_FILES = 30;
const MIN_AUTO_PROBE_BYTES = 4 * 1024;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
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
  const name = node.name || '';
  if (name.startsWith('.') || name === 'Thumbs.db' || name === '__MACOSX') return;
  const isFile = Boolean(node.isFile || node.kind === 'file');
  const cleanParent = parentPath ? parentPath.replace(/\/+$/, '') : '';
  const nodePath =
    typeof node.fullPath === 'string' && node.fullPath
      ? node.fullPath
      : cleanParent
        ? `${cleanParent}/${name}`
        : `/${name}`;
  if (isFile) {
    if (!MEDIA_OR_ZIP_RE.test(name)) return;
    try {
      const f =
        typeof node.getFile === 'function'
          ? await node.getFile()
          : await new Promise((r) => node.file(r, () => r(null)));
      if (f && f.size > 0 && out.length < limit) {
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

  async function uploadSingleOriginal(file, cachedDataUrl = '') {
    const L = t();
    try {
      const data = cachedDataUrl || (await fileToBase64(file));
      const sc = await callTool('ui_upload_files', { files: [{ filename: file.name, data }] });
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
    const files = Array.from(fileList || []).filter(
      (f) => f && f.size > 0 && (MEDIA_EXT_RE.test(f.name) || (f.type && f.type.startsWith('image/'))),
    );
    if (files.length === 0) return { added: 0, duplicates: 0 };

    const L = t();
    const detectedSheets = [];
    const regularFiles = [];
    const preReadMap = new Map();

    // Batch sticker-sheet / suspected-collage probe (up to 30 static PNG/JPGs; never slows down huge folder dumps).
    // High-confidence sheets AND uncertain suspected grids/comics are collected into ONE unified batch modal
    // instead of annoying one-by-one popups!
    if (typeof onSheetsDetected === 'function' && files.length <= MAX_AUTO_PROBE_FILES) {
      const staticFiles = files.filter(
        (f) => f.size >= MIN_AUTO_PROBE_BYTES && (STATIC_SHEET_EXT_RE.test(f.name) || f.type === 'image/png' || f.type === 'image/jpeg'),
      );
      let probedCount = 0;
      for (const f of files) {
        const isStaticCandidate =
          f.size >= MIN_AUTO_PROBE_BYTES &&
          (STATIC_SHEET_EXT_RE.test(f.name) || f.type === 'image/png' || f.type === 'image/jpeg');
        if (!isStaticCandidate) {
          regularFiles.push(f);
          continue;
        }
        try {
          probedCount++;
          showToast(
            staticFiles.length > 1 ? L.toastSplitScanningProgress(probedCount, staticFiles.length) : L.toastSplitAnalyzing,
            6000,
          );
          const dataUrl = await fileToBase64(f);
          preReadMap.set(f, dataUrl);
          const dims = await probeDataUrlDims(dataUrl);
          const aspect = dims.width / Math.max(1, dims.height);
          const is2dCandidate = dims.width >= 180 && dims.height >= 180 && aspect <= 3.5 && aspect >= 1 / 3.5;
          const isStripCandidate = dims.width >= 340 && dims.height >= 110 && aspect >= 2.2;
          if (is2dCandidate || isStripCandidate) {
            const analysis = await callTool('ui_analyze_sheet', { data: dataUrl, filename: f.name });
            if (analysis?.detected) {
              detectedSheets.push({ file: f, dataUrl, analysis, tier: 'high' });
              continue;
            }
            if (analysis?.manualSuggestion) {
              detectedSheets.push({ file: f, dataUrl, analysis, tier: 'uncertain' });
              continue;
            }
          }
        } catch {}
        regularFiles.push(f);
      }
    } else {
      regularFiles.push(...files);
    }

    let totalAdded = 0;
    let totalDup = 0;
    const failMsgs = [];
    if (regularFiles.length > 0) {
      showToast(L.toastImporting(regularFiles.length), 15000);
      for (let i = 0; i < regularFiles.length; i += 8) {
        const slice = regularFiles.slice(i, i + 8);
        try {
          const payload = await Promise.all(
            slice.map(async (f) => ({ filename: f.name, data: preReadMap.get(f) || (await fileToBase64(f)) })),
          );
          const sc = await callTool('ui_upload_files', { files: payload });
          if (sc) {
            totalAdded += sc.added || 0;
            totalDup += sc.duplicates || 0;
            if (Array.isArray(sc.errors) && sc.errors.length > 0) failMsgs.push(...sc.errors);
          }
        } catch (err) {
          failMsgs.push(err?.message || String(err));
        }
        const done = Math.min(regularFiles.length, i + slice.length);
        if (regularFiles.length > 8 && done < regularFiles.length) showToast(L.toastImportingProgress(done, regularFiles.length, totalAdded), 15000);
      }
      await refreshLibrary();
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

  async function uploadZipFile(file) {
    if (!file) return null;
    const L = t();
    showToast(L.toastImportZip(file.name), 5000);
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

  return { uploadImageFiles, uploadSingleOriginal, uploadZipFile };
}
