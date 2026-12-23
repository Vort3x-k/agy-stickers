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

test('analyzeStickerSheetBuffer auto-prompts floating/card sticker sheets and demotes full-bleed collages to manualSuggestion', () => {
  const autoCases = [
    ['white 2x2', makeGutterSheet(2, 2), 2, 2, 'gutter'],
    ['white 3x3', makeGutterSheet(3, 3), 3, 3, 'gutter'],
    ['white 4x4', makeGutterSheet(4, 4, { w: 1024, h: 1024 }), 4, 4, 'gutter'],
    ['white 3x4 (2 empty)', makeGutterSheet(3, 4, { w: 1080, h: 810, emptyLast: 2 }), 3, 4, 'gutter'],
    ['transparent 3x3', makeGutterSheet(3, 3, { bg: [0, 0, 0, 0] }), 3, 3, 'gutter'],
    ['dark 3x3', makeGutterSheet(3, 3, { bg: [18, 22, 30, 255] }), 3, 3, 'gutter'],
    ['jpeg82 3x3 padded', makeGutterSheet(3, 3, { margin: 80, gap: 20, asJpeg: true }), 3, 3, 'gutter'],
  ];

  for (const [label, buf, expR, expC, expMethod] of autoCases) {
    const res = analyzeStickerSheetBuffer(buf);
    assert.equal(res.canSplit, true, `${label}: canSplit must be true`);
    assert.equal(res.detected, true, `${label}: detected must be true`);
    assert.equal(res.autoPrompt, true, `${label}: autoPrompt must be true`);
    assert.equal(res.rows, expR, `${label}: rows mismatch`);
    assert.equal(res.cols, expC, `${label}: cols mismatch`);
    assert.equal(res.method, expMethod, `${label}: method mismatch`);
    assert.ok(res.confidence >= 0.72, `${label}: confidence ${res.confidence} below gate`);
  }

  // Full-bleed photo collages MUST NOT auto-prompt (prevents splitting 2x2/3x3 meme comics & alignment charts),
  // but MUST populate `manualSuggestion` for instant 1-click snap when user opens Split Sheet manually!
  const manualCases = [
    ['collage border 2x2', makeFullBleedCollage(2, 2, { borderPx: 4 }), 2, 2],
    ['collage border 3x3', makeFullBleedCollage(3, 3, { borderPx: 3 }), 3, 3],
    ['collage flush 2x2', makeFullBleedCollage(2, 2, { borderPx: 0 }), 2, 2],
  ];
  for (const [label, buf, expR, expC] of manualCases) {
    const res = analyzeStickerSheetBuffer(buf);
    assert.equal(res.canSplit, true, `${label}: canSplit must be true`);
    assert.equal(res.detected, false, `${label}: full-bleed collage must NOT auto-prompt`);
    assert.equal(res.autoPrompt, false, `${label}: autoPrompt must be false`);
    assert.ok(res.manualSuggestion, `${label}: manualSuggestion should be pre-snapped`);
    assert.equal(res.manualSuggestion.rows, expR, `${label}: manual rows mismatch`);
    assert.equal(res.manualSuggestion.cols, expC, `${label}: manual cols mismatch`);
    assert.equal(res.manualSuggestion.method, 'gradient', `${label}: manual method mismatch`);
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

test('Regression: 3x7 rounded-card sheets, clipped-edge rows, 1x4 strips vs comics, text banners & blank tables', () => {
  // 1) Blank 4x4 alignment chart template with black gridlines + sparse header text MUST NOT auto-prompt
  {
    const png = makeCanvas(720, 720, [255, 255, 255, 255]);
    const step = 180;
    for (let k = 1; k < 4; k++) {
      const pos = k * step;
      for (let t = 18; t < 702; t++) {
        for (let b = -1; b <= 1; b++) {
          const pv = (t * 720 + pos + b) << 2;
          const ph = ((pos + b) * 720 + t) << 2;
          png.data[pv] = png.data[pv + 1] = png.data[pv + 2] = 18;
          png.data[ph] = png.data[ph + 1] = png.data[ph + 2] = 18;
        }
      }
    }
    for (const [cx, cy] of [[240, 80], [420, 80], [600, 80], [60, 260], [60, 440], [60, 620]]) {
      for (let y = cy; y < cy + 16; y += 4) {
        for (let x = cx; x < cx + 70; x++) {
          if ((x + y) % 3 !== 0) {
            const p = (y * 720 + x) << 2;
            png.data[p] = png.data[p + 1] = png.data[p + 2] = 28;
          }
        }
      }
    }
    const res = analyzeStickerSheetBuffer(PNG.sync.write(png));
    assert.equal(res.detected, false, 'Blank grid table with sparse text headers must NOT auto-prompt');
  }

  // 2) Drawn dark-frame comic panels (BOTH 3px AND 1px hairline black-bordered 3x3 panels) MUST NOT auto-prompt!
  for (const strokeW of [3, 1]) {
    const png = makeCanvas(760, 760, [255, 255, 255, 255]);
    let seed = 11 + strokeW * 5;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        seed += 9;
        const cx0 = 20 + c * 244;
        const cx1 = cx0 + 228;
        const ry0 = 20 + r * 244;
        const ry1 = ry0 + 228;
        for (let x = cx0; x <= cx1; x++) {
          for (let k = 0; k < strokeW; k++) {
            for (const y of [ry0 + k, ry1 - k]) {
              const p = (y * 760 + x) << 2;
              png.data[p] = png.data[p + 1] = png.data[p + 2] = 16;
            }
          }
        }
        for (let y = ry0; y <= ry1; y++) {
          for (let k = 0; k < strokeW; k++) {
            for (const x of [cx0 + k, cx1 - k]) {
              const p = (y * 760 + x) << 2;
              png.data[p] = png.data[p + 1] = png.data[p + 2] = 16;
            }
          }
        }
        drawDistinctBlob(png, cx0 + 26, ry0 + 26, 176, 176, seed);
      }
    }
    const res = analyzeStickerSheetBuffer(PNG.sync.write(png));
    assert.equal(res.detected, false, `Drawn ${strokeW}px dark-bordered 3x3 comic panels must NOT auto-prompt`);
    assert.ok(res.manualSuggestion, `Framed ${strokeW}px 3x3 comic should still pre-snap in manual Split Sheet`);
    assert.equal(res.manualSuggestion.rows, 3);
    assert.equal(res.manualSuggestion.cols, 3);
  }

  // 2b) Dark-mode flat sheet must preserve subtle dark-brown ahoge/hair details during trimMargins (zero clipping!)
  {
    const darkSheet = makeGutterSheet(3, 3, { w: 900, h: 900, bg: [18, 22, 30, 255], margin: 36, gap: 22 });
    const parsed = PNG.sync.read(darkSheet);
    // Draw a 26px tall dark-brown ahoge (RGB 38,24,18 — L1=34 < 38 coarse threshold, but > 14 tight trim threshold!)
    for (let y = 58; y < 86; y++) {
      for (let x = 162; x < 170; x++) {
        const p = (y * 900 + x) << 2;
        parsed.data[p] = 38;
        parsed.data[p + 1] = 24;
        parsed.data[p + 2] = 18;
        parsed.data[p + 3] = 255;
      }
    }
    const buf = PNG.sync.write(parsed);
    const det = analyzeStickerSheetBuffer(buf);
    assert.equal(det.detected, true);
    const sliced = splitStickerSheetBuffer(buf, { rows: det.rows, cols: det.cols, colCuts: det.colCuts, rowCuts: det.rowCuts, trimMargins: true });
    const tile0 = PNG.sync.read(sliced.cells[0].buffer);
    let hasDarkBrownAhoge = false;
    for (let y = 0; y < Math.min(28, tile0.height); y++) {
      for (let x = 0; x < tile0.width; x++) {
        const p = (y * tile0.width + x) << 2;
        if (tile0.data[p] === 38 && tile0.data[p + 1] === 24 && tile0.data[p + 2] === 18) hasDarkBrownAhoge = true;
      }
    }
    assert.equal(hasDarkBrownAhoge, true, 'Dark-mode trimMargins must preserve dark-brown ahoge hair pixels');
  }

  // 2c) Malformed trailing NaN in custom colCuts safely falls back without throwing
  {
    const sheet = makeGutterSheet(2, 2, { w: 480, h: 480 });
    const res = splitStickerSheetBuffer(sheet, { rows: 2, cols: 2, colCuts: [0, 240, Number.NaN], rowCuts: [0, 240, 480] });
    assert.equal(res.cells.length, 4);
  }

  // 3) 3x7 rounded white UI cards on soft gradient blue canvas (Bilibili/WeChat pack screenshot) MUST auto-prompt 3x7!
  {
    const W = 1800;
    const H = 780;
    const png = makeCanvas(W, H, [224, 234, 251, 255]);
    // Add gentle horizontal webpage blue gradient
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const p = (y * W + x) << 2;
        const g = Math.round(Math.sin((x / W) * Math.PI) * 10);
        png.data[p] = Math.min(255, 221 + g);
        png.data[p + 1] = Math.min(255, 231 + g);
        png.data[p + 2] = Math.min(255, 249 + Math.round(g * 0.5));
        png.data[p + 3] = 255;
      }
    }
    const padX = 24;
    const padY = 24;
    const gap = 26;
    const cw = Math.floor((W - padX * 2 - gap * 6) / 7);
    const ch = Math.floor((H - padY * 2 - gap * 2) / 3);
    let idx = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 7; c++) {
        idx++;
        const x0 = padX + c * (cw + gap);
        const y0 = padY + r * (ch + gap);
        for (let y = y0; y < y0 + ch; y++) {
          for (let x = x0; x < x0 + cw; x++) {
            const p = (y * W + x) << 2;
            png.data[p] = png.data[p + 1] = png.data[p + 2] = 255;
          }
        }
        drawDistinctBlob(png, x0 + 22, y0 + 22, cw - 44, ch - 44, idx * 11);
      }
    }
    const res = analyzeStickerSheetBuffer(jpeg.encode({ data: png.data, width: W, height: H }, 85).data);
    assert.equal(res.detected, true, '3x7 rounded white-card sheet on soft blue gradient must auto-prompt');
    assert.equal(res.rows, 3);
    assert.equal(res.cols, 7);
  }

  // 4) Sloppy webpage screenshot with bottom partial cropped row (2 full rows + 45% of 3rd row x 4 cols) strips clipped row -> 2x4!
  {
    const png = makeCanvas(760, 440, [255, 255, 255, 255]);
    let idx = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        idx++;
        drawDistinctBlob(png, 22 + c * 184, 18 + r * 176, 150, 144, idx * 13);
      }
    }
    const res = analyzeStickerSheetBuffer(PNG.sync.write(png));
    assert.equal(res.detected, true, 'Sheet with bottom half-cropped row should strip partial row and auto-prompt 2x4');
    assert.equal(res.rows, 2);
    assert.equal(res.cols, 4);
  }

  // 5) Horizontal 1x4 sticker strip auto-prompts 1x4, while monochrome 4-glyph horizontal text banner MUST NOT split!
  {
    const strip = makeCanvas(740, 184, [255, 255, 255, 255]);
    for (let c = 0; c < 4; c++) {
      drawDistinctBlob(strip, 24 + c * 178, 28, 134, 128, (c + 1) * 19);
    }
    const sRes = analyzeStickerSheetBuffer(PNG.sync.write(strip));
    assert.equal(sRes.detected, true, 'Horizontal 1x4 sticker strip should auto-prompt');
    assert.equal(sRes.rows, 1);
    assert.equal(sRes.cols, 4);
    assert.equal(sRes.method, 'gutter_strip');

    // Solid red monochrome 4-block "glyph" banner (simulates 4-character Chinese text banner like "真 有 你 的")
    const banner = makeCanvas(740, 184, [255, 255, 255, 255]);
    for (let c = 0; c < 4; c++) {
      const bx = 40 + c * 172;
      for (let y = 44; y < 140; y++) {
        for (let x = bx; x < bx + 96; x++) {
          const stroke = Math.abs(y - 92) < 9 || Math.abs(x - (bx + 48)) < 9 || (c % 2 === 0 && Math.abs(y - 56) < 8);
          if (stroke) {
            const p = (y * 740 + x) << 2;
            banner.data[p] = 217;
            banner.data[p + 1] = 45;
            banner.data[p + 2] = 32;
            banner.data[p + 3] = 255;
          }
        }
      }
    }
    const bRes = analyzeStickerSheetBuffer(PNG.sync.write(banner));
    assert.equal(bRes.detected, false, 'Monochrome 4-char horizontal text banner must NOT false-split');
  }

  // 6) Sheet with a narrow top spanning title banner strips banner and detects the 3x3 body cleanly
  {
    const png = makeCanvas(760, 840, [255, 255, 255, 255]);
    for (let y = 20; y < 50; y++) {
      for (let x = 120; x < 640; x++) {
        if ((x + y) % 2 === 0) {
          const p = (y * 760 + x) << 2;
          png.data[p] = png.data[p + 1] = png.data[p + 2] = 30;
        }
      }
    }
    let idx = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        idx++;
        drawDistinctBlob(png, 34 + c * 238, 94 + r * 242, 212, 212, idx * 13);
      }
    }
    const res = analyzeStickerSheetBuffer(PNG.sync.write(png));
    assert.equal(res.detected, true, 'Sheet with narrow spanning top title banner should still detect 3x3');
    assert.equal(res.rows, 3);
    assert.equal(res.cols, 3);
  }

  // 7) Transparent 2x2 hollow window icon MUST NOT false-split
  {
    const png = makeCanvas(600, 600, [0, 0, 0, 0]);
    for (let y = 90; y < 510; y++) {
      for (let x = 90; x < 510; x++) {
        const onOuter = x < 120 || x >= 480 || y < 120 || y >= 480;
        const onCross = Math.abs(x - 300) < 12 || Math.abs(y - 300) < 12;
        if (onOuter || onCross) {
          const p = (y * 600 + x) << 2;
          png.data[p] = 155;
          png.data[p + 1] = 102;
          png.data[p + 2] = 54;
          png.data[p + 3] = 255;
        }
      }
    }
    const res = analyzeStickerSheetBuffer(PNG.sync.write(png));
    assert.equal(res.detected, false, 'Hollow transparent 2x2 window graphic must NOT false-split');
  }
});

