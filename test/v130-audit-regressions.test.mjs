import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { GifWriter } from 'omggif';
import { zipSync, strToU8 } from 'fflate';

import { withFileLockSync } from '../src/core/fs-lock.mjs';
import { StickerStore } from '../src/core/store.mjs';
import { buildContactSheet, decodeImageRGBA, inspectImage } from '../src/core/media.mjs';
import { splitStickerSheetBuffer } from '../src/core/splitter.mjs';
import { exportStickerPack, importStickerPack, safeUnzipLimited, stageStickerCandidate, buildDedupIndexFromStore } from '../src/core/pack.mjs';
import { searchStickers } from '../src/core/search.mjs';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestionsCore } from '../src/core/suggest.mjs';
import {
  computeStickerFatigue,
  computeStickerUtility,
  inspectUsageStateFile,
  pruneUsageOrphans,
  sampleCorePalette,
  summarizeStickerCooldown,
  updateUsageState,
  readUsageState,
} from '../src/core/usage.mjs';
import { runByokTagBatch } from '../src/core/vlm.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { runHookPayload } from '../src/hook/pre-invocation.mjs';
import { buildMainBridgeSnippet } from '../src/desktop/bridge.mjs';
import { buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';
import { SidecarController } from '../src/sidecar/server.mjs';
import { el, state } from '../src/ui/state.js';
import { createSplitModal } from '../src/ui/split-modal.js';
import { createDropUploader } from '../src/ui/drop-upload.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const nodeRequire = createRequire(import.meta.url);

function makePng(w, h, painter) {
  const png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [r, g, b, a = 255] = painter(x, y);
      const idx = (y * w + x) << 2;
      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = a;
    }
  }
  return PNG.sync.write(png);
}

function makeSolidPng(r, g, b, size = 32) {
  return makePng(size, size, () => [r, g, b, 255]);
}

function makeTwoFrameGif(w = 16, h = 16) {
  const out = Buffer.alloc(4096);
  const palette = [0xff0000, 0x00ff00, 0x0000ff, 0xffffff];
  const gw = new GifWriter(out, w, h, { palette, loop: 0 });
  gw.addFrame(0, 0, w, h, new Uint8Array(w * h).fill(0), { delay: 10 });
  gw.addFrame(0, 0, w, h, new Uint8Array(w * h).fill(1), { delay: 10 });
  return Buffer.from(out.subarray(0, gw.end()));
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function makeMockDom(ids = []) {
  const map = new Map();
  const makeNode = (tag, id = '') => {
    const attrs = new Map();
    const classes = new Set();
    const children = [];
    const node = {
      tagName: String(tag || 'DIV').toUpperCase(),
      id,
      style: {},
      dataset: {},
      children,
      childNodes: children,
      textContent: '',
      value: '',
      checked: false,
      disabled: false,
      className: '',
      classList: {
        add: (...cs) => cs.forEach((c) => classes.add(c)),
        remove: (...cs) => cs.forEach((c) => classes.delete(c)),
        toggle: (c, force) => {
          if (force === undefined) {
            if (classes.has(c)) classes.delete(c);
            else classes.add(c);
          } else if (force) classes.add(c);
          else classes.delete(c);
        },
        contains: (c) => classes.has(c),
      },
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
      removeAttribute: (k) => attrs.delete(k),
      appendChild: (ch) => {
        children.push(ch);
        return ch;
      },
      append: (...chs) => children.push(...chs),
      querySelectorAll: () => [],
      querySelector: () => null,
      addEventListener: () => {},
      getBoundingClientRect: () => ({ width: 320, height: 200 }),
      set innerHTML(_v) {
        children.length = 0;
      },
      get innerHTML() {
        return '';
      },
    };
    return node;
  };
  for (const id of ids) map.set(id, makeNode('div', id));
  const doc = {
    getElementById: (id) => {
      if (!map.has(id)) map.set(id, makeNode('div', id));
      return map.get(id);
    },
    createElement: (tag) => makeNode(tag),
    createElementNS: (_ns, tag) => makeNode(tag),
  };
  return { doc, map };
}

test('D1: splitter preserves thin high-contrast features, ui_split_sheet skips deleteOriginal on perceptual_dup, and Studio defaults deleteOriginal=false', async () => {
  // 1. 10px x 120px solid vertical bar in cell 0 + solid block in cell 1
  const sheetBuf = makePng(240, 160, (x, y) => {
    // Cell 0 (x in [0,120)): vertical 10px x 120px dark bar
    if (x >= 55 && x < 65 && y >= 20 && y < 140) return [20, 20, 20, 255];
    // Cell 1 (x in [120,240)): 60x60 colorful box with internal gradient
    if (x >= 150 && x < 210 && y >= 50 && y < 110) return [220, (x * 3) & 255, (y * 2) & 255, 255];
    return [255, 255, 255, 255];
  });
  const sliced = splitStickerSheetBuffer(sheetBuf, {
    rows: 1,
    cols: 2,
    colCuts: [0, 120, 240],
    rowCuts: [0, 160],
    trimMargins: true,
    skipEmpty: true,
  });
  assert.equal(sliced.cells.length, 2, '10x120 solid vertical line must NOT be discarded as empty');
  assert.equal(sliced.skippedEmpty, 0);

  // Truly empty cell with only a 2x2 dust speck is still skipped
  const withDust = makePng(240, 160, (x, y) => {
    if (x >= 50 && x < 52 && y >= 50 && y < 52) return [30, 30, 30, 255];
    if (x >= 150 && x < 210 && y >= 50 && y < 110) return [20, 140, 240, 255];
    return [255, 255, 255, 255];
  });
  const dustSliced = splitStickerSheetBuffer(withDust, {
    rows: 1,
    cols: 2,
    colCuts: [0, 120, 240],
    rowCuts: [0, 160],
    trimMargins: true,
    skipEmpty: true,
  });
  assert.equal(dustSliced.cells.length, 1);
  assert.equal(dustSliced.skippedEmpty, 1);

  // 2. ui_split_sheet must NOT delete original when a cell is skipped as perceptual_dup
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d1-split-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    // Build a 2-cell sheet with rich distinct patterns
    const richSheet = makePng(240, 120, (x, y) => {
      if (x < 120) {
        if (x >= 15 && x < 105 && y >= 15 && y < 105) {
          return [(x * 2) & 255, (y * 2) & 255, ((x + y) * 3) & 255, 255];
        }
        return [255, 255, 255, 255];
      }
      if (x >= 135 && x < 225 && y >= 15 && y < 105) {
        return [240 - ((y * 2) & 255), 40, (x * 2) & 255, 255];
      }
      return [255, 255, 255, 255];
    });
    const preSliced = splitStickerSheetBuffer(richSheet, {
      rows: 1,
      cols: 2,
      colCuts: [0, 120, 240],
      rowCuts: [0, 120],
      trimMargins: true,
      skipEmpty: true,
    });
    // Slightly perturb 1 pixel of cell 0 so SHA-256 differs but perceptual dedup matches
    const cell0Png = PNG.sync.read(preSliced.cells[0].buffer);
    cell0Png.data[0] = (cell0Png.data[0] + 1) & 255;
    const nearDupBuf = PNG.sync.write(cell0Png);
    store.addSticker({
      name: 'existing_near_dup',
      category: '日常反应',
      keywords: 'near',
      buffer: nearDupBuf,
      meta: inspectImage(nearDupBuf, { includeFingerprint: true }),
    });
    const orig = store.addSticker({
      name: 'orig_sheet',
      category: '日常反应',
      keywords: '',
      buffer: richSheet,
      meta: inspectImage(richSheet, { includeFingerprint: true }),
      pendingTag: true,
    }).sticker;

    const splitRes = invokeTool('ui_split_sheet', {
      id: orig.id,
      rows: 1,
      cols: 2,
      colCuts: [0, 120, 240],
      rowCuts: [0, 120],
      deleteOriginal: true,
    }).structuredContent;

    assert.equal(splitRes.perceptualDuplicates, 1);
    assert.equal(splitRes.deletedOriginal, false, 'Original must NOT be auto-deleted when perceptual_dup skipped a cell');
    assert.ok(store.getById(orig.id), 'Original sticker must still exist in store');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  // 3. Studio split-modal defaults deleteOriginal to false
  const prevDoc = globalThis.document;
  const { doc } = makeMockDom(['splitDrawer', 'splitPreviewImg', 'splitStageInner', 'splitOverlaySvg', 'splitBatchView', 'splitSingleView', 'txtSplitTitle', 'splitDetectPill', 'splitRowsVal', 'splitColsVal', 'splitMarginRange', 'splitMarginVal', 'btnSplitPresetAuto', 'splitPresetRow', 'chkSplitTrim', 'chkSplitSkipEmpty', 'splitDeleteOrigRow', 'chkSplitDeleteOrig', 'splitHint', 'btnSplitKeep', 'btnSplitConfirm', 'toast']);
  globalThis.document = doc;
  try {
    const modal = createSplitModal({
      callTool: async (name) => {
        if (name === 'ui_analyze_sheet') {
          return { id: 's1', filename: 'sheet', previewDataUrl: 'data:image/png;base64,AA==', canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] };
        }
        return {};
      },
      refreshLibrary: async () => {},
      uploadSingleOriginal: async () => {},
    });
    await modal.openForExistingSticker('s1');
    assert.equal(doc.getElementById('chkSplitDeleteOrig').checked, false, 'Studio must default deleteOriginal checkbox to unchecked');
  } finally {
    globalThis.document = prevDoc;
  }
});

