import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { parseAsar, readAsarFile } from '../src/desktop/asar.mjs';
import { probeAsarCompatibility } from '../src/desktop/probe.mjs';
import { transformAsarBuffer } from '../src/desktop/manager.mjs';
import { buildMainBridgeSnippet } from '../src/desktop/bridge.mjs';
import { buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';

test('Generated main bridge and preload overlay scripts compile as valid JS and stay 100% stock-native', () => {
  assert.doesNotThrow(() => new vm.Script(buildMainBridgeSnippet({ dataDir: '/tmp/test' })));
  const overlay = buildPreloadOverlaySnippet();
  assert.doesNotThrow(() => new vm.Script(overlay));
  assert.match(overlay, /data-testid="user-message-content"/);
  assert.match(overlay, /data-carousel-media-src\*="agy-stickers\/media\/"/);
  assert.match(overlay, /leftGroup\.insertBefore/);
  assert.match(overlay, /theme-light/);
  assert.match(overlay, /__agyStickersOverlayReady/);
  assert.doesNotMatch(overlay, /nameEl\.innerHTML/);

  // ASI safety: appending snippets after a semicolon-free expression MUST NOT throw "is not a function"
  const fakeRequire = () => ({ ipcMain: null, ipcRenderer: null });
  const mainWithNoSemi = `const e = require('electron')\n${buildMainBridgeSnippet({ dataDir: '/tmp/test' })}`;
  assert.doesNotThrow(() => vm.runInNewContext(mainWithNoSemi, { require: fakeRequire, global: {} }));
  const preloadWithNoSemi = `const e = require('electron')\n${overlay}`;
  assert.doesNotThrow(() => vm.runInNewContext(preloadWithNoSemi, { require: fakeRequire, globalThis: {} }));
});

function buildSyntheticAsar(filesMap) {
  const tree = { files: {} };
  const payloads = [];
  let offset = 0;

  for (const [relPath, text] of Object.entries(filesMap)) {
    const data = Buffer.from(text, 'utf8');
    const parts = relPath.split('/');
    let cur = tree.files;
    for (let i = 0; i < parts.length - 1; i++) {
      cur[parts[i]] = cur[parts[i]] || { files: {} };
      cur = cur[parts[i]].files;
    }
    const hash = crypto.createHash('sha256').update(data).digest('hex');
    cur[parts[parts.length - 1]] = {
      size: data.length,
      offset: String(offset),
      integrity: {
        algorithm: 'SHA256',
        hash,
        blockSize: 4194304,
        blocks: [hash],
      },
    };
    payloads.push(data);
    offset += data.length;
  }

  const headerBuf = Buffer.from(JSON.stringify(tree), 'utf8');
  const padded = (headerBuf.length + 3) & ~3;
  const prefix = Buffer.alloc(16);
  prefix.writeUInt32LE(4, 0);
  prefix.writeUInt32LE(padded + 8, 4);
  prefix.writeUInt32LE(padded + 4, 8);
  prefix.writeUInt32LE(headerBuf.length, 12);
  return Buffer.concat([prefix, headerBuf, Buffer.alloc(padded - headerBuf.length), ...payloads]);
}

test('Pure Node.js ASAR patcher: install, idempotency, integrity hash, and byte-exact uninstall roundtrip', () => {
  const original = buildSyntheticAsar({
    'package.json': JSON.stringify({ name: 'antigravity', version: '2.39.0', main: './dist/main.js' }),
    'dist/main.js': "const { app } = require('electron');\nconsole.log('main');\n",
    'dist/preload.js': "const { ipcRenderer } = require('electron');\nconsole.log('preload');\n",
    'dist/extra.txt': 'untouched trailing payload bytes 1234567890',
  });

  const p0 = probeAsarCompatibility(original);
  assert.equal(p0.compatible, true);
  assert.equal(p0.installed, false);

  const patched = transformAsarBuffer(original, 'install', { dataDir: '/tmp/agy-test' });
  const p1 = probeAsarCompatibility(patched);
  assert.equal(p1.installed, true);
  assert.equal(p1.partial, false);

  // Trailing file remains bit-identical after offset shifting
  assert.equal(
    readAsarFile(patched, 'dist/extra.txt').toString('utf8'),
    'untouched trailing payload bytes 1234567890',
  );

  // SHA-256 integrity hash updated accurately
  const { tree } = parseAsar(patched);
  const mainEntry = tree.files.dist.files['main.js'];
  const mainActual = readAsarFile(patched, 'dist/main.js');
  assert.equal(
    mainEntry.integrity.hash,
    crypto.createHash('sha256').update(mainActual).digest('hex'),
  );

  // Idempotent on second install
  const patchedTwice = transformAsarBuffer(patched, 'install', { dataDir: '/tmp/agy-test' });
  assert.equal(patchedTwice.equals(patched), true);

  // Lossless uninstall restores exact original file contents
  const restored = transformAsarBuffer(patched, 'uninstall', { dataDir: '/tmp/agy-test' });
  const p2 = probeAsarCompatibility(restored);
  assert.equal(p2.installed, false);
  assert.equal(
    readAsarFile(restored, 'dist/main.js').toString('utf8'),
    readAsarFile(original, 'dist/main.js').toString('utf8'),
  );
  assert.equal(
    readAsarFile(restored, 'dist/preload.js').toString('utf8'),
    readAsarFile(original, 'dist/preload.js').toString('utf8'),
  );
});
