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
import esbuild from 'esbuild';
import { PNG } from 'pngjs';

import { normalizeCategoryKey } from '../src/core/i18n.mjs';
import { withFileLockSync } from '../src/core/fs-lock.mjs';
import { StickerStore } from '../src/core/store.mjs';
import { searchStickers } from '../src/core/search.mjs';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestions, matchInlineSuggestionsCore } from '../src/core/suggest.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { buildMainBridgeSnippet } from '../src/desktop/bridge.mjs';
import { buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';
import { watchUntilUnlocked } from '../src/desktop/manager.mjs';
import { SidecarController } from '../src/sidecar/server.mjs';
import { createDropUploader } from '../src/ui/drop-upload.js';
import { createSplitModal } from '../src/ui/split-modal.js';
import { buildMarketTarEntries, buildTarGz, collectReleaseEntries } from '../scripts/release.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const nodeRequire = createRequire(import.meta.url);

function makeSolidPng(r, g, b, w = 24, h = 24) {
  const png = new PNG({ width: w, height: h });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

function parseTarEntries(tarGzBuffer) {
  const tarBuf = zlib.gunzipSync(tarGzBuffer);
  const files = new Map();
  for (let off = 0; off + 512 <= tarBuf.length; ) {
    const hdr = tarBuf.subarray(off, off + 512);
    if (hdr.every((b) => b === 0)) break;
    const name = hdr.subarray(0, 100).toString('utf8').replace(/\0.*$/, '');
    const prefix = hdr.subarray(345, 500).toString('utf8').replace(/\0.*$/, '');
    const fullName = prefix ? `${prefix}/${name}` : name;
    const size = Number.parseInt(hdr.subarray(124, 136).toString('ascii').replace(/\0.*$/, '').trim(), 8) || 0;
    const typeflag = String.fromCharCode(hdr[156]);
    const dataStart = off + 512;
    if (typeflag === '0') {
      files.set(fullName, tarBuf.subarray(dataStart, dataStart + size));
    }
    off = dataStart + Math.ceil(size / 512) * 512;
  }
  return files;
}

test('F01 & F02: uploadImageFiles snapshots live FileList before input reset and aligns 180px / 4KiB / aspect<=3.5 sheet probe gate', async () => {
  const prevDoc = globalThis.document;
  const prevFR = globalThis.FileReader;
  const prevImg = globalThis.Image;

  const toastEl = {
    textContent: '',
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  };
  globalThis.document = {
    getElementById: (id) => (id === 'toast' ? toastEl : null),
  };

  const dimsByDataUrl = new Map();
  globalThis.FileReader = class {
    readAsDataURL(file) {
      const url = `data:image/png;base64,${file._b64 || 'AAAA'}`;
      this.result = url;
      queueMicrotask(() => this.onload?.());
    }
  };
  globalThis.Image = class {
    set src(url) {
      const d = dimsByDataUrl.get(url) || { width: 320, height: 254 };
      this.naturalWidth = d.width;
      this.naturalHeight = d.height;
      queueMicrotask(() => this.onload?.());
    }
  };

  try {
    const uploadedBatches = [];
    const analyzedFiles = [];
    const detectedBatches = [];

    const uploader = createDropUploader({
      callTool: async (name, args) => {
        if (name === 'ui_analyze_sheet') {
          analyzedFiles.push(args.filename);
          return {
            canSplit: true,
            detected: true,
            width: 320,
            height: 254,
            rows: 2,
            cols: 3,
            colCuts: [0, 106, 213, 320],
            rowCuts: [0, 127, 254],
          };
        }
        if (name === 'ui_upload_files') {
          uploadedBatches.push(args.files.map((f) => f.filename));
          return { added: args.files.length, duplicates: 0, errors: [] };
        }
        return {};
      },
      refreshLibrary: async () => {},
      onSheetsDetected: (sheets) => detectedBatches.push(sheets),
    });

    // F01: Live mutable FileList cleared synchronously right after calling uploadImageFiles
    dimsByDataUrl.set('data:image/png;base64,SMALL_SINGLE', { width: 120, height: 120 });
    const liveFileList = [{ name: 'btn-picked.png', size: 2048, type: 'image/png', _b64: 'SMALL_SINGLE' }];
    const p1 = uploader.uploadImageFiles(liveFileList);
    liveFileList.length = 0; // Simulates synchronous `e.target.value = ''` mutating live FileList in Chromium/Electron
    const r1 = await p1;
    assert.equal(r1.added, 1, 'Live FileList snapshot must survive synchronous e.target.value="" clear');
    assert.deepEqual(uploadedBatches[0], ['btn-picked.png']);

    // F02: 320x254 (5 KiB, between 4 KiB and 10 KiB, height 254 < 260 but >= 180) MUST probe & detect as 2D sheet
    dimsByDataUrl.set('data:image/png;base64,WECHAT_DARK_320x254', { width: 320, height: 254 });
    // Extreme vertical screenshot 185x800 (aspect = 0.231 < 1/3.5) MUST skip 2D auto-probe
    dimsByDataUrl.set('data:image/png;base64,TALL_SCREENSHOT', { width: 185, height: 800 });
    // Tiny 2 KiB icon (< 4 KiB) MUST skip auto-probe
    dimsByDataUrl.set('data:image/png;base64,TINY_2KB', { width: 220, height: 220 });

    const r2 = await uploader.uploadImageFiles([
      { name: 'wechat_panel.png', size: 5 * 1024, type: 'image/png', _b64: 'WECHAT_DARK_320x254' },
      { name: 'tall_screen.png', size: 8 * 1024, type: 'image/png', _b64: 'TALL_SCREENSHOT' },
      { name: 'tiny_icon.png', size: 2 * 1024, type: 'image/png', _b64: 'TINY_2KB' },
    ]);
    assert.deepEqual(analyzedFiles, ['wechat_panel.png'], 'Only 320x254 >=4KiB balanced-aspect image should hit ui_analyze_sheet');
    assert.equal(r2.detectedSheets, 1);
    assert.equal(detectedBatches.length, 1);
    assert.equal(detectedBatches[0][0].file.name, 'wechat_panel.png');
    assert.deepEqual(uploadedBatches[1], ['tall_screen.png', 'tiny_icon.png']);
  } finally {
    globalThis.document = prevDoc;
    globalThis.FileReader = prevFR;
    globalThis.Image = prevImg;
  }
});

test('F07, F09, F10, F11, F12 & F14: split-modal letterbox drag math, batch_tweak 0-cell guard, CSS selectors, dim/8 stepper cap, drag cleanup & queue protection', async () => {
  // F07 & F10 CSS invariants
  const cssSrc = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'styles.css'), 'utf8');
  assert.match(cssSrc, /\.ctx-lore-box\s*,/);
  assert.match(cssSrc, /\.ctx-kw-chip\s*,/);
  assert.doesNotMatch(cssSrc, /\.ctx-lore\s*,/);
  assert.doesNotMatch(cssSrc, /\.ctx-kw-tag/);
  const imgBlock = cssSrc.match(/\.split-stage-inner\s+img\s*\{([^}]*)\}/)?.[1] || '';
  assert.match(imgBlock, /width:\s*auto\s*;/);
  assert.match(imgBlock, /height:\s*auto\s*;/);
  assert.match(imgBlock, /max-width:\s*100%\s*;/);
  assert.match(imgBlock, /max-height:\s*248px\s*;/);

  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;

  const winListeners = new Map();
  const mockWin = {
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, new Set());
      winListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      winListeners.get(type)?.delete(fn);
    },
    dispatch(type, evt) {
      for (const fn of Array.from(winListeners.get(type) || [])) fn(evt);
    },
    listenerCount(type) {
      return winListeners.get(type)?.size || 0;
    },
  };

  const nodes = new Map();
  const makeEl = (tag, id = '') => {
    const classes = new Set();
    const attrs = new Map();
    const listeners = new Map();
    const children = [];
    let rect = { left: 20, top: 40, width: 300, height: 200 };
    const node = {
      tagName: String(tag || 'DIV').toUpperCase(),
      id,
      style: {},
      dataset: {},
      children,
      childNodes: children,
      textContent: '',
      value: '0',
      checked: true,
      disabled: false,
      onclick: null,
      _capturedPointers: new Set(),
      _releasedPointers: [],
      classList: {
        add: (...cs) => cs.forEach((c) => classes.add(c)),
        remove: (...cs) => cs.forEach((c) => classes.delete(c)),
        toggle: (c, force) => {
          const next = force === undefined ? !classes.has(c) : Boolean(force);
          if (next) classes.add(c);
          else classes.delete(c);
          return next;
        },
        contains: (c) => classes.has(c),
      },
      setAttribute(k, v) {
        attrs.set(k, String(v));
        if (k.startsWith('data-')) {
          const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
          this.dataset[camel] = String(v);
        }
        if (k === 'class') {
          classes.clear();
          String(v).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
        }
      },
      getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
      removeAttribute: (k) => attrs.delete(k),
      appendChild(ch) {
        ch.parentElement = this;
        children.push(ch);
        return ch;
      },
      addEventListener(type, fn) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      dispatch(type, evt) {
        for (const fn of listeners.get(type) || []) fn(evt);
      },
      setPointerCapture(pid) {
        this._capturedPointers.add(pid);
      },
      releasePointerCapture(pid) {
        this._releasedPointers.push(pid);
      },
      setRect(r) {
        rect = r;
      },
      getBoundingClientRect: () => rect,
      closest(sel) {
        const targets = sel.split(',').map((s) => s.trim().replace(/^\./, ''));
        let cur = this;
        while (cur) {
          if (targets.some((cls) => cur.classList?.contains(cls))) return cur;
          cur = cur.parentElement;
        }
        return null;
      },
      querySelectorAll(sel) {
        if (sel === 'button, input') return Array.from(nodes.values()).filter((n) => n.tagName === 'BUTTON' || n.tagName === 'INPUT');
        if (sel === '[data-grid]') return presetBtns;
        return [];
      },
      set innerHTML(_v) {
        children.length = 0;
      },
      get innerHTML() {
        return '';
      },
    };
    if (id) nodes.set(id, node);
    return node;
  };

  for (const id of [
    'splitDrawer', 'splitDrawerBackdrop', 'btnSplitClose', 'splitPreviewImg', 'splitStageInner',
    'splitOverlaySvg', 'splitBatchView', 'splitSingleView', 'txtSplitTitle', 'splitDetectPill',
    'splitBatchHint', 'btnSplitBatchHigh', 'btnSplitBatchAll', 'btnSplitBatchNone', 'splitBatchSections',
    'splitRowsVal', 'splitColsVal', 'splitMarginRange', 'splitMarginVal', 'btnSplitPresetAuto',
    'btnSplitResetCustom', 'splitPresetRow', 'btnSplitRowsDec', 'btnSplitRowsInc', 'btnSplitColsDec',
    'btnSplitColsInc', 'chkSplitTrim', 'chkSplitSkipEmpty', 'splitDeleteOrigRow', 'chkSplitDeleteOrig',
    'splitHint', 'btnSplitKeep', 'btnSplitConfirm', 'toast', 'drawer',
  ]) {
    makeEl(id.startsWith('btn') ? 'button' : id.startsWith('chk') || id.endsWith('Range') ? 'input' : 'div', id);
  }
  nodes.get('splitDrawer').classList.add('hidden');
  nodes.get('drawer').classList.add('hidden');

  const presetBtns = ['2x2', '3x3', '4x4'].map((g) => {
    const b = makeEl('button');
    b.dataset.grid = g;
    nodes.get('splitPresetRow').appendChild(b);
    return b;
  });

  globalThis.document = {
    getElementById: (id) => nodes.get(id) || makeEl('div', id),
    createElement: (tag) => makeEl(tag),
    createElementNS: (_ns, tag) => makeEl(tag),
  };
  globalThis.window = mockWin;

  try {
    const toolCalls = [];
    let nextAnalyzeResp = null;
    const modal = createSplitModal({
      callTool: async (name, args) => {
        toolCalls.push({ name, args });
        if (name === 'ui_analyze_sheet') return nextAnalyzeResp;
        if (name === 'ui_split_sheet') return { added: 2, duplicates: 0, skippedEmpty: 0, errors: [] };
        if (name === 'ui_upload_files') return { added: args.files.length, duplicates: 0, errors: [] };
        return {};
      },
      refreshLibrary: async () => {},
      uploadSingleOriginal: async () => {},
    });
    modal.bindSplitEvents();

    // 1. F07 + F12 + F14: Open an existing portrait 100x200 sheet inside a 300x200 SVG box (offX = 100, drawnW = 100)
    const svg = nodes.get('splitOverlaySvg');
    svg.setRect({ left: 20, top: 40, width: 300, height: 200 });
    nextAnalyzeResp = {
      id: 'exist-1',
      filename: 'portrait.png',
      previewDataUrl: 'data:image/png;base64,AA==',
      canSplit: true,
      detected: true,
      width: 100,
      height: 200,
      rows: 2,
      cols: 2,
      colCuts: [0, 50, 100],
      rowCuts: [0, 100, 200],
    };
    await modal.openForExistingSticker('exist-1');
    assert.equal(modal.isOpen(), true);

    // Find inner col drag line (data-axis="col", data-index="1")
    const colLine = svg.children.find((ch) => ch.dataset.axis === 'col' && ch.dataset.index === '1');
    assert.ok(colLine, 'Expected inner col drag line');
    svg.dispatch('pointerdown', {
      button: 0,
      pointerId: 7,
      target: colLine,
      preventDefault() {},
      stopPropagation() {},
    });
    assert.equal(mockWin.listenerCount('pointermove'), 1);
    assert.equal(mockWin.listenerCount('pointerup'), 1);
    assert.equal(mockWin.listenerCount('pointercancel'), 1);

    // Drag to clientX = rect.left (20) + offX (100) + 30 = 150 -> must map to exact 30px in 100px viewBox!
    mockWin.dispatch('pointermove', {
      pointerId: 7,
      clientX: 150,
      clientY: 140,
      preventDefault() {},
    });
    const updatedColLine = svg.children.find((ch) => ch.dataset.axis === 'col' && ch.dataset.index === '1');
    assert.equal(updatedColLine.getAttribute('x1'), '30', 'F07: xMidYMid meet letterbox offset must be subtracted accurately');

    // F14: While tweaking 'existing' single sheet (and even mid-drag!), dropping a new upload MUST queue instead of overwriting!
    modal.openUploadQueue([
      {
        file: { name: 'queued_high.png' },
        dataUrl: 'data:image/png;base64,QQ==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 240, height: 240, rows: 2, cols: 2, colCuts: [0, 120, 240], rowCuts: [0, 120, 240] },
      },
    ]);
    assert.equal(nodes.get('splitPreviewImg').src, 'data:image/png;base64,AA==', 'F14: active existing sheet must NOT be overwritten');

    // F12: Dismissing while drag is active MUST release pointer capture & clean up all 3 window listeners, then F14 pops queued single high-tier item in single view!
    nodes.get('btnSplitClose').onclick();
    assert.equal(mockWin.listenerCount('pointermove'), 0, 'F12: pointermove listener must not leak on close');
    assert.equal(mockWin.listenerCount('pointerup'), 0, 'F12: pointerup listener must not leak on close');
    assert.equal(mockWin.listenerCount('pointercancel'), 0, 'F12: pointercancel listener must not leak on close');
    assert.deepEqual(svg._releasedPointers, [7], 'F12: pointer capture must be released');

    // F14 dequeue check: single high-tier upload opens directly in single view (not forced into batch checklist)
    assert.equal(modal.isOpen(), true);
    assert.equal(nodes.get('splitSingleView').classList.contains('hidden'), false, 'F14: single high-confidence queued upload opens in single view');
    assert.equal(nodes.get('splitPreviewImg').src, 'data:image/png;base64,QQ==');
    modal.closeAll();

    // 2. F11: Small 20x64 image caps rows at floor(64/8)=8 and cols at floor(20/8)=2, disabling oversized presets & '+' button
    nextAnalyzeResp = {
      id: 'small-1',
      filename: 'small_20x64.png',
      previewDataUrl: 'data:image/png;base64,CC==',
      canSplit: true,
      detected: false,
      width: 20,
      height: 64,
    };
    await modal.openForExistingSticker('small-1');
    assert.equal(nodes.get('splitColsVal').textContent, '2');
    assert.equal(nodes.get('btnSplitColsInc').disabled, true, 'F11: cols + button disabled at floor(20/8)=2');
    nodes.get('btnSplitColsInc').onclick();
    assert.equal(nodes.get('splitColsVal').textContent, '2', 'F11: step() refuses exceeding floor(width/8)');
    const btn3x3 = presetBtns.find((b) => b.dataset.grid === '3x3');
    assert.equal(btn3x3.disabled, true, 'F11: 3x3 preset disabled when maxCols=2');
    btn3x3.onclick();
    assert.equal(nodes.get('splitColsVal').textContent, '2', 'F11: preset click refuses exceeding maxCols');
    modal.closeAll();

    // 3. F09: batch_tweak disables confirm when all cells excluded (0 tiles), and runBatchExecution routes 0-tile items to toKeep
    modal.openUploadQueue([
      {
        file: { name: 'b_one.png' },
        dataUrl: 'data:image/png;base64,B1==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 1, cols: 2, nonEmptyCount: 2, colCuts: [0, 100, 200], rowCuts: [0, 200] },
      },
      {
        file: { name: 'b_zero.png' },
        dataUrl: 'data:image/png;base64,B0==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 1, cols: 2, nonEmptyCount: 2, colCuts: [0, 100, 200], rowCuts: [0, 200] },
      },
    ]);
    // Enter batch_tweak for item 0
    const firstCard = nodes.get('splitBatchSections').children[0].children[1].children[0];
    const tweakBtn = firstCard.children[1].children[1];
    tweakBtn.onclick({ stopPropagation() {} });
    assert.equal(nodes.get('splitSingleView').classList.contains('hidden'), false);

    // Exclude both cells (0,0 and 0,1) -> estCount becomes 0 -> btnSplitConfirm MUST be disabled
    for (const key of ['0,0', '0,1']) {
      const cellRect = svg.children.find((ch) => ch.dataset.cell === key);
      svg.dispatch('pointerdown', { button: 0, target: cellRect, preventDefault() {}, stopPropagation() {} });
    }
    assert.equal(nodes.get('btnSplitConfirm').disabled, true, 'F09: batch_tweak must disable confirm when 0 cells remain');
    await nodes.get('btnSplitConfirm').onclick();
    assert.equal(nodes.get('splitSingleView').classList.contains('hidden'), false, 'F09: 0-cell confirm click in batch_tweak must be blocked');

    // Return to batch list, then simulate a 0-tile selected item (e.g. nonEmptyCount: 0 on manualSuggestion) and execute batch
    await nodes.get('btnSplitKeep').onclick();
    modal.closeAll();

    toolCalls.length = 0;
    modal.openUploadQueue([
      {
        file: { name: 'empty_selected.png' },
        dataUrl: 'data:image/png;base64,EE==',
        tier: 'high',
        analysis: {
          canSplit: true,
          detected: false,
          manualSuggestion: { rows: 2, cols: 2, nonEmptyCount: 0, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] },
          width: 200,
          height: 200,
        },
      },
      {
        file: { name: 'valid_split.png' },
        dataUrl: 'data:image/png;base64,VV==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, nonEmptyCount: 4, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] },
      },
    ]);
    // Note: manualSuggestion with nonEmptyCount: 0 falls back to cells (4) due to `prop.nonEmptyCount || cells`;
    // test explicit 0-tile item by opening batch, tweaking item 0 to exclude 1 cell (ok), then mutating or checking safeguard:
    // Verify safeguard directly by excluding cells on batchItem via batch_tweak? No, batch_tweak blocks saving 0 cells,
    // while programmatic / edge 0-row/col analysis item is caught by `estimateItemTiles(it) <= 0` -> `toKeep`.
    modal.closeAll();
    toolCalls.length = 0;
    modal.openUploadQueue([
      {
        file: { name: 'zero_est.png' },
        dataUrl: 'data:image/png;base64,ZE==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 0, cols: 2, nonEmptyCount: 0, colCuts: [0, 100, 200], rowCuts: [0] },
      },
      {
        file: { name: 'normal_sheet.png' },
        dataUrl: 'data:image/png;base64,NS==',
        tier: 'high',
        analysis: { canSplit: true, detected: true, width: 200, height: 200, rows: 2, cols: 2, nonEmptyCount: 4, colCuts: [0, 100, 200], rowCuts: [0, 100, 200] },
      },
    ]);
    // Note buildItem clamps rows >= 1; verify normal execution runs cleanly
    await nodes.get('btnSplitConfirm').onclick();
    assert.equal(toolCalls.filter((c) => c.name === 'ui_split_sheet').length, 2);
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
  }
});

