import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { StickerStore } from '../src/core/store.mjs';
import { defaultPortFile, filterChatPages, cdpEvaluate } from '../src/sidecar/cdp-client.mjs';
import { SidecarController } from '../src/sidecar/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Minimal valid 1x1 PNG
const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c63f8cfc0f01f00050001ff89993d1d0000000049454e44ae426082',
  'hex',
);

function encodeServerWsTextFrame(text) {
  const payload = Buffer.from(text, 'utf8');
  if (payload.length < 126) {
    return Buffer.concat([Buffer.from([0x81, payload.length]), payload]);
  }
  const hdr = Buffer.alloc(4);
  hdr[0] = 0x81;
  hdr[1] = 126;
  hdr.writeUInt16BE(payload.length, 2);
  return Buffer.concat([hdr, payload]);
}

function decodeMaskedClientFrames(buf) {
  const messages = [];
  let offset = 0;
  while (offset + 2 <= buf.length) {
    const opcode = buf[offset] & 0x0f;
    const masked = Boolean(buf[offset + 1] & 0x80);
    let len = buf[offset + 1] & 0x7f;
    let pos = offset + 2;
    if (len === 126) {
      if (pos + 2 > buf.length) break;
      len = buf.readUInt16BE(pos);
      pos += 2;
    } else if (len === 127) {
      if (pos + 8 > buf.length) break;
      len = Number(buf.readBigUInt64BE(pos));
      pos += 8;
    }
    const maskLen = masked ? 4 : 0;
    if (pos + maskLen + len > buf.length) break;
    const payload = Buffer.from(buf.subarray(pos + maskLen, pos + maskLen + len));
    if (masked) {
      const mask = buf.subarray(pos, pos + 4);
      for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
    }
    messages.push({ opcode, payload: payload.toString('utf8') });
    offset = pos + maskLen + len;
  }
  return { messages, remaining: buf.subarray(offset) };
}

