import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const LOOPBACK_HOST_RE = /^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i;
const LOOPBACK_HTTP_RE = /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i;
const LOOPBACK_WS_RE = /^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i;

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
    const req = http.get(
      { host: '127.0.0.1', port, path: '/json/list', timeout: timeoutMs },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`CDP /json/list returned HTTP ${res.statusCode}`));
        }
        const chunks = [];
        let total = 0;
        res.on('data', (c) => {
          total += c.length;
          if (total <= 4 * 1024 * 1024) chunks.push(c);
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            resolve(Array.isArray(parsed) ? parsed : []);
          } catch (err) {
            reject(err);
          }
        });
      },
    );
    req.on('timeout', () => req.destroy(new Error('CDP /json/list timed out')));
    req.on('error', reject);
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
 * Pure Node.js RFC 6455 loopback-only WebSocket CDP Runtime.evaluate client (Node 18/20/22 zero-warning).
 */
export function cdpEvaluate(wsUrl, expression, { timeoutMs = 4000 } = {}) {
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

    const socket = net.connect({ host, port });
    const timer = setTimeout(() => finish(new Error('CDP Runtime.evaluate timed out')), timeoutMs);

    const finish = (err, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        if (upgraded && !socket.destroyed) socket.write(encodeClientWsFrame(Buffer.alloc(0), 0x8));
      } catch {}
      try { socket.destroy(); } catch {}
      if (err) reject(err);
      else resolve(val);
    };

    socket.on('error', (err) => finish(err));
    socket.on('close', () => {
      if (!settled) finish(new Error('CDP WebSocket closed before response'));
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
      if (rxBuf.length > 8 * 1024 * 1024) return finish(new Error('CDP WebSocket frame exceeded 8 MiB limit'));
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
        const msg = JSON.stringify({
          id: 1,
          method: 'Runtime.evaluate',
          params: { expression: String(expression), returnByValue: true, awaitPromise: false },
        });
        socket.write(encodeClientWsFrame(Buffer.from(msg, 'utf8'), 0x1));
      }

      while (true) {
        const frame = tryConsumeServerWsFrame(rxBuf);
        if (!frame) break;
        rxBuf = frame.remaining;

        if (frame.opcode === 0x9) {
          socket.write(encodeClientWsFrame(frame.payload, 0xa));
          continue;
        }
        if (frame.opcode === 0x8) {
          return finish(new Error('CDP WebSocket closed by target'));
        }
        if (frame.opcode === 0x1 || frame.opcode === 0x0) {
          fragChunks.push(frame.payload);
          if (!frame.fin) continue;
          const text = Buffer.concat(fragChunks).toString('utf8');
          fragChunks = [];
          try {
            const parsedMsg = JSON.parse(text);
            if (parsedMsg.id === 1) {
              if (parsedMsg.error) return finish(new Error(parsedMsg.error.message || 'CDP error'));
              if (parsedMsg.result?.exceptionDetails) {
                return finish(new Error(parsedMsg.result.exceptionDetails.text || 'CDP evaluation exception'));
              }
              return finish(null, parsedMsg.result?.result?.value);
            }
          } catch {}
        }
      }
    });
  });
}
