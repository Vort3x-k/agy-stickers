import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const LOOPBACK_HOST_RE = /^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i;
const LOOPBACK_HTTP_RE = /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i;
const LOOPBACK_WS_RE = /^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i;
const MAX_WS_MESSAGE_BYTES = 8 * 1024 * 1024;
const MAX_HTTP_LIST_BYTES = 4 * 1024 * 1024;

export function isLoopbackHostname(hostname) {
  return LOOPBACK_HOST_RE.test(String(hostname || '').trim());
}

/**
 * Resolves Antigravity's Chromium DevToolsActivePort file across Windows, macOS, and Linux.
 */
export function defaultPortFile(platform = process.platform, env = process.env, home = os.homedir()) {
  if (env?.AGY_DEVTOOLS_PORT_FILE) return path.resolve(env.AGY_DEVTOOLS_PORT_FILE);
  if (platform === 'win32') {
    const appData = env?.APPDATA || path.join(home, 'AppData', 'Roaming');
    return path.join(appData, 'Antigravity', 'DevToolsActivePort');
  }
  if (platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort');
  }
  const xdg = env?.XDG_CONFIG_HOME || path.join(home, '.config');
  return path.join(xdg, 'Antigravity', 'DevToolsActivePort');
}

export function readDevToolsPort({ portFile = defaultPortFile(), env = process.env } = {}) {
  const envPort = Number.parseInt(String(env?.AGY_CDP_PORT || ''), 10);
  if (Number.isInteger(envPort) && envPort > 0 && envPort <= 65535) {
    return { port: envPort, source: 'env:AGY_CDP_PORT', portFile };
  }
  try {
    if (!fs.existsSync(portFile)) return { port: null, source: 'missing', portFile };
    const firstLine = fs.readFileSync(portFile, 'utf8').split(/\r?\n/, 1)[0].trim();
    const port = Number.parseInt(firstLine, 10);
    if (Number.isInteger(port) && port > 0 && port <= 65535) {
      return { port, source: 'DevToolsActivePort', portFile };
    }
  } catch {}
  return { port: null, source: 'invalid', portFile };
}

export function listDevToolsTargets(port, { timeoutMs = 2000 } = {}) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let req = null;
    const finish = (err, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) {
        try { req?.destroy(); } catch {}
        reject(err);
      } else {
        resolve(val);
      }
    };

    const timer = setTimeout(() => finish(new Error('CDP /json/list timed out')), timeoutMs);

    req = http.get({ host: '127.0.0.1', port, path: '/json/list' }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        return finish(new Error(`CDP /json/list returned HTTP ${res.statusCode}`));
      }
      const chunks = [];
      let total = 0;
      let completed = false;
      res.on('data', (c) => {
        total += c.length;
        if (total > MAX_HTTP_LIST_BYTES) {
          res.destroy();
          return finish(new Error('CDP /json/list exceeded 4 MiB limit'));
        }
        chunks.push(c);
      });
      res.on('aborted', () => finish(new Error('CDP /json/list response aborted')));
      res.on('error', (err) => finish(err));
      res.on('end', () => {
        completed = true;
        try {
          const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          finish(null, Array.isArray(parsed) ? parsed : []);
        } catch (err) {
          finish(err);
        }
      });
      res.on('close', () => {
        if (!completed) finish(new Error('CDP /json/list connection closed prematurely'));
      });
    });
    req.on('error', (err) => finish(err));
  });
}

/**
 * Selects only eligible loopback Antigravity chat page targets, skipping DevTools, extensions, and sidepanels/Studio iframes.
 */
export function filterChatPages(targets) {
  if (!Array.isArray(targets)) return [];
  return targets.filter((t) => {
    if (!t || t.type !== 'page') return false;
    const ws = String(t.webSocketDebuggerUrl || '');
    const url = String(t.url || '');
    const title = String(t.title || '');
    if (!LOOPBACK_WS_RE.test(ws)) return false;
    if (!LOOPBACK_HTTP_RE.test(url)) return false;
    if (/devtools|chrome-extension|about:blank/i.test(url)) return false;
    if (/agy stickers studio|mcp-app/i.test(title) || /\/studio\.html/i.test(url)) return false;
    return true;
  });
}

