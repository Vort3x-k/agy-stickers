import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_VERSION } from '../core/version.mjs';
import { StickerStore, resolveDataDir } from '../core/store.mjs';
import { buildCdpOverlayScript } from '../desktop/overlay.mjs';
import { cdpEvaluate, defaultPortFile, filterChatPages, listDevToolsTargets, readDevToolsPort } from './cdp-client.mjs';

const MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const LOOPBACK_ORIGIN_RE = /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i;
const MAX_LRU_BYTES = 48 * 1024 * 1024;
const MAX_LRU_ITEMS = 512;
const MAX_JSON_BODY = 64 * 1024;

function tokenEquals(provided, expected) {
  const a = Buffer.from(String(provided || ''), 'utf8');
  const b = Buffer.from(String(expected || ''), 'utf8');
  if (a.length === 0 || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function readJsonBody(req, maxBytes = MAX_JSON_BODY) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (c) => {
      total += c.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload, origin = '') {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };
  if (origin && LOOPBACK_ORIGIN_RE.test(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Headers'] = 'Content-Type, X-Agy-Stickers-Token';
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
  }
  res.writeHead(statusCode, headers);
  if (statusCode === 204) return res.end();
  res.end(JSON.stringify(payload));
}

export class SidecarController {
  constructor({ dataDir, portFile = defaultPortFile(), env = process.env, cdpEval = cdpEvaluate, listTargets = listDevToolsTargets } = {}) {
    this.dataDir = resolveDataDir(dataDir);
    this.indexPath = path.join(this.dataDir, 'library.json');
    this.mediaDir = path.join(this.dataDir, 'media');
    this.portFile = portFile;
    this.env = env;
    this.cdpEval = cdpEval;
    this.listTargets = listTargets;

    this.token = crypto.randomBytes(24).toString('hex');
    this.server = null;
    this.port = 0;
    this.baseUrl = '';
    this.pollTimer = null;

    this._libCache = { mtimeMs: -1, size: -1, list: [], prefs: {}, sig: '0:0' };
    this._mediaLru = new Map();
    this._mediaLruBytes = 0;
  }

  _ensureLibraryCache() {
    try {
      const st = fs.statSync(this.indexPath);
      if (this._libCache.mtimeMs === st.mtimeMs && this._libCache.size === st.size) return this._libCache;
      const doc = JSON.parse(fs.readFileSync(this.indexPath, 'utf8'));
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
      const prefs = doc && typeof doc.prefs === 'object' && doc.prefs ? doc.prefs : {};
      this._libCache = { mtimeMs: st.mtimeMs, size: st.size, list, prefs, sig: `${st.mtimeMs}:${st.size}` };
      return this._libCache;
    } catch {
      return { mtimeMs: -1, size: -1, list: [], prefs: {}, sig: '0:0' };
    }
  }

  _readMediaUrl(hash, ext) {
    if (!/^[a-f0-9]{64}$/.test(hash) || !MIME_BY_EXT[ext]) return null;
    const key = `${hash}.${ext}`;
    const hit = this._mediaLru.get(key);
    if (hit) {
      this._mediaLru.delete(key);
      this._mediaLru.set(key, hit);
      return hit;
    }
    const fp = path.join(this.mediaDir, key);
    if (!fs.existsSync(fp)) return null;
    const url = `data:${MIME_BY_EXT[ext]};base64,${fs.readFileSync(fp).toString('base64')}`;
    if (url.length < 4 * 1024 * 1024) {
      while ((this._mediaLruBytes + url.length > MAX_LRU_BYTES || this._mediaLru.size >= MAX_LRU_ITEMS) && this._mediaLru.size > 0) {
        const oldestKey = this._mediaLru.keys().next().value;
        const oldestVal = this._mediaLru.get(oldestKey);
        this._mediaLru.delete(oldestKey);
        this._mediaLruBytes -= oldestVal ? oldestVal.length : 0;
      }
      this._mediaLru.set(key, url);
      this._mediaLruBytes += url.length;
    }
    return url;
  }

  async _handleRequest(req, res) {
    const origin = String(req.headers.origin || '');
    if (origin && !LOOPBACK_ORIGIN_RE.test(origin)) {
      return sendJson(res, 403, { error: 'Forbidden non-loopback origin' });
    }
    if (req.method === 'OPTIONS') {
      return sendJson(res, 204, {}, origin);
    }

    const providedToken = req.headers['x-agy-stickers-token'];
    if (!tokenEquals(providedToken, this.token)) {
      return sendJson(res, 401, { error: 'Unauthorized' }, origin);
    }

    let url;
    try {
      url = new URL(req.url || '/', `http://127.0.0.1:${this.port || 1}`);
    } catch {
      return sendJson(res, 400, { error: 'Bad request URL' }, origin);
    }

    const pathname = url.pathname;
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, mode: 'sidecar', version: APP_VERSION }, origin);
    }
    if (req.method === 'GET' && pathname === '/api/version') {
      return sendJson(res, 200, { sig: this._ensureLibraryCache().sig }, origin);
    }
    if (req.method === 'GET' && pathname === '/api/list') {
      return sendJson(res, 200, this._ensureLibraryCache().list, origin);
    }
    if (req.method === 'GET' && pathname === '/api/prefs') {
      return sendJson(res, 200, this._ensureLibraryCache().prefs, origin);
    }
    if (req.method === 'GET' && pathname === '/api/media') {
      const hash = String(url.searchParams.get('hash') || '');
      const ext = String(url.searchParams.get('ext') || '');
      const dataUrl = this._readMediaUrl(hash, ext);
      if (!dataUrl) return sendJson(res, 404, { error: 'Not found' }, origin);
      return sendJson(res, 200, { url: dataUrl }, origin);
    }
    if (req.method === 'POST' && pathname === '/api/media-batch') {
      try {
        const body = await readJsonBody(req);
        const out = {};
        for (const it of Array.isArray(body?.items) ? body.items.slice(0, 32) : []) {
          const hash = String(it?.hash || '');
          const ext = String(it?.ext || '');
          const dataUrl = this._readMediaUrl(hash, ext);
          if (dataUrl) out[`${hash}.${ext}`] = dataUrl;
        }
        return sendJson(res, 200, out, origin);
      } catch (err) {
        return sendJson(res, 400, { error: err.message }, origin);
      }
    }
    if (req.method === 'POST' && pathname === '/api/pin') {
      try {
        const body = await readJsonBody(req);
        const store = new StickerStore(this.dataDir, { createDirs: false });
        const target = body?.id || body?.name;
        if (!target) return sendJson(res, 400, { error: 'Missing id or name' }, origin);
        const updated = store.togglePin(String(target));
        this._libCache.mtimeMs = -1;
        return sendJson(res, 200, { pinned: Boolean(updated?.pinned) }, origin);
      } catch (err) {
        return sendJson(res, 400, { error: err.message }, origin);
      }
    }
    return sendJson(res, 404, { error: 'Not found' }, origin);
  }

  start() {
    if (this.server) return Promise.resolve({ port: this.port, baseUrl: this.baseUrl });
    return new Promise((resolve, reject) => {
      const srv = http.createServer((req, res) => {
        this._handleRequest(req, res).catch(() => {
          if (!res.headersSent) sendJson(res, 500, { error: 'Internal server error' });
        });
      });
      srv.once('error', reject);
      srv.listen(0, '127.0.0.1', () => {
        const addr = srv.address();
        this.server = srv;
        this.port = typeof addr === 'object' && addr ? addr.port : 0;
        this.baseUrl = `http://127.0.0.1:${this.port}`;
        resolve({ port: this.port, baseUrl: this.baseUrl });
      });
    });
  }

  async syncOnce() {
    if (!this.server) await this.start();
    const { port, source } = readDevToolsPort({ portFile: this.portFile, env: this.env });
    if (!port) {
      return { connected: false, port: null, source, totalPages: 0, mountedNow: 0, alreadyMounted: 0, skipped: 0 };
    }

    let targets;
    try {
      targets = await this.listTargets(port);
    } catch {
      return { connected: false, port, source, totalPages: 0, mountedNow: 0, alreadyMounted: 0, skipped: 0 };
    }

    const pages = filterChatPages(targets);
    let mountedNow = 0;
    let alreadyMounted = 0;
    let skipped = 0;
    const probeExpr = `(() => ({ ready: Boolean(globalThis.__agyStickersOverlayReady), domReady: document.readyState !== 'loading', hasChat: Boolean(document.querySelector('[data-lexical-editor="true"], .agy-composer-footer, [data-testid="user-message-content"]')) }))()`;
    const overlayScript = buildCdpOverlayScript({ baseUrl: this.baseUrl, token: this.token });

    for (const page of pages) {
      try {
        const state = await this.cdpEval(page.webSocketDebuggerUrl, probeExpr);
        if (state?.ready) {
          alreadyMounted++;
          continue;
        }
        if (!state?.domReady || !state?.hasChat) {
          skipped++;
          continue;
        }
        await this.cdpEval(page.webSocketDebuggerUrl, overlayScript);
        mountedNow++;
      } catch {
        skipped++;
      }
    }

    return { connected: true, port, source, totalPages: pages.length, mountedNow, alreadyMounted, skipped };
  }

  startPolling(intervalMs = 3000) {
    if (this.pollTimer) return;
    let running = false;
    const tick = async () => {
      if (running) return;
      running = true;
      try {
        await this.syncOnce();
      } catch {} finally {
        running = false;
      }
    };
    tick();
    this.pollTimer = setInterval(tick, Math.max(1000, Number(intervalMs) || 3000));
    if (typeof this.pollTimer.unref === 'function') this.pollTimer.unref();
  }

  async stop() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (this.server) {
      const srv = this.server;
      this.server = null;
      await new Promise((resolve) => srv.close(() => resolve()));
    }
  }
}

const isEntry =
  process.argv[1] &&
  path.resolve(process.argv[1]).toLowerCase() === path.resolve(fileURLToPath(import.meta.url)).toLowerCase();

if (isEntry) {
  const once = process.argv.includes('--once');
  const controller = new SidecarController();
  controller
    .start()
    .then(async () => {
      if (once) {
        const res = await controller.syncOnce();
        console.log(JSON.stringify(res, null, 2));
        await controller.stop();
        return;
      }
      controller.startPolling(3000);
      const shutdown = async () => {
        await controller.stop();
        process.exit(0);
      };
      process.on('SIGINT', shutdown);
      process.on('SIGTERM', shutdown);
      // Keep event loop alive cleanly while HTTP server listens
    })
    .catch((err) => {
      console.error(`[AGY Stickers Sidecar Error] ${err.message}`);
      process.exit(1);
    });
}
