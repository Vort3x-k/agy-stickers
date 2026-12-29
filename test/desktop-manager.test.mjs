import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  applyDesktopAction,
  formatStopAntigravityError,
  parseTaskkillFailure,
  resolveSavedTarget,
  statusDesktop,
  stopAntigravityWindows,
  transformAsarBuffer,
  watchUntilUnlocked,
} from '../src/desktop/manager.mjs';
import { probeAsarCompatibility } from '../src/desktop/probe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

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

function makeStockAsar() {
  return buildSyntheticAsar({
    'package.json': JSON.stringify({ name: 'antigravity', version: '2.43.1', main: './dist/main.js' }),
    'dist/main.js': "const { app } = require('electron');\nconsole.log('main');\n",
    'dist/preload.js': "const { ipcRenderer } = require('electron');\nconsole.log('preload');\n",
  });
}

test('resolveSavedTarget only keeps valid compatible app.asar cached paths and rejects corrupt/empty files', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-saved-target-'));
  try {
    const validAsar = path.join(tmpDir, 'valid', 'app.asar');
    fs.mkdirSync(path.dirname(validAsar), { recursive: true });
    fs.writeFileSync(validAsar, makeStockAsar());

    const corruptAsar = path.join(tmpDir, 'corrupt', 'app.asar');
    fs.mkdirSync(path.dirname(corruptAsar), { recursive: true });
    fs.writeFileSync(corruptAsar, 'not-an-asar');

    const emptyAsar = path.join(tmpDir, 'empty', 'app.asar');
    fs.mkdirSync(path.dirname(emptyAsar), { recursive: true });
    fs.writeFileSync(emptyAsar, '');

    const dirNamedAsar = path.join(tmpDir, 'dir', 'app.asar');
    fs.mkdirSync(dirNamedAsar, { recursive: true });

    const missing = path.join(tmpDir, 'old-machine', 'app.asar');

    assert.equal(resolveSavedTarget(null), undefined);
    assert.equal(resolveSavedTarget({}), undefined);
    assert.equal(resolveSavedTarget({ target: '' }), undefined);
    assert.equal(resolveSavedTarget({ target: '   ' }), undefined);
    assert.equal(resolveSavedTarget({ target: 123 }), undefined);
    assert.equal(resolveSavedTarget({ target: missing }), undefined);
    assert.equal(resolveSavedTarget({ target: corruptAsar }), undefined);
    assert.equal(resolveSavedTarget({ target: emptyAsar }), undefined);
    assert.equal(resolveSavedTarget({ target: dirNamedAsar }), undefined);
    assert.equal(resolveSavedTarget({ target: validAsar }), validAsar);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Stale cross-machine desktop-state.json falls back to local scan while explicit --target stays strict', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-migrate-desktop-'));
  const prevEnvAsar = process.env.AGY_APP_ASAR;
  const prevLocalApp = process.env.LOCALAPPDATA;

  try {
    const dataDir = path.join(tmpDir, 'plugin-data');
    fs.mkdirSync(dataDir, { recursive: true });
    const staleOldMachinePath = path.join(tmpDir, 'old-user-Vortex', 'AppData', 'Local', 'Programs', 'Antigravity', 'resources', 'app.asar');
    const explicitMissing = path.join(tmpDir, 'explicit-nonexistent', 'app.asar');

    // Place a valid patched app.asar at the current machine candidate location
    const localAsar = process.platform === 'win32'
      ? path.join(tmpDir, 'fake-localappdata', 'Programs', 'Antigravity', 'resources', 'app.asar')
      : path.join(tmpDir, 'current-machine', 'resources', 'app.asar');
    fs.mkdirSync(path.dirname(localAsar), { recursive: true });
    const stock = makeStockAsar();
    const patched = transformAsarBuffer(stock, 'install', { dataDir });
    fs.writeFileSync(localAsar, patched);
    const localAsarReal = fs.realpathSync(localAsar);

    if (process.platform === 'win32') {
      delete process.env.AGY_APP_ASAR;
      process.env.LOCALAPPDATA = path.join(tmpDir, 'fake-localappdata');
    } else {
      process.env.AGY_APP_ASAR = localAsar;
    }

    fs.writeFileSync(
      path.join(dataDir, 'desktop-state.json'),
      JSON.stringify({ enabled: true, target: staleOldMachinePath, updatedAt: new Date().toISOString() }, null, 2),
      'utf8',
    );

    // 1. statusDesktop ignores stale path and locates the current machine app.asar
    const st = statusDesktop({ dataDir });
    assert.equal(st.found, true);
    assert.equal(st.target, localAsarReal);
    assert.equal(st.enabledInState, true);
    assert.equal(st.installed, true);

    // 2. watchUntilUnlocked ignores stale path and returns 'ok' for already-patched local app.asar
    const watchRes = watchUntilUnlocked({ dataDir, intervalMs: 5, timeoutMs: 200 });
    assert.equal(watchRes, 'ok');

    // 3. Explicit invalid --target MUST still fail strictly without falling back to local scan
    const explicitStatus = statusDesktop({ target: explicitMissing, dataDir });
    assert.equal(explicitStatus.found, false);
    assert.match(explicitStatus.error, /Could not locate Antigravity app\.asar/);
    assert.throws(
      () => applyDesktopAction('uninstall', { target: explicitMissing, dataDir }),
      /Could not locate Antigravity app\.asar/,
    );
    assert.throws(
      () => applyDesktopAction('install', { target: explicitMissing, dataDir }),
      /Could not locate Antigravity app\.asar/,
    );
    assert.throws(
      () => watchUntilUnlocked({ target: explicitMissing, dataDir }),
      /Could not locate Antigravity app\.asar/,
    );

    // 4. Corrupt existing cached app.asar in desktop-state.json ALSO falls back cleanly; explicit corrupt --target returns compatible:false
    const corruptCached = path.join(tmpDir, 'corrupt-cached', 'app.asar');
    fs.mkdirSync(path.dirname(corruptCached), { recursive: true });
    fs.writeFileSync(corruptCached, 'broken-asar-bytes');
    fs.writeFileSync(
      path.join(dataDir, 'desktop-state.json'),
      JSON.stringify({ enabled: true, target: corruptCached, updatedAt: new Date().toISOString() }, null, 2),
      'utf8',
    );
    const stAfterCorrupt = statusDesktop({ dataDir });
    assert.equal(stAfterCorrupt.found, true);
    assert.equal(stAfterCorrupt.target, localAsarReal);
    assert.equal(stAfterCorrupt.compatible, true);

    const explicitCorruptSt = statusDesktop({ target: corruptCached, dataDir });
    assert.equal(explicitCorruptSt.found, true);
    assert.equal(explicitCorruptSt.compatible, false);

    // 5. applyDesktopAction('uninstall') ignores stale path, restores local app.asar, and clears desktop-state.json
    const uninstRes = applyDesktopAction('uninstall', { dataDir });
    assert.equal(uninstRes.changed, true);
    assert.equal(uninstRes.target, localAsarReal);
    assert.equal(probeAsarCompatibility(fs.readFileSync(localAsar)).installed, false);
    assert.equal(fs.existsSync(path.join(dataDir, 'desktop-state.json')), false);
  } finally {
    if (prevEnvAsar === undefined) delete process.env.AGY_APP_ASAR;
    else process.env.AGY_APP_ASAR = prevEnvAsar;
    if (prevLocalApp === undefined) delete process.env.LOCALAPPDATA;
    else process.env.LOCALAPPDATA = prevLocalApp;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('parseTaskkillFailure, stopAntigravityWindows, and elevation error diagnostics handle process kill, not-found, and access-denied', () => {
  const enDenied = parseTaskkillFailure({
    status: 1,
    stderr: 'ERROR: The process with PID 4242 could not be terminated.\r\nReason: Access is denied.',
  });
  assert.equal(enDenied.accessDenied, true);
  assert.equal(enDenied.notFound, false);

  const zhDenied = parseTaskkillFailure({
    status: 1,
    stderr: '错误: 无法终止 PID 为 4242 的进程。\r\n原因: 拒绝访问。',
  });
  assert.equal(zhDenied.accessDenied, true);
  assert.equal(zhDenied.notFound, false);

  const enNotFound = parseTaskkillFailure({
    status: 128,
    stderr: 'ERROR: The process "Antigravity.exe" not found.',
  });
  assert.equal(enNotFound.accessDenied, false);
  assert.equal(enNotFound.notFound, true);

  const zhNotFound = parseTaskkillFailure({
    status: 128,
    stderr: '错误: 没有找到进程 "Antigravity.exe"。',
  });
  assert.equal(zhNotFound.accessDenied, false);
  assert.equal(zhNotFound.notFound, true);

  const codePerm = parseTaskkillFailure({ status: 1, code: 'EPERM' });
  assert.equal(codePerm.accessDenied, true);
  assert.equal(codePerm.notFound, false);

  const deniedOverrides128 = parseTaskkillFailure({
    status: 128,
    stderr: 'Reason: Access is denied.',
  });
  assert.equal(deniedOverrides128.accessDenied, true);
  assert.equal(deniedOverrides128.notFound, false);

  // stopAntigravityWindows non-win32 short-circuits without invoking taskkill
  let called = false;
  const nonWin = stopAntigravityWindows({
    platform: 'linux',
    execFn: () => { called = true; },
  });
  assert.equal(called, false);
  assert.equal(nonWin.notFound, true);

  // Verify /f /im Antigravity.exe (no /t so child terminals/tasks are never killed) + stdio: 'pipe' + silent not-found handling
  const calls = [];
  let sleeps = 0;
  const nfRes = stopAntigravityWindows({
    platform: 'win32',
    execFn: (cmd, args, opts) => {
      calls.push({ cmd, args, opts });
      const err = new Error('not found');
      err.status = 128;
      err.stderr = Buffer.from('ERROR: The process "Antigravity.exe" not found.\r\n', 'utf8');
      throw err;
    },
    isRunningFn: () => true,
    sleepFn: () => { sleeps++; },
  });
  assert.equal(nfRes.notFound, true);
  assert.equal(nfRes.accessDenied, false);
  assert.equal(sleeps, 0, 'Not-found should return immediately without polling');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].cmd, 'taskkill');
  assert.deepEqual(calls[0].args, ['/f', '/im', 'Antigravity.exe']);
  assert.equal(calls[0].opts.stdio, 'pipe');
  assert.equal(calls[0].opts.windowsHide, true);

  // Access-denied GBK-invalid UTF-8 fallback + clear Administrator message
  const gbkDeniedBytes = Buffer.from([0xbe, 0xdc, 0xbe, 0xf8, 0xb7, 0xc3, 0xce, 0xca]); // "拒绝访问" in GBK
  let deniedSleeps = 0;
  const deniedRes = stopAntigravityWindows({
    platform: 'win32',
    execFn: () => {
      const err = new Error('Command failed');
      err.status = 1;
      err.stderr = gbkDeniedBytes;
      throw err;
    },
    isRunningFn: () => true,
    sleepFn: () => { deniedSleeps++; },
  });
  assert.equal(deniedRes.accessDenied, true);
  assert.equal(deniedRes.notFound, false);
  assert.ok(deniedSleeps > 0);

  const deniedMsg = formatStopAntigravityError(deniedRes);
  assert.match(deniedMsg, /access was denied/i);
  assert.match(deniedMsg, /Administrator privileges/i);
  assert.match(deniedMsg, /Run as administrator/i);
  assert.match(deniedMsg, /install\.bat \/ uninstall\.bat/);

  // Generic still-running fallback also points to manual close or Run as administrator
  const genericMsg = formatStopAntigravityError({ accessDenied: false });
  assert.match(genericMsg, /Run as administrator/i);
  assert.match(genericMsg, /close Antigravity manually/i);

  // Verify app.asar unlock wait window is widened to 10s (40 x 250ms) and .bat hints mention elevation
  const managerSrc = fs.readFileSync(path.join(ROOT, 'src', 'desktop', 'manager.mjs'), 'utf8');
  assert.match(managerSrc, /for \(let i = 0; i < 40; i\+\+\)/);
  for (const name of ['install.bat', 'uninstall.bat']) {
    const batSrc = fs.readFileSync(path.join(ROOT, name), 'utf8');
    assert.match(batSrc, /\[Hint\] Close Antigravity completely, or right-click /);
    assert.match(batSrc, /"Run as administrator"/);
  }
});
