import { showToast, t } from './state.js';

export const MEDIA_EXT_RE = /\.(png|jpe?g|gif|webp)$/i;
const MEDIA_OR_ZIP_RE = /\.(png|jpe?g|gif|webp|zip)$/i;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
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

export function createDropUploader({ callTool, refreshLibrary }) {
  async function uploadImageFiles(fileList) {
    const files = Array.from(fileList || []).filter(
      (f) => f && f.size > 0 && (MEDIA_EXT_RE.test(f.name) || (f.type && f.type.startsWith('image/'))),
    );
    if (files.length === 0) return { added: 0, duplicates: 0 };

    const L = t();
    showToast(L.toastImporting(files.length), 15000);
    let totalAdded = 0;
    let totalDup = 0;
    const failMsgs = [];
    for (let i = 0; i < files.length; i += 8) {
      const slice = files.slice(i, i + 8);
      try {
        const payload = await Promise.all(slice.map(async (f) => ({ filename: f.name, data: await fileToBase64(f) })));
        const sc = await callTool('ui_upload_files', { files: payload });
        if (sc) {
          totalAdded += sc.added || 0;
          totalDup += sc.duplicates || 0;
          if (Array.isArray(sc.errors) && sc.errors.length > 0) failMsgs.push(...sc.errors);
        }
      } catch (err) {
        failMsgs.push(err?.message || String(err));
      }
      const done = Math.min(files.length, i + slice.length);
      if (files.length > 8 && done < files.length) showToast(L.toastImportingProgress(done, files.length, totalAdded), 15000);
    }
    await refreshLibrary();
    if (failMsgs.length > 0 && totalAdded === 0 && totalDup === 0) {
      showToast(L.toastImportFail(failMsgs[0]), 4200);
    } else if (failMsgs.length > 0) {
      showToast(`${L.toastImported(totalAdded, totalDup)} · ${failMsgs.length} failed (${failMsgs[0]})`, 4500);
    } else {
      showToast(L.toastImported(totalAdded, totalDup), 3600);
    }
    return { added: totalAdded, duplicates: totalDup, errors: failMsgs };
  }

  async function uploadZipFile(file) {
    if (!file) return;
    const L = t();
    showToast(L.toastImportZip(file.name), 5000);
    try {
      const sc = await callTool('ui_import_zip', { data: await fileToBase64(file) });
      await refreshLibrary();
      showToast(L.toastImportZipOk(sc?.added || 0));
    } catch (err) {
      showToast(L.toastImportFail(err.message), 3500);
    }
  }

  return { uploadImageFiles, uploadZipFile };
}