function encodeClientWsFrame(payloadBuf, opcode = 0x1) {
  const len = payloadBuf.length;
  const mask = crypto.randomBytes(4);
  let header;
  if (len < 126) {
    header = Buffer.alloc(6);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | len;
    mask.copy(header, 2);
  } else if (len < 65536) {
    header = Buffer.alloc(8);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | 126;
    header.writeUInt16BE(len, 2);
    mask.copy(header, 4);
  } else {
    header = Buffer.alloc(14);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | 127;
    header.writeBigUInt64BE(BigInt(len), 2);
    mask.copy(header, 10);
  }
  const masked = Buffer.allocUnsafe(len);
  for (let i = 0; i < len; i++) masked[i] = payloadBuf[i] ^ mask[i & 3];
  return Buffer.concat([header, masked]);
}

function tryConsumeServerWsFrame(buf) {
  if (buf.length < 2) return null;
  const fin = Boolean(buf[0] & 0x80);
  const opcode = buf[0] & 0x0f;
  const isMasked = Boolean(buf[1] & 0x80);
  let payloadLen = buf[1] & 0x7f;
  let offset = 2;
  if (payloadLen === 126) {
    if (buf.length < 4) return null;
    payloadLen = buf.readUInt16BE(2);
    offset = 4;
  } else if (payloadLen === 127) {
    if (buf.length < 10) return null;
    payloadLen = Number(buf.readBigUInt64BE(2));
    offset = 10;
  }
  if (!Number.isSafeInteger(payloadLen) || payloadLen > MAX_WS_MESSAGE_BYTES) {
    throw new Error('CDP WebSocket frame exceeded 8 MiB limit');
  }
  const maskLen = isMasked ? 4 : 0;
  if (buf.length < offset + maskLen + payloadLen) return null;
  const payload = Buffer.from(buf.subarray(offset + maskLen, offset + maskLen + payloadLen));
  if (isMasked) {
    const mask = buf.subarray(offset, offset + 4);
    for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
  }
  return { fin, opcode, payload, remaining: buf.subarray(offset + maskLen + payloadLen) };
}

/**
 * Pure Node.js RFC 6455 loopback-only CDP WebSocket session helper (Node 18/20/22 zero-warning).
 * Runs `handler(send)` where `send(method, params)` resolves the CDP result object.
 */
