import { MAIN_BEGIN, MAIN_END } from './probe.mjs';

/**
 * Self-contained Electron main-process IPC bridge:
 * - mtime-cached library.json reads + 48 MiB LRU Base64 media cache + single-IPC media-batch
 * - Self-healing fs.watch + resilient fs.watchFile for cross-window live sync
 */
export function buildMainBridgeSnippet({ dataDir }) {
  const configJson = JSON.stringify({ dataDir });
  const body = `;(() => {
  try {
    const electron = require('electron');
    const fs = require('node:fs');
    const os = require('node:os');
    const path = require('node:path');
    const cfg = ${configJson};
    const dataDir = process.env.AGY_STICKERS_DATA || cfg.dataDir || path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
    const indexPath = path.join(dataDir, 'library.json');
    const lockPath = path.join(dataDir, '.library.lock');
    const mediaDir = path.join(dataDir, 'media');
    const MIME = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };

    const sleepSync = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch {} };
    const isPidAlive = (pid) => {
      if (!Number.isInteger(pid) || pid <= 0) return false;
      try { process.kill(pid, 0); return true; } catch (err) { return err && err.code === 'EPERM'; }
    };

    function withLibraryLockSync(fn) {
      fs.mkdirSync(dataDir, { recursive: true });
      const token = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10);
      const deadline = Date.now() + 4000;
      let fd = null;
      while (fd === null) {
        try {
          fd = fs.openSync(lockPath, 'wx');
          fs.writeFileSync(fd, process.pid + '\\n' + Date.now() + '\\n' + token + '\\n');
        } catch (err) {
          if (err && err.code === 'EEXIST') {
            try {
              const ownerPid = parseInt(fs.readFileSync(lockPath, 'utf8').split(/\\r?\\n/)[0], 10);
              const st = fs.statSync(lockPath);
              if (ownerPid > 0 && !isPidAlive(ownerPid) && Date.now() - st.mtimeMs > 1000) {
                fs.unlinkSync(lockPath);
                continue;
              }
            } catch {}
            if (Date.now() > deadline) throw new Error('Library lock timed out');
            sleepSync(25);
            continue;
          }
          throw err;
        }
      }
      try {
        return fn();
      } finally {
        try { fs.closeSync(fd); } catch {}
        try {
          if (fs.readFileSync(lockPath, 'utf8').includes(token)) fs.unlinkSync(lockPath);
        } catch {}
      }
    }

    let libCache = { mtimeMs: -1, size: -1, list: [], prefs: {} };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function ensureLibraryCache() {
      try {
        const st = fs.statSync(indexPath);
        if (libCache.mtimeMs === st.mtimeMs && libCache.size === st.size) return libCache;
        const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        const list = (Array.isArray(doc.stickers) ? doc.stickers : []).map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || '日常反应',
          keywords: s.keywords || '',
          lore: s.lore || '',
          ext: s.ext,
          hash: s.hash,
          animated: Boolean(s.animated),
          annotated: Boolean(s.annotated),
          pinned: Boolean(s.pinned),
          useCount: Number(s.useCount || 0),
        }));
        const rawPrefs = doc && typeof doc.prefs === 'object' && doc.prefs ? doc.prefs : {};
        const prefs = {
          ...rawPrefs,
          customAliases:
            rawPrefs.customAliases && typeof rawPrefs.customAliases === 'object' && !Array.isArray(rawPrefs.customAliases)
              ? rawPrefs.customAliases
              : {},
        };
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list, prefs };
        return libCache;
      } catch {
        return { mtimeMs: -1, size: -1, list: [], prefs: {} };
      }
    }

    function readMediaUrl(hash, ext) {
      if (!/^[a-f0-9]{64}$/.test(hash) || !MIME[ext]) return null;
      const key = hash + '.' + ext;
      const hit = mediaLru.get(key);
      if (hit) {
        mediaLru.delete(key);
        mediaLru.set(key, hit);
        return hit;
      }
      const fp = path.join(mediaDir, key);
      if (!fs.existsSync(fp)) return null;
      const url = 'data:' + MIME[ext] + ';base64,' + fs.readFileSync(fp).toString('base64');
      if (url.length < 4 * 1024 * 1024) {
        while ((mediaLruBytes + url.length > MAX_LRU_BYTES || mediaLru.size >= MAX_LRU_ITEMS) && mediaLru.size > 0) {
          const oldestKey = mediaLru.keys().next().value;
          const oldestVal = mediaLru.get(oldestKey);
          mediaLru.delete(oldestKey);
          mediaLruBytes -= oldestVal ? oldestVal.length : 0;
        }
        mediaLru.set(key, url);
        mediaLruBytes += url.length;
      }
      return url;
    }

    function isTrustedSender(event) {
      try {
        const frame = event?.senderFrame;
        const sender = event?.sender;
        if (!frame || !sender || !sender.mainFrame || frame !== sender.mainFrame) return false;
        if (typeof sender.isDestroyed === 'function' && sender.isDestroyed()) return false;
        if (electron.BrowserWindow && typeof electron.BrowserWindow.fromWebContents === 'function') {
          const win = electron.BrowserWindow.fromWebContents(sender);
          if (!win || (typeof win.isDestroyed === 'function' && win.isDestroyed())) return false;
        }
        const frameUrl = String(frame.url || '');
        if (typeof sender.getURL === 'function') {
          const senderUrl = String(sender.getURL() || '');
          if (senderUrl && senderUrl !== frameUrl) return false;
        }
        return /^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::\\d+)?(?:\\/|$)/i.test(frameUrl);
      } catch {
        return false;
      }
    }

    function atomicReplaceSync(tmpPath, targetPath) {
      for (let i = 0; i < 8; i++) {
        try {
          fs.renameSync(tmpPath, targetPath);
          return;
        } catch (err) {
          if (i < 7 && err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES')) {
            sleepSync(20 * (i + 1));
            continue;
          }
          try { fs.unlinkSync(tmpPath); } catch {}
          throw err;
        }
      }
    }

    if (electron.ipcMain && !global.__agyStickersBridgeReady) {
      global.__agyStickersBridgeReady = true;

      electron.ipcMain.handle('agy-stickers:list', (e) => (isTrustedSender(e) ? ensureLibraryCache().list : []));
      electron.ipcMain.handle('agy-stickers:prefs', (e) => (isTrustedSender(e) ? ensureLibraryCache().prefs : {}));
      electron.ipcMain.handle('agy-stickers:media', (e, req) =>
        isTrustedSender(e) ? readMediaUrl(String(req?.hash || ''), String(req?.ext || '')) : null,
      );
      electron.ipcMain.handle('agy-stickers:media-batch', (e, req) => {
        if (!isTrustedSender(e)) return {};
        const out = {};
        for (const it of (Array.isArray(req?.items) ? req.items.slice(0, 32) : [])) {
          const hash = String(it?.hash || '');
          const ext = String(it?.ext || '');
          const url = readMediaUrl(hash, ext);
          if (url) out[hash + '.' + ext] = url;
        }
        return out;
      });
      electron.ipcMain.handle('agy-stickers:pin', (e, req) => {
        if (!isTrustedSender(e)) return false;
        try {
          return withLibraryLockSync(() => {
            if (!fs.existsSync(indexPath)) return false;
            const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            const rec = (doc.stickers || []).find((s) => s.id === req?.id || s.name === req?.name);
            if (!rec) return false;
            rec.pinned = !rec.pinned;
            rec.updatedAt = doc.updatedAt = new Date().toISOString();
            const tmpPath = indexPath + '.' + process.pid + '.' + Date.now() + '.tmp';
            fs.writeFileSync(tmpPath, JSON.stringify(doc, null, 2));
            atomicReplaceSync(tmpPath, indexPath);
            libCache.mtimeMs = -1;
            broadcastChange();
            return Boolean(rec.pinned);
          });
        } catch {
          return false;
        }
      });

      let debounceTimer = null;
      function broadcastChange() {
        libCache.mtimeMs = -1;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          try {
            for (const w of (electron.BrowserWindow?.getAllWindows?.() || [])) {
              if (!w.isDestroyed()) w.webContents.send('agy-stickers:changed');
            }
          } catch {}
        }, 220);
      }

      let dirWatcher = null;
      let reattachTimer = null;
      function attachDirWatcher() {
        try {
          if (dirWatcher) {
            try { dirWatcher.close(); } catch {}
            dirWatcher = null;
          }
          fs.mkdirSync(dataDir, { recursive: true });
          dirWatcher = fs.watch(dataDir, (_evt, filename) => {
            if (!filename || filename === 'library.json') broadcastChange();
          });
          dirWatcher.on('error', () => {
            try { dirWatcher?.close(); } catch {}
            dirWatcher = null;
            clearTimeout(reattachTimer);
            reattachTimer = setTimeout(attachDirWatcher, 2000);
          });
        } catch {}
      }
      attachDirWatcher();
      // Resilient stat watcher survives dataDir recreation & atomic rename across all OSes
      try {
        fs.watchFile(indexPath, { interval: 2000, persistent: false }, (curr, prev) => {
          if (curr.mtimeMs !== prev.mtimeMs || curr.size !== prev.size) {
            if (!dirWatcher) attachDirWatcher();
            broadcastChange();
          }
        });
      } catch {}
    }
  } catch {}
})();`;

  return `${MAIN_BEGIN}${body}${MAIN_END}`;
}