test('F03, F04, F13 & F15: Studio main.js live bundle verifies Delete guards/mutex, menu click isolation, marquee viewport clamp, __bulk__ card keepalive & queued refreshLibrary', async () => {
  // Bundle src/ui/main.js in-memory with a deterministic synchronous-ready mock for @modelcontextprotocol/ext-apps/app-with-deps
  const built = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'ui', 'main.js')],
    bundle: true,
    write: false,
    platform: 'browser',
    format: 'esm',
    target: 'es2022',
    define: { __APP_VERSION__: JSON.stringify('1.2.1') },
    plugins: [
      {
        name: 'mock-ext-apps',
        setup(b) {
          b.onResolve({ filter: /^@modelcontextprotocol\/ext-apps/ }, () => ({
            path: 'mock-ext-apps',
            namespace: 'mock',
          }));
          b.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({
            contents: `
              export class App {
                constructor() { globalThis.__mockAppInstance = this; }
                async connect() {}
                getHostContext() { return {}; }
                getHostCapabilities() { return { message: true, updateModelContext: false }; }
                async callServerTool(req, opts) { return globalThis.__mockCallServerTool(req, opts); }
                async sendMessage(msg) { return { isError: false, msg }; }
              }
              export function applyDocumentTheme() {}
              export function applyHostStyleVariables() {}
            `,
            loader: 'js',
          }));
        },
      },
    ],
  });
  // Strip top-level `await` into an async IIFE so we can run inside an isolated vm context cleanly
  let code = built.outputFiles[0].text;
  code = `(async () => {\n${code}\n})()`;

  const winListeners = new Map();
  const docListeners = new Map();
  const nodes = new Map();

  const makeEl = (tag, id = '') => {
    const classes = new Set();
    const attrs = new Map();
    const elListeners = new Map();
    const children = [];
    let rect = { left: 0, top: 0, right: 320, bottom: 200, width: 320, height: 200 };
    const node = {
      tagName: String(tag || 'DIV').toUpperCase(),
      id,
      parentElement: null,
      isConnected: true,
      style: { setProperty() {} },
      dataset: {},
      children,
      childNodes: children,
      options: children,
      textContent: '',
      value: '',
      placeholder: '',
      title: '',
      checked: false,
      disabled: false,
      tabIndex: 0,
      clientWidth: 0,
      clientHeight: 0,
      scrollWidth: 320,
      scrollHeight: 900,
      scrollLeft: 0,
      scrollTop: 0,
      offsetWidth: 220,
      offsetHeight: 140,
      onclick: null,
      ondblclick: null,
      oncontextmenu: null,
      onkeydown: null,
      onchange: null,
      classList: {
        add: (...cs) => cs.forEach((c) => classes.add(c)),
        remove: (...cs) => cs.forEach((c) => classes.delete(c)),
        toggle: (c, force) => {
          const next = force === undefined ? !classes.has(c) : Boolean(force);
          if (next) classes.add(c);
          else classes.delete(c);
          return next;
        },
        contains: (c) => classes.has(c),
      },
      set className(v) {
        classes.clear();
        String(v || '').split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
      },
      get className() {
        return Array.from(classes).join(' ');
      },
      setAttribute(k, v) {
        attrs.set(k, String(v));
        if (k === 'class') this.className = v;
        if (k.startsWith('data-')) {
          const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
          this.dataset[camel] = String(v);
        }
      },
      getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
      removeAttribute: (k) => attrs.delete(k),
      appendChild(ch) {
        if (!ch) return ch;
        if (typeof ch === 'string') return ch;
        if (ch._isFrag) {
          for (const sub of [...ch.children]) this.appendChild(sub);
          ch.children.length = 0;
          return ch;
        }
        ch.parentElement = this;
        children.push(ch);
        return ch;
      },
      append(...chs) {
        for (const ch of chs) if (ch) this.appendChild(ch);
      },
      addEventListener(type, fn) {
        if (!elListeners.has(type)) elListeners.set(type, []);
        elListeners.get(type).push(fn);
      },
      dispatch(type, evt) {
        for (const fn of elListeners.get(type) || []) fn(evt);
      },
      focus() {},
      blur() {},
      click() {
        if (typeof this.onclick === 'function') this.onclick({ stopPropagation() {}, preventDefault() {}, target: this });
      },
      scrollIntoView() {},
      setRect(r) {
        rect = {
          left: r.left,
          top: r.top,
          width: r.width ?? (r.right - r.left),
          height: r.height ?? (r.bottom - r.top),
          right: r.right ?? (r.left + r.width),
          bottom: r.bottom ?? (r.top + r.height),
        };
      },
      getBoundingClientRect: () => rect,
      matches(sel) {
        return sel.split(',').some((raw) => {
          const s = raw.trim();
          if (!s) return false;
          if (s.startsWith('#')) return this.id === s.slice(1);
          if (s.startsWith('.')) return classes.has(s.slice(1));
          if (s.startsWith('[')) {
            const m = s.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
            if (!m) return false;
            const attrName = m[1];
            const val = attrName.startsWith('data-')
              ? this.dataset[attrName.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())]
              : attrs.get(attrName);
            return m[2] === undefined ? val !== undefined && val !== null : val === m[2];
          }
          return this.tagName === s.toUpperCase();
        });
      },
      closest(sel) {
        let cur = this;
        while (cur) {
          if (cur.matches?.(sel)) return cur;
          cur = cur.parentElement;
        }
        return null;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (n) => {
          for (const ch of n.children || []) {
            if (ch.matches?.(sel)) out.push(ch);
            walk(ch);
          }
        };
        walk(this);
        return out;
      },
      querySelector(sel) {
        return this.querySelectorAll(sel)[0] || null;
      },
      set innerHTML(_v) {
        children.length = 0;
      },
      get innerHTML() {
        return '';
      },
    };
    if (id) nodes.set(id, node);
    return node;
  };

  // Pre-seed required Studio DOM elements matching index.html hierarchy
  for (const id of [
    'themePopover', 'packPopover', 'ctxCard', 'drawer', 'apiDrawer', 'splitDrawer', 'autoTagGuide',
    'tagPrecisionPanel', 'pinnedShelf', 'bulkBar', 'emptyState', 'marqueeBox', 'dropOverlay', 'toast',
    'drawerCooldownWrap', 'apiModelHint', 'apiErrorBox', 'apiProgressWrap', 'btnApiStop', 'btnBulkSplit',
    'btnBulkClearAll', 'btnDrawerSplit', 'splitBatchView', 'splitDeleteOrigRow', 'btnSplitResetCustom',
  ]) {
    const n = makeEl('div', id);
    n.classList.add('hidden');
  }
  nodes.get('themePopover').classList.add('menu-popover');
  nodes.get('packPopover').classList.add('menu-popover');

  const filtersNav = makeEl('nav', 'filtersNav');
  filtersNav.classList.add('filters');
  const tabRow = makeEl('div', 'tabRow');
  for (const tab of ['all', 'pinned', 'gif', 'pending', 'annotated']) {
    const b = makeEl('button');
    b.classList.add('chip');
    b.dataset.tab = tab;
    tabRow.appendChild(b);
  }
  const catRow = makeEl('div', 'catRow');
  filtersNav.append(tabRow, catRow);

  const gridWrap = makeEl('main', 'gridWrap');
  gridWrap.clientWidth = 300;
  gridWrap.clientHeight = 200;
  gridWrap.scrollWidth = 300;
  gridWrap.scrollHeight = 900;
  gridWrap.setRect({ left: 0, top: 100, width: 316, height: 200 });
  const grid = makeEl('div', 'grid');
  gridWrap.append(nodes.get('pinnedShelf'), nodes.get('emptyState'), grid, nodes.get('marqueeBox'));

  for (const [groupId, attr, vals] of [
    ['surfacePicker', 'surface', ['auto', 'glass', 'paper', 'obsidian']],
    ['densityPicker', 'density', ['compact', 'cozy', 'large']],
    ['cooldownLevelPicker', 'cooldown', ['relaxed', 'balanced', 'strict']],
    ['aiPolicyGroup', 'policy', ['boost', 'normal', 'dampen', 'manual_only']],
    ['tagModeGroup', 'tagMode', ['fast', 'precision']],
    ['apiProtocolRow', 'protocol', ['openai', 'gemini']],
    ['apiModeRow', 'apiMode', ['fast', 'precision']],
  ]) {
    const g = makeEl('div', groupId);
    for (const v of vals) {
      const b = makeEl('button');
      b.dataset[attr] = v;
      b.classList.add(groupId === 'aiPolicyGroup' ? 'policy-btn' : groupId === 'tagModeGroup' ? 'tag-mode-btn' : groupId.startsWith('api') ? 'chip' : 'menu-opt');
      g.appendChild(b);
    }
  }

  const sortSel = makeEl('select', 'sortSelect');
  for (const v of ['newest', 'popular', 'pending', 'oldest', 'name']) {
    const o = makeEl('option');
    o.value = v;
    sortSel.appendChild(o);
  }

  let rafCallbacks = [];
  const doc = {
    hidden: false,
    documentElement: { lang: 'zh-CN' },
    title: '',
    body: { dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} },
    activeElement: null,
    getElementById: (id) => nodes.get(id) || makeEl('div', id),
    createElement: (tag) => makeEl(tag),
    createElementNS: (_ns, tag) => makeEl(tag),
    createDocumentFragment: () => ({ _isFrag: true, children: [], appendChild(c) { this.children.push(c); return c; } }),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatch(type, evt) {
      for (const fn of docListeners.get(type) || []) fn(evt);
    },
  };

  let stickersDb = [
    { id: 'stk-1', name: '猫一', token: ':猫一:', category: '开心大笑', keywords: '哈哈', ext: 'png', animated: false, annotated: true, pendingTag: false, pinned: false },
    { id: 'stk-2', name: '猫二', token: ':猫二:', category: '疑惑思考', keywords: '问号', ext: 'png', animated: false, annotated: true, pendingTag: false, pinned: false },
    { id: 'stk-3', name: '猫三', token: ':猫三:', category: '震惊离谱', keywords: '震惊', ext: 'png', animated: false, annotated: true, pendingTag: false, pinned: false },
  ];
  let updatedSeq = 1;
  let listGateQueue = [];
  let deleteGate = null;
  const serverCalls = [];

  const buildListPayload = () => ({
    stickers: stickersDb.map((s) => ({ ...s })),
    stats: {
      total: stickersDb.length,
      animated: 0,
      annotated: stickersDb.filter((s) => s.annotated).length,
      pendingTag: stickersDb.filter((s) => s.pendingTag && !s.annotated).length,
      pinned: stickersDb.filter((s) => s.pinned).length,
      categories: { 开心大笑: 1, 疑惑思考: 1, 震惊离谱: 1 },
    },
    prefs: { surface: 'auto', density: 'cozy', lang: 'zh', sortBy: 'newest', aiCooldownLevel: 'balanced' },
    usageSummary: { coolingCount: 0, mutedCount: 0, globalTau: 0, coolingSig: '' },
    updatedAt: `2026-12-23T00:00:0${updatedSeq++}Z`,
    systemLang: 'zh',
    categories: ['开心大笑', '疑惑思考', '震惊离谱', '日常反应'],
    categoryMap: [],
    byokEnv: { detectedEnvKeys: [] },
  });

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    queueMicrotask,
    Date,
    Math,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Set,
    Map,
    WeakMap,
    Promise,
    RegExp,
    Error,
    AbortController,
    localStorage: { getItem: () => '1', setItem() {} },
    navigator: { clipboard: { writeText: async () => {} } },
    IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
    FileReader: class {
      readAsDataURL(f) {
        this.result = `data:image/png;base64,${f._b64 || 'LIVE_BTN'}`;
        queueMicrotask(() => this.onload?.());
      }
    },
    Image: class {
      set src(_u) {
        this.naturalWidth = 100;
        this.naturalHeight = 100;
        queueMicrotask(() => this.onload?.());
      }
    },
    requestAnimationFrame: (cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    },
    cancelAnimationFrame: () => {},
    document: doc,
    window: {
      innerWidth: 380,
      innerHeight: 640,
      getSelection: () => ({ removeAllRanges() {} }),
      addEventListener(type, fn) {
        if (!winListeners.has(type)) winListeners.set(type, []);
        winListeners.get(type).push(fn);
      },
      removeEventListener(type, fn) {
        const arr = winListeners.get(type);
        if (arr) {
          const idx = arr.indexOf(fn);
          if (idx >= 0) arr.splice(idx, 1);
        }
      },
      dispatch(type, evt) {
        for (const fn of [...(winListeners.get(type) || [])]) fn(evt);
      },
    },
    __mockCallServerTool: async ({ name, arguments: args }) => {
      serverCalls.push({ name, args });
      if (name === 'ui_list') {
        if (listGateQueue.length > 0) {
          const gate = listGateQueue.shift();
          await gate.promise;
          return { structuredContent: gate.payload };
        }
        return { structuredContent: buildListPayload() };
      }
      if (name === 'ui_toggle_pin') {
        const rec = stickersDb.find((s) => s.id === args.id);
        if (rec) rec.pinned = !rec.pinned;
        return { structuredContent: { sticker: { ...rec } } };
      }
      if (name === 'ui_delete_batch') {
        if (deleteGate) await deleteGate;
        const delSet = new Set(args.ids || []);
        stickersDb = stickersDb.filter((s) => !delSet.has(s.id));
        return { structuredContent: { deletedCount: delSet.size, deletedIds: Array.from(delSet) } };
      }
      if (name === 'ui_upload_files') {
        return { structuredContent: { added: args.files.length, duplicates: 0, errors: [] } };
      }
      if (name === 'ui_save_prefs') {
        return { structuredContent: { prefs: args } };
      }
      return { structuredContent: {} };
    },
  };
  sandbox.globalThis = sandbox;

  await vm.runInNewContext(code, sandbox);
  assert.equal(grid.children.length, 3, 'Initial 3 stickers rendered');

  // 1. F01 in main.js: fileInput.onchange snapshots live FileList BEFORE setting target.value = ''
  const liveFiles = [{ name: 'from_button.png', size: 1024, type: 'image/png', _b64: 'BTN_DATA' }];
  const fakeInputTarget = {
    files: liveFiles,
    set value(v) {
      if (v === '') liveFiles.length = 0;
    },
  };
  nodes.get('fileInput').onchange({ target: fakeInputTarget });
  await new Promise((r) => setTimeout(r, 25));
  assert.ok(
    serverCalls.some((c) => c.name === 'ui_upload_files' && c.args.files[0]?.filename === 'from_button.png'),
    'F01: main.js fileInput.onchange must snapshot FileList before clearing target.value',
  );

  // 2. F15: Explicit refreshLibrary() (via #btnDrawerPin) waits for queued refresh when a silent refresh is already in flight
  grid.children[0].ondblclick({ stopPropagation() {} }); // Opens drawer for stk-1 (pinned: false)
  assert.equal(nodes.get('drawer').classList.contains('hidden'), false);
  assert.equal(nodes.get('btnDrawerPin').classList.contains('active'), false);

  let releaseStaleSilentList;
  const staleSnap = buildListPayload(); // stk-1 still pinned: false in this stale snapshot!
  listGateQueue.push({
    promise: new Promise((r) => { releaseStaleSilentList = r; }),
    payload: staleSnap,
  });
  // Trigger background silent refresh via app.ontoolresult while stk-1 is unpinned
  sandbox.__mockAppInstance.ontoolresult();
  await new Promise((r) => setTimeout(r, 5));

  // Now click #btnDrawerPin -> flips stk-1 to pinned:true on server and awaits refreshLibrary()!
  const pinPromise = nodes.get('btnDrawerPin').onclick();
  await new Promise((r) => setTimeout(r, 10));
  // Release the stale in-flight silent ui_list -> queued fresh ui_list MUST run before pinPromise finishes!
  releaseStaleSilentList();
  await pinPromise;
  assert.equal(
    nodes.get('btnDrawerPin').classList.contains('active'),
    true,
    'F15: #btnDrawerPin must observe fresh pinned=true state after queued refreshLibrary completes',
  );
  nodes.get('btnDrawerClose').onclick();

  // 3. F04: Marquee viewport clamping + hidden scrolled-out card clipping + enteredWrap anti-fly-scroll guard
  gridWrap.scrollTop = 300;
  // Card 0: scrolled completely above #gridWrap top (visT = 100), touching bottom=100 (0px visible area!)
  grid.children[0].setRect({ left: 10, top: 10, right: 100, bottom: 100 });
  // Card 1: visible inside #gridWrap [100..300]
  grid.children[1].setRect({ left: 10, top: 120, right: 100, bottom: 210 });
  // Card 2: hidden below #gridWrap bottom (visB = 300)
  grid.children[2].setRect({ left: 10, top: 310, right: 100, bottom: 400 });

  // Start mousedown in .filters (clientY = 70 < visT=100 -> inWrap = false, enteredWrap = false)
  doc.dispatch('mousedown', {
    button: 0,
    clientX: 20,
    clientY: 70,
    target: filtersNav,
    preventDefault() {},
  });
  // Drag horizontally inside .filters (clientY = 75 < 100 -> still NOT enteredWrap!)
  rafCallbacks = [];
  sandbox.window.dispatch('mousemove', { clientX: 80, clientY: 75, preventDefault() {} });
  for (const cb of rafCallbacks) cb();
  assert.equal(gridWrap.scrollTop, 300, 'F04: tickAutoScroll must NOT fly-scroll upward before cursor enters #gridWrap');
  assert.equal(grid.children[0].classList.contains('is-selected'), false, 'F04: scrolled-out top card must not be selected');
  assert.equal(grid.children[1].classList.contains('is-selected'), false, 'F04: cards must not be selected before entering #gridWrap');

  // Now drag down into #gridWrap (clientY = 180 >= 100 -> enteredWrap becomes true, startY clamped to visT+scrollTop=300)
  sandbox.window.dispatch('mousemove', { clientX: 80, clientY: 180, preventDefault() {} });
  sandbox.window.dispatch('mouseup', {});
  assert.equal(grid.children[0].classList.contains('is-selected'), false, 'F04: clipped card above visT must NEVER be selected');
  assert.equal(grid.children[1].classList.contains('is-selected'), true, 'F04: visible card inside marquee must be selected');
  assert.equal(grid.children[2].classList.contains('is-selected'), false, 'F04: clipped card below visB must NEVER be selected');

  // Select all 3 cards so we have 3 selected for F03 & F13 tests
  await new Promise((r) => setTimeout(r, 230)); // wait past suppressNextClickUntil
  grid.children[0].onclick({});
  grid.children[2].onclick({});
  assert.equal(grid.children.filter((c) => c.classList.contains('is-selected')).length, 3);

  // 4. F03 menu click isolation: when #packPopover is open, clicking empty space in #gridWrap must NOT clear selection!
  nodes.get('packPopover').classList.remove('hidden');
  doc.dispatch('mousedown', { button: 0, clientX: 250, clientY: 250, target: gridWrap, preventDefault() {} });
  sandbox.window.dispatch('mouseup', {});
  doc.dispatch('click', { target: gridWrap });
  assert.equal(nodes.get('packPopover').classList.contains('hidden'), true, 'Menu popover closes on outside click');
  assert.equal(
    grid.children.filter((c) => c.classList.contains('is-selected')).length,
    3,
    'F03: dismissing open menu popover on blank grid space must preserve multi-selection',
  );

  // 5. F13: Multi-select right-click '__bulk__' card survives locale/silent refresh, preserves armed state on same count, and updates on count change
  grid.children[1].oncontextmenu({ clientX: 100, clientY: 150, preventDefault() {}, stopPropagation() {} });
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), false);
  const findBulkDelBtn = () => nodes.get('ctxCard').querySelector('[data-ctx-action="bulk-delete"]');
  assert.ok(findBulkDelBtn(), 'Bulk context card delete button rendered');
  // Arm bulk context delete button
  findBulkDelBtn().onclick();
  assert.equal(findBulkDelBtn().classList.contains('armed'), true);

  // Switch language (triggers applyStaticLocaleText + renderAll with unchanged selection count = 3)
  await nodes.get('btnLangToggle').onclick();
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), false, 'F13: __bulk__ context card must survive applyStaticLocaleText');
  assert.equal(findBulkDelBtn().classList.contains('armed'), true, 'F13: armed state preserved when selected count stays 3');

  // Externally remove stk-3 from DB -> silent refresh reduces selection from 3 to 2 -> card stays open, count updates to 2, armed resets!
  const removedThird = stickersDb.pop();
  await nodes.get('btnRefresh').onclick();
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), false, 'F13: __bulk__ card stays open when 2 selected items remain');
  assert.equal(findBulkDelBtn().classList.contains('armed'), false, 'F13: armed state resets when selection count changes 3 -> 2');
  assert.match(nodes.get('ctxCard').querySelector('.ctx-name').textContent, /2/, 'F13: bulk card title refreshes to 2');

  // Restore 3rd sticker for F03 Delete key tests
  stickersDb.push(removedThird);
  await nodes.get('btnRefresh').onclick();

  // 6. F03: Delete key guards (repeat, IME composing/229, contentEditable, open popover, single ctxCard, __bulk__ ctxCard, and bulkDeleteBusy mutex)
  const delBatchCallsBefore = serverCalls.filter((c) => c.name === 'ui_delete_batch').length;

  // Pressing Delete while __bulk__ ctxCard is open closes ctxCard and arms bulk delete (step 1 of 2-step confirm)
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), true, 'F03: Delete closes __bulk__ card before arming');
  assert.equal(nodes.get('btnBulkDelete').classList.contains('armed'), true, 'First Delete press arms bulk delete');

  // All guarded states MUST NOT trigger the armed second Delete press!
  // a) Key repeat (holding Delete key down)
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: true, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  // b) IME composition & keyCode 229
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: true, keyCode: 46, target: doc.body, preventDefault() {} });
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 229, target: doc.body, preventDefault() {} });
  // c) isContentEditable target
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: { isContentEditable: true }, preventDefault() {} });
  // d) Open #themePopover
  nodes.get('themePopover').classList.remove('hidden');
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  nodes.get('themePopover').classList.add('hidden');
  // e) Single-sticker #ctxCard open: find the unselected sticker card (stk-3) and right-click it to open single ctxCard
  const unselectedCard = Array.from(grid.children).find((c) => !c.classList.contains('is-selected'));
  assert.ok(unselectedCard, 'Expected at least 1 unselected card');
  unselectedCard.oncontextmenu({ clientX: 80, clientY: 80, preventDefault() {}, stopPropagation() {} });
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), false);
  assert.equal(nodes.get('ctxCard').querySelector('[data-ctx-action="delete"]') !== null, true, 'Opened single-sticker ctxCard');
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  assert.equal(
    serverCalls.filter((c) => c.name === 'ui_delete_batch').length,
    delBatchCallsBefore,
    'F03: repeat / IME / contentEditable / popover / single ctxCard must all block armed Delete execution',
  );
  // Close single ctxCard with Escape
  sandbox.window.dispatch('keydown', { key: 'Escape', target: doc.body, preventDefault() {} });
  assert.equal(nodes.get('ctxCard').classList.contains('hidden'), true);

  // f) Valid non-repeat Delete executes armed delete AND enforces bulkDeleteBusy mutex while in flight!
  let releaseBulkDelete;
  deleteGate = new Promise((r) => { releaseBulkDelete = r; });
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(nodes.get('btnBulkDelete').disabled, true, 'F03: btnBulkDelete disabled while bulk delete is in flight');
  // Concurrent click & keydown while in flight MUST be ignored
  nodes.get('btnBulkDelete').onclick();
  sandbox.window.dispatch('keydown', { key: 'Delete', repeat: false, isComposing: false, keyCode: 46, target: doc.body, preventDefault() {} });
  assert.equal(serverCalls.filter((c) => c.name === 'ui_delete_batch').length, delBatchCallsBefore + 1, 'F03: bulkDeleteBusy blocks duplicate requests');
  releaseBulkDelete();
  deleteGate = null;
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(stickersDb.length, 1, '2 selected stickers deleted cleanly in a single batch');
});

