import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { StickerStore } from '../src/core/store.mjs';
import { APP_VERSION } from '../src/core/version.mjs';
import { SERVER_INFO } from '../src/mcp/server.mjs';
import { buildMainBridgeSnippet } from '../src/desktop/bridge.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const nodeRequire = createRequire(import.meta.url);

function makePng(r, g, b) {
  const png = new PNG({ width: 12, height: 12 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

test('Desktop IPC bridge rejects remote origins, subframes, and missing senders while allowing loopback mainFrame', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-bridge-'));
  const watchers = [];
  try {
    const store = new StickerStore(tmpDir);
    const { sticker } = store.addSticker({
      buffer: makePng(220, 80, 60),
      name: 'red_ok',
      category: '点赞收到',
      keywords: 'ok nice',
      lore: 'bridge lore check',
      pendingTag: false,
    });

    const handlers = new Map();
    const mockElectron = {
      ipcMain: { handle: (ch, fn) => handlers.set(ch, fn) },
      BrowserWindow: { getAllWindows: () => [] },
    };
    const wrappedFs = {
      ...fs,
      watch: (...args) => {
        const w = fs.watch(...args);
        watchers.push(w);
        return w;
      },
    };
    const sandboxGlobal = {};
    const sandbox = {
      global: sandboxGlobal,
      process: { pid: process.pid, env: { AGY_STICKERS_DATA: tmpDir }, kill: process.kill.bind(process) },
      setTimeout,
      clearTimeout,
      Buffer,
      Int32Array,
      SharedArrayBuffer,
      Atomics,
      Map,
      Set,
      Date,
      Math,
      JSON,
      Array,
      Object,
      String,
      Number,
      Boolean,
      RegExp,
      Error,
      parseInt,
      require: (id) => {
        if (id === 'electron') return mockElectron;
        if (id === 'node:fs' || id === 'fs') return wrappedFs;
        return nodeRequire(id);
      },
    };

    const snippet = buildMainBridgeSnippet({ dataDir: tmpDir });
    vm.runInNewContext(snippet, sandbox);

    for (const ch of ['agy-stickers:list', 'agy-stickers:prefs', 'agy-stickers:media', 'agy-stickers:media-batch', 'agy-stickers:pin']) {
      assert.equal(typeof handlers.get(ch), 'function', `Expected handler registered for ${ch}`);
    }

    const mainFrameLocal = { url: 'http://127.0.0.1:42000/chat' };
    const subFrameLocal = { url: 'http://127.0.0.1:42000/iframe' };
    const evilFrame = { url: 'https://evil.example/steal' };

    const trustedEvt = { senderFrame: mainFrameLocal, sender: { mainFrame: mainFrameLocal } };
    const subframeEvt = { senderFrame: subFrameLocal, sender: { mainFrame: mainFrameLocal } };
    const missingMainFrameEvt = { senderFrame: mainFrameLocal, sender: {} };
    const evilEvt = { senderFrame: evilFrame, sender: { mainFrame: evilFrame } };
    const missingEvt = {};

    const toHost = (v) => JSON.parse(JSON.stringify(v));

    // Untrusted callers (including missing sender.mainFrame) must be blocked across all 5 channels
    // agy-stickers:list returns null so untrusted/failed syncs never masquerade as a synced empty library (C9)
    for (const badEvt of [subframeEvt, missingMainFrameEvt, evilEvt, missingEvt]) {
      assert.equal(handlers.get('agy-stickers:list')(badEvt), null);
      assert.deepEqual(toHost(handlers.get('agy-stickers:prefs')(badEvt)), {});
      assert.equal(handlers.get('agy-stickers:media')(badEvt, { hash: sticker.hash, ext: sticker.ext }), null);
      assert.deepEqual(
        toHost(handlers.get('agy-stickers:media-batch')(badEvt, { items: [{ hash: sticker.hash, ext: sticker.ext }] })),
        {},
      );
      assert.equal(handlers.get('agy-stickers:pin')(badEvt, { id: sticker.id }), false);
    }

    // Trusted loopback mainFrame succeeds on all 5 channels
    const list = toHost(handlers.get('agy-stickers:list')(trustedEvt));
    assert.equal(list.length, 1);
    assert.equal(list[0].name, 'red_ok');
    assert.equal(list[0].lore, 'bridge lore check');
    const prefsOut = toHost(handlers.get('agy-stickers:prefs')(trustedEvt));
    assert.deepEqual(prefsOut.customAliases, {});

    const dataUrl = handlers.get('agy-stickers:media')(trustedEvt, { hash: sticker.hash, ext: sticker.ext });
    assert.ok(typeof dataUrl === 'string' && dataUrl.startsWith('data:image/png;base64,'));

    const batch = toHost(handlers.get('agy-stickers:media-batch')(trustedEvt, { items: [{ hash: sticker.hash, ext: sticker.ext }] }));
    assert.ok(batch[`${sticker.hash}.${sticker.ext}`]?.startsWith('data:image/png;base64,'));

    const pinnedNow = handlers.get('agy-stickers:pin')(trustedEvt, { id: sticker.id });
    assert.equal(pinnedNow, true);
    assert.equal(store.readIndex({ fresh: true }).stickers[0].pinned, true);
  } finally {
    for (const w of watchers) {
      try { w.close(); } catch {}
    }
    try { fs.unwatchFile(path.join(tmpDir, 'library.json')); } catch {}
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('StickerStore.doctor read-only mode never touches disk and flags all anomaly classes accurately', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-doc-ro-'));
  try {
    // 1. Non-existent data dir stays absent in read-only mode
    const missingDir = path.join(tmpRoot, 'never-created');
    const emptyReport = new StickerStore(missingDir, { createDirs: false }).doctor({ repair: false });
    assert.equal(emptyReport.healthy, true);
    assert.equal(emptyReport.issueCount, 0);
    assert.equal(fs.existsSync(missingDir), false);

    // 2. Dirty library with every anomaly class
    const dataDir = path.join(tmpRoot, 'dirty');
    const store = new StickerStore(dataDir);
    const { sticker: validA } = store.addSticker({ buffer: makePng(10, 200, 10), name: 'alpha', pendingTag: false });
    const { sticker: validB } = store.addSticker({ buffer: makePng(20, 40, 220), name: 'beta', pendingTag: false });
    const { sticker: broken } = store.addSticker({ buffer: makePng(200, 200, 10), name: 'ghost', pendingTag: false });

    // Remove ghost's media file -> broken media link
    fs.unlinkSync(store.mediaPathFor(broken));
    // Drop an orphan image in media/
    fs.writeFileSync(path.join(store.mediaDir, 'deadbeef.png'), makePng(99, 99, 99));
    // Write a stale fingerprint
    store.writeFingerprints({ [validA.hash]: { dhash: '0'.repeat(32) }, stale_hash_1234: { dhash: 'f'.repeat(32) } });
    // Leave leftover temp sheets (both real tag_batch_*.png and legacy sheet_*.png) in batches/
    fs.writeFileSync(path.join(store.batchesDir, 'tag_batch_1234.png'), makePng(1, 2, 3));
    fs.writeFileSync(path.join(store.batchesDir, 'sheet_stale_test.png'), makePng(1, 2, 3));
    // Corrupt metadata in library.json: duplicate id + colon-only invalid name (must NOT throw!)
    const doc = store.readIndex({ fresh: true });
    const recB = doc.stickers.find((s) => s.id === validB.id);
    recB.id = validA.id;
    recB.name = ':::';
    const rawBefore = JSON.stringify(doc, null, 2);
    fs.writeFileSync(store.indexPath, rawBefore, 'utf8');

    const report = new StickerStore(dataDir, { createDirs: false }).doctor({ repair: false });
    assert.equal(report.healthy, false);
    assert.equal(report.repaired, false);
    assert.equal(report.backupPath, null);
    assert.equal(report.issues.missingMedia.length, 1);
    assert.equal(report.issues.orphanMedia.length, 1);
    assert.equal(report.issues.staleFingerprints.length, 1);
    assert.equal(report.issues.duplicateIds.length, 1);
    assert.equal(report.issues.invalidNames.length, 1);
    assert.equal(report.issues.staleBatches.length, 2);
    // Read-only run must NOT mutate library.json or delete orphan files
    assert.equal(fs.readFileSync(store.indexPath, 'utf8'), rawBefore);
    assert.equal(fs.existsSync(path.join(store.mediaDir, 'deadbeef.png')), true);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('StickerStore.doctor({ repair: true }) backs up library.json, fixes anomalies safely, and keeps all valid stickers', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-doc-fix-'));
  try {
    const store = new StickerStore(tmpDir);
    const { sticker: validA } = store.addSticker({ buffer: makePng(10, 200, 10), name: 'same_name', pendingTag: false });
    const { sticker: validB } = store.addSticker({ buffer: makePng(20, 40, 220), name: 'temp_b', pendingTag: false });
    const { sticker: broken } = store.addSticker({ buffer: makePng(200, 200, 10), name: 'missing_pic', pendingTag: false });

    fs.unlinkSync(store.mediaPathFor(broken));
    fs.writeFileSync(path.join(store.mediaDir, 'orphan_extra.png'), makePng(55, 66, 77));
    // Simulate legacy bloated fingerprints.json containing accidental _grids / _parsedDHash cache keys
    fs.writeFileSync(
      store.fingerprintsPath,
      JSON.stringify({
        [validA.hash]: { dhash: '0'.repeat(32), grids: ['AAAA'], _parsedDHash: { words: { 0: 1 } }, _grids: [{ 0: 255 }] },
        obsolete_hash: { dhash: '1'.repeat(32) },
      }),
      'utf8',
    );
    fs.writeFileSync(path.join(store.batchesDir, 'sheet_leftover.png'), makePng(4, 5, 6));

    // Introduce duplicate name & duplicate id on validB
    const doc = store.readIndex({ fresh: true });
    const recB = doc.stickers.find((s) => s.id === validB.id);
    recB.id = validA.id;
    recB.name = 'same_name';
    const rawBefore = JSON.stringify(doc, null, 2);
    fs.writeFileSync(store.indexPath, rawBefore, 'utf8');

    const res = store.doctor({ repair: true });
    assert.equal(res.healthy, true);
    assert.equal(res.repaired, true);
    assert.ok(res.backupPath && fs.existsSync(res.backupPath), 'Backup must be written before modifying library.json');
    assert.equal(fs.readFileSync(res.backupPath, 'utf8'), rawBefore);
    assert.equal(res.repairedCounts.removedBrokenEntries, 1);
    assert.equal(res.repairedCounts.removedOrphanMedia, 1);
    assert.equal(res.repairedCounts.prunedFingerprints, 1);
    assert.equal(res.repairedCounts.compactedFingerprints, 1);
    assert.equal(res.repairedCounts.fixedMetadata, 1);
    assert.equal(res.repairedCounts.cleanedBatches, 1);

    // Both valid stickers MUST still be intact with distinct IDs and names
    const after = store.readIndex({ fresh: true });
    assert.equal(after.stickers.length, 2);
    assert.notEqual(after.stickers[0].id, after.stickers[1].id);
    assert.notEqual(after.stickers[0].name, after.stickers[1].name);
    assert.equal(fs.existsSync(store.mediaPathFor(after.stickers[0])), true);
    assert.equal(fs.existsSync(store.mediaPathFor(after.stickers[1])), true);
    assert.equal(fs.existsSync(path.join(store.mediaDir, 'orphan_extra.png')), false);
    assert.ok(res.orphanBackupDir && fs.existsSync(path.join(res.orphanBackupDir, 'orphan_extra.png')), 'Orphan media must be quarantined in backup dir rather than permanently destroyed');
    assert.equal(fs.existsSync(path.join(store.batchesDir, 'sheet_leftover.png')), false);
    const cleanedFps = store.readFingerprints();
    assert.deepEqual(Object.keys(cleanedFps), [validA.hash]);
    assert.equal('_parsedDHash' in cleanedFps[validA.hash], false, 'Internal _parsedDHash must never be persisted');
    assert.equal('_grids' in cleanedFps[validA.hash], false, 'Internal _grids must never be persisted');

    // Second read-only check must now be 100% healthy
    const verify = store.doctor({ repair: false });
    assert.equal(verify.healthy, true);
    assert.equal(verify.issueCount, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Single-source APP_VERSION stays synced across package.json, plugin.json, MCP server, and built CLI help + doctor CLI', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const plugin = JSON.parse(fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8'));

  assert.equal(APP_VERSION, pkg.version);
  assert.equal(plugin.version, pkg.version);
  assert.equal(SERVER_INFO.version, pkg.version);

  const cliPath = path.join(ROOT, 'dist', 'cli.mjs');
  for (const lang of ['en', 'zh']) {
    const out = execFileSync(process.execPath, [cliPath, '--help', '--lang', lang], { encoding: 'utf8' });
    assert.ok(out.includes(`v${pkg.version}`), `CLI --help (${lang}) must display v${pkg.version}`);
    assert.ok(!out.includes('v1.0.1'), `CLI --help (${lang}) must not contain stale v1.0.1`);
    assert.ok(out.includes('doctor [--repair]'), `CLI --help (${lang}) must list doctor command`);
  }

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-cli-doc-'));
  try {
    const coldDataDir = path.join(tmpRoot, 'cold-empty');
    const jsonOut = execFileSync(process.execPath, [cliPath, 'doctor', '--data-dir', coldDataDir], { encoding: 'utf8' });
    const parsed = JSON.parse(jsonOut);
    assert.equal(parsed.healthy, true);
    assert.equal(parsed.issueCount, 0);
    assert.equal(fs.existsSync(coldDataDir), false, 'Read-only CLI doctor must not create non-existent dataDir');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('Doctor safety invariants: never deletes media on missing/corrupted index, handles case-insensitive extensions, corrupted fingerprints, and --repair=false', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-doc-safe-'));
  const cliPath = path.join(ROOT, 'dist', 'cli.mjs');
  try {
    // 1. Missing library.json with existing media/ MUST refuse starter seeding AND refuse auto-deletion
    const missingIdxDir = path.join(tmpRoot, 'missing-idx');
    const mediaSub = path.join(missingIdxDir, 'media');
    fs.mkdirSync(mediaSub, { recursive: true });
    const preciousPic = path.join(mediaSub, `${'a'.repeat(64)}.png`);
    fs.writeFileSync(preciousPic, makePng(12, 34, 56));
    const missingStore = new StickerStore(missingIdxDir, { createDirs: false });
    assert.equal(missingStore.ensureStarterSeeded(ROOT, { lang: 'zh' }), false, 'Starter seeding MUST refuse when media/ already has user files');
    assert.equal(fs.existsSync(missingStore.indexPath), false);
    const missingRes = missingStore.doctor({ repair: true });
    assert.equal(missingRes.healthy, false);
    assert.equal(missingRes.issues.missingIndexWithMedia, true);
    assert.equal(fs.existsSync(preciousPic), true, 'Missing library.json must NEVER delete user media files');

    // 1.5 Partial index corruption (valid PNG mislabeled as ext="jpg") MUST repair ext and preserve BOTH sticker and PNG
    const mismatchDir = path.join(tmpRoot, 'ext-mismatch');
    const storeM = new StickerStore(mismatchDir);
    const { sticker: sM } = storeM.addSticker({ buffer: makePng(90, 150, 210), name: 'wrong_ext_pic' });
    const docM = storeM.readIndex({ fresh: true });
    docM.stickers[0].ext = 'jpg';
    fs.writeFileSync(storeM.indexPath, JSON.stringify(docM, null, 2), 'utf8');
    const mismatchFixed = storeM.doctor({ repair: true });
    assert.equal(mismatchFixed.healthy, true);
    assert.equal(mismatchFixed.repairedCounts.removedBrokenEntries, 0);
    assert.equal(mismatchFixed.repairedCounts.removedOrphanMedia, 0);
    assert.equal(storeM.readIndex({ fresh: true }).stickers.length, 1);
    assert.equal(storeM.readIndex({ fresh: true }).stickers[0].ext, 'png');
    assert.equal(fs.existsSync(storeM.mediaPathFor(sM)), true);

    // 2. Corrupted library.json MUST NOT be overwritten or wipe media/
    const corruptIdxDir = path.join(tmpRoot, 'corrupt-idx');
    const storeC = new StickerStore(corruptIdxDir);
    const { sticker: sC } = storeC.addSticker({ buffer: makePng(77, 88, 99), name: 'keep_me' });
    fs.writeFileSync(storeC.indexPath, '{ broken json', 'utf8');
    const corruptRes = storeC.doctor({ repair: true });
    assert.equal(corruptRes.healthy, false);
    assert.equal(corruptRes.issues.corruptedIndex, true);
    assert.equal(fs.existsSync(storeC.mediaPathFor(sC)), true, 'Corrupted library.json must NEVER delete media');
    assert.equal(fs.readFileSync(storeC.indexPath, 'utf8'), '{ broken json');

    // 3. Corrupted fingerprints.json + colon-only name + uppercase .PNG on case-insensitive FS
    const edgeDir = path.join(tmpRoot, 'edge-repair');
    const storeE = new StickerStore(edgeDir);
    const { sticker: sE } = storeE.addSticker({ buffer: makePng(120, 40, 200), name: 'upper_test' });
    if (process.platform === 'win32' || process.platform === 'darwin') {
      const lowerPath = storeE.mediaPathFor(sE);
      const upperPath = lowerPath.replace(/\.png$/, '.PNG');
      fs.renameSync(lowerPath, upperPath);
    }
    fs.writeFileSync(storeE.fingerprintsPath, '{ corrupt_fp', 'utf8');
    const docE = storeE.readIndex({ fresh: true });
    docE.stickers[0].name = '   :::   ';
    fs.writeFileSync(storeE.indexPath, JSON.stringify(docE, null, 2), 'utf8');

    // --repair=false and --repair=0 MUST stay strictly read-only!
    for (const flagVal of ['--repair=false', '--repair=0']) {
      let exitStatus = 0;
      try {
        execFileSync(process.execPath, [cliPath, 'doctor', flagVal, '--data-dir', edgeDir], { encoding: 'utf8' });
      } catch (err) {
        exitStatus = err.status || 1;
      }
      assert.equal(exitStatus, 1, `Read-only ${flagVal} should exit 1 on unhealthy library without repairing`);
      assert.equal(fs.readFileSync(storeE.fingerprintsPath, 'utf8'), '{ corrupt_fp');
    }

    // Repair fixes corrupted fingerprints + colon-only name AND preserves the uppercase .PNG file!
    const fixed = storeE.doctor({ repair: true });
    assert.equal(fixed.healthy, true);
    assert.equal(fixed.repairedCounts.resetCorruptedFingerprints, 1);
    assert.equal(fixed.repairedCounts.fixedMetadata, 1);
    assert.equal(fixed.repairedCounts.removedOrphanMedia, 0, 'Case-insensitive .PNG must NEVER be treated as orphan');
    assert.equal(fs.existsSync(storeE.mediaPathFor(sE)), true);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('Doctor ignores OS metadata junk (.DS_Store, Thumbs.db, desktop.ini) and still allows starter seeding', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-doc-junk-'));
  try {
    // (i) Valid library + OS junk files in media/ -> healthy: true, issueCount: 0, repair keeps them untouched
    const libDir = path.join(tmpRoot, 'valid-lib');
    const store = new StickerStore(libDir);
    store.addSticker({ buffer: makePng(25, 130, 220), name: 'clean_pic' });
    const junkNames = ['.DS_Store', 'Thumbs.db', 'desktop.ini'];
    for (const jf of junkNames) {
      fs.writeFileSync(path.join(store.mediaDir, jf), 'os-meta', 'utf8');
    }

    const audit = store.doctor({ repair: false });
    assert.equal(audit.healthy, true);
    assert.equal(audit.issueCount, 0);
    assert.deepEqual(audit.issues.orphanMedia, []);

    const repaired = store.doctor({ repair: true });
    assert.equal(repaired.healthy, true);
    assert.equal(repaired.repaired, false);
    assert.equal(repaired.orphanBackupDir, null);
    for (const jf of junkNames) {
      assert.equal(fs.existsSync(path.join(store.mediaDir, jf)), true, `${jf} should remain in place`);
    }
    const orphanDirs = fs.readdirSync(libDir).filter((f) => f.startsWith('orphan_media.bak.'));
    assert.equal(orphanDirs.length, 0);

    // (ii) Empty media/ containing ONLY .DS_Store and no library.json -> starter seeding is allowed
    const seedDir = path.join(tmpRoot, 'seed-with-dsstore');
    fs.mkdirSync(path.join(seedDir, 'media'), { recursive: true });
    fs.writeFileSync(path.join(seedDir, 'media', '.DS_Store'), 'finder', 'utf8');
    const seedStore = new StickerStore(seedDir, { createDirs: false });
    assert.equal(seedStore.ensureStarterSeeded(ROOT, { lang: 'en' }), true, 'OS metadata alone must not block starter seeding');
    assert.equal(fs.existsSync(seedStore.indexPath), true);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('Doctor canonicalizes uppercase media filenames on case-sensitive filesystems without quarantining', (t) => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-doc-case-'));
  try {
    const probeLower = path.join(tmpRoot, 'case_probe.txt');
    const probeUpper = path.join(tmpRoot, 'CASE_PROBE.TXT');
    fs.writeFileSync(probeLower, 'x', 'utf8');
    if (fs.existsSync(probeUpper)) {
      t.skip('Filesystem is case-insensitive');
      return;
    }

    const dir = path.join(tmpRoot, 'case-lib');
    const store = new StickerStore(dir);
    const { sticker } = store.addSticker({ buffer: makePng(140, 60, 180), name: 'case_pic' });
    const canonicalPath = store.mediaPathFor(sticker);
    const upperExtPath = canonicalPath.replace(/\.png$/, '.PNG');
    fs.renameSync(canonicalPath, upperExtPath);
    assert.equal(fs.existsSync(canonicalPath), false);
    assert.equal(fs.existsSync(upperExtPath), true);

    const readOnly = store.doctor({ repair: false });
    assert.equal(readOnly.healthy, false);
    assert.equal(readOnly.issues.extMismatches.length, 1);
    assert.deepEqual(readOnly.issues.orphanMedia, [], 'Read-only audit must not double-report case-mismatched media as orphan');

    const repaired = store.doctor({ repair: true });
    assert.equal(repaired.healthy, true);
    assert.equal(repaired.issueCount, 0);
    assert.equal(repaired.repairedCounts.removedOrphanMedia, 0);
    assert.equal(repaired.orphanBackupDir, null);
    assert.equal(fs.existsSync(canonicalPath), true, 'Media file should be renamed to canonical lowercase .png');
    assert.equal(fs.existsSync(upperExtPath), false);
    assert.equal(store.readIndex({ fresh: true }).stickers[0].ext, 'png');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