test('D2: CLI uninstall refuses to recursively delete plugin directory when preserved dataDir overlaps or sits inside pluginDir', () => {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d2-overlap-'));
  const pluginDir = path.join(tmpBase, 'agy-stickers');
  const nestedData = path.join(pluginDir, 'nested-data');
  const cfgPath = path.join(tmpBase, 'config.json');
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', pluginDir, '--data-dir', nestedData], { encoding: 'utf8' });
    fs.mkdirSync(nestedData, { recursive: true });
    const libFile = path.join(nestedData, 'library.json');
    fs.writeFileSync(libFile, JSON.stringify({ version: 1, stickers: [] }));

    // Nested dataDir inside pluginDir without --purge-data MUST throw and preserve files
    assert.throws(
      () =>
        execFileSync(
          process.execPath,
          [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', pluginDir, '--data-dir', nestedData, '--config', cfgPath],
          { stdio: 'pipe' },
        ),
      /overlapping/i,
    );
    assert.equal(fs.existsSync(libFile), true, 'Nested user library.json must survive refused uninstall');
    assert.equal(fs.existsSync(path.join(pluginDir, 'plugin.json')), true, 'Plugin dir must remain intact when refused');

    // Equal dataDir === pluginDir without --purge-data MUST also throw
    assert.throws(
      () =>
        execFileSync(
          process.execPath,
          [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', pluginDir, '--data-dir', pluginDir, '--config', cfgPath],
          { stdio: 'pipe' },
        ),
      /overlapping/i,
    );
    assert.equal(fs.existsSync(path.join(pluginDir, 'plugin.json')), true);
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test('D3: export_pack requires .zip, refuses overwriting existing files, and blocks dataDir core/media paths while allowing exports/', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d3-export-'));
  try {
    const store = new StickerStore(tmp);
    const png = makeSolidPng(100, 150, 200);
    store.addSticker({ name: 'exp_test', category: '日常反应', keywords: 'test', buffer: png, meta: inspectImage(png) });

    // Protected core file & non-.zip extension rejected
    assert.throws(() => exportStickerPack(store, { outPath: path.join(tmp, 'library.json') }), /protected library core file|\.zip/i);
    assert.throws(() => exportStickerPack(store, { outPath: path.join(tmp, 'backup.tar') }), /\.zip/i);

    // Path inside media/ rejected even with .zip extension
    assert.throws(() => exportStickerPack(store, { outPath: path.join(store.mediaDir, 'bad.zip') }), /media|batches|core/i);

    // Fresh custom .zip succeeds
    const customZip = path.join(tmp, 'exports', 'my-pack.zip');
    const ok = exportStickerPack(store, { outPath: customZip });
    assert.equal(ok.count, 1);
    assert.equal(fs.existsSync(customZip), true);

    // Overwriting existing .zip rejected and original bytes untouched
    const beforeBytes = fs.readFileSync(customZip);
    assert.throws(() => exportStickerPack(store, { outPath: customZip }), /already exists|overwrite/i);
    assert.deepEqual(fs.readFileSync(customZip), beforeBytes);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('C1 & C5: decoupled GIF salvage, WebP empty-header rejection, duplicate IHDR, Adam7 bomb, and GIF out-of-bounds rejection', () => {
  // 1. Truncated 2-frame GIF (cut mid-frame-2)
  const goodGif = makeTwoFrameGif(16, 16);
  const truncGif = goodGif.subarray(0, goodGif.length - 8);

  // Strict decode & ingestion MUST reject truncated GIF
  assert.throws(() => decodeImageRGBA(truncGif, { maxGifSamples: 1 }));
  const truncMeta = inspectImage(truncGif);
  assert.equal(truncMeta.width, 0);
  assert.equal(truncMeta.height, 0);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-c1c5-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const dedup = buildDedupIndexFromStore(store);
    assert.equal(stageStickerCandidate(dedup, truncGif, { name: 'bad_gif' }).status, 'unsupported');
    const truncPath = path.join(tmp, 'trunc.gif');
    fs.writeFileSync(truncPath, truncGif);
    assert.throws(() => invokeTool('collect_sticker', { path: truncPath }), /Corrupted|unreadable/i);

    // Contact sheet explicitly salvages frame 1 via salvageFirstFrame: true
    const sheet = buildContactSheet([{ id: 'g1', name: 'trunc', animated: true, mediaPath: truncPath, buffer: truncGif }]);
    assert.equal(sheet.sheetItems.length, 1);
    assert.ok(Buffer.isBuffer(sheet.pngBuffer) && sheet.pngBuffer.length > 0);

    // 2. 12-byte empty RIFF/WEBP header MUST be rejected
    const emptyWebp = Buffer.from('524946460400000057454250', 'hex');
    const emptyWebpMeta = inspectImage(emptyWebp);
    assert.equal(emptyWebpMeta.width, 0);
    assert.equal(emptyWebpMeta.height, 0);
    assert.equal(stageStickerCandidate(dedup, emptyWebp, { name: 'empty_webp' }).status, 'unsupported');
    const badWebpPath = path.join(tmp, 'empty.webp');
    fs.writeFileSync(badWebpPath, emptyWebp);
    assert.throws(() => invokeTool('collect_sticker', { path: badWebpPath }), /Corrupted|unreadable/i);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  // 3. Duplicate IHDR PNG rejected
  const sig = Buffer.from('89504e470d0a1a0a', 'hex');
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(2, 0);
  ihdrData.writeUInt32BE(2, 4);
  ihdrData[8] = 8; // bitDepth
  ihdrData[9] = 6; // RGBA
  const dupIhdrPng = Buffer.concat([
    sig,
    pngChunk('IHDR', ihdrData),
    pngChunk('IHDR', ihdrData),
    pngChunk('IDAT', zlib.deflateSync(Buffer.alloc(2 * (1 + 2 * 4)))),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  assert.throws(() => decodeImageRGBA(dupIhdrPng), /duplicate IHDR/i);

  // 4. Adam7 interlaced PNG decompression bomb rejected pre-PNG.sync.read
  const adam7Ihdr = Buffer.from(ihdrData);
  adam7Ihdr[12] = 1; // interlace = Adam7
  const bombIdat = zlib.deflateSync(Buffer.alloc(64 * 1024)); // far exceeds 2x2 Adam7 + 4096 ceiling
  const adam7Bomb = Buffer.concat([sig, pngChunk('IHDR', adam7Ihdr), pngChunk('IDAT', bombIdat), pngChunk('IEND', Buffer.alloc(0))]);
  assert.throws(() => decodeImageRGBA(adam7Bomb), /safety limit/i);

  // 5. Out-of-bounds GIF frame rejected cleanly without writing stdout warnings
  const oobGif = Buffer.from(goodGif);
  // Locate first Image Descriptor (0x2c) after logical screen descriptor + 4-entry GCT (13 + 12 = 25)
  const descIdx = oobGif.indexOf(0x2c, 25);
  assert.ok(descIdx > 0);
  // Set frame left offset x = 10 while width = 16 -> x + width = 26 > logicalWidth (16)
  oobGif.writeUInt16LE(10, descIdx + 1);
  assert.throws(() => decodeImageRGBA(oobGif), /bounds exceed/i);
});

test('C2, D5 & C9: Sidecar .gc lease safety, mid-sync lease recheck, and Bridge/Sidecar transient error cache preservation', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-c2d5c9-'));
  try {
    const store = new StickerStore(tmp);
    const png = makeSolidPng(250, 80, 40);
    store.addSticker({ name: 'cache_cat', category: '开心大笑', keywords: 'cat', buffer: png, meta: inspectImage(png) });

    // 1. Sidecar HTTP C9: warm cache survives transient corruption; cold corruption returns 503; ENOENT returns []
    const coldDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-c9-cold-'));
    const ctrlWarm = new SidecarController({ dataDir: tmp, allowedOrigins: ['http://127.0.0.1:4100'] });
    const ctrlCold = new SidecarController({ dataDir: coldDir, allowedOrigins: ['http://127.0.0.1:4100'] });
    try {
      const wStart = await ctrlWarm.start();
      const cStart = await ctrlCold.start();
      const hWarm = { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrlWarm.token };
      const hCold = { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrlCold.token };

      // Cold ENOENT -> 200 []
      const rEnoent = await fetch(`${cStart.baseUrl}/api/list`, { headers: hCold });
      assert.equal(rEnoent.status, 200);
      assert.deepEqual(await rEnoent.json(), []);

      // Fresh cold controller with corrupt library.json -> 503
      fs.writeFileSync(path.join(coldDir, 'library.json'), '{broken-json', 'utf8');
      const ctrlColdBad = new SidecarController({ dataDir: coldDir, allowedOrigins: ['http://127.0.0.1:4100'] });
      try {
        const cbStart = await ctrlColdBad.start();
        const r503 = await fetch(`${cbStart.baseUrl}/api/list`, {
          headers: { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrlColdBad.token },
        });
        assert.equal(r503.status, 503);
      } finally {
        await ctrlColdBad.stop();
      }

      // Warm cache succeeds, then library.json corrupts transiently -> still returns cached list (200)
      const rWarm1 = await fetch(`${wStart.baseUrl}/api/list`, { headers: hWarm });
      assert.equal(rWarm1.status, 200);
      assert.equal((await rWarm1.json()).length, 1);

      const goodRaw = fs.readFileSync(path.join(tmp, 'library.json'), 'utf8');
      fs.writeFileSync(path.join(tmp, 'library.json'), '{truncated', 'utf8');
      const rWarm2 = await fetch(`${wStart.baseUrl}/api/list`, { headers: hWarm });
      assert.equal(rWarm2.status, 200);
      const preserved = await rWarm2.json();
      assert.equal(preserved.length, 1);
      assert.equal(preserved[0].name, 'cache_cat');
      fs.writeFileSync(path.join(tmp, 'library.json'), goodRaw, 'utf8');

      // 2. D5: dead .gc lock (>5s) is reclaimed during _claimOrRenewLease & _releaseLease
      const gcPath = `${ctrlWarm.leasePath}.gc`;
      fs.writeFileSync(gcPath, 'dead-token\n', 'utf8');
      const oldTime = new Date(Date.now() - 10_000);
      fs.utimesSync(gcPath, oldTime, oldTime);
      assert.equal(ctrlWarm._claimOrRenewLease(), true, 'Must reclaim >5s stale .gc lock');
      assert.equal(fs.existsSync(gcPath), false);

      // Stale corrupt lease (>3s) is recovered atomically
      fs.writeFileSync(ctrlWarm.leasePath, '{bad', 'utf8');
      const oldLease = new Date(Date.now() - 5000);
      fs.utimesSync(ctrlWarm.leasePath, oldLease, oldLease);
      assert.equal(ctrlWarm._claimOrRenewLease(), true);

      // _releaseLease removes own lease even if stale .gc exists
      fs.writeFileSync(gcPath, 'dead-release-gc\n', 'utf8');
      fs.utimesSync(gcPath, oldTime, oldTime);
      ctrlWarm._releaseLease();
      assert.equal(fs.existsSync(ctrlWarm.leasePath), false);

      // 3. D5: syncOnce re-verifies lease before mounting CDP
      const portFile = path.join(tmp, 'DevToolsActivePort');
      fs.writeFileSync(portFile, '9222\n/devtools/browser/test\n', 'utf8');
      let cdpCalled = false;
      const ctrlRace = new SidecarController({
        dataDir: tmp,
        portFile,
        env: {},
        listTargets: async () => {
          // Simulate another live sidecar taking over the lease while listTargets was in flight
          fs.writeFileSync(
            ctrlRace.leasePath,
            JSON.stringify({ instanceId: 'other-live-instance', pid: process.pid, ts: Date.now() }),
            'utf8',
          );
          return [{ id: 'p1', type: 'page', title: 'Chat', url: 'http://127.0.0.1:4100/chat', webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/p1' }];
        },
        cdpSession: async () => {
          cdpCalled = true;
          return 'mounted';
        },
      });
      try {
        const res = await ctrlRace.syncOnce();
        assert.equal(res.source, 'lease_busy');
        assert.equal(cdpCalled, false, 'Must NOT attach CDP once lease ownership is lost');
      } finally {
        await ctrlRace.stop();
      }
    } finally {
      await ctrlWarm.stop();
      await ctrlCold.stop();
      fs.rmSync(coldDir, { recursive: true, force: true });
    }

    // 4. Bridge C9 & C2: VM test for cold transient error -> null, warm transient error -> cached list, ENOENT -> [], unreadable lock -> never deleted
    const bridgeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-bridge-c9-'));
    try {
      const bIdx = path.join(bridgeDir, 'library.json');
      fs.writeFileSync(bIdx, '{corrupt-cold', 'utf8');
      const handlers = new Map();
      const watchers = [];
      let simulateLockReadErr = false;
      const wrappedFs = {
        ...fs,
        readFileSync: (p, ...rest) => {
          if (simulateLockReadErr && String(p).endsWith('.library.lock')) {
            const e = new Error('EBUSY');
            e.code = 'EBUSY';
            throw e;
          }
          return fs.readFileSync(p, ...rest);
        },
        watch: (...a) => {
          const w = fs.watch(...a);
          watchers.push(w);
          return w;
        },
      };
      const sandbox = {
        global: {},
        process: { pid: process.pid, env: { AGY_STICKERS_DATA: bridgeDir }, kill: process.kill.bind(process) },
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
          if (id === 'electron') return { ipcMain: { handle: (ch, fn) => handlers.set(ch, fn) }, BrowserWindow: { getAllWindows: () => [] } };
          if (id === 'node:fs' || id === 'fs') return wrappedFs;
          return nodeRequire(id);
        },
      };
      vm.runInNewContext(buildMainBridgeSnippet({ dataDir: bridgeDir }), sandbox);
      const mf = { url: 'http://127.0.0.1:4100/chat' };
      const trusted = { senderFrame: mf, sender: { mainFrame: mf } };
      const toHost = (v) => (v === null ? null : JSON.parse(JSON.stringify(v)));

      try {
        // Cold corrupt -> null (triggers overlay retry!)
        assert.equal(handlers.get('agy-stickers:list')(trusted), null);

        // Write valid library.json -> returns 1 sticker
        fs.writeFileSync(bIdx, JSON.stringify({ version: 1, stickers: [{ id: 's1', name: 'cached_ok', ext: 'png', hash: 'a'.repeat(64) }], prefs: {} }));
        assert.equal(toHost(handlers.get('agy-stickers:list')(trusted)).length, 1);

        // Transient corruption after warm cache -> preserves cached 1 sticker!
        fs.writeFileSync(bIdx, '{broken-transient', 'utf8');
        const kept = toHost(handlers.get('agy-stickers:list')(trusted));
        assert.equal(kept.length, 1);
        assert.equal(kept[0].name, 'cached_ok');

        // Genuine ENOENT -> []
        fs.unlinkSync(bIdx);
        assert.deepEqual(toHost(handlers.get('agy-stickers:list')(trusted)), []);

        // C2: unreadable lock file (EBUSY) with old mtime must NOT be considered stale and unlinked
        const lockPath = path.join(bridgeDir, '.library.lock');
        fs.writeFileSync(lockPath, '99999999\n1\ntok\n', 'utf8');
        const staleDate = new Date(Date.now() - 60_000);
        fs.utimesSync(lockPath, staleDate, staleDate);
        const origReadFileSync = fs.readFileSync;
        fs.readFileSync = (p, ...rest) => {
          if (String(p) === lockPath) {
            const e = new Error('EBUSY');
            e.code = 'EBUSY';
            throw e;
          }
          return origReadFileSync.call(fs, p, ...rest);
        };
        try {
          assert.throws(
            () => withFileLockSync(lockPath, () => {}, { timeoutMs: 80, retryMs: 20 }),
            /timed out/i,
            'Unreadable lock must conservatively be treated as active, not stale',
          );
        } finally {
          fs.readFileSync = origReadFileSync;
        }
        assert.equal(fs.existsSync(lockPath), true, 'Unreadable lock file must NEVER be unlinked as stale');
      } finally {
        for (const w of watchers) try { w.close(); } catch {}
        try { fs.unwatchFile(bIdx); } catch {}
      }
    } finally {
      fs.rmSync(bridgeDir, { recursive: true, force: true });
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('C3: suggest & search word boundaries, bilingual negation (没有 + chained EN adverbs), and zero-closure standalone execution', () => {
  // Verify matchInlineSuggestionsCore executes with ZERO external closures
  const standalone = new Function(`return (${matchInlineSuggestionsCore.toString()});`)();
  const stickers = [
    { id: '1', name: '点赞小狗', category: '点赞收到', keywords: '好的 可以 fixed approved works ok okay good', ext: 'png', hash: 'a'.repeat(64) },
    { id: '2', name: '燃起来了', category: '开心大笑', keywords: 'fire peak based awesome 厉害', ext: 'png', hash: 'b'.repeat(64) },
    { id: '3', name: '抱抱安慰', category: '可爱卖萌', keywords: '抱抱 安慰 ok okay comfort hug', ext: 'png', hash: 'c'.repeat(64) },
    { id: '4', name: '红温生气', category: '委屈崩溃', keywords: '生气 愤怒 angry mad', ext: 'png', hash: 'd'.repeat(64) },
    { id: '5', name: '笑死哈哈', category: '开心大笑', keywords: 'funny very funny 哈哈 笑死', ext: 'png', hash: 'e'.repeat(64) },
    { id: '6', name: '熊熊出没', category: '可爱卖萌', keywords: 'bear 熊熊', ext: 'png', hash: 'f'.repeat(64) },
  ];

  // False positives MUST stay silent
  for (const quiet of [
    'fixed-width',
    'fire-alarm',
    'peak-hour',
    "it's oklahoma",
    '可以导出',
    '这样可以吗',
    '这样可以吗？',
    '可以吗',
    '我没有生气',
    'not really very good',
    'i am not very funny',
    'i am not really very good',
  ]) {
    const res = standalone(quiet, stickers, COLLOQUIAL_SYNONYMS, 5);
    assert.equal(res, null, `Expected null for "${quiet}", got ${JSON.stringify(res)}`);
  }

  // True positives MUST still trigger
  assert.ok(standalone("it's ok", stickers, COLLOQUIAL_SYNONYMS, 5));
  assert.ok(standalone('fixed', stickers, COLLOQUIAL_SYNONYMS, 5));
  assert.ok(standalone('fire', stickers, COLLOQUIAL_SYNONYMS, 5));
  assert.ok(standalone('可以', stickers, COLLOQUIAL_SYNONYMS, 5));
  assert.ok(standalone('very funny', stickers, COLLOQUIAL_SYNONYMS, 5));

  // searchStickers customAliases strict ASCII word boundaries & multi-word splitting
  const prefs = {
    customAliases: {
      fire: ['燃起来了'],
      bear: ['熊熊出没'],
      'no way': ['笑死 哈哈'],
      'at me': ['红温生气'],
    },
  };
  assert.equal(searchStickers(stickers, { query: 'firefighter', prefs }).returned, 0);
  assert.equal(searchStickers(stickers, { query: 'bearing', prefs }).returned, 0);
  assert.equal(searchStickers(stickers, { query: 'piano way', prefs }).returned, 0);
  assert.equal(searchStickers(stickers, { query: 'cat meme', prefs }).returned, 0);

  const exactHit = searchStickers(stickers, { query: 'no way', prefs });
  assert.ok(exactHit.stickers.some((s) => s.id === '5'), 'Multi-word alias expansion must match split tokens');
});

test('C4: safeUnzipLimited null-proto + __MACOSX/AppleDouble filtering, manifest validation, bad image errors & uploadZipFile toast surfacing', async () => {
  const png1 = makeSolidPng(10, 20, 30);
  const png2 = makeSolidPng(40, 50, 60);
  const zipObj = {
    '__MACOSX/._a.png': png1,
    '.DS_Store': strToU8('junk'),
    'Thumbs.db': strToU8('junk'),
    '._hidden.png': png1,
    'a.png': png1,
    'b.png': png2,
  };
  // Add 520 __MACOSX junk files to prove they do NOT consume the 512 sticker cap
  for (let i = 0; i < 520; i++) zipObj[`__MACOSX/._junk_${i}.png`] = strToU8('x');
  const zipBuf = Buffer.from(zipSync(zipObj, { level: 0 }));

  const unzipped = safeUnzipLimited(zipBuf);
  assert.equal(Object.getPrototypeOf(unzipped), null, 'safeUnzipLimited must return null-prototype map');
  assert.deepEqual(Object.keys(unzipped).sort(), ['a.png', 'b.png']);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-c4-zip-'));
  try {
    const store = new StickerStore(tmp);
    const res = importStickerPack(store, zipBuf);
    assert.equal(res.added, 2);

    // Malformed manifest + corrupt image error surfacing
    const badManifestZip = Buffer.from(zipSync({ 'manifest.json': strToU8(JSON.stringify({ stickers: 'not-array' })) }, { level: 0 }));
    assert.throws(() => importStickerPack(store, badManifestZip), /Invalid pack manifest/i);

    const partialZip = Buffer.from(
      zipSync(
        {
          'good.png': makeSolidPng(200, 100, 50),
          'corrupt.png': strToU8('not-a-real-png'),
        },
        { level: 0 },
      ),
    );
    const pRes = importStickerPack(store, partialZip);
    assert.equal(pRes.added, 1);
    assert.equal(pRes.skippedUnsupported, 1);
    assert.ok(pRes.errors.some((e) => e.includes('corrupt.png')));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  // uploadZipFile surfaces sc.errors in toast instead of false success
  const prevDoc = globalThis.document;
  const prevFR = globalThis.FileReader;
  const { doc } = makeMockDom(['toast']);
  globalThis.document = doc;
  globalThis.FileReader = class {
    readAsDataURL() {
      this.result = 'data:application/zip;base64,UEs=';
      this.onload();
    }
  };
  try {
    const toasts = [];
    const origToast = doc.getElementById('toast');
    const watchText = () => toasts.push(origToast.textContent);

    const uploaderAllFail = createDropUploader({
      callTool: async () => ({ added: 0, skippedDuplicate: 0, errors: ['corrupt.png: unsupported image'] }),
      refreshLibrary: async () => {},
    });
    await uploaderAllFail.uploadZipFile({ name: 'bad.zip' });
    watchText();
    assert.match(toasts[0], /corrupt\.png/);

    const uploaderPartial = createDropUploader({
      callTool: async () => ({ added: 2, skippedDuplicate: 0, errors: ['bad.gif: unsupported'] }),
      refreshLibrary: async () => {},
    });
    await uploaderPartial.uploadZipFile({ name: 'mix.zip' });
    watchText();
    assert.match(toasts[1], /bad\.gif/);
  } finally {
    globalThis.document = prevDoc;
    globalThis.FileReader = prevFR;
  }
});

test('C6 & C7: CommonMark backtick fences/blank lines aligned across suggest & overlay + 32-code-point emoji alignment across store, hook & overlay', () => {
  const stickers = [
    { id: '1', name: '开心猫', category: '开心大笑', keywords: 'haha 哈哈', ext: 'png', hash: 'a'.repeat(64) },
  ];
  // C6: suggest.mjs CommonMark boundaries (Mode 1 :query colon autocomplete)
  // 1. Single-line ```code``` at line start is inline code span (info string has backticks), NOT an unclosed fence
  assert.ok(matchInlineSuggestionsCore('```code``` :开心', stickers, COLLOQUIAL_SYNONYMS, 5));
  // 2. Unclosed fence at line start suppresses trailing text
  assert.equal(matchInlineSuggestionsCore('```js\n:开心', stickers, COLLOQUIAL_SYNONYMS, 5), null);
  // 3. Inline backtick broken by CRLF + whitespace blank line does not swallow next paragraph
  assert.ok(matchInlineSuggestionsCore('`unclosed\r\n   \r\n:开心', stickers, COLLOQUIAL_SYNONYMS, 5));

  // C6 & C7: extract findCodeSpanRanges & parseStickerSegments from overlay kernel
  const overlaySrc = buildPreloadOverlaySnippet();
  const rangesFnMatch = overlaySrc.match(/function findCodeSpanRanges\(text\) \{[\s\S]*?\n    \}/);
  assert.ok(rangesFnMatch, 'overlay must include findCodeSpanRanges');
  const findCodeSpanRanges = new Function(`const BACKTICK_CH = String.fromCharCode(96); ${rangesFnMatch[0]}; return findCodeSpanRanges;`)();
  // Single-line ```a``` at line start -> range [0, 7], NOT consuming `:开心猫:` after it
  const rSingle = findCodeSpanRanges('```a``` :开心猫:');
  assert.deepEqual(rSingle, [[0, 7]]);
  // Unclosed fence consumes to end
  const rUnclosed = findCodeSpanRanges('```js\n:开心猫:');
  assert.deepEqual(rUnclosed, [[0, '```js\n:开心猫:'.length]]);
  // Inline backtick broken by CRLF whitespace blank line -> no range!
  assert.deepEqual(findCodeSpanRanges('`oops\r\n  \r\n:开心猫:'), []);

  // C7: 32-code-point emoji sticker unique allocation (zero broken surrogate pairs!), Hook decoding, and Overlay TOKEN_RE
  const emoji32 = '😀'.repeat(32); // 32 code points, 64 UTF-16 code units
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-c7-emoji-'));
  try {
    const store = new StickerStore(tmp);
    const s1 = store.addSticker({ name: emoji32, category: '开心大笑', keywords: 'smile', buffer: makeSolidPng(1, 2, 3), autoRename: true }).sticker;
    const s2 = store.addSticker({ name: emoji32, category: '开心大笑', keywords: 'smile2', buffer: makeSolidPng(4, 5, 6), autoRename: true }).sticker;
    assert.equal(Array.from(s1.name).length, 32);
    assert.ok(Array.from(s2.name).length <= 32);
    // Must not contain any lone surrogate
    assert.equal(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(s2.name), false, 'Allocated unique emoji name must not split surrogate pair');

    // Hook TOKEN_RE decodes 32-code-point emoji cue
    const prevData = process.env.AGY_STICKERS_DATA;
    process.env.AGY_STICKERS_DATA = tmp;
    try {
      // Seed session first so PreInvocation only injects the decoded :cue: line
      runHookPayload({ hookEventName: 'SessionStart', conversationId: 'c7-emoji-conv' });
      const hookOut = runHookPayload({
        hookEventName: 'PreInvocation',
        conversationId: 'c7-emoji-conv',
        lastUserInput: `hi :${s1.name}:`,
      });
      const msg = hookOut?.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.ok(msg.includes(`:${s1.name}:`), 'Hook must decode 32-code-point emoji :cue:');
    } finally {
      if (prevData === undefined) delete process.env.AGY_STICKERS_DATA;
      else process.env.AGY_STICKERS_DATA = prevData;
    }

    // Overlay TOKEN_RE matches 32-code-point emoji cue and rejects 33-code-point names
    const tokenReMatch = overlaySrc.match(/const TOKEN_RE = (\/[^;]+\/g);/);
    const parseFnMatch = overlaySrc.match(/function parseStickerSegments\(text, skipRanges = null\) \{[\s\S]*?\n    \}/);
    assert.ok(tokenReMatch && parseFnMatch);
    const parseSegments = new Function(
      'byName',
      `const TOKEN_RE = ${tokenReMatch[1]}; ${parseFnMatch[0]}; return parseStickerSegments;`,
    )(new Map([[emoji32, { name: emoji32 }], ['😀'.repeat(33), { name: '😀'.repeat(33) }]]));
    assert.equal(parseSegments(`:${emoji32}:`).tokenCount, 1);
    assert.equal(parseSegments(`:${'😀'.repeat(33)}:`).tokenCount, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('C8, C10 & D6: el() sets aria-* via setAttribute and split-modal analyzeSeq blocks stale response from overwriting batchItems', async () => {
  const prevDoc = globalThis.document;
  const { doc } = makeMockDom([
    'splitDrawer', 'splitPreviewImg', 'splitStageInner', 'splitOverlaySvg',
    'splitBatchView', 'splitSingleView', 'txtSplitTitle', 'splitDetectPill',
    'splitBatchHint', 'btnSplitBatchHigh', 'btnSplitBatchAll', 'btnSplitBatchNone',
    'splitBatchSections', 'btnSplitKeep', 'btnSplitConfirm', 'toast',
  ]);
  globalThis.document = doc;
  try {
    // C10: el() uses setAttribute for aria-* and role
    const btn = el('button', { 'aria-label': 'Close details', 'aria-pressed': 'true', role: 'button' });
    assert.equal(btn.getAttribute('aria-label'), 'Close details');
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
    assert.equal(btn.getAttribute('role'), 'button');

    // C8: analyzeSeq prevents slow openForExistingSticker from clobbering active batch modal
    let resolveSlow;
    const modal = createSplitModal({
      callTool: () => new Promise((r) => { resolveSlow = r; }),
      refreshLibrary: async () => {},
      uploadSingleOriginal: async () => {},
    });
    const slowPromise = modal.openForExistingSticker('slow-1');
    modal.openUploadQueue([
      { file: { name: 'b1.png' }, dataUrl: 'data:image/png;base64,AA==', tier: 'high', analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] } },
      { file: { name: 'b2.png' }, dataUrl: 'data:image/png;base64,AA==', tier: 'high', analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] } },
    ]);
    assert.equal(doc.getElementById('splitBatchView').classList.contains('hidden'), false);
    // Resolve late response now
    resolveSlow({ id: 'slow-1', filename: 'late', previewDataUrl: 'data:image/png;base64,BB==', canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] });
    await slowPromise;
    assert.equal(doc.getElementById('splitBatchView').classList.contains('hidden'), false, 'Late analyze response must NOT clobber open batch view');
    assert.equal(doc.getElementById('splitSingleView').classList.contains('hidden'), true);
  } finally {
    globalThis.document = prevDoc;
  }

  // Verify D6 / C8 / C10 source invariants in main.js & styles.css
  const mainSrc = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'main.js'), 'utf8');
  assert.match(mainSrc, /editingOrigPolicy/);
  assert.match(mainSrc, /deletingIds/);
  assert.match(mainSrc, /drawerBusy/);
  assert.match(mainSrc, /has-bulk-bar/);
  assert.equal(mainSrc.includes('/[\\s,，、/+|]+/'), true);
});

test('D4: inspectUsageStateFile distinguishes ioError vs corrupted, pruneUsageOrphans skips without overwriting, and ownRec blocks prototype keys', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d4-usage-'));
  try {
    const usagePath = path.join(tmp, 'usage-state.json');

    // Missing -> exists: false
    const miss = inspectUsageStateFile(tmp);
    assert.equal(miss.exists, false);
    assert.equal(miss.ioError, false);
    assert.equal(miss.corrupted, false);

    // Corrupted JSON -> corrupted: true, ioError: false; pruneUsageOrphans skips & preserves raw bytes
    fs.writeFileSync(usagePath, '{not-valid-json', 'utf8');
    const bad = inspectUsageStateFile(tmp);
    assert.equal(bad.corrupted, true);
    assert.equal(bad.ioError, false);
    const pruneBad = pruneUsageOrphans(tmp, new Set(['x']));
    assert.equal(pruneBad.skippedCorrupted, true);
    assert.equal(pruneBad.resetCorrupted, false);
    assert.equal(fs.readFileSync(usagePath, 'utf8'), '{not-valid-json', 'pruneUsageOrphans must NOT overwrite corrupted usage state by default');

    // I/O error (directory at usage-state.json) -> ioError: true, corrupted: false
    fs.unlinkSync(usagePath);
    fs.mkdirSync(usagePath);
    const ioRes = inspectUsageStateFile(tmp);
    assert.equal(ioRes.ioError, true);
    assert.equal(ioRes.corrupted, false);
    const pruneIo = pruneUsageOrphans(tmp, new Set(['x']));
    assert.equal(pruneIo.skippedIoError, true);
    assert.equal(fs.statSync(usagePath).isDirectory(), true);

    // Prototype key safety (ownRec)
    const emptyUsage = { items: {}, sessions: {}, globalTau: 5 };
    assert.equal(computeStickerFatigue('toString', emptyUsage), 0);
    assert.equal(computeStickerFatigue('constructor', emptyUsage), 0);
    assert.equal(summarizeStickerCooldown('toString', emptyUsage).cooling, false);
    assert.equal(Number.isFinite(computeStickerUtility({ id: '__proto__' }, emptyUsage).utility), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('D7: manual_only strips BOTH reply and original from LLM tools and respects immediate (<100ms) external policy updates', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d7-manual-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const png = makeSolidPng(77, 88, 99);
    const pngPath = path.join(tmp, 'sample.png');
    fs.writeFileSync(pngPath, png);
    const added = store.addSticker({ name: 'secret_meme', category: '调侃阴阳', keywords: 'secret banter', buffer: png, meta: inspectImage(png) }).sticker;

    // Warm MCP store's 100ms cache
    const before = invokeTool('get_sticker', { name: 'secret_meme' }).structuredContent;
    assert.ok(before.reply && before.original);

    // Externally flip aiPolicy to manual_only via another store instance (within <100ms!)
    const otherStore = new StickerStore(tmp);
    otherStore.updateSticker(added.id, { aiPolicy: 'manual_only' });

    // All LLM endpoints immediately observe manual_only and strip BOTH reply AND original
    const afterGet = invokeTool('get_sticker', { name: 'secret_meme' }).structuredContent;
    assert.equal('reply' in afterGet, false);
    assert.equal('original' in afterGet, false);

    const afterPick = invokeTool('pick_sticker', { query: 'secret' }).structuredContent;
    assert.equal(afterPick.returned, 0);

    const afterUpd = invokeTool('update_sticker', { name: 'secret_meme', keywords: 'secret updated' }).structuredContent;
    assert.equal('reply' in afterUpd, false);
    assert.equal('original' in afterUpd, false);

    const afterCollect = invokeTool('collect_sticker', { path: pngPath }).structuredContent;
    assert.equal(afterCollect.duplicate, true);
    assert.equal('reply' in afterCollect, false);
    assert.equal('original' in afterCollect, false);

    // Studio UI endpoints still expose original
    const uiList = invokeTool('ui_list').structuredContent;
    const uiRec = uiList.stickers.find((s) => s.id === added.id);
    assert.ok(uiRec.original, 'Studio ui_list must still provide original URI for preview');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('D8: safeInlineMeta strips angle brackets/backticks/data:/ftp://, applyBatchTags tightens unannotated policies, and BYOK forwards ai_policy', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d8-'));
  try {
    const store = new StickerStore(tmp);
    const png1 = makeSolidPng(11, 22, 33);
    const png2 = makeSolidPng(44, 55, 66);
    const png3 = makeSolidPng(77, 88, 99);
    store.addSticker({
      name: 'meta_safe',
      category: '开心大笑',
      keywords: 'haha',
      lore: '<img src=x> `code` data:image/png;base64,AAA ftp://evil.test',
      buffer: png1,
      meta: inspectImage(png1),
      annotated: true,
    });
    const impDampen = store.addSticker({
      name: 'imp_dampen',
      category: '日常反应',
      keywords: '',
      aiPolicy: 'dampen',
      buffer: png2,
      meta: inspectImage(png2),
      pendingTag: true,
    }).sticker;
    const byokTarget = store.addSticker({
      name: 'byok_target',
      category: '日常反应',
      keywords: '',
      buffer: png3,
      meta: inspectImage(png3),
      pendingTag: true,
    }).sticker;

    // 1. safeInlineMeta via SessionStart hook output
    const prevData = process.env.AGY_STICKERS_DATA;
    process.env.AGY_STICKERS_DATA = tmp;
    try {
      const out = runHookPayload({ hookEventName: 'SessionStart', conversationId: 'd8-meta-conv' });
      const msg = out?.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.ok(msg.includes('meta_safe'));
      assert.equal(msg.includes('<img'), false);
      assert.equal(msg.includes('`code`'), false);
      assert.equal(/data:image/i.test(msg), false);
      assert.equal(/ftp:\/\//i.test(msg), false);
    } finally {
      if (prevData === undefined) delete process.env.AGY_STICKERS_DATA;
      else process.env.AGY_STICKERS_DATA = prevData;
    }

    // 2. applyBatchTags tightens unannotated dampen -> manual_only on high risk
    store.applyBatchTags(
      [{ id: impDampen.id, name: 'tightened_high', category: '调侃阴阳', keywords: 'dark', risk: 'high' }],
      { markAnnotated: false, onlyPending: true },
    );
    assert.equal(store.getById(impDampen.id).aiPolicy, 'manual_only');

    // 3. BYOK forwards explicit ai_policy (manual_only) even without risk field
    const byokRes = await runByokTagBatch(store, {
      provider: 'openai',
      baseUrl: 'http://127.0.0.1:11434/v1',
      keySource: 'none',
      model: 'qwen-vl-test',
      lang: 'en',
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    items: [{ id: byokTarget.id, name: 'byok_manual', category: 'Teasing', keywords: 'edgy', ai_policy: 'manual_only' }],
                  }),
                },
              },
            ],
          }),
      }),
    });
    assert.equal(byokRes.updated, 1);
    assert.equal(store.getById(byokTarget.id).aiPolicy, 'manual_only');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('D9 & D10: lore-only collect stays pending & preserves lore, blank rename keeps pending, starter prune & fp resilience, muted floor, strictId ui_delete, GIF zoom_error, and cold coding turn', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-d9d10-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const png1 = makeSolidPng(12, 34, 56);
    const png1Path = path.join(tmp, 'lore_only.png');
    fs.writeFileSync(png1Path, png1);

    // 1. D9: collect_sticker with lore only stays pendingTag: true, annotated: false and preserves lore through auto-tag
    const col = invokeTool('collect_sticker', { path: png1Path, name: 'lore_only_cat', lore: '自嘲专用梗' }).structuredContent;
    assert.equal(col.pendingTag, true);
    assert.equal(col.annotated, false);
    assert.equal(col.lore, '自嘲专用梗');

    // Rename-only update_sticker on a lore-only pending sticker (zero keywords) MUST also keep pendingTag: true, annotated: false
    const renamedLore = invokeTool('update_sticker', { name: 'lore_only_cat', new_name: 'lore_only_cat2' }).structuredContent;
    assert.equal(renamedLore.pendingTag, true);
    assert.equal(renamedLore.annotated, false);
    assert.equal(renamedLore.lore, '自嘲专用梗');

    // Rename-only update_sticker on a blank pending sticker keeps pendingTag: true, annotated: false
    const blankPng = makeSolidPng(21, 43, 65);
    const blankRec = store.addSticker({ name: 'blank_orig', category: '日常反应', keywords: '', buffer: blankPng, pendingTag: true }).sticker;
    const renamed = invokeTool('update_sticker', { name: 'blank_orig', new_name: 'blank_renamed' }).structuredContent;
    assert.equal(renamed.pendingTag, true);
    assert.equal(renamed.annotated, false);

    // D1 & D10: ui_analyze_sheet / ui_split_sheet require strict sticker ID (passing name must NOT match) + HTML checkbox defaults unchecked
    assert.throws(() => invokeTool('ui_analyze_sheet', { id: 'blank_renamed' }), /not found/i);
    assert.throws(() => invokeTool('ui_split_sheet', { id: 'blank_renamed', rows: 2, cols: 2 }), /not found/i);
    const indexHtml = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'index.html'), 'utf8');
    assert.match(indexHtml, /<input type="checkbox" id="chkSplitDeleteOrig"\s*\/>/);

    // prepare_tag_batch picks up both lore_only_cat and blank_renamed
    const prep = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'zh' }).structuredContent;
    assert.equal(prep.pending_total, 2);
    const loreEntry = prep.sheet_items.find((x) => x.id === col.id);
    assert.ok(loreEntry);

    // apply_tag_batch completes tagging while preserving pre-existing user lore when model omits lore
    const applied = invokeTool('apply_tag_batch', {
      items: [
        { id: col.id, name: '自嘲猫', category: '无语吐槽', keywords: '自嘲 哈哈' },
        { id: blankRec.id, name: '空白已标', category: '开心大笑', keywords: '开心' },
      ],
      cleanup_sheet_path: prep.contact_sheet_path,
    }).structuredContent;
    assert.equal(applied.updated, 2);
    assert.equal(applied.remaining_pending, 0);
    assert.equal(store.getById(col.id).lore, '自嘲专用梗', 'Pre-existing lore must survive auto-tag when model omits lore');

    // 2. D10 P2-05: ui_delete uses strictId: true (passing sticker name must NOT delete it!)
    assert.throws(() => invokeTool('ui_delete', { id: '空白已标' }), /not found/i);
    assert.ok(store.getById(blankRec.id));
    invokeTool('ui_delete', { id: blankRec.id });
    assert.equal(store.getById(blankRec.id), null);

    // 3. D10 P2-06: prepare_tag_batch precision mode sets zoom_error (never raw .gif zoom_path) when GIF hero export fails
    const badGifDir = path.join(tmp, 'gif-zoom');
    const badGifStore = new StickerStore(badGifDir);
    const badGifMcp = createMcpHandler({ dataDir: badGifDir, seedStarter: false });
    const goodGif = makeTwoFrameGif(16, 16);
    badGifStore.addSticker({ name: 'gif_zoom_fail', category: '开心大笑', keywords: '', buffer: goodGif, meta: inspectImage(goodGif), pendingTag: true });
    const origWriteFileSync = fs.writeFileSync;
    fs.writeFileSync = (fp, ...rest) => {
      if (String(fp).includes('tag_hero_')) throw new Error('Simulated hero write failure');
      return origWriteFileSync.call(fs, fp, ...rest);
    };
    let prec;
    try {
      prec = badGifMcp.invokeTool('prepare_tag_batch', { mode: 'precision', batch_size: 4 }).structuredContent;
    } finally {
      fs.writeFileSync = origWriteFileSync;
    }
    assert.equal(prec.sheet_items.length, 1);
    assert.equal('zoom_path' in prec.sheet_items[0], false, 'Precision GIF hero failure must NOT fall back to raw .gif zoom_path');
    assert.match(String(prec.sheet_items[0].zoom_error || ''), /contact_sheet_path/i);

    // 4. D10 P2-02: sampleCorePalette prefers non-muted candidates for category floor when enough non-muted stickers exist
    const pool = [];
    const cats = ['开心大笑', '可爱卖萌', '无语吐槽'];
    for (let i = 0; i < 15; i++) {
      pool.push({
        id: `fresh_${i}`,
        name: `fresh_${i}`,
        category: cats[i % cats.length],
        keywords: 'ok',
        annotated: true,
        ext: 'png',
        hash: String(i).padStart(64, 'a'),
      });
    }
    pool.push({
      id: 'muted_unique_cat',
      name: 'muted_unique',
      category: '震惊离谱',
      keywords: 'shock',
      annotated: true,
      ext: 'png',
      hash: 'f'.repeat(64),
    });
    const usage = {
      globalTau: 10,
      items: { muted_unique_cat: { muteUntilMs: Date.now() + 3_600_000, fSent: 0, fExp: 0, fEcho: 0, lastTau: 10, lastTs: Date.now() } },
      sessions: {},
    };
    for (let seed = 1; seed <= 10; seed++) {
      const sampled = sampleCorePalette(pool, 8, { usageState: usage, seed });
      assert.equal(sampled.length, 8);
      assert.equal(
        sampled.some((s) => s.id === 'muted_unique_cat'),
        false,
        'Muted sticker in a unique category must NOT be forced into core palette when ample fresh stickers exist',
      );
    }

    // 5. D9/D10: addStickersBatch prunes usage orphans on legacy static starter removal AND survives fingerprints write error
    const fpTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-fp-resil-'));
    try {
      const fpStore = new StickerStore(fpTmp);
      const legacyPng = makeSolidPng(120, 140, 160);
      const stAdded = fpStore.addStickersBatch([
        { name: 'legacy_starter', category: '日常反应', keywords: 'welcome', buffer: legacyPng, isStarter: true },
      ]).added[0];
      assert.ok(stAdded, 'Legacy static starter sticker should be added');
      updateUsageState(fpTmp, (u) => {
        u.items[stAdded.id] = { fSent: 2, fExp: 0, fEcho: 0, lastTau: 0, lastTs: Date.now(), muteUntilMs: 0, lastSentTau: -1, lastSentTs: 0, aiSent: 1, userSent: 0 };
      });
      // Block fingerprints.json with a directory so writeFingerprints fails
      fs.mkdirSync(path.join(fpTmp, 'fingerprints.json'));
      const userPng = makeSolidPng(90, 80, 70);
      const bRes = fpStore.addStickersBatch([{ name: 'user_real', category: '开心大笑', keywords: 'real', buffer: userPng, meta: inspectImage(userPng, { includeFingerprint: true }) }]);
      assert.equal(bRes.added.length, 1, 'Batch commit to library.json must succeed even if writeFingerprints fails');
      assert.ok(bRes.removedStarter >= 1);
      assert.ok(Array.isArray(bRes.warnings) && bRes.warnings.length > 0);
      assert.equal(Object.hasOwn(readUsageState(fpTmp).items, stAdded.id), false, 'Removed starter ID must be pruned from usage-state.json');
    } finally {
      fs.rmSync(fpTmp, { recursive: true, force: true });
    }

    // 6. D10 P2-01: Cold-start PreInvocation on a pure coding turn stays silent (no full palette dump)
    const prevData = process.env.AGY_STICKERS_DATA;
    process.env.AGY_STICKERS_DATA = tmp;
    try {
      const coldCoding = runHookPayload({
        hookEventName: 'PreInvocation',
        conversationId: 'cold-coding-conv',
        lastUserInput: 'Fix TypeError in src/core/store.mjs line 42 and run npm test',
      });
      assert.deepEqual(coldCoding, {}, 'Cold-start pure coding turn must stay silent');
    } finally {
      if (prevData === undefined) delete process.env.AGY_STICKERS_DATA;
      else process.env.AGY_STICKERS_DATA = prevData;
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