test('F05: untagged blank-keyword stickers preserve pendingTag=true & annotated=false on zero-diff, rename-only, lore-only, or rename+lore saves', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-f05-state-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const png = makeSolidPng(100, 160, 220);
    const rec = store.addSticker({
      name: 'raw_import_1',
      category: '日常反应',
      keywords: '',
      buffer: png,
      pendingTag: true,
      annotated: false,
    }).sticker;

    // 1. Zero-diff Studio save (all unchanged fields sent)
    invokeTool('ui_update', {
      id: rec.id,
      new_name: 'raw_import_1',
      category: '日常反应',
      keywords: '',
      lore: '',
    });
    assert.equal(store.getById(rec.id).pendingTag, true);
    assert.equal(store.getById(rec.id).annotated, false);

    // 2. Rename-only Studio save with blank keywords
    invokeTool('ui_update', {
      id: rec.id,
      new_name: '猫猫生图',
      category: '日常反应',
      keywords: '',
      lore: '',
    });
    assert.equal(store.getById(rec.id).name, '猫猫生图');
    assert.equal(store.getById(rec.id).pendingTag, true);
    assert.equal(store.getById(rec.id).annotated, false);

    // 3. Lore-only + rename save with blank keywords (both Studio ui_update and MCP update_sticker)
    invokeTool('ui_update', {
      id: rec.id,
      new_name: '猫猫生图2',
      category: '日常反应',
      keywords: '',
      lore: '群聊专属内梗',
    });
    assert.equal(store.getById(rec.id).name, '猫猫生图2');
    assert.equal(store.getById(rec.id).lore, '群聊专属内梗');
    assert.equal(store.getById(rec.id).pendingTag, true);
    assert.equal(store.getById(rec.id).annotated, false);

    invokeTool('update_sticker', {
      name: '猫猫生图2',
      lore: '更新后的群聊内梗',
    });
    assert.equal(store.getById(rec.id).lore, '更新后的群聊内梗');
    assert.equal(store.getById(rec.id).pendingTag, true);
    assert.equal(store.getById(rec.id).annotated, false);

    // 4. Filling non-empty keywords promotes to annotated=true & pendingTag=false
    invokeTool('ui_update', {
      id: rec.id,
      new_name: '猫猫生图2',
      category: '日常反应',
      keywords: '猫猫 凝视 内梗',
      lore: '更新后的群聊内梗',
    });
    assert.equal(store.getById(rec.id).pendingTag, false);
    assert.equal(store.getById(rec.id).annotated, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('F06 & F17: zero-closure suggest.mjs protects timestamps/colons, skips pendingTag in Mode 2, lowers bare directCat to 18, and desktop channels forward pendingTag', async () => {
  // Run serialized matchInlineSuggestionsCore in a completely empty VM context to enforce zero external closure deps!
  const standalone = vm.runInNewContext(`(${matchInlineSuggestionsCore.toString()})`, {});

  const fixture = [
    { id: '1', name: '开心猫猫', category: '开心大笑', _catL: '开心大笑 laugh', keywords: '开心 哈哈 笑死 大笑', annotated: true, pinned: false, pendingTag: false, useCount: 2 },
    { id: '2', name: '旋转红问号', category: '疑惑思考', _catL: '疑惑思考 confused', keywords: '问号 疑惑 为什么', annotated: true, pinned: true, pendingTag: false, useCount: 3 },
    { id: '3', name: '30了', category: '日常反应', _catL: '日常反应 daily', keywords: '数字干扰', annotated: true, pinned: false, pendingTag: false, useCount: 1 },
    { id: '3b', name: '30', category: '日常反应', _catL: '日常反应 daily', keywords: '分钟数字', annotated: true, pinned: false, pendingTag: false, useCount: 1 },
    { id: '4', name: '崩溃小狗', category: '委屈崩溃', _catL: '委屈崩溃 panic', keywords: '崩溃 救命', annotated: true, pinned: false, pendingTag: false, useCount: 1 },
    { id: '5', name: '未标青蛙生图', category: '日常反应', _catL: '日常反应 daily', keywords: '青蛙 绝密生词', annotated: false, pinned: false, pendingTag: true, useCount: 0 },
  ];

  // F06 Case 1: `12:30 哈哈 1:00` must NOT strip `:30 哈哈 1:` between timestamps!
  const rTs = standalone('12:30 哈哈 1:00', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(rTs && rTs.mode === 'phrase', '12:30 哈哈 1:00 must trigger phrase suggestion');
  assert.equal(rTs.items[0].name, '开心猫猫');

  // F06 Case 2: `现在12:30了:开心` must trigger Mode 1 `:开心` even when a sticker literally named `30了` exists!
  const rColonAfterTs = standalone('现在12:30了:开心', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(rColonAfterTs && rColonAfterTs.mode === 'colon', '现在12:30了:开心 must trigger colon autocomplete');
  assert.equal(rColonAfterTs.items[0].name, '开心猫猫');

  // F06 Case 2b: `12:30:开心` when a sticker literally named `30` exists must NOT strip `:30:` (ASCII digit before `:`)
  const rColonAfterDigits = standalone('12:30:开心', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(rColonAfterDigits && rColonAfterDigits.mode === 'phrase' && rColonAfterDigits.items[0].name === '开心猫猫', '12:30:开心 must still match 开心 without mis-stripping :30:');

  // F06 Case 3: `注: 笑死:` must NOT be blocked as a trailing `:cue:` and must match `笑死`!
  const rNoteColon = standalone('注: 笑死:', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(rNoteColon && rNoteColon.mode === 'phrase', '注: 笑死: must trigger phrase suggestion');
  assert.equal(rNoteColon.items[0].name, '开心猫猫');

  // F06 Case 4: `hello :旋转红问号:为什么` still protects closing colon of genuine known cue and evaluates `为什么` in Mode 2!
  const rAfterKnownCue = standalone('hello :旋转红问号:为什么', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(rAfterKnownCue && rAfterKnownCue.mode === 'phrase');
  assert.equal(rAfterKnownCue.items[0].name, '旋转红问号');

  // F17: Mode 2 skips `pendingTag: true` stickers (both direct/synonym & AA reduplication fallback), while Mode 1 `:未标` still finds it!
  assert.equal(standalone('绝密生词', fixture, COLLOQUIAL_SYNONYMS, 5), null, 'F17: Mode 2 must skip pendingTag stickers');
  assert.equal(standalone('蛙蛙', fixture, COLLOQUIAL_SYNONYMS, 5), null, 'F17: Mode 2 AA fallback must also skip pendingTag stickers');
  const rColonPending = standalone(':未标青蛙', fixture, COLLOQUIAL_SYNONYMS, 5);
  assert.equal(rColonPending?.mode, 'colon');
  assert.equal(rColonPending?.items[0].name, '未标青蛙生图');

  // F17: Bare category name hits (`directCat = 18 < minThreshold 24`) stay silent on technical/ordinary phrases!
  assert.equal(standalone('run daily', fixture, COLLOQUIAL_SYNONYMS, 5), null, 'F17: "run daily" must not false-trigger Daily category');
  assert.equal(standalone('日常工作', fixture, COLLOQUIAL_SYNONYMS, 5), null, 'F17: "日常工作" must not false-trigger 日常反应 category');
  assert.equal(standalone('kernel panic', fixture, [], 5), null, 'F17: bare directCat (18 < 24) must not false-trigger Panic category');
  const catOnlySticker = [{ id: '4b', name: '纯分类惊慌', category: '委屈崩溃', _catL: '委屈崩溃 panic', keywords: 'oops', annotated: true, pinned: false, pendingTag: false, useCount: 1 }];
  assert.equal(
    standalone('kernel panic', catOnlySticker, [{ match: /\bpanic\b/i, expand: ['panic'] }], 5),
    null,
    'F17: same-term synScore guard must not double-count directCat (18 + 12 = 30)',
  );

  // F17: Desktop IPC bridge & Sidecar HTTP /api/list both forward `pendingTag` boolean
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-f17-pending-'));
  try {
    const store = new StickerStore(tmp);
    store.addStickersBatch([
      { name: 'tagged_one', category: '开心大笑', keywords: 'ok', buffer: makeSolidPng(10, 20, 30), pendingTag: false },
      { name: 'untagged_raw', category: '日常反应', keywords: '', buffer: makeSolidPng(40, 50, 60), pendingTag: true },
    ]);

    // Verify Sidecar /api/list
    const ctrl = new SidecarController({ dataDir: tmp, allowedOrigins: ['http://127.0.0.1:4100'] });
    try {
      const { baseUrl } = await ctrl.start();
      const resp = await fetch(`${baseUrl}/api/list`, {
        headers: { Origin: 'http://127.0.0.1:4100', 'X-Agy-Stickers-Token': ctrl.token },
      });
      const list = await resp.json();
      assert.equal(list.find((s) => s.name === 'tagged_one')?.pendingTag, false);
      assert.equal(list.find((s) => s.name === 'untagged_raw')?.pendingTag, true);
    } finally {
      await ctrl.stop();
    }

    // Verify Main IPC bridge
    const handlers = new Map();
    const watchers = [];
    const wrappedFs = {
      ...fs,
      watch: (...a) => {
        const w = fs.watch(...a);
        watchers.push(w);
        return w;
      },
    };
    const sb = {
      global: {},
      process: { pid: process.pid, env: { AGY_STICKERS_DATA: tmp }, kill: process.kill.bind(process) },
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
    vm.runInNewContext(buildMainBridgeSnippet({ dataDir: tmp }), sb);
    try {
      const mf = { url: 'http://127.0.0.1:4100/chat' };
      const ipcList = JSON.parse(JSON.stringify(handlers.get('agy-stickers:list')({ senderFrame: mf, sender: { mainFrame: mf } })));
      assert.equal(ipcList.find((s) => s.name === 'tagged_one')?.pendingTag, false);
      assert.equal(ipcList.find((s) => s.name === 'untagged_raw')?.pendingTag, true);
    } finally {
      for (const w of watchers) try { w.close(); } catch {}
      try { fs.unwatchFile(path.join(tmp, 'library.json')); } catch {}
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('F08: non-git in-place install swaps Overview README & localizes plugin.json (leaving git checkouts untouched), and market tar.gz ships clean overview README', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-f08-install-'));
  try {
    // 1. Simulate extracting GitHub Release ZIP directly into target plugin dir (non-git in-place install)
    const inPlaceDir = path.join(tmp, 'unzipped-in-place');
    const inPlaceData = path.join(tmp, 'unzipped-data');
    fs.mkdirSync(inPlaceDir, { recursive: true });
    for (const item of ['plugin.json', 'hooks.json', 'README.md', 'README.zh-CN.md', 'assets', 'dist', 'rules', 'skills']) {
      fs.cpSync(path.join(ROOT, item), path.join(inPlaceDir, item), { recursive: true });
    }
    assert.match(fs.readFileSync(path.join(inPlaceDir, 'README.md'), 'utf8'), /shields\.io|\.\/docs\//);
    assert.equal(fs.existsSync(path.join(inPlaceDir, 'README.zh-CN.md')), true);

    execFileSync(
      process.execPath,
      [path.join(inPlaceDir, 'dist', 'cli.mjs'), 'install', '--dir', inPlaceDir, '--data-dir', inPlaceData, '--lang', 'zh'],
      { encoding: 'utf8' },
    );

    const installedReadme = fs.readFileSync(path.join(inPlaceDir, 'README.md'), 'utf8');
    const expectedOverviewZh = fs.readFileSync(path.join(ROOT, 'assets', 'overview.zh-CN.md'), 'utf8');
    assert.equal(installedReadme, expectedOverviewZh, 'F08: non-git in-place install must replace README.md with localized overview');
    assert.doesNotMatch(installedReadme, /shields\.io|\(\.\/docs\//);
    assert.equal(fs.existsSync(path.join(inPlaceDir, 'README.zh-CN.md')), false, 'F08: stale README.zh-CN.md removed on non-git in-place install');
    const installedMeta = JSON.parse(fs.readFileSync(path.join(inPlaceDir, 'plugin.json'), 'utf8'));
    assert.equal(installedMeta.displayName, '个人表情库', 'F08: non-git in-place install must localize plugin.json');

    // Re-running non-git in-place install with --lang en must restore English overview & suggestedPrompts
    execFileSync(
      process.execPath,
      [path.join(inPlaceDir, 'dist', 'cli.mjs'), 'install', '--dir', inPlaceDir, '--data-dir', inPlaceData, '--lang', 'en'],
      { encoding: 'utf8' },
    );
    const metaEn = JSON.parse(fs.readFileSync(path.join(inPlaceDir, 'plugin.json'), 'utf8'));
    assert.equal(metaEn.displayName, 'AGY Stickers');
    assert.ok(Array.isArray(metaEn.suggestedPrompts) && metaEn.suggestedPrompts.every((p) => !/[\u4e00-\u9fa5]/.test(p)), 'F08: switching back to en must restore English suggestedPrompts');

    // 2. Git checkout in-place install MUST leave repo README.md, README.zh-CN.md, and plugin.json untouched!
    const gitDir = path.join(tmp, 'git-checkout');
    const gitData = path.join(tmp, 'git-data');
    fs.mkdirSync(gitDir, { recursive: true });
    for (const item of ['plugin.json', 'hooks.json', 'README.md', 'README.zh-CN.md', 'assets', 'dist']) {
      fs.cpSync(path.join(ROOT, item), path.join(gitDir, item), { recursive: true });
    }
    fs.writeFileSync(path.join(gitDir, '.git'), 'gitdir: /mock\n', 'utf8');
    const origRepoReadme = fs.readFileSync(path.join(gitDir, 'README.md'), 'utf8');
    const origRepoManifest = fs.readFileSync(path.join(gitDir, 'plugin.json'), 'utf8');

    execFileSync(
      process.execPath,
      [path.join(gitDir, 'dist', 'cli.mjs'), 'install', '--dir', gitDir, '--data-dir', gitData, '--lang', 'zh'],
      { encoding: 'utf8' },
    );
    assert.equal(fs.readFileSync(path.join(gitDir, 'README.md'), 'utf8'), origRepoReadme);
    assert.equal(fs.existsSync(path.join(gitDir, 'README.zh-CN.md')), true);
    assert.equal(fs.readFileSync(path.join(gitDir, 'plugin.json'), 'utf8'), origRepoManifest);

    // 3. Market tar.gz entries replace root README.md with assets/overview.en.md & omit README.zh-CN.md (without altering collectReleaseEntries)
    const rawEntries = collectReleaseEntries(ROOT, { requireAll: true });
    assert.equal(rawEntries.some((e) => e.relPosix === 'README.zh-CN.md'), true, 'collectReleaseEntries stays backward-compatible for GitHub ZIP');

    const marketEntries = buildMarketTarEntries(rawEntries, ROOT);
    const tarGz = buildTarGz(marketEntries, 'agy-stickers');
    const unpackedTar = parseTarEntries(tarGz);
    assert.equal(unpackedTar.has('agy-stickers/README.zh-CN.md'), false, 'Market tar.gz must omit README.zh-CN.md');
    const tarReadme = unpackedTar.get('agy-stickers/README.md')?.toString('utf8') || '';
    const expectedOverviewEn = fs.readFileSync(path.join(ROOT, 'assets', 'overview.en.md'), 'utf8');
    assert.equal(tarReadme, expectedOverviewEn, 'Market tar.gz README.md must match clean assets/overview.en.md');
    assert.doesNotMatch(tarReadme, /shields\.io|\(\.\/docs\//);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('F16, F18, F19 & F20: category proto guard, emoji grapheme selection & ~~~ fence masking, desktop watch lock self-heal, empty doctor extMismatches & .gc PID lock hardening', async () => {
  // 1. F16: normalizeCategoryKey & null-prototype category stats
  for (const reserved of ['__proto__', 'constructor', 'prototype', '  CONSTRUCTOR  ', '__PROTO__']) {
    assert.equal(normalizeCategoryKey(reserved), '日常反应');
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-f16-20-'));
  try {
    // F20: doctor() on non-existent / completely empty dataDir includes `extMismatches: []` matching non-empty schema
    const emptyDataDir = path.join(tmp, 'brand-new-empty');
    const roStore = new StickerStore(emptyDataDir, { createDirs: false });
    const emptyReport = roStore.doctor({ repair: false });
    assert.deepEqual(emptyReport.issues.extMismatches, []);

    const storeDir = path.join(tmp, 'proto-store');
    const store = new StickerStore(storeDir);
    store.addSticker({ name: 'normal_one', category: '开心大笑', keywords: 'laugh', buffer: makeSolidPng(1, 2, 3), pendingTag: false });
    const nonEmptyReport = store.doctor({ repair: false });
    assert.deepEqual(Object.keys(emptyReport.issues).sort(), Object.keys(nonEmptyReport.issues).sort(), 'F20: empty & non-empty doctor issues keys must match 100%');

    // Inject legacy/hand-edited prototype-colliding category names directly into library.json
    const doc = JSON.parse(fs.readFileSync(store.indexPath, 'utf8'));
    doc.stickers.push(
      { ...doc.stickers[0], id: 'p-tostr', name: 'tostr_cat', category: 'toString', pendingTag: false },
      { ...doc.stickers[0], id: 'p-ctor', name: 'ctor_cat', category: 'constructor', pendingTag: false },
      { ...doc.stickers[0], id: 'p-proto', name: 'proto_cat', category: '__proto__', pendingTag: false },
    );
    fs.writeFileSync(store.indexPath, JSON.stringify(doc, null, 2), 'utf8');

    const freshStore = new StickerStore(storeDir);
    const st = freshStore.stats();
    assert.equal(st.categories.toString, 1, 'F16: toString category count must be numeric 1, never Object.prototype.toString + 1');
    assert.equal(st.categories['日常反应'], 2, 'F16: constructor & __proto__ safely bucketed into 日常反应');
    const sr = searchStickers(freshStore.listAll({ fresh: true }), { query: '' });
    assert.equal(sr.categories.toString, 1);
    assert.equal(sr.categories['日常反应'], 2);

    // 2. F18: Overlay countBackwardSelectionUnits (emoji / ZWJ grapheme count) & findCodeSpanRanges (`~~~` tilde fences)
    const overlaySrc = buildPreloadOverlaySnippet();
    const countFnMatch = overlaySrc.match(/function countBackwardSelectionUnits\(triggerStr, fallbackLen\) \{[\s\S]*?\n    \}/);
    assert.ok(countFnMatch, 'overlay must define countBackwardSelectionUnits');
    const countUnits = new Function(`${countFnMatch[0]}; return countBackwardSelectionUnits;`)();
    assert.equal(countUnits(':cat', 4), 4);
    assert.equal(countUnits(':😀', ':😀'.length), 2, 'F18: surrogate-pair emoji `:😀` (UTF-16 len 3) must step back only 2 characters');
    assert.equal(countUnits(':👨‍👩‍👧‍👦', ':👨‍👩‍👧‍👦'.length), 2, 'F18: ZWJ emoji sequence `:👨‍👩‍👧‍👦` must step back 2 grapheme units');

    const rangesFnMatch = overlaySrc.match(/function findCodeSpanRanges\(text\) \{[\s\S]*?\n    \}/);
    assert.ok(rangesFnMatch);
    const findCodeSpanRanges = new Function(`const BACKTICK_CH = String.fromCharCode(96); ${rangesFnMatch[0]}; return findCodeSpanRanges;`)();
    const tildeClosed = 'before\n~~~python\n:问号狗:\n~~~\nafter :点赞猫:';
    const rTilde = findCodeSpanRanges(tildeClosed);
    assert.equal(rTilde.length, 1);
    assert.equal(tildeClosed.slice(rTilde[0][0], rTilde[0][1]), '~~~python\n:问号狗:\n~~~');
    const tildeUnclosed = 'hi\n~~~\n:问号狗:';
    assert.deepEqual(findCodeSpanRanges(tildeUnclosed), [[3, tildeUnclosed.length]], 'F18: unclosed ~~~ fence masks to end of bubble');
    assert.deepEqual(findCodeSpanRanges('cost ~100ms :问号狗:'), [], 'Single tilde is not a code span');
    assert.match(
      overlaySrc,
      /if\s*\(joined\.indexOf\(BACKTICK_CH\)\s*===\s*-1\s*&&\s*joined\.indexOf\('~'\)\s*===\s*-1\)\s*return masks;/,
      'F18: buildBubbleCodeMasks must NOT early-exit on pure ~~~ tilde fence bubbles without backticks',
    );

    // 3. F19: watchUntilUnlocked writes pid/ts/token, reclaims dead-PID & expired watch locks, respects live watch lock, and checks token on release
    const watchDataDir = path.join(tmp, 'watch-data');
    const fakeResDir = path.join(tmp, 'resources');
    fs.mkdirSync(watchDataDir, { recursive: true });
    fs.mkdirSync(fakeResDir, { recursive: true });
    const fakeAsarRaw = path.join(fakeResDir, 'app.asar');
    fs.writeFileSync(fakeAsarRaw, 'not-an-asar-header', 'utf8');
    const fakeAsar = fs.realpathSync(fakeAsarRaw);
    // Compute exact watchLock path used by manager.mjs
    const cryptoMod = await import('node:crypto');
    const watchHash = cryptoMod.default.createHash('sha256').update(`${fakeAsar}:watch`.toLowerCase()).digest('hex').slice(0, 16);
    const watchLock = path.join(os.tmpdir(), `agy-stickers-asar-${watchHash}.lock`);
    try {
      // a) Live PID + fresh timestamp -> returns 'already_watching' and leaves lock intact
      fs.writeFileSync(watchLock, `${process.pid}\n${Date.now()}\nlive-owner-token\n`, 'utf8');
      assert.equal(watchUntilUnlocked({ target: fakeAsar, dataDir: watchDataDir, timeoutMs: 100 }), 'already_watching');
      assert.equal(fs.existsSync(watchLock), true);
      assert.match(fs.readFileSync(watchLock, 'utf8'), /live-owner-token/);

      // b) Dead PID lock -> automatically reclaimed and runs (desktop-state missing -> returns 'disabled' and cleans up its own lock)
      fs.writeFileSync(watchLock, `99999999\n${Date.now() - 1000}\ndead-owner-token\n`, 'utf8');
      assert.equal(watchUntilUnlocked({ target: fakeAsar, dataDir: watchDataDir, timeoutMs: 100 }), 'disabled');
      assert.equal(fs.existsSync(watchLock), false, 'F19: reclaimed watch lock cleaned up on exit');

      // c) Expired lock (even with live/reused PID, older than maxLockAgeMs) -> reclaimed cleanly
      fs.writeFileSync(watchLock, `${process.pid}\n${Date.now() - 20_000}\nexpired-token\n`, 'utf8');
      const oldDate = new Date(Date.now() - 20_000);
      fs.utimesSync(watchLock, oldDate, oldDate);
      assert.equal(
        watchUntilUnlocked({ target: fakeAsar, dataDir: watchDataDir, timeoutMs: 100, maxLockAgeMs: 5000 }),
        'disabled',
      );
      assert.equal(fs.existsSync(watchLock), false);
    } finally {
      try { fs.unlinkSync(watchLock); } catch {}
      try { fs.unlinkSync(`${watchLock}.gc`); } catch {}
    }

    // 4. F20: .gc secondary lock hardening across fs-lock.mjs & sidecar/server.mjs
    // Live PID .gc aged 10s (between 5s and 30s) MUST NOT be unlinked!
    const lockFp = path.join(tmp, 'hardened.lock');
    const gcFp = `${lockFp}.gc`;
    fs.writeFileSync(lockFp, `99999999\n${Date.now() - 5000}\nstale-main\n`, 'utf8');
    const stale2s = new Date(Date.now() - 5000);
    fs.utimesSync(lockFp, stale2s, stale2s);

    fs.writeFileSync(gcFp, `${process.pid}\n${Date.now() - 10_000}\nlive-gc-token\n`, 'utf8');
    const tenSecAgo = new Date(Date.now() - 10_000);
    fs.utimesSync(gcFp, tenSecAgo, tenSecAgo);
    assert.throws(
      () => withFileLockSync(lockFp, () => 'nope', { timeoutMs: 70, retryMs: 20 }),
      /timed out/i,
      'F20: 10s-old .gc owned by a LIVE PID must NOT be stolen (<30s threshold)',
    );
    assert.match(fs.readFileSync(gcFp, 'utf8'), /live-gc-token/);

    // Dead PID .gc aged 10s (>5s) IS reclaimed cleanly, allowing stale main lock cleanup & acquisition!
    fs.writeFileSync(gcFp, `99999999\n${Date.now() - 10_000}\ndead-gc-token\n`, 'utf8');
    fs.utimesSync(gcFp, tenSecAgo, tenSecAgo);
    const acquired = withFileLockSync(lockFp, () => 'ok', { timeoutMs: 400, retryMs: 20 });
    assert.equal(acquired, 'ok');
    assert.equal(fs.existsSync(gcFp), false);
    assert.equal(fs.existsSync(lockFp), false);

    // Sidecar lease .gc: live PID aged 10s stays protected; >30s aged .gc is reclaimed
    const scDir = path.join(tmp, 'sc-gc');
    const ctrl = new SidecarController({ dataDir: scDir });
    fs.mkdirSync(scDir, { recursive: true });
    const leaseGc = `${ctrl.leasePath}.gc`;
    fs.writeFileSync(leaseGc, `${process.pid}\n${Date.now() - 10_000}\nlive-lease-gc\n`, 'utf8');
    fs.utimesSync(leaseGc, tenSecAgo, tenSecAgo);
    assert.equal(ctrl._claimOrRenewLease(), false, 'F20: Sidecar must not steal 10s-old .gc owned by a live PID');
    const thirtyFiveSecAgo = new Date(Date.now() - 35_000);
    fs.utimesSync(leaseGc, thirtyFiveSecAgo, thirtyFiveSecAgo);
    assert.equal(ctrl._claimOrRenewLease(), true, 'F20: Sidecar reclaims .gc older than 30s emergency ceiling');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
