import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_VERSION } from '../core/version.mjs';
import { atomicWriteFileSync } from '../core/fs-lock.mjs';
import { isMainEntry } from '../core/runtime.mjs';
import { StickerStore, resolveDataDir } from '../core/store.mjs';
import { buildCdpOverlayScript } from '../desktop/overlay.mjs';
import { defaultPortFile, filterChatPages, listDevToolsTargets, readDevToolsPort, withCdpSession } from './cdp-client.mjs';

const MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const LOOPBACK_ORIGIN_RE = /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i;
const MAX_LRU_BYTES = 48 * 1024 * 1024;
const MAX_LRU_ITEMS = 512;
const MAX_JSON_BODY = 64 * 1024;
const SIDECAR_LEASE_TTL_MS = 15000;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === 'EPERM';
  }
}

function sleepSync(ms) {
  try {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  } catch {}
}

function writeAllSync(fd, str) {
  const buf = Buffer.from(str, 'utf8');
  let offset = 0;
  while (offset < buf.length) {
    const n = fs.writeSync(fd, buf, offset, buf.length - offset);
    if (!n || n <= 0) {
      const err = new Error('Short write on lock file');
      err.code = 'ESHORTWRITE';
      throw err;
    }
    offset += n;
  }
}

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

function normalizeOrigin(rawUrl) {
  try {
    const u = new URL(String(rawUrl || ''));
    return LOOPBACK_ORIGIN_RE.test(u.origin) ? u.origin : '';
  } catch {
    return '';
  }
}

function sendJson(res, statusCode, payload, allowedOrigin = '') {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Headers'] = 'Content-Type, X-Agy-Stickers-Token';
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
  }
  res.writeHead(statusCode, headers);
  if (statusCode === 204) return res.end();
  res.end(JSON.stringify(payload));
}

