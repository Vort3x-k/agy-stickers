import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { GifWriter } from 'omggif';
import {
  analyzeStickerSheetBuffer,
  computeManualGridCuts,
  splitStickerSheetBuffer,
} from '../src/core/splitter.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { StickerStore } from '../src/core/store.mjs';

function makeCanvas(w, h, bg = [255, 255, 255, 255]) {
  const png = new PNG({ width: w, height: h });
  for (let i = 0; i < w * h; i++) {
    const p = i << 2;
    png.data[p] = bg[0];
    png.data[p + 1] = bg[1];
    png.data[p + 2] = bg[2];
    png.data[p + 3] = bg[3];
  }
  return png;
}

function drawDistinctBlob(png, x0, y0, cw, ch, seed) {
  const cx = x0 + cw / 2;
  const cy = y0 + ch / 2;
  const rx = cw * (0.31 + ((seed * 17) % 10) * 0.01);
  const ry = ch * (0.31 + ((seed * 29) % 10) * 0.01);
  const baseR = 40 + ((seed * 73) % 190);
  const baseG = 40 + ((seed * 131) % 190);
  const baseB = 40 + ((seed * 197) % 190);
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(png.height, Math.ceil(y0 + ch)); y++) {
    for (let x = Math.max(0, Math.floor(x0)); x < Math.min(png.width, Math.ceil(x0 + cw)); x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const d = dx * dx + dy * dy;
      if (d <= 1.0) {
        const p = (y * png.width + x) << 2;
        const stripe = Math.sin((x - x0 + seed * 11) * 0.18) * 35 + Math.cos((y - y0 + seed * 7) * 0.21) * 35;
        const isEye = (dx + 0.35) ** 2 + (dy + 0.15) ** 2 < 0.03 || (dx - 0.35) ** 2 + (dy + 0.15) ** 2 < 0.03;
        if (d > 0.84 || isEye) {
          png.data[p] = 24;
          png.data[p + 1] = 24;
          png.data[p + 2] = 32;
          png.data[p + 3] = 255;
        } else {
          png.data[p] = Math.max(0, Math.min(255, Math.round(baseR + stripe)));
          png.data[p + 1] = Math.max(0, Math.min(255, Math.round(baseG - stripe * 0.6)));
          png.data[p + 2] = Math.max(0, Math.min(255, Math.round(baseB + stripe * 0.4)));
          png.data[p + 3] = 255;
        }
      }
    }
  }
}

function makeGutterSheet(rows, cols, { w = 900, h = 900, bg = [255, 255, 255, 255], margin = 36, gap = 22, emptyLast = 0, asJpeg = false, seedOffset = 0 } = {}) {
  const png = makeCanvas(w, h, bg);
  const cw = (w - margin * 2 - gap * (cols - 1)) / cols;
  const ch = (h - margin * 2 - gap * (rows - 1)) / rows;
  let idx = 0;
  const total = rows * cols;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      idx++;
      if (idx > total - emptyLast) continue;
      drawDistinctBlob(png, margin + c * (cw + gap), margin + r * (ch + gap), cw, ch, seedOffset + idx * 3 + r * 7 + c * 13);
    }
  }
  return asJpeg ? jpeg.encode({ data: png.data, width: w, height: h }, 82).data : PNG.sync.write(png);
}

function makeFullBleedCollage(rows, cols, { w = 720, h = 720, borderPx = 4, borderColor = [20, 20, 20] } = {}) {
  const png = makeCanvas(w, h, [borderColor[0], borderColor[1], borderColor[2], 255]);
  const cw = Math.floor(w / cols);
  const ch = Math.floor(h / rows);
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      idx++;
      const x0 = c * cw + (c > 0 ? borderPx : 0);
      const y0 = r * ch + (r > 0 ? borderPx : 0);
      const x1 = c === cols - 1 ? w : (c + 1) * cw;
      const y1 = r === rows - 1 ? h : (r + 1) * ch;
      const br = 35 + ((idx * 67) % 190);
      const bg = 35 + ((idx * 113) % 190);
      const bb = 35 + ((idx * 179) % 190);
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = (y * w + x) << 2;
          const wave = Math.sin((x - x0) * 0.08 + idx) * 42 + Math.cos((y - y0) * 0.09 + idx * 2) * 38;
          png.data[p] = Math.max(0, Math.min(255, Math.round(br + wave)));
          png.data[p + 1] = Math.max(0, Math.min(255, Math.round(bg - wave * 0.7)));
          png.data[p + 2] = Math.max(0, Math.min(255, Math.round(bb + wave * 0.5)));
          png.data[p + 3] = 255;
        }
      }
      drawDistinctBlob(png, x0 + 8, y0 + 8, x1 - x0 - 16, y1 - y0 - 16, idx * 5);
    }
  }
  return PNG.sync.write(png);
}