test('Built dist/studio.html bundles Split Sheet batch checklist, preview modal, edit-drawer trigger, and menu entry cleanly', () => {
  const html = fs.readFileSync(path.resolve('dist', 'studio.html'), 'utf8');
  assert.match(html, /id="splitDrawer"/);
  assert.match(html, /id="splitBatchView"/);
  assert.match(html, /id="splitBatchSections"/);
  assert.match(html, /id="btnSplitBatchHigh"/);
  assert.match(html, /id="splitSingleView"/);
  assert.match(html, /id="splitOverlaySvg"/);
  assert.match(html, /id="btnDrawerSplit"/);
  assert.match(html, /id="btnMenuSplitSheet"/);
  assert.match(html, /ui_analyze_sheet/);
  assert.match(html, /ui_split_sheet/);
  assert.match(html, /id="ctxCard"/);
  assert.doesNotMatch(html, /id="clickModeGroup"/);
  assert.doesNotMatch(html, /id="btnSelectMode"/);
});

test('Manual cuts stay strictly clamped in-bounds, tiny height strips stay safe, and trim preserves thin ahoge tips on solid bg', () => {
  // 1. 64x64 with 10x10 and 18% margin clamps cleanly and stays strictly ascending
  const smallPng = makeCanvas(64, 64, [255, 255, 255, 255]);
  const smallFrame = { width: 64, height: 64, data: smallPng.data };
  const cuts = computeManualGridCuts(smallFrame, 10, 10, { marginPct: 18, snapToGutters: true });
  assert.ok(cuts.colCuts[0] >= 0 && cuts.colCuts[cuts.colCuts.length - 1] <= 64);
  assert.ok(cuts.rowCuts[0] >= 0 && cuts.rowCuts[cuts.rowCuts.length - 1] <= 64);
  for (let i = 1; i < cuts.colCuts.length; i++) assert.ok(cuts.colCuts[i] > cuts.colCuts[i - 1]);
  for (let i = 1; i < cuts.rowCuts.length; i++) assert.ok(cuts.rowCuts[i] > cuts.rowCuts[i - 1]);

  // 2. Reject splitting 64x64 into 10x10 (< 8px per cell)
  assert.throws(() => splitStickerSheetBuffer(PNG.sync.write(smallPng), { rows: 10, cols: 10 }), /too small/i);

  // 3. 200x1 tiny strip does not crash analyzeBackground with negative indices
  const strip = makeCanvas(200, 1, [255, 255, 255, 255]);
  const stripRes = analyzeStickerSheetBuffer(PNG.sync.write(strip));
  assert.equal(stripRes.detected, false);

  // 4. Thin 6px dark ahoge hugging y=0..3 inside a 200px wide white-bg cell is NOT shaved off by uniform-line stripping
  const sheet = makeCanvas(400, 200, [255, 255, 255, 255]);
  // Left cell body (y=4..160) + thin ahoge tip (x=97..103, y=0..4, width 3% of cell)
  for (let y = 0; y < 4; y++) {
    for (let x = 97; x < 103; x++) {
      const p = (y * 400 + x) << 2;
      sheet.data[p] = 20; sheet.data[p + 1] = 20; sheet.data[p + 2] = 20; sheet.data[p + 3] = 255;
    }
  }
  for (let y = 4; y < 160; y++) {
    for (let x = 40; x < 160; x++) {
      const p = (y * 400 + x) << 2;
      sheet.data[p] = 240; sheet.data[p + 1] = 180; sheet.data[p + 2] = 120; sheet.data[p + 3] = 255;
    }
  }
  for (let y = 20; y < 160; y++) {
    for (let x = 240; x < 360; x++) {
      const p = (y * 400 + x) << 2;
      sheet.data[p] = 120; sheet.data[p + 1] = 180; sheet.data[p + 2] = 240; sheet.data[p + 3] = 255;
    }
  }
  const sliced = splitStickerSheetBuffer(PNG.sync.write(sheet), { rows: 1, cols: 2, colCuts: [0, 200, 400], rowCuts: [0, 200], trimMargins: true, skipEmpty: true });
  assert.equal(sliced.cells.length, 2);
  const leftTile = PNG.sync.read(sliced.cells[0].buffer);
  let darkTopCount = 0;
  for (let x = 0; x < leftTile.width; x++) {
    const p = x << 2;
    if (leftTile.data[p] < 60 && leftTile.data[p + 1] < 60 && leftTile.data[p + 2] < 60) darkTopCount++;
  }
  assert.ok(darkTopCount >= 4, `Expected ahoge tip preserved on row 0, got ${darkTopCount} dark pixels`);
});

