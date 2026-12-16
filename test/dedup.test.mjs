import test from 'node:test';
import assert from 'node:assert/strict';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { GifWriter } from 'omggif';
import { inspectImage } from '../src/core/media.mjs';
import { DedupIndex, verifyDuplicateFingerprints } from '../src/core/dedup.mjs';

function makeCanvas(w, h, drawFn) {
  const png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [r, g, b, a = 255] = drawFn(x, y, w, h);
      const idx = (y * w + x) * 4;
      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = a;
    }
  }
  return png;
}

function drawCharacter(x, y, w, h, { bodyRgb = [250, 212, 58], captionVariant = 0, badge = false, shiftX = 0, shiftY = 0 } = {}) {
  const nx = (x - shiftX) / w;
  const ny = (y - shiftY) / h;
  // Soft warm background
  let col = [245, 245, 248, 255];
  const dx = nx - 0.5;
  const dy = ny - 0.44;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.32) {
    col = [...bodyRgb, 255];
    if (dist > 0.29) col = [40, 35, 35, 255];
  }
  // Eyes
  if (Math.hypot(nx - 0.39, ny - 0.39) < 0.04 || Math.hypot(nx - 0.61, ny - 0.39) < 0.04) {
    col = [25, 25, 30, 255];
  }
  // Mouth
  if (ny > 0.51 && ny < 0.56 && Math.abs(nx - 0.5) < 0.12) {
    col = [180, 45, 45, 255];
  }
  // Optional corner badge (e.g. red question mark / emotion sticker)
  if (badge && nx > 0.72 && nx < 0.94 && ny > 0.06 && ny < 0.34) {
    col = [228, 36, 48, 255];
  }
  // Bottom caption band (simulating different sticker text on the same template!)
  if (ny > 0.80 && ny < 0.95) {
    if (captionVariant === 1 && nx > 0.14 && nx < 0.46) col = [22, 22, 26, 255];
    if (captionVariant === 2 && nx > 0.54 && nx < 0.86) col = [22, 22, 26, 255];
  }
  return col;
}

function makeAnimatedGif(w, h, frameColors) {
  const out = Buffer.alloc(w * h * frameColors.length * 4 + 2048);
  const palette = [0xf5f5f8, 0xfad43a, 0x282323, 0xe42430, 0x3b82f6, 0x10b981, 0x000000, 0xffffff];
  const writer = new GifWriter(out, w, h, { loop: 0, palette });
  for (const bodyIdx of frameColors) {
    const pixels = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const d = Math.hypot(x / w - 0.5, y / h - 0.5);
        pixels[y * w + x] = d < 0.32 ? bodyIdx : 0;
      }
    }
    writer.addFrame(0, 0, w, h, pixels, { delay: 10 });
  }
  return out.subarray(0, writer.end());
}

test('Pixel cross-verification dedup: catches resized/JPEG/1px-shifted true duplicates', () => {
  const origPng = makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h));
  const origBuf = PNG.sync.write(origPng);

  // 1. Resized + JPEG Q=72 re-compressed duplicate
  const smallPng = makeCanvas(80, 80, (x, y, w, h) => drawCharacter(x, y, w, h));
  const jpegBuf = Buffer.from(
    jpeg.encode({ width: smallPng.width, height: smallPng.height, data: smallPng.data }, 72).data,
  );

  // 2. 1px shifted duplicate
  const shiftedBuf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { shiftX: 1, shiftY: 1 })),
  );

  const fpOrig = inspectImage(origBuf).fingerprint;
  const fpJpeg = inspectImage(jpegBuf).fingerprint;
  const fpShifted = inspectImage(shiftedBuf).fingerprint;

  const v1 = verifyDuplicateFingerprints(fpOrig, fpJpeg);
  assert.equal(v1.duplicate, true, `Resized JPEG duplicate should match, got: ${JSON.stringify(v1)}`);

  const v2 = verifyDuplicateFingerprints(fpOrig, fpShifted);
  assert.equal(v2.duplicate, true, `1px-shifted duplicate should match, got: ${JSON.stringify(v2)}`);
});

test('Pixel cross-verification dedup: NEVER merges same-series recolor, different text, corner badge, or different GIF motion', () => {
  const baseBuf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { bodyRgb: [250, 212, 58] })),
  );
  // Same silhouette & identical brightness/structure, ONLY color changed (yellow -> sky blue!)
  const recolorBuf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { bodyRgb: [108, 198, 250] })),
  );
  // Same template, different bottom caption text ("好" on left vs "滚" on right)
  const cap1Buf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { captionVariant: 1 })),
  );
  const cap2Buf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { captionVariant: 2 })),
  );
  // Same character, added a small red corner badge (only ~6% of image pixels!)
  const badgeBuf = PNG.sync.write(
    makeCanvas(128, 128, (x, y, w, h) => drawCharacter(x, y, w, h, { badge: true })),
  );

  const fpBase = inspectImage(baseBuf).fingerprint;
  const fpRecolor = inspectImage(recolorBuf).fingerprint;
  const fpCap1 = inspectImage(cap1Buf).fingerprint;
  const fpCap2 = inspectImage(cap2Buf).fingerprint;
  const fpBadge = inspectImage(badgeBuf).fingerprint;

  const rRecolor = verifyDuplicateFingerprints(fpBase, fpRecolor);
  assert.equal(rRecolor.duplicate, false, `Recolor variant MUST be preserved! Got: ${JSON.stringify(rRecolor)}`);

  const rCaption = verifyDuplicateFingerprints(fpCap1, fpCap2);
  assert.equal(rCaption.duplicate, false, `Different-caption template MUST be preserved! Got: ${JSON.stringify(rCaption)}`);

  const rBadge = verifyDuplicateFingerprints(fpBase, fpBadge);
  assert.equal(rBadge.duplicate, false, `Local badge edit MUST be preserved! Got: ${JSON.stringify(rBadge)}`);

  // Animated GIF series: IDENTICAL frame 0, different middle/end motion frames!
  const gifA = makeAnimatedGif(64, 64, [1, 3, 1, 3]);
  const gifB = makeAnimatedGif(64, 64, [1, 4, 5, 4]);
  const fpGifA = inspectImage(gifA).fingerprint;
  const fpGifB = inspectImage(gifB).fingerprint;
  const rGif = verifyDuplicateFingerprints(fpGifA, fpGifB);
  assert.equal(rGif.duplicate, false, `Different-motion GIFs with same frame 0 MUST be preserved! Got: ${JSON.stringify(rGif)}`);

  // Static PNG vs animated GIF
  const rStaticVsGif = verifyDuplicateFingerprints(fpBase, fpGifA);
  assert.equal(rStaticVsGif.duplicate, false);

  // DedupIndex keeps all 6 distinct variants
  const idx = new DedupIndex();
  for (const fp of [fpBase, fpRecolor, fpCap1, fpCap2, fpBadge, fpGifA, fpGifB]) {
    assert.equal(idx.findDuplicate(fp).duplicate, false);
    idx.add(fp);
  }
  assert.equal(idx.entries.length, 7);
});
