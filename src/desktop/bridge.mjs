import { MAIN_BEGIN, MAIN_END } from './probe.mjs';

/**
 * Self-contained read-only Electron main-process IPC bridge:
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
    const mediaDir = path.join(dataDir, 'media');
    const MIME = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };

    let libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, valid: false };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function ensureLibraryCache() {
      try {
        const st = fs.statSync(indexPath);
        if (
          libCache.valid &&
          libCache.mtimeMs === st.mtimeMs &&
          libCache.size === st.size &&
          libCache.ino === st.ino &&
          libCache.ctimeMs === st.ctimeMs
        ) {
          return libCache;
        }
        const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        if (!doc || typeof doc !== 'object' || !Array.isArray(doc.stickers)) {
          return libCache.valid ? libCache : null;
        }
        const list = doc.stickers.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || '日常反应',
          keywords: s.keywords || '',
          lore: s.lore || '',
          ext: s.ext,
          hash: s.hash,
          animated: Boolean(s.animated),
          annotated: Boolean(s.annotated),
          pendingTag: Boolean(s.pendingTag),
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
        libCache = { mtimeMs: st.mtimeMs, size: st.size, ino: st.ino, ctimeMs: st.ctimeMs, list, prefs, valid: true };
        return libCache;
      } catch (err) {
        if (err && err.code === 'ENOENT') {
          libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, valid: true };
          return libCache;
        }
        return libCache.valid ? libCache : null;
      }
    }

    function readMediaUrl(hash, ext) {
      if (!/^[a-f0-9]{64}$/.test(hash) || !Object.hasOwn(MIME, ext)) return null;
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

    const LOOPBACK_URL_RE = /^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::\\d+)?(?:\\/|$)/i;

    function isTrustedSender(event) {
      try {
        const frame = event?.senderFrame;
        const sender = event?.sender;
        if (!frame || !sender || !sender.mainFrame || frame !== sender.mainFrame) return false;
        if (typeof sender.isDestroyed === 'function' && sender.isDestroyed()) return false;
        const hasBrowserFromWc = typeof electron.BrowserWindow?.fromWebContents === 'function';
        const hasBaseFromWc = typeof electron.BaseWindow?.fromWebContents === 'function';
        if (hasBrowserFromWc || hasBaseFromWc) {
          const win =
            (hasBrowserFromWc ? electron.BrowserWindow.fromWebContents(sender) : null) ||
            (hasBaseFromWc ? electron.BaseWindow.fromWebContents(sender) : null);
          if (!win || (typeof win.isDestroyed === 'function' && win.isDestroyed())) return false;
        }
        const frameUrl = String(frame.url || '');
        if (typeof sender.getURL === 'function') {
          const senderUrl = String(sender.getURL() || '');
          if (senderUrl && senderUrl !== frameUrl) return false;
        }
        return LOOPBACK_URL_RE.test(frameUrl);
      } catch {
        return false;
      }
    }

    if (electron.ipcMain && !global.__agyStickersBridgeReady) {
      global.__agyStickersBridgeReady = true;

      electron.ipcMain.handle('agy-stickers:list', (e) => {
        if (!isTrustedSender(e)) return null;
        const cache = ensureLibraryCache();
        return cache ? cache.list : null;
      });
      electron.ipcMain.handle('agy-stickers:prefs', (e) => {
        if (!isTrustedSender(e)) return {};
        const cache = ensureLibraryCache();
        return cache ? cache.prefs : {};
      });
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

      let debounceTimer = null;
      function broadcastChange() {
        libCache.mtimeMs = -1;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          try {
            if (typeof electron.webContents?.getAllWebContents === 'function') {
              for (const wc of (electron.webContents.getAllWebContents() || [])) {
                try {
                  if (!wc || (typeof wc.isDestroyed === 'function' && wc.isDestroyed())) continue;
                  if (typeof wc.getURL === 'function') {
                    const wcUrl = String(wc.getURL() || '');
                    if (wcUrl && !LOOPBACK_URL_RE.test(wcUrl)) continue;
                  }
                  wc.send?.('agy-stickers:changed');
                } catch {}
              }
            } else {
              for (const w of (electron.BrowserWindow?.getAllWindows?.() || [])) {
                try {
                  if (w && !(typeof w.isDestroyed === 'function' && w.isDestroyed())) {
                    w.webContents?.send('agy-stickers:changed');
                  }
                } catch {}
              }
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
          if (curr.mtimeMs !== prev.mtimeMs || curr.size !== prev.size || curr.ino !== prev.ino || curr.ctimeMs !== prev.ctimeMs) {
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
