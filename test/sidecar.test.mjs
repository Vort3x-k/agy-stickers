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

test('SidecarController enforces token & bound origin allowlist and serves list, prefs, media, media-batch, and pin', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-http-'));
  const store = new StickerStore(tmpDir);
  const added = store.addSticker({ buffer: TINY_PNG, name: '侧车猫', category: '开心大笑', keywords: 'haha', lore: 'sidecar lore check' });
  const stk = added.sticker;

  const ctrl = new SidecarController({ dataDir: tmpDir, allowedOrigins: ['http://127.0.0.1:4100'] });
  try {
    const { baseUrl } = await ctrl.start();

    // 1. Missing or wrong token -> 401
    const r401 = await fetch(`${baseUrl}/api/list`);
    assert.equal(r401.status, 401);
    assert.equal(r401.headers.get('cache-control'), 'no-store');

    const r401Wrong = await fetch(`${baseUrl}/api/list`, { headers: { 'X-Agy-Stickers-Token': 'wrong-token' } });
    assert.equal(r401Wrong.status, 401);

    // 2. Non-loopback Origin AND unbound loopback port Origin -> 403 even with valid token!
    for (const badOrigin of ['https://evil.example', 'http://127.0.0.1:9999']) {
      const r403 = await fetch(`${baseUrl}/api/list`, {
        headers: { Origin: badOrigin, 'X-Agy-Stickers-Token': ctrl.token },
      });
      assert.equal(r403.status, 403, `Unbound origin ${badOrigin} must be rejected`);
    }

    // 3. Bound loopback OPTIONS preflight -> 204 with empty body
    const rOpt = await fetch(`${baseUrl}/api/list`, {
      method: 'OPTIONS',
      headers: { Origin: 'http://127.0.0.1:4100' },
    });
    assert.equal(rOpt.status, 204);
    assert.equal(await rOpt.text(), '');
    assert.equal(rOpt.headers.get('access-control-allow-origin'), 'http://127.0.0.1:4100');

    const authHeaders = { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrl.token };

    // 4. Valid list + media + path traversal rejection + media-batch
    const listRes = await fetch(`${baseUrl}/api/list`, { headers: authHeaders });
    assert.equal(listRes.status, 200);
    const list = await listRes.json();
    assert.equal(list.length, 1);
    assert.equal(list[0].name, '侧车猫');
    assert.equal(list[0].lore, 'sidecar lore check');

    const prefsRes = await fetch(`${baseUrl}/api/prefs`, { headers: authHeaders });
    assert.equal(prefsRes.status, 200);
    assert.deepEqual((await prefsRes.json()).customAliases, {});

    const mediaRes = await fetch(`${baseUrl}/api/media?hash=${stk.hash}&ext=${stk.ext}`, { headers: authHeaders });
    assert.equal(mediaRes.status, 200);
    assert.match((await mediaRes.json()).url, /^data:image\/png;base64,/);

    const badMedia = await fetch(`${baseUrl}/api/media?hash=../../etc/passwd&ext=png`, { headers: authHeaders });
    assert.equal(badMedia.status, 404);

    const batchRes = await fetch(`${baseUrl}/api/media-batch`, {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ hash: stk.hash, ext: stk.ext }] }),
    });
    assert.equal(batchRes.status, 200);
    assert.match((await batchRes.json())[`${stk.hash}.${stk.ext}`], /^data:image\/png;base64,/);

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