export class SidecarController {
  constructor({
    dataDir,
    portFile = defaultPortFile(),
    env = process.env,
    cdpSession = withCdpSession,
    listTargets = listDevToolsTargets,
    allowedOrigins = [],
  } = {}) {
    this.dataDir = resolveDataDir(dataDir);
    this.indexPath = path.join(this.dataDir, 'library.json');
    this.mediaDir = path.join(this.dataDir, 'media');
    this.leasePath = path.join(this.dataDir, '.sidecar-lease.json');
    this.portFile = portFile;
    this.env = env;
    this.cdpSession = cdpSession;
    this.listTargets = listTargets;

    this.instanceId = crypto.randomBytes(12).toString('hex');
    this.token = crypto.randomBytes(24).toString('hex');
    this.allowedOrigins = new Set();
    for (const orig of allowedOrigins || []) {
      const norm = normalizeOrigin(orig);
      if (norm) this.allowedOrigins.add(norm);
    }

    this.server = null;
    this.port = 0;
    this.baseUrl = '';
    this.pollTimer = null;

    this._libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, sig: '0:0:0', valid: false };
    this._mediaLru = new Map();
    this._mediaLruBytes = 0;
  }

  _ensureLibraryCache() {
    try {
      const st = fs.statSync(this.indexPath);
      if (
        this._libCache.valid &&
        this._libCache.mtimeMs === st.mtimeMs &&
        this._libCache.size === st.size &&
        this._libCache.ino === st.ino &&
        this._libCache.ctimeMs === st.ctimeMs
      ) {
        return this._libCache;
      }
      const doc = JSON.parse(fs.readFileSync(this.indexPath, 'utf8'));
      if (!doc || typeof doc !== 'object' || !Array.isArray(doc.stickers)) {
        return this._libCache.valid ? this._libCache : null;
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
      const updatedAt = typeof doc.updatedAt === 'string' ? doc.updatedAt : '';
      this._libCache = {
        mtimeMs: st.mtimeMs,
        size: st.size,
        ino: st.ino,
        ctimeMs: st.ctimeMs,
        list,
        prefs,
        sig: `${st.mtimeMs}:${st.size}:${st.ino}:${updatedAt}`,
        valid: true,
      };
      return this._libCache;
    } catch (err) {
      if (err?.code === 'ENOENT') {
        this._libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, sig: '0:0:0', valid: true };
        return this._libCache;
      }
      return this._libCache.valid ? this._libCache : null;
    }
  }

  _readMediaUrl(hash, ext) {
    if (!/^[a-f0-9]{64}$/.test(hash) || !Object.hasOwn(MIME_BY_EXT, ext)) return null;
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
    const rawOrigin = String(req.headers.origin || '');
    let verifiedOrigin = '';
    if (rawOrigin) {
      const norm = normalizeOrigin(rawOrigin);
      if (!norm || !this.allowedOrigins.has(norm)) {
        return sendJson(res, 403, { error: 'Forbidden origin' });
      }
      verifiedOrigin = norm;
    }

    if (req.method === 'OPTIONS') {
      return sendJson(res, 204, {}, verifiedOrigin);
    }

    const providedToken = req.headers['x-agy-stickers-token'];
    if (!tokenEquals(providedToken, this.token)) {
      return sendJson(res, 401, { error: 'Unauthorized' }, verifiedOrigin);
    }

    let url;
    try {
      url = new URL(req.url || '/', `http://127.0.0.1:${this.port || 1}`);
    } catch {
      return sendJson(res, 400, { error: 'Bad request URL' }, verifiedOrigin);
    }

    const pathname = url.pathname;
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, mode: 'sidecar', version: APP_VERSION, instanceId: this.instanceId }, verifiedOrigin);
    }
    if (req.method === 'GET' && pathname === '/api/version') {
      const cache = this._ensureLibraryCache();
      if (!cache) return sendJson(res, 503, { error: 'Library temporarily unavailable' }, verifiedOrigin);
      return sendJson(res, 200, { sig: cache.sig }, verifiedOrigin);
    }
    if (req.method === 'GET' && pathname === '/api/list') {
      const cache = this._ensureLibraryCache();
      if (!cache) return sendJson(res, 503, { error: 'Library temporarily unavailable' }, verifiedOrigin);
      return sendJson(res, 200, cache.list, verifiedOrigin);
    }
    if (req.method === 'GET' && pathname === '/api/prefs') {
      const cache = this._ensureLibraryCache();
      if (!cache) return sendJson(res, 503, { error: 'Library temporarily unavailable' }, verifiedOrigin);
      return sendJson(res, 200, cache.prefs, verifiedOrigin);
    }
    if (req.method === 'GET' && pathname === '/api/media') {
      const hash = String(url.searchParams.get('hash') || '');
      const ext = String(url.searchParams.get('ext') || '');
      const dataUrl = this._readMediaUrl(hash, ext);
      if (!dataUrl) return sendJson(res, 404, { error: 'Not found' }, verifiedOrigin);
      return sendJson(res, 200, { url: dataUrl }, verifiedOrigin);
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
        return sendJson(res, 200, out, verifiedOrigin);
      } catch (err) {
        return sendJson(res, 400, { error: err.message }, verifiedOrigin);
      }
    }
    if (req.method === 'POST' && pathname === '/api/pin') {
      try {
        const body = await readJsonBody(req);
        const store = new StickerStore(this.dataDir, { createDirs: false });
        const target = body?.id || body?.name;
        if (!target) return sendJson(res, 400, { error: 'Missing id or name' }, verifiedOrigin);
        const updated = store.togglePin(String(target));
        this._libCache.mtimeMs = -1;
        return sendJson(res, 200, { pinned: Boolean(updated?.pinned) }, verifiedOrigin);
      } catch (err) {
        return sendJson(res, 400, { error: err.message }, verifiedOrigin);
      }
    }
    return sendJson(res, 404, { error: 'Not found' }, verifiedOrigin);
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

  _readLeaseStrict() {
    let raw = '';
    try {
      raw = fs.readFileSync(this.leasePath, 'utf8');
    } catch (err) {
      if (err?.code === 'ENOENT') return { status: 'missing' };
      return { status: 'io_error', code: err?.code || 'EIO' };
    }
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { status: 'corrupt' };
      return { status: 'ok', lease: parsed };
    } catch {
      return { status: 'corrupt' };
    }
  }

  _withLeaseGcLock(fn, { maxRetries = 3, retryMs = 25 } = {}) {
    const gcPath = `${this.leasePath}.gc`;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const gcToken = `${process.pid}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
      let gcFd = null;
      try {
        gcFd = fs.openSync(gcPath, 'wx');
        try {
          writeAllSync(gcFd, `${process.pid}\n${Date.now()}\n${gcToken}\n`);
        } catch {
          try { fs.closeSync(gcFd); } catch {}
          gcFd = null;
          try { fs.unlinkSync(gcPath); } catch {}
          return { acquired: false, value: undefined };
        }
        try {
          return { acquired: true, value: fn() };
        } finally {
          if (gcFd !== null) {
            try { fs.closeSync(gcFd); } catch {}
            gcFd = null;
            try {
              if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
            } catch {}
          }
        }
      } catch (gcErr) {
        if (gcErr?.code === 'EEXIST') {
          try {
            const gcStat = fs.statSync(gcPath);
            const gcAge = Date.now() - gcStat.mtimeMs;
            let gcRaw = '';
            let readOk = false;
            try {
              gcRaw = fs.readFileSync(gcPath, 'utf8');
              readOk = true;
            } catch {}
            if (readOk) {
              const nl = gcRaw.indexOf('\n');
              const firstLine = (nl >= 0 ? gcRaw.slice(0, nl) : gcRaw).replace(/\r$/, '');
              const gcPid = /^\d+$/.test(firstLine) ? Number.parseInt(firstLine, 10) : 0;
              if ((!isPidAlive(gcPid) && gcAge > 5000) || gcAge > 30000 || gcAge < -5000) {
                const reStat = fs.statSync(gcPath);
                const reRaw = fs.readFileSync(gcPath, 'utf8');
                if (reStat.ino === gcStat.ino && reRaw === gcRaw) {
                  fs.unlinkSync(gcPath);
                }
              }
            } else if (gcAge > 30000 || gcAge < -5000) {
              fs.unlinkSync(gcPath);
            }
          } catch {}
          if (attempt < maxRetries) {
            sleepSync(retryMs);
            continue;
          }
          return { acquired: false, value: undefined };
        }
        return { acquired: false, value: undefined };
      }
    }
    return { acquired: false, value: undefined };
  }

  _holdsLease() {
    const cur = this._readLeaseStrict();
    if (cur.status !== 'ok') return false;
    return (
      cur.lease.instanceId === this.instanceId &&
      Date.now() - Number(cur.lease.ts || 0) < SIDECAR_LEASE_TTL_MS
    );
  }

  _claimOrRenewLease() {
    try { fs.mkdirSync(this.dataDir, { recursive: true }); } catch { return false; }
    const res = this._withLeaseGcLock(() => {
      const now = Date.now();
      const payload = JSON.stringify({ instanceId: this.instanceId, pid: process.pid, ts: now });
      const cur = this._readLeaseStrict();

      if (cur.status === 'io_error') return false;

      if (cur.status === 'corrupt') {
        try {
          const age = now - fs.statSync(this.leasePath).mtimeMs;
          if (!(age > 3000 || age < -3000)) return false;
        } catch {
          return false;
        }
        try {
          atomicWriteFileSync(this.leasePath, payload);
          return true;
        } catch {
          return false;
        }
      }

      if (cur.status === 'ok') {
        if (cur.lease.instanceId === this.instanceId) {
          try {
            atomicWriteFileSync(this.leasePath, payload);
            return true;
          } catch {
            return false;
          }
        }
        const activeOther =
          cur.lease.instanceId &&
          now - Number(cur.lease.ts || 0) < SIDECAR_LEASE_TTL_MS &&
          isPidAlive(Number(cur.lease.pid));
        if (activeOther) return false;
      }

      try {
        atomicWriteFileSync(this.leasePath, payload);
        return true;
      } catch {
        return false;
      }
    });
    return Boolean(res.acquired && res.value);
  }

  _releaseLease() {
    this._withLeaseGcLock(
      () => {
        try {
          const st1 = fs.statSync(this.leasePath);
          const raw1 = fs.readFileSync(this.leasePath, 'utf8');
          const parsed = JSON.parse(raw1);
          if (parsed && typeof parsed === 'object' && parsed.instanceId === this.instanceId) {
            const st2 = fs.statSync(this.leasePath);
            const raw2 = fs.readFileSync(this.leasePath, 'utf8');
            if (st2.ino === st1.ino && raw2 === raw1) {
              fs.unlinkSync(this.leasePath);
            }
          }
        } catch {}
      },
      { maxRetries: 3, retryMs: 20 },
    );
  }

  async syncOnce() {
    if (!this.server) await this.start();
    if (!this._claimOrRenewLease()) {
      return { connected: true, port: null, source: 'lease_busy', totalPages: 0, mountedNow: 0, alreadyMounted: 0, skipped: 0 };
    }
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
    if (!this._holdsLease()) {
      return { connected: true, port: null, source: 'lease_busy', totalPages: 0, mountedNow: 0, alreadyMounted: 0, skipped: 0 };
    }

    const pages = filterChatPages(targets);
    let mountedNow = 0;
    let alreadyMounted = 0;
    let skipped = 0;

    // Require genuine Antigravity-proprietary `.agy-*` DOM anchors (never generic `user-message-content` alone)
    const probeExpr = `(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`;

    const overlayScript = buildCdpOverlayScript({
      baseUrl: this.baseUrl,
      token: this.token,
      instanceId: this.instanceId,
    });

    for (const page of pages) {
      const expectedOrigin = normalizeOrigin(page.url);
      if (!expectedOrigin) {
        skipped++;
        continue;
      }
      try {
        const outcome = await this.cdpSession(page.webSocketDebuggerUrl, async (send) => {
          // Step 1: Verify frame tree & exact top-frame origin before any evaluation
          const tree = await send('Page.getFrameTree', {});
          const frame = tree?.frameTree?.frame;
          const frameId = frame?.id;
          const frameOrigin = normalizeOrigin(frame?.url || page.url);
          if (!frameId || frameOrigin !== expectedOrigin) return 'skipped';

          const needsMountState = (st) => {
            if (!st || !st.domReady || !st.isAntigravity || st.origin !== expectedOrigin) return 'skipped';
            if (st.domTag === 'ipc' || st.domTag === `sidecar:${this.instanceId}`) {
              return 'already';
            }
            return 'mount';
          };

          // Step 2: Secret-free fast pre-check in default context so steady-state polling NEVER leaks isolated worlds
          const fastProbe = await send('Runtime.evaluate', {
            expression: probeExpr,
            returnByValue: true,
            awaitPromise: false,
          });
          const fastVerdict = needsMountState(fastProbe?.result?.value);
          if (fastVerdict !== 'mount') return fastVerdict;

          // Step 3: Create an isolated execution world ONLY when mounting, so page JS can NEVER inspect HTTP_TOKEN or intercept fetch
          const world = await send('Page.createIsolatedWorld', {
            frameId,
            worldName: 'agy-stickers-isolated',
            grantUniveralAccess: false,
          });
          const contextId = world?.executionContextId;
          if (typeof contextId !== 'number') return 'skipped';

          // Step 4: Re-verify host identity & mount state inside the tamper-proof isolated world before granting origin or exposing token
          const isoProbe = await send('Runtime.evaluate', {
            contextId,
            expression: probeExpr,
            returnByValue: true,
            awaitPromise: false,
          });
          const isoVerdict = needsMountState(isoProbe?.result?.value);
          if (isoVerdict !== 'mount') return isoVerdict;

          if (!this._holdsLease()) return 'skipped';
          // Bind verified origin to CORS allowlist right before injecting overlay into isolated world
          this.allowedOrigins.add(expectedOrigin);
          const mountRes = await send('Runtime.evaluate', {
            contextId,
            expression: overlayScript,
            returnByValue: true,
            awaitPromise: false,
          });
          if (mountRes?.exceptionDetails) return 'skipped';
          return 'mounted';
        });

        if (outcome === 'mounted') mountedNow++;
        else if (outcome === 'already') alreadyMounted++;
        else skipped++;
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
    this._releaseLease();
    if (this.server) {
      const srv = this.server;
      this.server = null;
      await new Promise((resolve) => srv.close(() => resolve()));
    }
  }
}

if (isMainEntry(import.meta.url)) {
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
    })
    .catch((err) => {
      console.error(`[AGY Stickers Sidecar Error] ${err.message}`);
      process.exit(1);
    });
}
