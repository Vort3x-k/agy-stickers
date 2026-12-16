import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { GifReader } from 'omggif';
import { detectImageFormat } from './store.mjs';
import {
  compareGridPair,
  computeAreaGrid16,
  encodeGridBase64,
  fastDHashDistance,
  parseDHashWords,
  sampleAreaRGB,
} from './dedup.mjs';

// Crisp 5x7 bitmap font for contact-sheet cell numbers (#0-9, G, I, F, >)
const FONT_5X7 = {
  '#': ['01010', '01010', '11111', '01010', '11111', '01010', '01010'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  'G': ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  'I': ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  'F': ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  '>': ['10000', '01000', '00100', '00010', '00100', '01000', '10000'],
};

function parseWebpHeader(buf) {
  let width = 0;
  let height = 0;
  let animated = false;
  if (buf.length < 30) return { width, height, animated };
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X' && buf.length >= 30) {
    const flags = buf[20];
    animated = Boolean(flags & 0x02);
    width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
  } else if (chunk === 'VP8 ' && buf.length >= 30) {
    width = buf.readUInt16LE(26) & 0x3fff;
    height = buf.readUInt16LE(28) & 0x3fff;
  } else if (chunk === 'VP8L' && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    width = (bits & 0x3fff) + 1;
    height = ((bits >> 14) & 0x3fff) + 1;
  }
  return { width, height, animated };
}

function decodeGifFrames(buf, maxSamples = 3) {
  const reader = new GifReader(new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength));
  const width = reader.width;
  const height = reader.height;
  const count = reader.numFrames();
  let durationMs = 0;
  for (let i = 0; i < count; i++) {
    const d = reader.frameInfo(i)?.delay || 0;
    durationMs += (d > 0 ? d : 6) * 10;
  }

  // For contact sheets (maxSamples > 1), sample up to 6 candidate timestamps across the cycle
  // so buildContactSheet can pick the 3 maximally distinct motion phases (never repeating frame 0!).
  let sampleIndices;
  if (maxSamples <= 1 || count <= 1) sampleIndices = [0];
  else if (count <= maxSamples) sampleIndices = Array.from({ length: count }, (_, i) => i);
  else {
    const probes = Math.min(count, maxSamples >= 3 ? 6 : maxSamples);
    const set = new Set();
    for (let k = 0; k < probes; k++) {
      set.add(Math.floor((k * count) / probes));
    }
    sampleIndices = Array.from(set).sort((a, b) => a - b);
  }

  const maxTarget = Math.max(...sampleIndices);
  const canvas = new Uint8Array(width * height * 4);
  const canvas32 = new Uint32Array(canvas.buffer);
  const prevCanvas = new Uint8Array(width * height * 4);
  const frameBuf = new Uint8Array(width * height * 4);
  const frame32 = new Uint32Array(frameBuf.buffer);
  const sampleSet = new Set(sampleIndices);
  const samples = [];

  for (let i = 0; i <= maxTarget; i++) {
    const info = reader.frameInfo(i);
    if (info.disposal === 3) {
      prevCanvas.set(canvas);
    }
    const x0 = info.x;
    const y0 = info.y;
    const fw = info.width;
    const fh = info.height;
    const xEnd = Math.min(width, x0 + fw);
    const yEnd = Math.min(height, y0 + fh);

    // Clear only dirty sub-rect in frameBuf instead of full-frame fill when smaller
    if (fw === width && fh === height) {
      frame32.fill(0);
    } else {
      for (let y = y0; y < yEnd; y++) {
        frame32.fill(0, y * width + x0, y * width + xEnd);
      }
    }

    reader.decodeAndBlitFrameRGBA(i, frameBuf);
    // Composite non-transparent pixels onto running canvas using 32-bit word copy
    for (let y = y0; y < yEnd; y++) {
      const row = y * width;
      for (let x = x0; x < xEnd; x++) {
        const p = row + x;
        if (frameBuf[(p << 2) + 3] > 0) {
          canvas32[p] = frame32[p];
        }
      }
    }
    if (sampleSet.has(i)) {
      samples.push({ width, height, data: new Uint8Array(canvas) });
    }
    if (info.disposal === 2) {
      for (let y = y0; y < yEnd; y++) {
        canvas32.fill(0, y * width + x0, y * width + xEnd);
      }
    } else if (info.disposal === 3) {
      canvas.set(prevCanvas);
    }
  }

  return { width, height, animated: count > 1, frameCount: count, durationMs, samples };
}