test('Isolated-world CDP mount skips non-Antigravity pages, respects IPC guard, avoids duplicate mount, and recovers on sidecar restart', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-cdp-'));
  const portFile = path.join(tmpDir, 'DevToolsActivePort');

  const pageState = {
    p_ipc: { url: 'http://127.0.0.1:4100/c1', domTag: 'ipc', domReady: true, isAntigravity: true, injectedWorlds: [], isolatedCreates: 0 },
    p_foreign: { url: 'http://127.0.0.1:5173/lexical-demo', domTag: '', domReady: true, isAntigravity: false, injectedWorlds: [], isolatedCreates: 0 },
    p_target: { url: 'http://127.0.0.1:4100/c3', domTag: '', domReady: true, isAntigravity: true, injectedWorlds: [], isolatedCreates: 0, lastInjectedLen: 0 },
  };
  let nextContextId = 77;

  let cdpPort = 0;
  const cdpServer = http.createServer((req, res) => {
    if (req.url === '/json/list') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify([
          { id: 'p_ipc', type: 'page', title: 'Chat IPC', url: pageState.p_ipc.url, webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_ipc` },
          { id: 'p_foreign', type: 'page', title: 'Random Dev App', url: pageState.p_foreign.url, webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_foreign` },
          { id: 'p_target', type: 'page', title: 'Chat Target', url: pageState.p_target.url, webSocketDebuggerUrl: `ws://127.0.0.1:${cdpPort}/devtools/page/p_target` },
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
    const st = pageState[pageId];
    let rx = Buffer.alloc(0);
    socket.on('data', (chunk) => {
      rx = Buffer.concat([rx, chunk]);
      const { messages, remaining } = decodeMaskedClientFrames(rx);
      rx = remaining;
      for (const m of messages) {
        if (m.opcode === 0x8) return socket.end();
        if (m.opcode !== 0x1) continue;
        const rpc = JSON.parse(m.payload);
        let result = {};
        if (rpc.method === 'Page.getFrameTree') {
          result = { frameTree: { frame: { id: `frame_${pageId}`, url: st.url } } };
        } else if (rpc.method === 'Page.createIsolatedWorld') {
          st.isolatedCreates++;
          result = { executionContextId: nextContextId++ };
        } else if (rpc.method === 'Runtime.evaluate') {
          const expr = String(rpc.params?.expression || '');
          if (expr.includes('isAntigravity')) {
            result = {
              result: {
                value: {
                  domTag: st.domTag,
                  domReady: st.domReady,
                  origin: new URL(st.url).origin,
                  isAntigravity: st.isAntigravity,
                },
              },
            };
          } else if (expr.includes('__agyStickersOverlayReady')) {
            const instMatch = expr.match(/INSTANCE_ID = "([^"]+)"/);
            st.injectedWorlds.push(rpc.params?.contextId);
            st.lastInjectedLen = expr.length;
            if (instMatch) st.domTag = `sidecar:${instMatch[1]}`;
            result = { result: { value: true } };
          }
        }
        socket.write(encodeServerWsTextFrame(JSON.stringify({ id: rpc.id, result })));
      }
    });
  });

  await new Promise((resolve) => cdpServer.listen(0, '127.0.0.1', resolve));
  cdpPort = cdpServer.address().port;
  fs.writeFileSync(portFile, `${cdpPort}\n/devtools/browser/test\n`, 'utf8');

  const ctrl1 = new SidecarController({ dataDir: tmpDir, portFile, env: {} });
  const ctrl2 = new SidecarController({ dataDir: tmpDir, portFile, env: {} });
  try {
    await assert.rejects(() => cdpEvaluate('ws://evil.example:9222/devtools/page/1', '1+1'), /non-loopback/i);

    // 1. First sync: mounts ONLY p_target inside isolated world, skips p_foreign (0 isolated worlds!), respects p_ipc (0 isolated worlds!)
    const r1 = await ctrl1.syncOnce();
    assert.equal(r1.connected, true);
    assert.equal(r1.mountedNow, 1);
    assert.equal(r1.alreadyMounted, 1);
    assert.equal(r1.skipped, 1);
    assert.deepEqual(pageState.p_foreign.injectedWorlds, [], 'Third-party loopback app must NEVER receive sidecar script or token');
    assert.equal(pageState.p_foreign.isolatedCreates, 0, 'Skipped non-Antigravity page must not leak isolated worlds');
    assert.deepEqual(pageState.p_ipc.injectedWorlds, [], 'ASAR IPC-mounted page must NEVER be double-mounted');
    assert.equal(pageState.p_ipc.isolatedCreates, 0, 'Already-mounted IPC page must not leak isolated worlds');
    assert.equal(pageState.p_target.isolatedCreates, 1);
    assert.deepEqual(pageState.p_target.injectedWorlds, [77], 'Overlay must inject strictly into isolated world contextId');
    assert.ok(pageState.p_target.lastInjectedLen > 15000);
    assert.equal(ctrl1.allowedOrigins.has('http://127.0.0.1:4100'), true);
    assert.equal(ctrl1.allowedOrigins.has('http://127.0.0.1:5173'), false);

    // 2. Second sync on SAME instance must NOT re-inject or allocate any new isolated world!
    const r2 = await ctrl1.syncOnce();
    assert.equal(r2.mountedNow, 0);
    assert.equal(r2.alreadyMounted, 2);
    assert.equal(pageState.p_target.isolatedCreates, 1, 'Steady-state poll must NEVER create extra isolated worlds');

    // 2.5 Concurrent second Sidecar while ctrl1 is STILL alive must yield to active lease (zero ping-pong world creation!)
    const rBusy = await ctrl2.syncOnce();
    assert.equal(rBusy.source, 'lease_busy');
    assert.equal(rBusy.mountedNow, 0);
    assert.equal(pageState.p_target.isolatedCreates, 1, 'Concurrent live sidecar must not fight over isolated worlds');

    // 3. Simulated sidecar stop/crash & restart (ctrl1 stops/releases lease -> ctrl2 takes over into fresh isolated world!)
    await ctrl1.stop();
    const r3 = await ctrl2.syncOnce();
    assert.equal(r3.mountedNow, 1, 'Restarted sidecar with new instanceId must re-mount pages pointing at dead port');
    assert.equal(r3.alreadyMounted, 1, 'IPC page stays skipped');
    assert.equal(pageState.p_target.isolatedCreates, 2);
    assert.deepEqual(pageState.p_target.injectedWorlds, [77, 78]);
    assert.equal(pageState.p_target.domTag, `sidecar:${ctrl2.instanceId}`);
  } finally {
    await ctrl1.stop();
    await ctrl2.stop();
    await new Promise((resolve) => cdpServer.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('CLI sidecar-enable/status/disable updates global config, guards foreign dirs & custom files, and keeps dist/server.mjs pure', () => {
  const serverBundle = fs.readFileSync(path.join(ROOT, 'dist', 'server.mjs'), 'utf8');
  assert.doesNotMatch(serverBundle, /DevToolsActivePort|SidecarController/, 'Core MCP server bundle must stay free of sidecar/desktop daemon code');
  assert.ok(fs.existsSync(path.join(ROOT, 'dist', 'sidecar.mjs')), 'dist/sidecar.mjs should be built');

  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-cli-'));
  const pluginDir = path.join(tmpBase, 'agy-stickers');
  const foreignDir = path.join(tmpBase, 'unrelated-dir');
  const dataDir = path.join(tmpBase, 'data');
  const globalCfg = path.join(tmpBase, 'config.json');
  fs.mkdirSync(foreignDir, { recursive: true });
  fs.writeFileSync(globalCfg, JSON.stringify({ theme: 'dark', sidecars: { other: { enabled: true } } }, null, 2));

  try {
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', pluginDir, '--data-dir', dataDir], { encoding: 'utf8' });

    // Pure core install MUST NOT auto-create sidecars/
    assert.equal(fs.existsSync(path.join(pluginDir, 'sidecars')), false);

    // Foreign directory MUST be rejected by sidecar-disable
    assert.throws(
      () => execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-disable', '--dir', foreignDir, '--config', globalCfg], { stdio: 'pipe' }),
      /not a recognized agy-stickers|not installed/i,
    );

    // Explicit sidecar-enable writes BOTH plugin sidecar.json AND global config.json sidecars["agy-stickers/agy_stickers"]
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-enable', '--dir', pluginDir, '--config', globalCfg], { encoding: 'utf8' });
    const cfgPath = path.join(pluginDir, 'sidecars', 'agy_stickers', 'sidecar.json');
    assert.equal(fs.existsSync(cfgPath), true);
    const savedGlobal = JSON.parse(fs.readFileSync(globalCfg, 'utf8'));
    assert.equal(savedGlobal.theme, 'dark');
    assert.equal(savedGlobal.sidecars.other.enabled, true);
    assert.equal(savedGlobal.sidecars['agy-stickers/agy_stickers'].enabled, true);

    const statusOut = JSON.parse(
      execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-status', '--dir', pluginDir, '--data-dir', dataDir, '--config', globalCfg], {
        encoding: 'utf8',
      }),
    );
    assert.equal(statusOut.installed, true);
    assert.equal(statusOut.enabledInConfig, true);
    assert.equal(statusOut.enabled, true);

    // User custom file inside sidecars/agy_stickers MUST survive sidecar-disable!
    const userNote = path.join(pluginDir, 'sidecars', 'agy_stickers', 'my-custom-note.txt');
    fs.writeFileSync(userNote, 'keep me', 'utf8');

    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-disable', '--dir', pluginDir, '--config', globalCfg], { encoding: 'utf8' });
    assert.equal(fs.existsSync(cfgPath), false);
    assert.equal(fs.existsSync(userNote), true, 'sidecar-disable must ONLY remove sidecar.json and preserve user files');
    const afterGlobal = JSON.parse(fs.readFileSync(globalCfg, 'utf8'));
    assert.equal(afterGlobal.sidecars['agy-stickers/agy_stickers'], undefined);
    assert.equal(afterGlobal.sidecars.other.enabled, true);

    // Re-enable sidecar, then verify uninstall with explicit --config cleans globalCfg cleanly
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-enable', '--dir', pluginDir, '--config', globalCfg], { encoding: 'utf8' });
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', pluginDir, '--data-dir', dataDir, '--config', globalCfg], { encoding: 'utf8' });
    const afterUninstallCfg = JSON.parse(fs.readFileSync(globalCfg, 'utf8'));
    assert.equal(afterUninstallCfg.sidecars['agy-stickers/agy_stickers'], undefined);
    assert.equal(afterUninstallCfg.sidecars.other.enabled, true);
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test('SidecarController fails closed (_claimOrRenewLease returns false) when lease write/rename fails', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-lease-fail-'));
  try {
    const ctrl = new SidecarController({ dataDir: tmpDir, env: {} });
    // Pre-create leasePath as a directory so atomic renameSync onto it fails
    fs.mkdirSync(ctrl.leasePath, { recursive: true });
    assert.equal(ctrl._claimOrRenewLease(), false, 'Failed lease rename must return false instead of claiming ownership');
    const strayTmps = fs.readdirSync(tmpDir).filter((f) => f.endsWith('.tmp'));
    assert.equal(strayTmps.length, 0, 'Failed lease attempt must clean up temporary lease file');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('SidecarController _readMediaUrl guards MIME lookup via Object.hasOwn against prototype keys', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-sidecar-mime-'));
  try {
    const ctrl = new SidecarController({ dataDir: tmpDir, env: {} });
    assert.equal(ctrl._readMediaUrl('a'.repeat(64), 'toString'), null);
    assert.equal(ctrl._readMediaUrl('a'.repeat(64), 'constructor'), null);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