export function withCdpSession(wsUrl, handler, { timeoutMs = 4000 } = {}) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(String(wsUrl || ''));
    } catch {
      return reject(new Error('Invalid CDP WebSocket URL'));
    }
    if (parsed.protocol !== 'ws:' || !isLoopbackHostname(parsed.hostname)) {
      return reject(new Error('Refusing non-loopback CDP WebSocket endpoint'));
    }

    const port = Number(parsed.port || 80);
    const host = parsed.hostname === '::1' || parsed.hostname === '[::1]' ? '::1' : parsed.hostname;
    const reqPath = (parsed.pathname || '/') + (parsed.search || '');
    const wsKey = crypto.randomBytes(16).toString('base64');
    const expectedAccept = crypto
      .createHash('sha1')
      .update(wsKey + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
      .digest('base64');

    let settled = false;
    let upgraded = false;
    let rxBuf = Buffer.alloc(0);
    let fragChunks = [];
    let fragBytes = 0;
    let inFragment = false;
    let nextId = 1;
    const pending = new Map();

    const socket = net.connect({ host, port });
    const timer = setTimeout(() => finish(new Error('CDP session timed out')), timeoutMs);

    const rejectPending = (err) => {
      for (const { reject: rej } of pending.values()) rej(err);
      pending.clear();
    };

    const finish = (err, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) rejectPending(err);
      try {
        if (upgraded && !socket.destroyed) socket.write(encodeClientWsFrame(Buffer.alloc(0), 0x8));
      } catch {}
      try { socket.destroy(); } catch {}
      if (err) reject(err);
      else resolve(val);
    };

    const send = (method, params = {}) =>
      new Promise((res, rej) => {
        if (settled || !upgraded) return rej(new Error('CDP session is not open'));
        const id = nextId++;
        pending.set(id, { resolve: res, reject: rej });
        const msg = JSON.stringify({ id, method, params });
        try {
          socket.write(encodeClientWsFrame(Buffer.from(msg, 'utf8'), 0x1));
        } catch (err) {
          pending.delete(id);
          rej(err);
        }
      });

    socket.on('error', (err) => finish(err));
    socket.on('close', () => {
      if (!settled) finish(new Error('CDP WebSocket closed before completion'));
    });

    socket.on('connect', () => {
      const handshake = [
        `GET ${reqPath} HTTP/1.1`,
        `Host: ${parsed.host}`,
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Key: ${wsKey}`,
        'Sec-WebSocket-Version: 13',
        '',
        '',
      ].join('\r\n');
      socket.write(handshake);
    });

    socket.on('data', (chunk) => {
      rxBuf = Buffer.concat([rxBuf, chunk]);
      if (rxBuf.length > MAX_WS_MESSAGE_BYTES) return finish(new Error('CDP WebSocket receive buffer exceeded 8 MiB limit'));

      if (!upgraded) {
        const hdrEnd = rxBuf.indexOf('\r\n\r\n');
        if (hdrEnd < 0) return;
        const headerStr = rxBuf.subarray(0, hdrEnd).toString('utf8');
        rxBuf = rxBuf.subarray(hdrEnd + 4);
        if (!/^HTTP\/1\.1 101\b/i.test(headerStr)) {
          return finish(new Error(`CDP WebSocket upgrade failed: ${headerStr.split('\r\n', 1)[0]}`));
        }
        const acceptMatch = headerStr.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);
        if (!acceptMatch || acceptMatch[1].trim() !== expectedAccept) {
          return finish(new Error('CDP WebSocket Sec-WebSocket-Accept mismatch'));
        }
        upgraded = true;
        Promise.resolve()
          .then(() => handler(send))
          .then((result) => finish(null, result))
          .catch((err) => finish(err));
      }

      while (!settled) {
        let frame;
        try {
          frame = tryConsumeServerWsFrame(rxBuf);
        } catch (err) {
          return finish(err);
        }
        if (!frame) break;
        rxBuf = frame.remaining;

        if (frame.opcode === 0x9) {
          socket.write(encodeClientWsFrame(frame.payload, 0xa));
          continue;
        }
        if (frame.opcode === 0xa) continue;
        if (frame.opcode === 0x8) {
          return finish(new Error('CDP WebSocket closed by target'));
        }
        if (frame.opcode === 0x0) {
          if (!inFragment) return finish(new Error('Unexpected WebSocket continuation frame'));
        } else if (frame.opcode === 0x1 || frame.opcode === 0x2) {
          if (inFragment) return finish(new Error('Interleaved WebSocket data frame inside fragmented message'));
          inFragment = !frame.fin;
        } else {
          return finish(new Error(`Unsupported WebSocket opcode: ${frame.opcode}`));
        }

        fragBytes += frame.payload.length;
        if (fragBytes > MAX_WS_MESSAGE_BYTES) {
          return finish(new Error('CDP WebSocket message exceeded 8 MiB cumulative limit'));
        }
        fragChunks.push(frame.payload);
        if (!frame.fin) continue;

        const text = Buffer.concat(fragChunks).toString('utf8');
        fragChunks = [];
        fragBytes = 0;
        inFragment = false;

        try {
          const parsedMsg = JSON.parse(text);
          if (parsedMsg && typeof parsedMsg.id === 'number' && pending.has(parsedMsg.id)) {
            const entry = pending.get(parsedMsg.id);
            pending.delete(parsedMsg.id);
            if (parsedMsg.error) entry.reject(new Error(parsedMsg.error.message || 'CDP error'));
            else entry.resolve(parsedMsg.result);
          }
        } catch {}
      }
    });
  });
}

export function cdpEvaluate(wsUrl, expression, { timeoutMs = 4000, contextId = undefined } = {}) {
  return withCdpSession(
    wsUrl,
    async (send) => {
      const params = { expression: String(expression), returnByValue: true, awaitPromise: false };
      if (contextId !== undefined) params.contextId = contextId;
      const res = await send('Runtime.evaluate', params);
      if (res?.exceptionDetails) throw new Error(res.exceptionDetails.text || 'CDP evaluation exception');
      return res?.result?.value;
    },
    { timeoutMs },
  );
}