export function decodeImageRGBA(buf, { maxGifSamples = 3 } = {}) {
  const ext = detectImageFormat(buf);
  if (!ext) {
    throw new Error('不支持的图片格式');
  }
  if (ext === 'png') {
    const parsed = PNG.sync.read(buf);
    return {
      ext,
      width: parsed.width,
      height: parsed.height,
      animated: false,
      samples: [{ width: parsed.width, height: parsed.height, data: parsed.data }],
    };
  }
  if (ext === 'jpg') {
    const parsed = jpeg.decode(buf, { useTArray: true, formatAsRGBA: true });
    return {
      ext,
      width: parsed.width,
      height: parsed.height,
      animated: false,
      samples: [{ width: parsed.width, height: parsed.height, data: parsed.data }],
    };
  }
  if (ext === 'gif') {
    const parsed = decodeGifFrames(buf, maxGifSamples);
    return { ext, ...parsed };
  }
  if (ext === 'webp') {
    const hdr = parseWebpHeader(buf);
    return { ext, ...hdr, samples: [] };
  }
  throw new Error(`未知格式: ${ext}`);
}

export function computeDHash(frame) {
  const rgb = sampleAreaRGB(frame, 9, 9);
  if (!rgb) return null;
  const cols = 9;
  const gray = new Float64Array(81);
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  for (let i = 0; i < 81; i++) {
    const r = rgb[i * 3];
    const g = rgb[i * 3 + 1];
    const b = rgb[i * 3 + 2];
    sumR += r;
    sumG += g;
    sumB += b;
    gray[i] = 0.299 * r + 0.587 * g + 0.114 * b;
  }

  let hHi = 0;
  let hLo = 0;
  let vHi = 0;
  let vLo = 0;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const pos = y * 8 + x;
      const hb = gray[y * cols + x] > gray[y * cols + x + 1] ? 1 : 0;
      const vb = gray[y * cols + x] > gray[(y + 1) * cols + x] ? 1 : 0;
      if (pos < 32) {
        hHi = ((hHi << 1) | hb) >>> 0;
        vHi = ((vHi << 1) | vb) >>> 0;
      } else {
        hLo = ((hLo << 1) | hb) >>> 0;
        vLo = ((vLo << 1) | vb) >>> 0;
      }
    }
  }
  const rgbHex = [sumR / 81, sumG / 81, sumB / 81]
    .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
    .join('');
  return (
    hHi.toString(16).padStart(8, '0') +
    hLo.toString(16).padStart(8, '0') +
    vHi.toString(16).padStart(8, '0') +
    vLo.toString(16).padStart(8, '0') +
    ':' +
    rgbHex
  );
}

export function dHashDistance(a, b) {
  if (!a || !b) return 128;
  const pa = parseDHashWords(a);
  const pb = parseDHashWords(b);
  if (!pa || !pb) return 128;
  // Color guard: distinct primary hue/brightness means distinct sticker even with similar outline
  if (pa.rgb && pb.rgb) {
    const dr = Math.abs(pa.rgb[0] - pb.rgb[0]);
    const dg = Math.abs(pa.rgb[1] - pb.rgb[1]);
    const db = Math.abs(pa.rgb[2] - pb.rgb[2]);
    if (dr + dg + db > 16) return 128;
  }
  return fastDHashDistance(pa, pb);
}

export function inspectImage(buf, { includeFingerprint = true, fullGifKeyframes = true } = {}) {
  const ext = detectImageFormat(buf);
  if (!ext) throw new Error('仅支持 PNG、JPEG、GIF 或 WebP 图片');
  try {
    const maxGifSamples = includeFingerprint && fullGifKeyframes ? 3 : 1;
    const decoded = decodeImageRGBA(buf, { maxGifSamples });
    const dhash = decoded.samples.length > 0 ? computeDHash(decoded.samples[0]) : null;
    let fingerprint = null;
    if (includeFingerprint && decoded.samples.length > 0) {
      const grids = [];
      for (const fr of decoded.samples) {
        const g = computeAreaGrid16(fr);
        if (g) grids.push(encodeGridBase64(g));
      }
      fingerprint = {
        dhash,
        aspect: decoded.height > 0 ? Math.round((decoded.width / decoded.height) * 1000) : 0,
        animated: Boolean(decoded.animated),
        frameCount: decoded.frameCount || 1,
        fullKeyframes: !decoded.animated || maxGifSamples >= 3 || (decoded.frameCount || 1) <= 1,
        grids,
      };
    }
    return {
      ext,
      width: decoded.width,
      height: decoded.height,
      animated: Boolean(decoded.animated),
      frameCount: decoded.frameCount || 1,
      dhash,
      fingerprint,
    };
  } catch {
    return {
      ext,
      width: 0,
      height: 0,
      animated: ext === 'gif',
      frameCount: 1,
      dhash: null,
      fingerprint: null,
    };
  }
}