function makeAnimatedGif(w = 320, h = 320) {
  const out = Buffer.alloc(w * h * 4);
  const gw = new GifWriter(out, w, h, { loop: 0, palette: [0xffffff, 0xff5533, 0x2266ff, 0x111111] });
  const f1 = new Uint8Array(w * h).fill(1);
  const f2 = new Uint8Array(w * h).fill(2);
  gw.addFrame(0, 0, w, h, f1, { delay: 10 });
  gw.addFrame(0, 0, w, h, f2, { delay: 10 });
  return out.subarray(0, gw.end());
}

test('analyzeStickerSheetBuffer accurately detects white, transparent, dark, JPEG, empty-slot, drawn-border, and flush collages', () => {
  const cases = [
    ['white 2x2', makeGutterSheet(2, 2), 2, 2, 'gutter'],
    ['white 3x3', makeGutterSheet(3, 3), 3, 3, 'gutter'],
    ['white 4x4', makeGutterSheet(4, 4, { w: 1024, h: 1024 }), 4, 4, 'gutter'],
    ['white 3x4 (2 empty)', makeGutterSheet(3, 4, { w: 1080, h: 810, emptyLast: 2 }), 3, 4, 'gutter'],
    ['transparent 3x3', makeGutterSheet(3, 3, { bg: [0, 0, 0, 0] }), 3, 3, 'gutter'],
    ['dark 3x3', makeGutterSheet(3, 3, { bg: [18, 22, 30, 255] }), 3, 3, 'gutter'],
    ['jpeg82 3x3 padded', makeGutterSheet(3, 3, { margin: 80, gap: 20, asJpeg: true }), 3, 3, 'gutter'],
    ['collage border 2x2', makeFullBleedCollage(2, 2, { borderPx: 4 }), 2, 2, 'gradient'],
    ['collage border 3x3', makeFullBleedCollage(3, 3, { borderPx: 3 }), 3, 3, 'gradient'],
    ['collage flush 2x2', makeFullBleedCollage(2, 2, { borderPx: 0 }), 2, 2, 'gradient'],
  ];

  for (const [label, buf, expR, expC, expMethod] of cases) {
    const res = analyzeStickerSheetBuffer(buf);
    assert.equal(res.canSplit, true, `${label}: canSplit must be true`);
    assert.equal(res.detected, true, `${label}: detected must be true`);
    assert.equal(res.rows, expR, `${label}: rows mismatch`);
    assert.equal(res.cols, expC, `${label}: cols mismatch`);
    assert.equal(res.method, expMethod, `${label}: method mismatch`);
    assert.ok(res.confidence >= 0.72, `${label}: confidence ${res.confidence} below gate`);
  }
});

