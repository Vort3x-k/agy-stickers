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
  assert.equal(sheetItems[2].displayFrames.length, 3);
  assert.equal(sheetItems[3].hasMotion, false);
  assert.equal(sheetItems[3].displayFrames.length, 1);

  const parsed = PNG.sync.read(pngBuffer);
  assert.ok(parsed.width > 900);
  assert.ok(parsed.height > 250);
});
