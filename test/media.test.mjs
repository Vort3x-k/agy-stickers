import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GifWriter } from 'omggif';
import { PNG } from 'pngjs';
import { buildContactSheet, dHashDistance, decodeImageRGBA, encodeFrameToPng, inspectImage } from '../src/core/media.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEMO_DIR = path.resolve(__dirname, '..', 'assets', 'demo-pack');

function makeAnimatedGif() {
  const buf = Buffer.alloc(1024 * 16);
  const gw = new GifWriter(buf, 16, 16, { loop: 0 });
  const pal = [0xff0000, 0x00ff00, 0x0000ff, 0xffffff];
  for (let f = 0; f < 4; f++) {
    const idx = new Uint8Array(16 * 16).fill(f % 4);
    gw.addFrame(0, 0, 16, 16, idx, { palette: pal, delay: 10 });
  }
  return buf.subarray(0, gw.end());
}

function makeSamplePng(w = 64, h = 64) {
  const png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      png.data[idx] = (x * 4) % 255;
      png.data[idx + 1] = (y * 4) % 255;
      png.data[idx + 2] = 180;
      png.data[idx + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

test('inspectImage decodes PNG & animated GIF and computes 128-bit perceptual dHash', () => {
  const pngBuf = makeSamplePng(128, 128);
  const m1 = inspectImage(pngBuf);
  assert.equal(m1.ext, 'png');
  assert.equal(m1.width, 128);
  assert.equal(m1.height, 128);
  assert.equal(m1.animated, false);
  assert.match(m1.dhash, /^[0-9a-f]{32}:[0-9a-f]{6}$/);
  assert.equal(dHashDistance(m1.dhash, m1.dhash), 0);

  const gifBuf = fs.readFileSync(path.join(DEMO_DIR, 'ice_cheer.gif'));
  const m2 = inspectImage(gifBuf);
  assert.equal(m2.ext, 'gif');
  assert.equal(m2.animated, true);
  assert.equal(m2.width, 192);
  assert.equal(m2.height, 192);
});

function makeStaticPseudoGif() {
  const buf = Buffer.alloc(1024 * 8);
  const gw = new GifWriter(buf, 16, 16, { loop: 0 });
  const pal = [0xff0000, 0x00ff00, 0x0000ff, 0xffffff];
  for (let f = 0; f < 2; f++) {
    const idx = new Uint8Array(16 * 16).fill(1);
    gw.addFrame(0, 0, 16, 16, idx, { palette: pal, delay: 10 });
  }
  return buf.subarray(0, gw.end());
}

test('buildContactSheet stitches static PNGs, expands true motion GIFs into filmstrip, and collapses static pseudo-GIFs', () => {
  const entries = [
    { id: 'stk_1', name: 'party', buffer: fs.readFileSync(path.join(DEMO_DIR, 'ice_cheer.gif')) },
    { id: 'stk_2', name: 'huh', buffer: makeSamplePng(128, 128) },
    { id: 'stk_3', name: 'anim', buffer: makeAnimatedGif() },
    { id: 'stk_4', name: 'pseudo_gif', buffer: makeStaticPseudoGif() },
  ];
  const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, { cellSize: 280, cols: 4 });
  assert.equal(directItems.length, 0);
  assert.equal(sheetItems.length, 4);
  assert.equal(sheetItems[0].hasMotion, true);
  assert.equal(sheetItems[2].hasMotion, true);
  assert.equal(sheetItems[2].displayFrames.length, 3);
  assert.ok(sheetItems[2].heroIndex >= 0 && sheetItems[2].heroIndex < 3);
  assert.equal(sheetItems[3].hasMotion, false);
  assert.equal(sheetItems[3].displayFrames.length, 1);

  const parsed = PNG.sync.read(pngBuffer);
  assert.ok(parsed.width > 900);
  assert.ok(parsed.height > 250);
});

test('buildContactSheet skips solid black intro Frame 0 when picking Hero keyframe and motion strip', () => {
  const buf = Buffer.alloc(1024 * 32);
  const gw = new GifWriter(buf, 24, 24, { loop: 0 });
  const pal = [0x000000, 0xffffff, 0xff0044, 0x00ccff];
  // Frame 0: pure black intro; Frames 1..3: rich visual content
  gw.addFrame(0, 0, 24, 24, new Uint8Array(24 * 24).fill(0), { palette: pal, delay: 8 });
  for (let f = 1; f <= 3; f++) {
    const px = new Uint8Array(24 * 24).fill(1);
    for (let y = 3; y < 21; y++) {
      for (let x = 3; x < 21; x++) px[y * 24 + x] = (x + y + f) % 2 === 0 ? 2 : 3;
    }
    gw.addFrame(0, 0, 24, 24, px, { palette: pal, delay: 12 });
  }
  const gifBuf = buf.subarray(0, gw.end());
  const { sheetItems } = buildContactSheet([{ id: 'black0', name: 'black0', buffer: gifBuf }], { cellSize: 400, cols: 4 });
  assert.equal(sheetItems.length, 1);
  const heroFrame = sheetItems[0].displayFrames[sheetItems[0].heroIndex];
  assert.ok(heroFrame.frameIdx > 0, `Expected non-black Hero frame, got frameIdx=${heroFrame.frameIdx}`);
});

test('buildContactSheet catches brief held punchline spikes in non-smooth long GIFs without picking motion-blur transitions', () => {
  // 24-frame GIF: calm dark bg for frames 0..12 & 18..23, brief held bright climax at frames 14..16
  const buf = Buffer.alloc(1024 * 64);
  const gw = new GifWriter(buf, 24, 20, { loop: 0 });
  const pal = [0x101820, 0x303840, 0xf8fafc, 0xf43f5e];
  for (let f = 0; f < 24; f++) {
    const idx = new Uint8Array(24 * 20).fill(0);
    if (f === 13) {
      // Single-frame abrupt whip transition
      idx.fill(1);
    } else if (f >= 14 && f <= 16) {
      // Brief 3-frame held high-contrast punchline (white face + red shock)
      idx.fill(2);
      for (let y = 5; y < 15; y++) {
        for (let x = 6; x < 18; x++) idx[y * 24 + x] = 3;
      }
    }
    gw.addFrame(0, 0, 24, 20, idx, { palette: pal, delay: 4 });
  }
  const gifBuf = buf.subarray(0, gw.end());
  const { sheetItems } = buildContactSheet([{ id: 'spike', name: 'spike', buffer: gifBuf }], { cellSize: 280, cols: 4 });
  assert.equal(sheetItems.length, 1);
  assert.equal(sheetItems[0].hasMotion, true);
  const pickedIndices = sheetItems[0].displayFrames.map((fr) => fr.frameIdx);
  // Must capture at least one of the crisp held punchline frames (14..16)!
  assert.equal(pickedIndices.some((fi) => fi >= 14 && fi <= 16), true, `Expected punchline frame 14..16, got ${pickedIndices}`);
});

test('buildContactSheet adapts Hero+Strip layout by aspect ratio (side-by-side for square/portrait, top-bottom for landscape)', () => {
  function makeSizedGif(w, h) {
    const buf = Buffer.alloc(1024 * 32);
    const gw = new GifWriter(buf, w, h, { loop: 0 });
    const pal = [0x112233, 0xffcc00, 0x33ccff, 0xffffff];
    for (let f = 0; f < 3; f++) {
      const px = new Uint8Array(w * h).fill(0);
      for (let y = 2; y < h - 2; y++) {
        for (let x = 2; x < w - 2; x++) px[y * w + x] = ((x + y + f) % 3) + 1;
      }
      gw.addFrame(0, 0, w, h, px, { palette: pal, delay: 10 });
    }
    return buf.subarray(0, gw.end());
  }
  const sq = buildContactSheet([{ id: 'sq', name: 'sq', buffer: makeSizedGif(24, 24) }], { cellSize: 400, cols: 1 });
  const wide = buildContactSheet([{ id: 'wide', name: 'wide', buffer: makeSizedGif(48, 24) }], { cellSize: 400, cols: 1 });
  const pngSq = PNG.sync.read(sq.pngBuffer);
  const pngWide = PNG.sync.read(wide.pngBuffer);
  assert.equal(pngSq.width, pngWide.width);
  assert.equal(pngSq.height, pngWide.height);
  // Check gold Hero border (rgb 245,158,11): in side-by-side, Hero spans vertically near bottom-left (x=32, y=380);
  // in landscape top-bottom, bottom-left is the F1 strip border (rgb 148,163,184 or 245,158,11) while right-top (x=380, y=80) is gold ONLY in landscape.
  const pxAt = (p, x, y) => {
    const i = (y * p.width + x) << 2;
    return [p.data[i], p.data[i + 1], p.data[i + 2]];
  };
  const isGold = ([r, g, b]) => r === 245 && g === 158 && b === 11;
  // Check top Hero border at x=294, y=73: in landscape top-bottom, the gold Hero border spans continuously across x=294;
  // in square/portrait side-by-side, x=294 lies inside the dark vertical gap between Left Hero (width ~260) and Right Strip.
  assert.equal(isGold(pxAt(pngWide, 294, 73)), true, 'Landscape GIF should span gold Hero border continuously across top');
  assert.equal(isGold(pxAt(pngSq, 294, 73)), false, 'Square/portrait GIF should have vertical gap separating Left Hero from Right Strip');
});

test('encodeFrameToPng exports crisp native-resolution PNG without upscaling, composites alpha, and caps oversized edges at maxEdge', () => {
  // 1. Native-resolution opaque frame (32x24) -> exact pixels preserved
  const opaqueData = new Uint8Array(32 * 24 * 4);
  for (let i = 0; i < opaqueData.length; i += 4) {
    opaqueData[i] = 220;
    opaqueData[i + 1] = 40;
    opaqueData[i + 2] = 90;
    opaqueData[i + 3] = 255;
  }
  const nativeBuf = encodeFrameToPng({ width: 32, height: 24, data: opaqueData }, { maxEdge: 1024 });
  const nativePng = PNG.sync.read(nativeBuf);
  assert.equal(nativePng.width, 32);
  assert.equal(nativePng.height, 24);
  assert.equal(nativePng.data[0], 220);
  assert.equal(nativePng.data[1], 40);
  assert.equal(nativePng.data[2], 90);

  // 2. Transparent frame composites cleanly over neutral checkerboard (no solid black fill)
  const alphaData = new Uint8Array(16 * 16 * 4); // all transparent (0,0,0,0)
  const alphaPng = PNG.sync.read(encodeFrameToPng({ width: 16, height: 16, data: alphaData }));
  assert.ok(alphaPng.data[0] > 200 && alphaPng.data[1] > 200 && alphaPng.data[2] > 200);

  // 3. Oversized frame (1600x800) downscales proportionally to longest edge = 1024 (1024x512)
  const bigData = new Uint8Array(1600 * 800 * 4);
  bigData.fill(255);
  const cappedPng = PNG.sync.read(encodeFrameToPng({ width: 1600, height: 800, data: bigData }, { maxEdge: 1024 }));
  assert.equal(cappedPng.width, 1024);
  assert.equal(cappedPng.height, 512);

  // 4. Non-divisible oversized frame (1500x1001 -> 1024x683) MUST NOT leave a 1px white/black border on right/bottom edge
  const oddData = new Uint8Array(1500 * 1001 * 4);
  for (let i = 0; i < oddData.length; i += 4) {
    oddData[i] = 200;
    oddData[i + 1] = 100;
    oddData[i + 2] = 50;
    oddData[i + 3] = 255;
  }
  const oddPng = PNG.sync.read(encodeFrameToPng({ width: 1500, height: 1001, data: oddData }, { maxEdge: 1024 }));
  assert.equal(oddPng.width, 1024);
  assert.equal(oddPng.height, 683);
  const rightEdgeIdx = (340 * oddPng.width + (oddPng.width - 1)) << 2;
  const bottomEdgeIdx = ((oddPng.height - 1) * oddPng.width + 512) << 2;
  assert.deepEqual([oddPng.data[rightEdgeIdx], oddPng.data[rightEdgeIdx + 1], oddPng.data[rightEdgeIdx + 2]], [200, 100, 50]);
  assert.deepEqual([oddPng.data[bottomEdgeIdx], oddPng.data[bottomEdgeIdx + 1], oddPng.data[bottomEdgeIdx + 2]], [200, 100, 50]);

  // 5. Semi-transparent blend, oversized buffer view, and invalid dimensions safety
  const semiData = new Uint8Array(8 * 8 * 4);
  for (let i = 0; i < semiData.length; i += 4) {
    semiData[i] = 20; semiData[i + 1] = 20; semiData[i + 2] = 20; semiData[i + 3] = 128;
  }
  const semiPng = PNG.sync.read(encodeFrameToPng({ width: 8, height: 8, data: semiData }));
  assert.ok(semiPng.data[0] > 90 && semiPng.data[0] < 160);
  const paddedBuf = new Uint8Array(8 * 8 * 4 + 64).fill(255);
  assert.ok(encodeFrameToPng({ width: 8, height: 8, data: paddedBuf }) !== null);
  assert.equal(encodeFrameToPng({ width: -4, height: 4, data: paddedBuf }), null);
  assert.equal(encodeFrameToPng({ width: 16, height: 16, data: new Uint8Array(16) }), null);
});

test('decodeImageRGBA blocks PNG IHDR bombs pre-decode, rejects 0-frame GIF, and buildContactSheet salvages frame 0 on corrupt later GIF frames', () => {
  // 1. Minimal synthetic PNG header claiming 50000x50000 (2.5 GP bomb)
  const bomb = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(bomb, 0);
  bomb.writeUInt32BE(13, 8);
  bomb.write('IHDR', 12, 'ascii');
  bomb.writeUInt32BE(50_000, 16);
  bomb.writeUInt32BE(50_000, 20);
  bomb[24] = 8;
  bomb[25] = 6;
  assert.throws(() => decodeImageRGBA(bomb), /safety limit/i);

  // 2. GIF with 0 frames throws cleanly
  const emptyGif = Buffer.from('47494638396102000200800000000000ffffff3b', 'hex');
  assert.throws(() => decodeImageRGBA(emptyGif), /no frames/i);

  // 3. Valid animated GIF truncated mid-way after frame 0 MUST still preserve frame 0 in buildContactSheet
  const full = Buffer.from(makeAnimatedGif());
  const truncated = Buffer.concat([full.subarray(0, Math.floor(full.length * 0.72)), Buffer.from([0x3b])]);
  const res = buildContactSheet([{ id: 'stk_trunc', name: 'trunc', buffer: truncated }]);
  assert.equal(res.sheetItems.length, 1, 'Truncated GIF with intact frame 0 must salvage frame 0');
  assert.ok(Buffer.isBuffer(res.pngBuffer) && res.pngBuffer.length > 0);
  const fullRes = buildContactSheet([{ id: 'stk_ok', name: 'ok', buffer: full }]);
  assert.equal(fullRes.sheetItems.length, 1);
});