test('Dark-mode low-res 320px 4x5 sticker drawers (with clipped half-rows & pure black square tiles) auto-detect while small 4-char text stays rejected', () => {
  function drawTile(png, x0, y0, size, seed, fullSquare = false) {
    const w = png.width;
    const h = png.height;
    const r0 = (seed * 67 + 90) % 210 + 40;
    const g0 = (seed * 113 + 60) % 210 + 40;
    const b0 = (seed * 151 + 120) % 210 + 40;
    const cx = x0 + size / 2;
    const cy = y0 + size / 2;
    const rad = size * 0.44;
    for (let y = Math.max(0, y0); y < Math.min(h, y0 + size); y++) {
      for (let x = Math.max(0, x0); x < Math.min(w, x0 + size); x++) {
        const dx = x - cx;
        const dy = y - cy;
        if (!fullSquare && dx * dx + dy * dy > rad * rad) continue;
        const p = (y * w + x) << 2;
        const stripe = ((x + y + seed * 5) % 9) < 3 ? 28 : 0;
        const eye = Math.abs(dy + size * 0.1) < 4 && (Math.abs(dx - size * 0.16) < 4 || Math.abs(dx + size * 0.16) < 4);
        png.data[p] = eye ? 20 : Math.min(255, r0 + stripe);
        png.data[p + 1] = eye ? 20 : Math.min(255, g0 + ((x - x0) % 7) * 5);
        png.data[p + 2] = eye ? 20 : Math.min(255, b0 + ((y - y0) % 7) * 5);
        png.data[p + 3] = 255;
      }
    }
  }

  // 1. 320x254 dark WeChat drawer (#1f1f1f), 4x5 stickers (~52px tiles + 10px dark gutters)
  const drawer1 = makeCanvas(320, 254, [31, 31, 31, 255]);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      drawTile(drawer1, 6 + c * 62, 6 + r * 62, 52, r * 5 + c + 1, (r + c) % 2 === 0);
    }
  }
  const d1 = analyzeStickerSheetBuffer(PNG.sync.write(drawer1));
  assert.equal(d1.detected, true, `Expected 320x254 dark drawer detected, got ${JSON.stringify(d1)}`);
  assert.equal(d1.rows, 4);
  assert.equal(d1.cols, 5);

  // 2. 320x297 dark drawer with clipped bottom half-row (4 full rows + 35px clipped 5th row)
  const drawer2 = makeCanvas(320, 297, [31, 31, 31, 255]);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      drawTile(drawer2, 6 + c * 62, 14 + r * 62, 52, r * 5 + c + 11, (r + c) % 2 === 1);
    }
  }
  const d2 = analyzeStickerSheetBuffer(PNG.sync.write(drawer2));
  assert.equal(d2.detected, true, `Expected 320x297 bottom-clipped dark drawer detected, got ${JSON.stringify(d2)}`);
  assert.equal(d2.rows, 4);
  assert.equal(d2.cols, 5);
  assert.ok(d2.rowCuts[4] <= 264, `Bottom clipped half-row should be trimmed (rowCuts[4]=${d2.rowCuts[4]})`);

  // 3. 320x306 pure black (#000000) full-square 4x5 drawer with clipped top half-row + 2 empty trailing slots
  const drawer3 = makeCanvas(320, 306, [0, 0, 0, 255]);
  for (let c = 0; c < 5; c++) drawTile(drawer3, 6 + c * 62, -16, 52, c + 50, true); // clipped top half-row (y=0..36)
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      if (r === 3 && c >= 3) continue; // 2 empty dark slots on last row
      drawTile(drawer3, 6 + c * 62, 48 + r * 63, 52, r * 5 + c + 60, true);
    }
  }
  const buf3 = PNG.sync.write(drawer3);
  const d3 = analyzeStickerSheetBuffer(buf3);
  assert.equal(d3.detected, true, `Expected 320x306 pure-black full-square drawer detected, got ${JSON.stringify(d3)}`);
  assert.equal(d3.rows, 4);
  assert.equal(d3.cols, 5);
  assert.ok(d3.rowCuts[0] >= 36, `Top clipped half-row should be trimmed (rowCuts[0]=${d3.rowCuts[0]})`);

  // Slicing with excludedCells skips user-excluded cells cleanly and reports skippedExcluded
  const sliced3 = splitStickerSheetBuffer(buf3, {
    rows: d3.rows,
    cols: d3.cols,
    colCuts: d3.colCuts,
    rowCuts: d3.rowCuts,
    trimMargins: true,
    skipEmpty: true,
    excludedCells: ['0,0', [0, 1]],
  });
  assert.equal(sliced3.skippedExcluded, 2);
  assert.equal(sliced3.skippedEmpty, 2);
  assert.equal(sliced3.cells.length, 16);

  // 4. Small 200x200 4-character monochrome text block MUST stay rejected (zero false positive!)
  const text200 = makeCanvas(200, 200, [255, 255, 255, 255]);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const bx = 24 + c * 92;
      const by = 24 + r * 92;
      // Draw blocky black Chinese-character-like strokes (identical monochrome strokes)
      for (let y = by; y < by + 60; y++) {
        for (let x = bx; x < bx + 60; x++) {
          const stroke = (y - by < 8) || (y - by > 52) || (x - bx < 8) || (x - bx > 52) || Math.abs(x - bx - 30) < 4;
          if (!stroke) continue;
          const p = (y * 200 + x) << 2;
          text200.data[p] = 15; text200.data[p + 1] = 15; text200.data[p + 2] = 15; text200.data[p + 3] = 255;
        }
      }
    }
  }
  const tRes = analyzeStickerSheetBuffer(PNG.sync.write(text200));
  assert.equal(tRes.detected, false, '200x200 4-char monochrome text meme must NOT auto-prompt');
});