function fillRect(png, x0, y0, w, h, r, g, b, a = 255) {
  const xEnd = Math.min(png.width, x0 + w);
  const yEnd = Math.min(png.height, y0 + h);
  for (let y = Math.max(0, y0); y < yEnd; y++) {
    for (let x = Math.max(0, x0); x < xEnd; x++) {
      const idx = (y * png.width + x) * 4;
      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = a;
    }
  }
}

function strokeRect(png, x0, y0, w, h, thickness, r, g, b) {
  fillRect(png, x0, y0, w, thickness, r, g, b);
  fillRect(png, x0, y0 + h - thickness, w, thickness, r, g, b);
  fillRect(png, x0, y0, thickness, h, r, g, b);
  fillRect(png, x0 + w - thickness, y0, thickness, h, r, g, b);
}

function drawBitmapText(png, text, x0, y0, scale, r, g, b) {
  let cursorX = x0;
  for (const ch of text) {
    const glyph = FONT_5X7[ch];
    if (!glyph) {
      cursorX += 4 * scale;
      continue;
    }
    for (let row = 0; row < glyph.length; row++) {
      const line = glyph[row];
      for (let col = 0; col < line.length; col++) {
        if (line[col] === '1') {
          fillRect(png, cursorX + col * scale, y0 + row * scale, scale, scale, r, g, b);
        }
      }
    }
    cursorX += 6 * scale;
  }
}

function blitFittedFrame(png, frame, boxX, boxY, boxW, boxH) {
  if (!frame || !frame.width || !frame.height) return;
  const scale = Math.min(boxW / frame.width, boxH / frame.height);
  const dw = Math.max(1, Math.round(frame.width * scale));
  const dh = Math.max(1, Math.round(frame.height * scale));
  const ox = boxX + Math.floor((boxW - dw) / 2);
  const oy = boxY + Math.floor((boxH - dh) / 2);

  for (let y = 0; y < dh; y++) {
    const fy = ((y + 0.5) * frame.height) / dh - 0.5;
    const y0 = Math.max(0, Math.min(frame.height - 1, Math.floor(fy)));
    const y1 = Math.max(0, Math.min(frame.height - 1, y0 + 1));
    const ty = Math.max(0, Math.min(1, fy - y0));

    for (let x = 0; x < dw; x++) {
      const fx = ((x + 0.5) * frame.width) / dw - 0.5;
      const x0 = Math.max(0, Math.min(frame.width - 1, Math.floor(fx)));
      const x1 = Math.max(0, Math.min(frame.width - 1, x0 + 1));
      const tx = Math.max(0, Math.min(1, fx - x0));

      const i00 = (y0 * frame.width + x0) * 4;
      const i10 = (y0 * frame.width + x1) * 4;
      const i01 = (y1 * frame.width + x0) * 4;
      const i11 = (y1 * frame.width + x1) * 4;

      const w00 = (1 - tx) * (1 - ty);
      const w10 = tx * (1 - ty);
      const w01 = (1 - tx) * ty;
      const w11 = tx * ty;

      const sr =
        frame.data[i00] * w00 +
        frame.data[i10] * w10 +
        frame.data[i01] * w01 +
        frame.data[i11] * w11;
      const sg =
        frame.data[i00 + 1] * w00 +
        frame.data[i10 + 1] * w10 +
        frame.data[i01 + 1] * w01 +
        frame.data[i11 + 1] * w11;
      const sb =
        frame.data[i00 + 2] * w00 +
        frame.data[i10 + 2] * w10 +
        frame.data[i01 + 2] * w01 +
        frame.data[i11 + 2] * w11;
      const sa =
        (frame.data[i00 + 3] * w00 +
          frame.data[i10 + 3] * w10 +
          frame.data[i01 + 3] * w01 +
          frame.data[i11 + 3] * w11) /
        255;

      const dstIdx = ((oy + y) * png.width + (ox + x)) * 4;
      const inv = 1 - sa;
      png.data[dstIdx] = Math.round(sr * sa + png.data[dstIdx] * inv);
      png.data[dstIdx + 1] = Math.round(sg * sa + png.data[dstIdx + 1] * inv);
      png.data[dstIdx + 2] = Math.round(sb * sa + png.data[dstIdx + 2] * inv);
      png.data[dstIdx + 3] = 255;
    }
  }
}