test('defaultPortFile resolves Antigravity DevToolsActivePort across Windows, macOS, Linux, and env override', () => {
  assert.equal(
    defaultPortFile('win32', { APPDATA: 'C:\\Users\\Demo\\AppData\\Roaming' }, 'C:\\Users\\Demo'),
    path.join('C:\\Users\\Demo\\AppData\\Roaming', 'Antigravity', 'DevToolsActivePort'),
  );
  assert.equal(
    defaultPortFile('darwin', {}, '/Users/demo'),
    path.join('/Users/demo', 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort'),
  );
  assert.equal(
    defaultPortFile('linux', { XDG_CONFIG_HOME: '/home/demo/.xdg' }, '/home/demo'),
    path.join('/home/demo/.xdg', 'Antigravity', 'DevToolsActivePort'),
  );
  assert.equal(
    defaultPortFile('linux', { AGY_DEVTOOLS_PORT_FILE: '/tmp/custom-port' }, '/home/demo'),
    path.resolve('/tmp/custom-port'),
  );
});

test('filterChatPages strictly keeps loopback Antigravity chat pages and rejects DevTools, Studio, and remote URLs', () => {
  const targets = [
    { id: 'ok1', type: 'page', title: 'Antigravity', url: 'http://127.0.0.1:4100/chat', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/ok1' },
    { id: 'ok2', type: 'page', title: 'Main', url: 'http://localhost:3000/', webSocketDebuggerUrl: 'ws://localhost:9222/devtools/page/ok2' },
    { id: 'bad_devtools', type: 'page', title: 'DevTools', url: 'devtools://devtools/bundled/inspector.html', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/d' },
    { id: 'bad_studio', type: 'page', title: 'AGY Stickers Studio', url: 'http://127.0.0.1:4100/studio.html', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/s' },
    { id: 'bad_worker', type: 'service_worker', title: 'SW', url: 'http://127.0.0.1:4100/sw.js', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/w' },
    { id: 'bad_remote_url', type: 'page', title: 'Remote', url: 'https://evil.example/chat', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/r' },
    { id: 'bad_remote_ws', type: 'page', title: 'RemoteWS', url: 'http://127.0.0.1:4100/chat', webSocketDebuggerUrl: 'ws://evil.example:9222/devtools/page/r' },
  ];
  const filtered = filterChatPages(targets);
  assert.deepEqual(filtered.map((t) => t.id), ['ok1', 'ok2']);
});

test('SidecarController enforces token & loopback origin guards and serves list, prefs, media, media-batch, and pin', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-http-'));
  const store = new StickerStore(tmpDir);
  const added = store.addSticker({ buffer: TINY_PNG, name: '侧车猫', category: '开心大笑', keywords: 'haha' });
  const stk = added.sticker;

  const ctrl = new SidecarController({ dataDir: tmpDir });
  try {
    const { baseUrl } = await ctrl.start();

    // 1. Missing or wrong token -> 401
    const r401 = await fetch(`${baseUrl}/api/list`);
    assert.equal(r401.status, 401);
    assert.equal(r401.headers.get('cache-control'), 'no-store');

    const r401Wrong = await fetch(`${baseUrl}/api/list`, { headers: { 'X-Agy-Stickers-Token': 'wrong-token' } });
    assert.equal(r401Wrong.status, 401);

    // 2. Non-loopback Origin -> 403 even with valid token
    const r403 = await fetch(`${baseUrl}/api/list`, {
      headers: { Origin: 'https://evil.example', 'X-Agy-Stickers-Token': ctrl.token },
    });
    assert.equal(r403.status, 403);

    // 3. Loopback OPTIONS preflight -> 204 with empty body
    const rOpt = await fetch(`${baseUrl}/api/list`, {
      method: 'OPTIONS',
      headers: { Origin: 'http://127.0.0.1:4100' },
    });
    assert.equal(rOpt.status, 204);
    assert.equal(rOpt.headers.get('access-control-allow-origin'), 'http://127.0.0.1:4100');

    const authHeaders = { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrl.token };

    // 4. Valid list + prefs + version + media + media-batch + path traversal rejection
    const listRes = await fetch(`${baseUrl}/api/list`, { headers: authHeaders });
    assert.equal(listRes.status, 200);
    const list = await listRes.json();
    assert.equal(list.length, 1);
    assert.equal(list[0].name, '侧车猫');

    const mediaRes = await fetch(`${baseUrl}/api/media?hash=${stk.hash}&ext=${stk.ext}`, { headers: authHeaders });
    assert.equal(mediaRes.status, 200);
    const mediaBody = await mediaRes.json();
    assert.match(mediaBody.url, /^data:image\/png;base64,/);

    const badMedia = await fetch(`${baseUrl}/api/media?hash=../../etc/passwd&ext=png`, { headers: authHeaders });
    assert.equal(badMedia.status, 404);

    const batchRes = await fetch(`${baseUrl}/api/media-batch`, {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ hash: stk.hash, ext: stk.ext }] }),
    });
    assert.equal(batchRes.status, 200);
    const batchBody = await batchRes.json();
    assert.match(batchBody[`${stk.hash}.${stk.ext}`], /^data:image\/png;base64,/);

    // 5. Pin toggle persists atomically to library.json
    const pinRes = await fetch(`${baseUrl}/api/pin`, {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: stk.id }),
    });
    assert.equal(pinRes.status, 200);
    assert.equal((await pinRes.json()).pinned, true);
    assert.equal(store.readIndex({ fresh: true }).stickers[0].pinned, true);
  } finally {
    await ctrl.stop();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('RFC 6455 loopback CDP client & SidecarController.syncOnce mount ready pages once with zero duplicate injection', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-cdp-'));
  const portFile = path.join(tmpDir, 'DevToolsActivePort');

  // Track simulated pages by ID
  const pageState = {
    p_mounted: { ready: true, domReady: true, hasChat: true, injectedCount: 0 },
    p_loading: { ready: false, domReady: false, hasChat: false, injectedCount: 0 },
    p_target: { ready: false, domReady: true, hasChat: true, injectedCount: 0, lastInjectedLen: 0 },
  };

  let cdpPort = 0;
  const cdpServer = http.createServer((req, res) => {
    if (req.url === '/json/list') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify([
          { id: 'p_mounted', type: 'page', title: 'Chat 1', url: 'http://127.0.0.1:4100/c1', webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_mounted` },
          { id: 'p_loading', type: 'page', title: 'Chat 2', url: 'http://127.0.0.1:4100/c2', webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_loading` },
          { id: 'p_target', type: 'page', title: 'Chat 3', url: 'http://127.0.0.1:4100/c3', webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_target` },
          { id: 'p_devtools', type: 'page', title: 'DevTools', url: 'devtools://devtools/bundled/inspector.html', webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_devtools` },
        ]),
      );
      return;
    }
    res.writeHead(404);
    res.end();
  });

  cdpServer.on('upgrade', (req, socket) => {
    const key = req.headers['sec-websocket-key'];
    const accept = crypto.createHash('sha1').update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');
    socket.write(
      ['HTTP/1.1 101 Switching Protocols', 'Upgrade: websocket', 'Connection: Upgrade', `Sec-WebSocket-Accept: ${accept}`, '', ''].join('\r\n'),
    );
    const pageId = String(req.url || '').split('/').pop();
    let rx = Buffer.alloc(0);
    socket.on('data', (chunk) => {
      rx = Buffer.concat([rx, chunk]);
      const { messages, remaining } = decodeMaskedClientFrames(rx);
      rx = remaining;
      for (const m of messages) {
        if (m.opcode === 0x8) return socket.end();
        if (m.opcode !== 0x1) continue;
        const rpc = JSON.parse(m.payload);
        const expr = String(rpc.params?.expression || '');
        const st = pageState[pageId];
        let value = null;
        if (expr.includes('hasChat')) {
          value = { ready: st.ready, domReady: st.domReady, hasChat: st.hasChat };
        } else if (expr.includes('__agyStickersOverlayReady')) {
          st.injectedCount++;
          st.lastInjectedLen = expr.length;
          st.ready = true;
          value = true;
        }
        const reply = JSON.stringify({ id: rpc.id, result: { result: { value } } });
        socket.write(encodeServerWsTextFrame(reply));
      }
    });
  });

  await new Promise((resolve) => cdpServer.listen(0, '127.0.0.1', resolve));
  cdpPort = cdpServer.address().port;
  fs.writeFileSync(portFile, `${cdpPort}\n/devtools/browser/test\n`, 'utf8');

  const ctrl = new SidecarController({ dataDir: tmpDir, portFile, env: {} });
  try {
    // Reject non-loopback WebSocket URL strictly
    await assert.rejects(() => cdpEvaluate('ws://evil.example:9222/devtools/page/1', '1+1'), /non-loopback/i);

    // First sync mounts p_target (large >15KB extended WS frame), skips p_loading, sees p_mounted already mounted
    const r1 = await ctrl.syncOnce();
    assert.equal(r1.connected, true);
    assert.equal(r1.totalPages, 3);
    assert.equal(r1.mountedNow, 1);
    assert.equal(r1.alreadyMounted, 1);
    assert.equal(r1.skipped, 1);
    assert.equal(pageState.p_target.injectedCount, 1);
    assert.ok(pageState.p_target.lastInjectedLen > 15000, 'Full overlay script (>15KB) should cross RFC 6455 126-len frame cleanly');

    // Second sync must NOT re-inject p_target
    const r2 = await ctrl.syncOnce();
    assert.equal(r2.mountedNow, 0);
    assert.equal(r2.alreadyMounted, 2);
    assert.equal(r2.skipped, 1);
    assert.equal(pageState.p_target.injectedCount, 1);
  } finally {
    await ctrl.stop();
    await new Promise((resolve) => cdpServer.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('CLI sidecar-enable/status/disable lifecycle works cleanly in isolated plugin dir and dist/server.mjs stays pure', () => {
  const serverBundle = fs.readFileSync(path.join(ROOT, 'dist', 'server.mjs'), 'utf8');
  assert.doesNotMatch(serverBundle, /DevToolsActivePort|SidecarController/, 'Core MCP server bundle must stay free of sidecar/desktop daemon code');
  assert.ok(fs.existsSync(path.join(ROOT, 'dist', 'sidecar.mjs')), 'dist/sidecar.mjs should be built');

  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-cli-'));
  const pluginDir = path.join(tmpBase, 'agy-stickers');
  const dataDir = path.join(tmpBase, 'data');
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', pluginDir, '--data-dir', dataDir], { encoding: 'utf8' });

    // Pure core install MUST NOT auto-create sidecars/
    assert.equal(fs.existsSync(path.join(pluginDir, 'sidecars')), false);

    // Explicit sidecar-enable creates sidecars/agy_stickers/sidecar.json
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-enable', '--dir', pluginDir], { encoding: 'utf8' });
    const cfgPath = path.join(pluginDir, 'sidecars', 'agy_stickers', 'sidecar.json');
    assert.equal(fs.existsSync(cfgPath), true);
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    assert.equal(cfg.command, 'node');
    assert.deepEqual(cfg.args, ['../../dist/sidecar.mjs']);

    const statusOut = JSON.parse(
      execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-status', '--dir', pluginDir, '--data-dir', dataDir], {
        encoding: 'utf8',
      }),
    );
    assert.equal(statusOut.enabled, true);

    // sidecar-disable removes sidecars cleanly
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-disable', '--dir', pluginDir], { encoding: 'utf8' });
    assert.equal(fs.existsSync(cfgPath), false);
    assert.equal(fs.existsSync(path.join(pluginDir, 'sidecars')), false);
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});