test('Studio v1.3 UX upgrades: ui_split_sheet excludedCells, sortBy pref & monotonic createdAt, and Studio UI entrypoints', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-ux-v2-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    // Default sortBy is 'newest' and persists cleanly via ui_save_prefs
    assert.equal(store.getPrefs().sortBy, 'newest');
    const saved = invokeTool('ui_save_prefs', { sortBy: 'popular' }).structuredContent;
    assert.equal(saved.prefs.sortBy, 'popular');
    assert.equal(store.getPrefs({ fresh: true }).sortBy, 'popular');
    // Invalid sortBy falls back safely to 'newest'
    const fallback = invokeTool('ui_save_prefs', { sortBy: 'bogus_sort' }).structuredContent;
    assert.equal(fallback.prefs.sortBy, 'newest');

    // Batch insert assigns strictly monotonic createdAt exposed via toPublicDetail / ui_list
    const sheet = makeCanvas(200, 200, [255, 255, 255, 255]);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const rx = 20 + c * 100;
        const ry = 20 + r * 100;
        for (let y = ry; y < ry + 60; y++) {
          for (let x = rx; x < rx + 60; x++) {
            const p = (y * 200 + x) << 2;
            sheet.data[p] = (r * 90 + 50) & 255;
            sheet.data[p + 1] = (c * 100 + 80) & 255;
            sheet.data[p + 2] = ((r + c) * 60 + 100) & 255;
            sheet.data[p + 3] = 255;
          }
        }
      }
    }
    const splitRes = invokeTool('ui_split_sheet', {
      data: `data:image/png;base64,${PNG.sync.write(sheet).toString('base64')}`,
      filename: 'test_grid.png',
      rows: 2,
      cols: 2,
      colCuts: [0, 100, 200],
      rowCuts: [0, 100, 200],
      excludedCells: ['1,1'],
    }).structuredContent;
    assert.equal(splitRes.added, 3);
    assert.equal(splitRes.skippedExcluded, 1);

    const listRes = invokeTool('ui_list').structuredContent;
    assert.equal(listRes.stickers.length, 3);
    const ts = listRes.stickers.map((s) => Date.parse(s.createdAt));
    assert.ok(ts[0] < ts[1] && ts[1] < ts[2], `Expected strictly ascending batch createdAt timestamps, got ${JSON.stringify(ts)}`);

    // Built Studio HTML contains all prominent entrypoints, marquee box, sort selector, and interactive split overlay hooks
    const htmlSrc = fs.readFileSync(path.resolve('src', 'ui', 'index.html'), 'utf8');
    assert.match(htmlSrc, /id="btnQuickSplit"/);
    assert.match(htmlSrc, /id="btnBulkSplit"/);
    assert.match(htmlSrc, /id="sortSelect"/);
    assert.match(htmlSrc, /id="marqueeBox"/);
    assert.match(htmlSrc, /id="btnSplitResetCustom"/);
    const mainSrc = fs.readFileSync(path.resolve('src', 'ui', 'main.js'), 'utf8');
    assert.match(mainSrc, /isExternalFileDrag/);
    assert.match(mainSrc, /startedOnEmptySpace/);
    assert.match(mainSrc, /dragstart/);
    const cssSrc = fs.readFileSync(path.resolve('src', 'ui', 'styles.css'), 'utf8');
    assert.match(cssSrc, /-webkit-user-drag:\s*none/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