test('analyzeStickerSheetBuffer strictly rejects false-positive traps (padded single, transparent sparkles, 1x2, 2x1, caption, wallpaper, small, GIF)', () => {
  // 1. Wide white outer padding around single sticker
  const whitePad = makeCanvas(760, 560, [255, 255, 255, 255]);
  drawDistinctBlob(whitePad, 160, 100, 440, 360, 5);
  assert.equal(analyzeStickerSheetBuffer(PNG.sync.write(whitePad)).detected, false);

  // 2. Intentional transparent PNG single sticker with floating corner sparkles
  const trans = makeCanvas(600, 600, [0, 0, 0, 0]);
  drawDistinctBlob(trans, 120, 140, 360, 340, 9);
  drawDistinctBlob(trans, 36, 36, 56, 56, 11);
  drawDistinctBlob(trans, 504, 36, 56, 56, 12);
  assert.equal(analyzeStickerSheetBuffer(PNG.sync.write(trans)).detected, false);

  // 3. Two-person side-by-side (1x2) & top/bottom (2x1) comparison memes
  assert.equal(analyzeStickerSheetBuffer(makeFullBleedCollage(1, 2, { w: 800, h: 400, borderPx: 4 })).detected, false);
  assert.equal(analyzeStickerSheetBuffer(makeFullBleedCollage(2, 1, { w: 500, h: 800, borderPx: 4 })).detected, false);

  // 4. Top caption bar + single meme below
  const caption = makeCanvas(640, 640, [255, 255, 255, 255]);
  drawDistinctBlob(caption, 40, 160, 560, 440, 14);
  assert.equal(analyzeStickerSheetBuffer(PNG.sync.write(caption)).detected, false);

  // 5. Pixel-identical tiled wallpaper / repeating grid (zero inter-cell diversity)
  const wall = makeCanvas(720, 720, [255, 255, 255, 255]);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      drawDistinctBlob(wall, 16 + c * 176, 16 + r * 176, 152, 152, 7);
    }
  }
  assert.equal(analyzeStickerSheetBuffer(PNG.sync.write(wall)).detected, false);

  // 6. Small 200x200 image
  assert.equal(analyzeStickerSheetBuffer(makeGutterSheet(2, 2, { w: 200, h: 200, margin: 8, gap: 6 })).detected, false);

  // 7. Animated GIF cannot be split
  const gifRes = analyzeStickerSheetBuffer(makeAnimatedGif());
  assert.equal(gifRes.canSplit, false);
  assert.equal(gifRes.detected, false);
  assert.equal(gifRes.isAnimated, true);
});

test('splitStickerSheetBuffer trims margins, skips empty trailing slots, preserves transparency, and supports manual 1x2 grids', () => {
  // 1) 3x4 transparent sheet with 2 trailing empty cells -> yields 10 trimmed RGBA PNGs
  const transSheet = makeGutterSheet(3, 4, { w: 1080, h: 810, bg: [0, 0, 0, 0], emptyLast: 2 });
  const det = analyzeStickerSheetBuffer(transSheet);
  assert.equal(det.detected, true);
  assert.equal(det.rows, 3);
  assert.equal(det.cols, 4);

  const sliced = splitStickerSheetBuffer(transSheet, {
    rows: det.rows,
    cols: det.cols,
    colCuts: det.colCuts,
    rowCuts: det.rowCuts,
    trimMargins: true,
    skipEmpty: true,
  });
  assert.equal(sliced.cells.length, 10);
  assert.equal(sliced.skippedEmpty, 2);
  // Trimmed cell should be noticeably tighter than raw 270x270 cell while keeping full alpha
  const firstParsed = PNG.sync.read(sliced.cells[0].buffer);
  assert.ok(firstParsed.width < 250 && firstParsed.width > 100);
  assert.ok(firstParsed.height < 250 && firstParsed.height > 100);

  // 2) Manual 1x2 split works cleanly even when auto-detect stays false
  const sideBySide = makeFullBleedCollage(1, 2, { w: 800, h: 400, borderPx: 4 });
  const manual = splitStickerSheetBuffer(sideBySide, { rows: 1, cols: 2, trimMargins: true, skipEmpty: true });
  assert.equal(manual.cells.length, 2);
  const manualCuts = computeManualGridCuts({ width: 800, height: 400, data: new Uint8Array(800 * 400 * 4) }, 1, 2, { marginPct: 5 });
  assert.deepEqual(manualCuts.colCuts, [40, 400, 760]);
  assert.deepEqual(manualCuts.rowCuts, [20, 380]);
});