function fillCheckerboard(png, x0, y0, w, h, tile = 10) {
  const xEnd = Math.min(png.width, x0 + w);
  const yEnd = Math.min(png.height, y0 + h);
  for (let y = Math.max(0, y0); y < yEnd; y++) {
    const ty = Math.floor((y - y0) / tile);
    for (let x = Math.max(0, x0); x < xEnd; x++) {
      const even = ((ty + Math.floor((x - x0) / tile)) & 1) === 0;
      const idx = (y * png.width + x) << 2;
      const v = even ? 236 : 220; // Neutral slate checkerboard (#ECEFF3 / #DCE1E8) keeps white text & dark ink both legible!
      png.data[idx] = v;
      png.data[idx + 1] = v + 2;
      png.data[idx + 2] = v + 6;
      png.data[idx + 3] = 255;
    }
  }
}

function selectDiverseMotionFrames(samples, maxOut = 3) {
  if (!samples || samples.length <= 1) return { frames: samples || [], hasMotion: false };
  const grids = samples.map((fr) => computeAreaGrid16(fr));
  // Measure pairwise frame difference relative to frame 0
  let maxDiffFrom0 = 0;
  let bestSecond = 1;
  for (let i = 1; i < samples.length; i++) {
    const m = compareGridPair(grids[0], grids[i]);
    const diff = m.globalRgbMad + m.peakBlockMad * 0.5;
    if (diff > maxDiffFrom0) {
      maxDiffFrom0 = diff;
      bestSecond = i;
    }
  }
  // Collapse visually-static pseudo-GIFs (e.g. 2-frame identical stickers) to 1 large crisp frame!
  if (maxDiffFrom0 < 4.5) {
    return { frames: [samples[0]], hasMotion: false };
  }
  if (samples.length === 2 || maxOut <= 2) {
    return { frames: [samples[0], samples[bestSecond]], hasMotion: true };
  }
  // Pick 3rd frame maximizing minimum distance to BOTH frame 0 and bestSecond
  let bestThird = -1;
  let bestThirdScore = -1;
  for (let i = 1; i < samples.length; i++) {
    if (i === bestSecond) continue;
    const d0 = compareGridPair(grids[0], grids[i]);
    const d1 = compareGridPair(grids[bestSecond], grids[i]);
    const s = Math.min(d0.globalRgbMad + d0.peakBlockMad * 0.4, d1.globalRgbMad + d1.peakBlockMad * 0.4);
    if (s > bestThirdScore) {
      bestThirdScore = s;
      bestThird = i;
    }
  }
  const chosenIdx = bestThird !== -1 && bestThirdScore >= 4.0
    ? [0, bestSecond, bestThird].sort((a, b) => a - b)
    : [0, bestSecond].sort((a, b) => a - b);
  return { frames: chosenIdx.map((i) => samples[i]), hasMotion: true };
}

/**
 * Stitches up to 16 stickers into a high-clarity numbered contact-sheet PNG.
 * True motion GIFs render inside a cinema filmstrip with sprocket holes, explicit
 * F1 -> F2 -> F3 peak-motion frame tags and coral arrows so vision models NEVER
 * miscount one moving subject (e.g. a rotating question mark) as 3 separate objects!
 * Visually-static pseudo-GIFs automatically collapse to 1 full-size crisp frame.
 */
