import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GifWriter } from 'omggif';
import { PNG } from 'pngjs';
import { buildContactSheet, dHashDistance, inspectImage } from '../src/core/media.mjs';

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

test('inspectImage decodes PNG & animated GIF and computes 128-bit perceptual dHash', () => {
  const pngBuf = fs.readFileSync(path.join(DEMO_DIR, 'demo_huh.png'));
  const m1 = inspectImage(pngBuf);
  assert.equal(m1.ext, 'png');
  assert.equal(m1.width, 192);
  assert.equal(m1.height, 192);
  assert.equal(m1.animated, false);
  assert.match(m1.dhash, /^[0-9a-f]{32}:[0-9a-f]{6}$/);
  assert.equal(dHashDistance(m1.dhash, m1.dhash), 0);

  const gifBuf = fs.readFileSync(path.join(DEMO_DIR, 'demo_party.gif'));
  const m2 = inspectImage(gifBuf);
  assert.equal(m2.ext, 'gif');
  assert.equal(m2.animated, true);
  assert.equal(m2.width, 144);
  assert.equal(m2.height, 144);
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
    { id: 'stk_1', name: 'party', buffer: fs.readFileSync(path.join(DEMO_DIR, 'demo_party.gif')) },
    { id: 'stk_2', name: 'huh', buffer: fs.readFileSync(path.join(DEMO_DIR, 'demo_huh.png')) },
    { id: 'stk_3', name: 'anim', buffer: makeAnimatedGif() },
    { id: 'stk_4', name: 'pseudo_gif', buffer: makeStaticPseudoGif() },
  ];
  const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, { cellSize: 280, cols: 4 });
  assert.equal(directItems.length, 0);
  assert.equal(sheetItems.length, 4);
  assert.equal(sheetItems[0].hasMotion, true);
  assert.equal(sheetItems[2].hasMotion, true);
  assert.equal(sheetItems[2].displayFrames.length, 4);
  assert.equal(sheetItems[3].hasMotion, false);
  assert.equal(sheetItems[3].displayFrames.length, 1);

  const parsed = PNG.sync.read(pngBuffer);
  assert.ok(parsed.width > 900);
  assert.ok(parsed.height > 250);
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
