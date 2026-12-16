import { MAIN_BEGIN, MAIN_END } from './probe.mjs';

/**
 * Generates a self-contained, high-performance Electron main-process IPC bridge:
 * - mtime-cached library.json reads (0 redundant JSON.parse per window open)
 * - 48 MiB LRU Base64 media cache + single-IPC `agy-stickers:media-batch` prefetch
 * - Event-driven fs.watch (zero polling!) for instant cross-window live updates
 */
export function buildMainBridgeSnippet({ dataDir }) {
  const configJson = JSON.stringify({ dataDir });
  const body = `(() => {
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

    let libCache = { mtimeMs: -1, size: -1, list: [] };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function readLibraryCached() {
      try {
        const st = fs.statSync(indexPath);
        if (libCache.mtimeMs === st.mtimeMs && libCache.size === st.size) {
          return libCache.list;
        }
        const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        const list = (Array.isArray(doc.stickers) ? doc.stickers : []).map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || '日常反应',
          keywords: s.keywords || '',
          ext: s.ext,
          hash: s.hash,
          animated: Boolean(s.animated),
          annotated: Boolean(s.annotated),
          pinned: Boolean(s.pinned),
          useCount: Number(s.useCount || 0),
        }));
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list };
        return list;
      } catch {
        return [];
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
      const buf = fs.readFileSync(fp);
      const url = 'data:' + MIME[ext] + ';base64,' + buf.toString('base64');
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

    if (electron.ipcMain && !global.__agyStickersBridgeReady) {
      global.__agyStickersBridgeReady = true;

      electron.ipcMain.handle('agy-stickers:list', () => readLibraryCached());

      electron.ipcMain.handle('agy-stickers:pin', (_evt, req) => {
        try {
          if (!fs.existsSync(indexPath)) return false;
          const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
          const rec = (doc.stickers || []).find((s) => s.id === req?.id || s.name === req?.name);
          if (!rec) return false;
          rec.pinned = !rec.pinned;
          rec.updatedAt = new Date().toISOString();
          doc.updatedAt = rec.updatedAt;
          const tmpPath = indexPath + '.' + process.pid + '.' + Date.now() + '.tmp';
          fs.writeFileSync(tmpPath, JSON.stringify(doc, null, 2));
          fs.renameSync(tmpPath, indexPath);
          libCache.mtimeMs = -1;
          broadcastChange();
          return Boolean(rec.pinned);
        } catch {
          return false;
        }
      });

      electron.ipcMain.handle('agy-stickers:media', (_evt, req) => {
        return readMediaUrl(String(req?.hash || ''), String(req?.ext || ''));
      });

      electron.ipcMain.handle('agy-stickers:media-batch', (_evt, req) => {
        const items = Array.isArray(req?.items) ? req.items.slice(0, 32) : [];
        const out = {};
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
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
            const wins = electron.BrowserWindow?.getAllWindows?.() || [];
            for (const w of wins) {
              if (!w.isDestroyed()) w.webContents.send('agy-stickers:changed');
            }
          } catch {}
        }, 220);
      }

      try {
        fs.mkdirSync(dataDir, { recursive: true });
        fs.watch(dataDir, (_event, filename) => {
          if (!filename || filename === 'library.json') broadcastChange();
        });
      } catch {}
    }
  } catch {}
})();`;

  return `${MAIN_BEGIN}${body}${MAIN_END}`;
}