export function buildContactSheet(entries, { cellSize = 280, cols = 4, pad = 16 } = {}) {
  const sheetItems = [];
  const directItems = [];

  for (const entry of entries) {
    try {
      const decoded = decodeImageRGBA(entry.buffer, { maxGifSamples: 3 });
      if (decoded.samples.length > 0) {
        const motion = decoded.animated
          ? selectDiverseMotionFrames(decoded.samples, 3)
          : { frames: [decoded.samples[0]], hasMotion: false };
        sheetItems.push({ ...entry, decoded, displayFrames: motion.frames, hasMotion: motion.hasMotion });
      } else {
        directItems.push(entry);
      }
    } catch {
      directItems.push(entry);
    }
  }

  if (sheetItems.length === 0) {
    return { pngBuffer: null, sheetItems: [], directItems };
  }

  const actualCols = Math.min(cols, sheetItems.length);
  const rows = Math.ceil(sheetItems.length / actualCols);
  const headerH = 38;
  const cellW = Math.max(240, cellSize);
  const cellH = Math.round(cellW * 0.86) + headerH;
  const width = pad + actualCols * (cellW + pad);
  const height = pad + rows * (cellH + pad);

  const png = new PNG({ width, height });
  fillRect(png, 0, 0, width, height, 241, 245, 249, 255);

  sheetItems.forEach((item, idx) => {
    const num = idx + 1;
    item.cellNumber = num;
    const col = idx % actualCols;
    const row = Math.floor(idx / actualCols);
    const x0 = pad + col * (cellW + pad);
    const y0 = pad + row * (cellH + pad);

    fillRect(png, x0, y0, cellW, cellH, 255, 255, 255, 255);
    strokeRect(png, x0, y0, cellW, cellH, 2, 203, 213, 225);

    // Header strip
    fillRect(png, x0 + 2, y0 + 2, cellW - 4, headerH - 2, 248, 250, 252, 255);
    fillRect(png, x0 + 2, y0 + headerH, cellW - 4, 1, 226, 232, 240, 255);

    // Blue badge for #N
    const label = `#${num}`;
    const badgeW = label.length * 18 + 14;
    fillRect(png, x0 + 8, y0 + 6, badgeW, 26, 37, 99, 235, 255);
    drawBitmapText(png, label, x0 + 15, y0 + 9, 3, 255, 255, 255);

    const frames = item.displayFrames || item.decoded.samples;
    const isAnim = Boolean(item.hasMotion && frames.length > 1);
    const imgX = x0 + 10;
    const imgY = y0 + headerH + 8;
    const imgW = cellW - 20;
    const imgH = cellH - headerH - 16;

    if (isAnim) {
      // Pink GIF + F1>F2>F3 sequence badge so model instantly sees ONE animated sticker!
      const seqLabel = frames.length === 2 ? 'GIF 1>2' : 'GIF 1>2>3';
      const gifW = seqLabel.length * 12 + 16;
      fillRect(png, x0 + cellW - gifW - 8, y0 + 7, gifW, 24, 219, 39, 119, 255);
      drawBitmapText(png, seqLabel, x0 + cellW - gifW, y0 + 12, 2, 255, 255, 255);

      // Dark cinema filmstrip body with top/bottom white sprocket perforations
      fillRect(png, imgX, imgY, imgW, imgH, 30, 41, 59, 255);
      for (let sx = imgX + 8; sx < imgX + imgW - 10; sx += 18) {
        fillRect(png, sx, imgY + 4, 8, 6, 226, 232, 240, 255);
        fillRect(png, sx, imgY + imgH - 10, 8, 6, 226, 232, 240, 255);
      }

      const arrowGap = 14;
      const innerX = imgX + 6;
      const innerY = imgY + 14;
      const innerW = imgW - 12;
      const innerH = imgH - 28;
      const slotW = Math.floor((innerW - arrowGap * (frames.length - 1)) / frames.length);

      frames.forEach((fr, fi) => {
        const sx = innerX + fi * (slotW + arrowGap);
        fillCheckerboard(png, sx, innerY, slotW, innerH, 8);
        strokeRect(png, sx, innerY, slotW, innerH, 1, 148, 163, 184);
        blitFittedFrame(png, fr, sx + 2, innerY + 18, slotW - 4, innerH - 20);

        // Explicit F1 / F2 / F3 timestamp pill in top-left of each frame
        const fTag = `F${fi + 1}`;
        fillRect(png, sx + 2, innerY + 2, 26, 15, 15, 23, 42, 255);
        drawBitmapText(png, fTag, sx + 5, innerY + 6, 1, 248, 250, 252);

        // Bright coral ">" progression arrow between consecutive timestamps
        if (fi < frames.length - 1) {
          const ax = sx + slotW + 2;
          const ay = innerY + Math.floor((innerH - 14) / 2);
          drawBitmapText(png, '>', ax, ay, 2, 244, 63, 94);
        }
      });
    } else {
      fillCheckerboard(png, imgX, imgY, imgW, imgH, 10);
      blitFittedFrame(png, frames[0], imgX + 4, imgY + 4, imgW - 8, imgH - 8);
    }
  });

  const pngBuffer = PNG.sync.write(png, { colorType: 6 });
  return { pngBuffer, sheetItems, directItems };
}