test('MCP App-only ui_analyze_sheet & ui_split_sheet preserve 12 LLM tools, deduplicate, and safely handle deleteOriginal', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-split-mcp-'));
  try {
    const { handleMessage, invokeTool } = createMcpHandler({ dataDir: tmpDir, seedStarter: false });
    // Redline check: LLM-visible tool count MUST remain strictly 12!
    const listed = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const allTools = listed?.result?.tools || [];
    const llmTools = allTools.filter((t) => !(t._meta?.ui?.visibility?.length === 1 && t._meta.ui.visibility[0] === 'app'));
    assert.equal(llmTools.length, 12, 'Splitter must stay APP_ONLY and never increase LLM MCP tool count');
    assert.ok(allTools.some((t) => t.name === 'ui_analyze_sheet'));
    assert.ok(allTools.some((t) => t.name === 'ui_split_sheet'));

    const sheetBuf = makeGutterSheet(2, 2, { w: 680, h: 680 });
    const dataUrl = `data:image/png;base64,${sheetBuf.toString('base64')}`;

    // 1) Analyze base64 upload candidate
    const analyzed = invokeTool('ui_analyze_sheet', { data: dataUrl, filename: 'pack_2x2.png' }).structuredContent;
    assert.equal(analyzed.canSplit, true);
    assert.equal(analyzed.detected, true);
    assert.equal(analyzed.rows, 2);
    assert.equal(analyzed.cols, 2);

    // 2) Split base64 upload -> imports 4 pendingTag stickers
    const splitRes = invokeTool('ui_split_sheet', {
      data: dataUrl,
      filename: 'pack_2x2.png',
      rows: analyzed.rows,
      cols: analyzed.cols,
      colCuts: analyzed.colCuts,
      rowCuts: analyzed.rowCuts,
      trimMargins: true,
      skipEmpty: true,
    }).structuredContent;
    assert.equal(splitRes.added, 4);
    assert.equal(splitRes.duplicates, 0);
    assert.equal(splitRes.stats.pendingTag, 4);

    // Re-splitting the exact same sheet deduplicates all 4 cleanly
    const dupRes = invokeTool('ui_split_sheet', {
      data: dataUrl,
      filename: 'pack_2x2.png',
      rows: 2,
      cols: 2,
      colCuts: analyzed.colCuts,
      rowCuts: analyzed.rowCuts,
    }).structuredContent;
    assert.equal(dupRes.added, 0);
    assert.equal(dupRes.duplicates, 4);

    // 3) Splitting an EXISTING sticker in store with deleteOriginal=true removes original ONLY when added > 0
    const store = new StickerStore(tmpDir);
    const sheet2 = makeGutterSheet(2, 2, { w: 700, h: 700, bg: [245, 245, 250, 255], margin: 50, gap: 26, seedOffset: 97 });
    const addedOrig = store.addSticker({ buffer: sheet2, name: 'orig_sheet', category: '日常反应', keywords: '', pendingTag: true });
    const origId = addedOrig.sticker.id;

    const anExisting = invokeTool('ui_analyze_sheet', { id: origId }).structuredContent;
    assert.equal(anExisting.detected, true);
    assert.match(anExisting.previewDataUrl, /^data:image\/png;base64,/);

    const splitExisting = invokeTool('ui_split_sheet', {
      id: origId,
      rows: anExisting.rows,
      cols: anExisting.cols,
      colCuts: anExisting.colCuts,
      rowCuts: anExisting.rowCuts,
      deleteOriginal: true,
    }).structuredContent;
    assert.equal(splitExisting.added, 4);
    assert.equal(splitExisting.deletedOriginal, true);
    store.readIndex({ fresh: true });
    assert.equal(store.getById(origId), null, 'Original sheet sticker should be deleted after successful split');

    // 4) Animated GIF returns canSplit=false on analyze and throws cleanly on split
    const gifUrl = `data:image/gif;base64,${makeAnimatedGif().toString('base64')}`;
    const gifAn = invokeTool('ui_analyze_sheet', { data: gifUrl, filename: 'anim.gif' }).structuredContent;
    assert.equal(gifAn.canSplit, false);
    assert.equal(gifAn.isAnimated, true);
    assert.throws(() => invokeTool('ui_split_sheet', { data: gifUrl, rows: 2, cols: 2 }), /Animated GIF/i);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Built dist/studio.html bundles Split Sheet preview modal, edit-drawer trigger, and menu entry cleanly', () => {
  const html = fs.readFileSync(path.resolve('dist', 'studio.html'), 'utf8');
  assert.match(html, /id="splitDrawer"/);
  assert.match(html, /id="splitOverlaySvg"/);
  assert.match(html, /id="btnDrawerSplit"/);
  assert.match(html, /id="btnMenuSplitSheet"/);
  assert.match(html, /ui_analyze_sheet/);
  assert.match(html, /ui_split_sheet/);
});
