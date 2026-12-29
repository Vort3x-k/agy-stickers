import zlib from 'node:zlib';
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

const IS_LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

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
  if (!Buffer.isBuffer(buf) || buf.length < 20) {
    throw new Error('Truncated WebP header');
  }
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error('Invalid WebP container signature');
  }
  const riffSize = buf.readUInt32LE(4);
  if (riffSize < 13 || 8 + riffSize > buf.length) {
    throw new Error('Truncated WebP RIFF payload');
  }

  const limit = 8 + riffSize;
  let pos = 12;
  let width = 0;
  let height = 0;
  let animated = false;
  let hasImagePayload = false;

  while (pos + 8 <= limit) {
    const fourCC = buf.toString('ascii', pos, pos + 4);
    const chunkSize = buf.readUInt32LE(pos + 4);
    if (pos + 8 + chunkSize > limit) {
      throw new Error('Truncated WebP chunk');
    }
    if (fourCC === 'VP8X') {
      if (chunkSize < 10) throw new Error('Invalid WebP VP8X chunk size');
      animated = Boolean(buf[pos + 8] & 0x02);
      width = 1 + (buf[pos + 12] | (buf[pos + 13] << 8) | (buf[pos + 14] << 16));
      height = 1 + (buf[pos + 15] | (buf[pos + 16] << 8) | (buf[pos + 17] << 16));
    } else if (fourCC === 'VP8 ') {
      if (chunkSize < 10) throw new Error('Invalid WebP VP8 chunk size');
      const isKeyFrame = (buf[pos + 8] & 0x01) === 0;
      if (!isKeyFrame || buf[pos + 11] !== 0x9d || buf[pos + 12] !== 0x01 || buf[pos + 13] !== 0x2a) {
        throw new Error('Invalid WebP VP8 keyframe header');
      }
      if (!width || !height) {
        width = buf.readUInt16LE(pos + 14) & 0x3fff;
        height = buf.readUInt16LE(pos + 16) & 0x3fff;
      }
      hasImagePayload = true;
      break;
    } else if (fourCC === 'VP8L') {
      if (chunkSize < 5 || buf[pos + 8] !== 0x2f) {
        throw new Error('Invalid WebP VP8L header');
      }
      const bits = buf.readUInt32LE(pos + 9);
      if (!width || !height) {
        width = (bits & 0x3fff) + 1;
        height = ((bits >> 14) & 0x3fff) + 1;
      }
      hasImagePayload = true;
      break;
    } else if (fourCC === 'ANMF') {
      if (chunkSize < 16) throw new Error('Invalid WebP ANMF chunk size');
      hasImagePayload = true;
      if (width > 0 && height > 0) break;
    }
    pos += 8 + chunkSize + (chunkSize & 1);
  }

  if (!hasImagePayload) {
    throw new Error('WebP container missing image payload');
  }

  if (
    width <= 0 ||
    height <= 0 ||
    width > MAX_DECODE_SIDE ||
    height > MAX_DECODE_SIDE ||
    width * height > MAX_DECODE_PIXELS
  ) {
    throw new Error('Invalid or oversized WebP dimensions');
  }
  return { width, height, animated };
}

function microSample64(rgba, w, h) {
  const out = new Uint8Array(192);
  let k = 0;
  for (let gy = 0; gy < 8; gy++) {
    const row = Math.min(h - 1, Math.floor(((gy + 0.5) * h) / 8)) * w;
    for (let gx = 0; gx < 8; gx++) {
      const p = (row + Math.min(w - 1, Math.floor(((gx + 0.5) * w) / 8))) << 2;
      out[k++] = rgba[p];
      out[k++] = rgba[p + 1];
      out[k++] = rgba[p + 2];
    }
  }
  return out;
}

function microMad64(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i]);
  return sum / a.length;
}

function assertValidGifFrameRect(info, canvasWidth, canvasHeight, frameIndex = 0) {
  if (!info || typeof info !== 'object') {
    throw new Error(`Invalid GIF frame metadata at frame ${frameIndex}`);
  }
  const { x, y, width: fw, height: fh } = info;
  if (
    !Number.isInteger(x) ||
    !Number.isInteger(y) ||
    !Number.isInteger(fw) ||
    !Number.isInteger(fh) ||
    x < 0 ||
    y < 0 ||
    fw <= 0 ||
    fh <= 0 ||
    x + fw > canvasWidth ||
    y + fh > canvasHeight
  ) {
    throw new Error(`GIF frame ${frameIndex} bounds exceed canvas dimensions (out of bounds)`);
  }
}

function compositeGifFrame(reader, i, width, height, canvas, canvas32, prevCanvas, frameBuf, frame32, bgColor32, onFrame) {
  const info = reader.frameInfo(i);
  assertValidGifFrameRect(info, width, height, i);
  if (info.disposal === 3) prevCanvas.set(canvas);
  const { x: x0, y: y0, width: fw, height: fh } = info;
  const xEnd = Math.min(width, x0 + fw);
  const yEnd = Math.min(height, y0 + fh);

  if (fw === width && fh === height) frame32.fill(0);
  else for (let y = y0; y < yEnd; y++) frame32.fill(0, y * width + x0, y * width + xEnd);

  reader.decodeAndBlitFrameRGBA(i, frameBuf);
  for (let y = y0; y < yEnd; y++) {
    const row = y * width;
    for (let x = x0; x < xEnd; x++) {
      const p = row + x;
      if (frameBuf[(p << 2) + 3] > 0) canvas32[p] = frame32[p];
    }
  }

  onFrame(info);

  if (info.disposal === 2) {
    const clearVal = info.transparent_index === null || info.transparent_index < 0 ? bgColor32 : 0;
    for (let y = y0; y < yEnd; y++) canvas32.fill(clearVal, y * width + x0, y * width + xEnd);
  } else if (info.disposal === 3) {
    canvas.set(prevCanvas);
  }
}

function readGifGlobalBg32(buf) {
  if (!IS_LE || buf.length < 16) return 0;
  const packed = buf[10];
  if ((packed & 0x80) === 0) return 0;
  const gctSize = 1 << ((packed & 0x07) + 1);
  const bgIdx = buf[11];
  const off = 13 + bgIdx * 3;
  if (bgIdx >= gctSize || off + 2 >= buf.length) return 0;
  return (0xff000000 | (buf[off + 2] << 16) | (buf[off + 1] << 8) | buf[off]) >>> 0;
}

const MAX_DECODE_SIDE = 16_384;
const MAX_DECODE_PIXELS = 36_000_000;
const MAX_GIF_FRAME_COUNT = 1_000;
const MAX_GIF_DENSE_PIXEL_BUDGET = 160_000_000;

function readPngIhdrInfo(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 29) throw new Error('Truncated PNG header');
  const ihdrLen = buf.readUInt32BE(8);
  if (ihdrLen !== 13 || buf.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('Invalid PNG header (missing IHDR)');
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bitDepth: buf[24],
    colorType: buf[25],
    compression: buf[26],
    filter: buf[27],
    interlace: buf[28],
  };
}

const ADAM7_PASSES = [
  [0, 8, 0, 8],
  [4, 8, 0, 8],
  [0, 4, 4, 8],
  [2, 4, 0, 4],
  [0, 2, 2, 4],
  [1, 2, 0, 2],
  [0, 1, 1, 2],
];

function computeAdam7ExpectedBytes(width, height, bitDepth, colorType) {
  const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : colorType === 4 ? 2 : 1;
  const bpp = bitDepth * channels;
  let total = 0;
  for (let p = 0; p < ADAM7_PASSES.length; p++) {
    const [x0, dx, y0, dy] = ADAM7_PASSES[p];
    const pw = width > x0 ? Math.ceil((width - x0) / dx) : 0;
    const ph = height > y0 ? Math.ceil((height - y0) / dy) : 0;
    if (pw > 0 && ph > 0) {
      total += ph * (1 + Math.ceil((pw * bpp) / 8));
    }
  }
  return total;
}

function validatePngChunksAndInterlace(buf, ihdr) {
  const { width, height, bitDepth, colorType, compression, filter, interlace } = ihdr;
  if (compression !== 0 || filter !== 0 || (interlace !== 0 && interlace !== 1)) {
    throw new Error('Unsupported or invalid PNG IHDR parameters');
  }
  const validDepths =
    colorType === 0
      ? [1, 2, 4, 8, 16]
      : colorType === 3
        ? [1, 2, 4, 8]
        : colorType === 2 || colorType === 4 || colorType === 6
          ? [8, 16]
          : null;
  if (!validDepths || !validDepths.includes(bitDepth)) {
    throw new Error('Invalid PNG bit depth or color type');
  }

  let offset = 8;
  let ihdrCount = 0;
  let idatCount = 0;
  let sawIend = false;
  const idatChunks = interlace === 1 ? [] : null;

  while (offset < buf.length) {
    if (offset + 8 > buf.length) throw new Error('Truncated PNG chunk header');
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    if (len > 0x7fffffff || offset + 12 + len > buf.length) {
      throw new Error(`Truncated PNG ${type} chunk`);
    }
    if (type === 'IHDR') {
      ihdrCount++;
      if (ihdrCount > 1) throw new Error('Invalid PNG: duplicate IHDR chunk');
      if (offset !== 8 || len !== 13) {
        throw new Error('Invalid PNG: misplaced or malformed IHDR chunk');
      }
    } else if (type === 'IDAT') {
      idatCount++;
      if (idatChunks && len > 0) {
        idatChunks.push(buf.subarray(offset + 8, offset + 8 + len));
      }
    } else if (type === 'IEND') {
      if (len !== 0) throw new Error('Invalid PNG IEND chunk');
      sawIend = true;
      break;
    }
    offset += 12 + len;
  }

  if (ihdrCount !== 1 || idatCount === 0 || !sawIend) {
    throw new Error('Corrupted PNG chunk structure');
  }

  if (interlace === 1) {
    const expectedBytes = computeAdam7ExpectedBytes(width, height, bitDepth, colorType);
    const maxOutputLength = Math.min(
      MAX_DECODE_PIXELS * 8 + MAX_DECODE_SIDE * 8,
      Math.max(64, expectedBytes + 64),
    );
    if (expectedBytes > maxOutputLength) {
      throw new Error('Adam7 PNG uncompressed size exceeds safety limit');
    }
    const idatBuf = idatChunks.length === 1 ? idatChunks[0] : Buffer.concat(idatChunks);
    let inflated;
    try {
      inflated = zlib.inflateSync(idatBuf, { maxOutputLength });
    } catch (err) {
      if (err?.code === 'ERR_BUFFER_TOO_LARGE') {
        throw new Error('Adam7 PNG uncompressed payload exceeds safety limit');
      }
      throw err;
    }
    if (inflated.length < expectedBytes) {
      throw new Error('Truncated Adam7 PNG image data');
    }
  }
}

function extractFirstGifFrameBuffer(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 24) return null;
  const sig = buf.toString('ascii', 0, 6);
  if (sig !== 'GIF87a' && sig !== 'GIF89a') return null;
  let pos = 13;
  const packed = buf[10];
  if (packed & 0x80) {
    pos += 3 * (1 << ((packed & 0x07) + 1));
  }
  if (pos >= buf.length) return null;
  const skipSubBlocks = (start) => {
    let p = start;
    while (p < buf.length) {
      const sz = buf[p++];
      if (sz === 0) return p;
      p += sz;
    }
    return -1;
  };
  while (pos < buf.length) {
    const intro = buf[pos];
    if (intro === 0x21) {
      if (pos + 2 >= buf.length) return null;
      const next = skipSubBlocks(pos + 2);
      if (next < 0) return null;
      pos = next;
    } else if (intro === 0x2c) {
      if (pos + 10 >= buf.length) return null;
      const lPacked = buf[pos + 9];
      let imgPos = pos + 10;
      if (lPacked & 0x80) imgPos += 3 * (1 << ((lPacked & 0x07) + 1));
      if (imgPos >= buf.length) return null;
      imgPos++; // LZW min code size
      const endPos = skipSubBlocks(imgPos);
      if (endPos < 0 || endPos > buf.length) return null;
      return Buffer.concat([buf.subarray(0, endPos), Buffer.from([0x3b])]);
    } else {
      return null;
    }
  }
  return null;
}

function decodeGifFrames(buf, maxSamples = 3, { densePeaks = false, salvageFirstFrame = false } = {}) {
  let reader;
  try {
    reader = new GifReader(new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength));
  } catch (err) {
    // Only attempt single-frame salvage when explicitly requested by contact-sheet fallback
    if (salvageFirstFrame) {
      const firstOnly = extractFirstGifFrameBuffer(buf);
      if (firstOnly) {
        reader = new GifReader(new Uint8Array(firstOnly.buffer, firstOnly.byteOffset, firstOnly.byteLength));
        buf = firstOnly;
      } else {
        throw err;
      }
    } else {
      throw err;
    }
  }
  const { width, height } = reader;
  if (width <= 0 || height <= 0 || width > MAX_DECODE_SIDE || height > MAX_DECODE_SIDE || width * height > 16_000_000) {
    throw new Error('GIF dimensions exceed safety limit');
  }
  const bgColor32 = readGifGlobalBg32(buf);
  const count = reader.numFrames();
  if (count <= 0) throw new Error('GIF contains no frames');
  if (count > MAX_GIF_FRAME_COUNT) throw new Error('GIF frame count exceeds safety limit');
  const decodeCount = Math.max(
    1,
    Math.min(count, Math.floor(MAX_GIF_DENSE_PIXEL_BUDGET / Math.max(1, width * height))),
  );
  const effectiveDense = Boolean(densePeaks && decodeCount > 1 && width * height * count <= MAX_GIF_DENSE_PIXEL_BUDGET);
  let durationMs = 0;
  for (let i = 0; i < count; i++) {
    const info = reader.frameInfo(i);
    if (!salvageFirstFrame) {
      assertValidGifFrameRect(info, width, height, i);
    }
    const d = info?.delay || 0;
    durationMs += (d > 0 ? d : 6) * 10;
  }

  const maxDenseProbes = width * height > 500_000 ? 6 : 12;
  let sampleIndices;
  if (maxSamples <= 1 || decodeCount <= 1) sampleIndices = [0];
  else if (decodeCount <= (effectiveDense ? (width * height > 500_000 ? 6 : 16) : maxSamples)) {
    sampleIndices = Array.from({ length: decodeCount }, (_, i) => i);
  } else {
    const probes = effectiveDense
      ? Math.min(decodeCount, maxDenseProbes)
      : Math.min(decodeCount, maxSamples >= 3 ? 6 : maxSamples);
    const set = new Set([0]);
    for (let k = 1; k < probes; k++) {
      set.add(
        effectiveDense
          ? Math.min(decodeCount - 1, Math.round((k * (decodeCount - 1)) / probes))
          : Math.min(decodeCount - 1, Math.floor((k * decodeCount) / probes)),
      );
    }
    sampleIndices = Array.from(set).sort((a, b) => a - b);
  }

  // When strictly validating (!salvageFirstFrame), decode up to the same bounded target even if maxSamples === 1
  // so import_folder / import_pack / ui_upload_files / collect_sticker reject mid-stream corrupted GIFs identically.
  const strictVerifyTarget =
    !salvageFirstFrame && decodeCount > 1
      ? decodeCount <= 3
        ? decodeCount - 1
        : Math.min(decodeCount - 1, Math.floor((5 * decodeCount) / 6))
      : 0;
  const maxTarget =
    effectiveDense && decodeCount > 1
      ? decodeCount - 1
      : Math.min(decodeCount - 1, Math.max(strictVerifyTarget, ...sampleIndices));
  const canvas = new Uint8Array(width * height * 4);
  const canvas32 = new Uint32Array(canvas.buffer);
  const prevCanvas = new Uint8Array(width * height * 4);
  const frameBuf = new Uint8Array(width * height * 4);
  const frame32 = new Uint32Array(frameBuf.buffer);
  const sampleSet = new Set(sampleIndices);
  const samples = [];

  const collectAllSigs = effectiveDense && decodeCount > 1;
  const sigCount = collectAllSigs ? decodeCount : 0;
  const sigs = collectAllSigs ? new Array(sigCount) : null;
  const delays = collectAllSigs ? new Float64Array(sigCount) : null;
  const stepMads = collectAllSigs ? new Float64Array(sigCount) : null;

  let truncatedAtError = false;
  for (let i = 0; i <= maxTarget; i++) {
    try {
      compositeGifFrame(reader, i, width, height, canvas, canvas32, prevCanvas, frameBuf, frame32, bgColor32, (info) => {
        if (collectAllSigs) {
          const sig = microSample64(canvas, width, height);
          sigs[i] = sig;
          const d = info.delay || 0;
          delays[i] = (d > 0 ? d : 6) * 10;
          stepMads[i] = i > 0 ? microMad64(sig, sigs[i - 1]) : 0;
        }
        if (sampleSet.has(i)) {
          samples.push({
            width,
            height,
            frameIdx: i,
            stepMad: collectAllSigs ? stepMads[i] : 0,
            dwellRatio: 1,
            data: new Uint8Array(canvas),
          });
        }
      });
    } catch (err) {
      if (salvageFirstFrame && i > 0 && samples.length > 0) {
        truncatedAtError = true;
        break;
      }
      throw err;
    }
  }

  // Visual dwell mass: held shocked poses & text punchlines beat fleeting blurry whip-pans
  if (collectAllSigs && !truncatedAtError && sigs.length > 1) {
    const refStep = Math.max(1, Math.floor(sigCount / 48));
    const refIndices = [];
    for (let j = 0; j < sigCount; j += refStep) refIndices.push(j);
    const avgDelay = durationMs / count || 60;
    const dwellRatios = new Float64Array(sigCount);
    const frameScores = new Array(sigCount);

    for (let i = 0; i < sigCount; i++) {
      let dwellMs = 0;
      const si = sigs[i];
      for (let r = 0; r < refIndices.length; r++) {
        const j = refIndices[r];
        if (microMad64(si, sigs[j]) < 5.0) dwellMs += delays[j] * refStep;
      }
      const ratio = Math.max(1, dwellMs / avgDelay);
      dwellRatios[i] = ratio;
      const diff0 = i > 0 ? microMad64(si, sigs[0]) : 0;
      const blurPenalty = 1 / (1 + Math.max(0, stepMads[i] - 2.2) * 0.14);
      frameScores[i] = {
        idx: i,
        diff0,
        stepMad: stepMads[i],
        dwellRatio: ratio,
        score: diff0 * blurPenalty * Math.min(2.6, Math.sqrt(ratio)),
      };
    }

    for (const s of samples) {
      if (typeof s.frameIdx === 'number' && s.frameIdx >= 0 && s.frameIdx < sigCount) {
        s.dwellRatio = dwellRatios[s.frameIdx];
      }
    }

    // Second pass ONLY if top held climax spikes fell outside the 12 uniform probes
    if (sigCount > 16) {
      const minGap = Math.max(2, Math.floor(sigCount / 10));
      const extras = [];
      const sorted = frameScores
        .slice(1)
        .filter((s) => s && s.diff0 >= 3.5)
        .sort((a, b) => b.score - a.score);
      for (const cand of sorted) {
        if (extras.length >= 4) break;
        if (sampleSet.has(cand.idx) || extras.some((e) => Math.abs(e.idx - cand.idx) < minGap)) continue;
        extras.push(cand);
      }
      if (extras.length > 0) {
        const extraMeta = new Map(extras.map((e) => [e.idx, e]));
        const extraMax = Math.min(decodeCount - 1, Math.max(...extraMeta.keys()));
        canvas32.fill(0);
        prevCanvas.fill(0);
        for (let i = 0; i <= extraMax; i++) {
          compositeGifFrame(reader, i, width, height, canvas, canvas32, prevCanvas, frameBuf, frame32, bgColor32, () => {
            const meta = extraMeta.get(i);
            if (meta) {
              samples.push({
                width,
                height,
                frameIdx: i,
                stepMad: meta.stepMad || 0,
                dwellRatio: meta.dwellRatio || 1,
                data: new Uint8Array(canvas),
              });
            }
          });
        }
        samples.sort((a, b) => (a.frameIdx ?? 0) - (b.frameIdx ?? 0));
      }
    }
  }

  return { width, height, animated: count > 1, frameCount: count, durationMs, samples };
}

export function decodeImageRGBA(buf, { maxGifSamples = 3, densePeaks = false, salvageFirstFrame = false } = {}) {
  const ext = detectImageFormat(buf);
  if (!ext) throw new Error('Unsupported image format');
  if (ext === 'png') {
    const ihdr = readPngIhdrInfo(buf);
    const { width, height } = ihdr;
    if (width <= 0 || height <= 0 || width > MAX_DECODE_SIDE || height > MAX_DECODE_SIDE || width * height > MAX_DECODE_PIXELS) {
      throw new Error('PNG dimensions exceed safety limit');
    }
    validatePngChunksAndInterlace(buf, ihdr);
    const parsed = PNG.sync.read(buf);
    return { ext, width: parsed.width, height: parsed.height, animated: false, samples: [{ width: parsed.width, height: parsed.height, data: parsed.data }] };
  }
  if (ext === 'jpg') {
    const parsed = jpeg.decode(buf, { useTArray: true, formatAsRGBA: true, maxResolutionInMP: 36, maxMemoryUsageInMB: 192 });
    if (!parsed || parsed.width <= 0 || parsed.height <= 0 || parsed.width > MAX_DECODE_SIDE || parsed.height > MAX_DECODE_SIDE || parsed.width * parsed.height > MAX_DECODE_PIXELS) {
      throw new Error('JPEG dimensions exceed safety limit');
    }
    return { ext, width: parsed.width, height: parsed.height, animated: false, samples: [{ width: parsed.width, height: parsed.height, data: parsed.data }] };
  }
  if (ext === 'gif') return { ext, ...decodeGifFrames(buf, maxGifSamples, { densePeaks, salvageFirstFrame }) };
  if (ext === 'webp') return { ext, ...parseWebpHeader(buf), samples: [] };
  throw new Error(`Unknown image format: ${ext}`);
}

export function computeDHash(frame) {
  const rgb = sampleAreaRGB(frame, 9, 9);
  if (!rgb) return null;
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
      const hb = gray[y * 9 + x] > gray[y * 9 + x + 1] ? 1 : 0;
      const vb = gray[y * 9 + x] > gray[(y + 1) * 9 + x] ? 1 : 0;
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
  if (pa.rgb && pb.rgb) {
    const diff = Math.abs(pa.rgb[0] - pb.rgb[0]) + Math.abs(pa.rgb[1] - pb.rgb[1]) + Math.abs(pa.rgb[2] - pb.rgb[2]);
    if (diff > 16) return 128;
  }
  return fastDHashDistance(pa, pb);
}

export function inspectImage(buf, { includeFingerprint = true, fullGifKeyframes = true } = {}) {
  const ext = detectImageFormat(buf);
  if (!ext) throw new Error('Only PNG, JPEG, GIF, and WebP images are supported');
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
    return { ext, width: 0, height: 0, animated: ext === 'gif', frameCount: 1, dhash: null, fingerprint: null };
  }
}

function fillRect(png, dst32, x0, y0, w, h, r, g, b, a = 255) {
  const xs = Math.max(0, x0);
  const ys = Math.max(0, y0);
  const xe = Math.min(png.width, x0 + w);
  const ye = Math.min(png.height, y0 + h);
  if (xs >= xe || ys >= ye) return;
  if (IS_LE && dst32) {
    const px = ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
    for (let y = ys; y < ye; y++) {
      const row = y * png.width;
      dst32.fill(px, row + xs, row + xe);
    }
    return;
  }
  for (let y = ys; y < ye; y++) {
    for (let x = xs; x < xe; x++) {
      const idx = (y * png.width + x) << 2;
      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = a;
    }
  }
}

function strokeRect(png, dst32, x0, y0, w, h, thickness, r, g, b) {
  fillRect(png, dst32, x0, y0, w, thickness, r, g, b);
  fillRect(png, dst32, x0, y0 + h - thickness, w, thickness, r, g, b);
  fillRect(png, dst32, x0, y0, thickness, h, r, g, b);
  fillRect(png, dst32, x0 + w - thickness, y0, thickness, h, r, g, b);
}

function drawBitmapText(png, dst32, text, x0, y0, scale, r, g, b) {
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
        if (line[col] === '1') fillRect(png, dst32, cursorX + col * scale, y0 + row * scale, scale, scale, r, g, b);
      }
    }
    cursorX += 6 * scale;
  }
}

function blitFittedFrame(png, frame, boxX, boxY, boxW, boxH, { exactFit = false } = {}) {
  if (!frame || !frame.width || !frame.height) return;
  const fw = frame.width;
  const fh = frame.height;
  const src = frame.data;
  const dst = png.data;
  const pw = png.width;

  let dw;
  let dh;
  let ox;
  let oy;
  if (exactFit) {
    dw = Math.max(1, boxW);
    dh = Math.max(1, boxH);
    ox = boxX;
    oy = boxY;
  } else {
    const scale = Math.min(boxW / fw, boxH / fh);
    dw = Math.max(1, Math.round(fw * scale));
    dh = Math.max(1, Math.round(fh * scale));
    ox = boxX + Math.floor((boxW - dw) / 2);
    oy = boxY + Math.floor((boxH - dh) / 2);
  }

  // Precompute horizontal sampling indices & weights once per frame
  const x0LUT = new Int32Array(dw);
  const x1LUT = new Int32Array(dw);
  const txLUT = new Float32Array(dw);
  const maxX = fw - 1;
  const maxY = fh - 1;
  for (let x = 0; x < dw; x++) {
    const fx = ((x + 0.5) * fw) / dw - 0.5;
    const x0 = fx < 0 ? 0 : fx > maxX ? maxX : fx | 0;
    const x1 = x0 < maxX ? x0 + 1 : maxX;
    x0LUT[x] = x0 << 2;
    x1LUT[x] = x1 << 2;
    txLUT[x] = fx < 0 ? 0 : fx > maxX ? 0 : fx - x0;
  }

  const rowStride = fw << 2;
  for (let y = 0; y < dh; y++) {
    const fy = ((y + 0.5) * fh) / dh - 0.5;
    const y0 = fy < 0 ? 0 : fy > maxY ? maxY : fy | 0;
    const y1 = y0 < maxY ? y0 + 1 : maxY;
    const ty = fy < 0 ? 0 : fy > maxY ? 0 : fy - y0;
    const oneMinusTy = 1 - ty;
    const r0 = y0 * rowStride;
    const r1 = y1 * rowStride;
    let dstIdx = ((oy + y) * pw + ox) << 2;

    for (let x = 0; x < dw; x++, dstIdx += 4) {
      const tx = txLUT[x];
      const oneMinusTx = 1 - tx;
      const w00 = oneMinusTx * oneMinusTy;
      const w10 = tx * oneMinusTy;
      const w01 = oneMinusTx * ty;
      const w11 = tx * ty;

      const c0 = x0LUT[x];
      const c1 = x1LUT[x];
      const i00 = r0 + c0;
      const i10 = r0 + c1;
      const i01 = r1 + c0;
      const i11 = r1 + c1;

      const a00 = src[i00 + 3];
      const a10 = src[i10 + 3];
      const a01 = src[i01 + 3];
      const a11 = src[i11 + 3];

      if (a00 === 255 && a10 === 255 && a01 === 255 && a11 === 255) {
        const sr = src[i00] * w00 + src[i10] * w10 + src[i01] * w01 + src[i11] * w11;
        const sg = src[i00 + 1] * w00 + src[i10 + 1] * w10 + src[i01 + 1] * w01 + src[i11 + 1] * w11;
        const sb = src[i00 + 2] * w00 + src[i10 + 2] * w10 + src[i01 + 2] * w01 + src[i11 + 2] * w11;
        dst[dstIdx] = (sr + 0.5) | 0;
        dst[dstIdx + 1] = (sg + 0.5) | 0;
        dst[dstIdx + 2] = (sb + 0.5) | 0;
        dst[dstIdx + 3] = 255;
      } else {
        // Premultiplied-alpha bilinear composite avoids dark/colored halo bleed from transparent RGB bytes
        const f00 = w00 * a00;
        const f10 = w10 * a10;
        const f01 = w01 * a01;
        const f11 = w11 * a11;
        const aSum = f00 + f10 + f01 + f11;
        if (aSum > 0) {
          const inv = 1 - aSum / 255;
          const pr = (src[i00] * f00 + src[i10] * f10 + src[i01] * f01 + src[i11] * f11) / 255;
          const pg = (src[i00 + 1] * f00 + src[i10 + 1] * f10 + src[i01 + 1] * f01 + src[i11 + 1] * f11) / 255;
          const pb = (src[i00 + 2] * f00 + src[i10 + 2] * f10 + src[i01 + 2] * f01 + src[i11 + 2] * f11) / 255;
          dst[dstIdx] = (pr + dst[dstIdx] * inv + 0.5) | 0;
          dst[dstIdx + 1] = (pg + dst[dstIdx + 1] * inv + 0.5) | 0;
          dst[dstIdx + 2] = (pb + dst[dstIdx + 2] * inv + 0.5) | 0;
        }
        dst[dstIdx + 3] = 255;
      }
    }
  }
}

function fillCheckerboard(png, dst32, x0, y0, w, h, tile = 10) {
  const xs = Math.max(0, x0);
  const ys = Math.max(0, y0);
  const xe = Math.min(png.width, x0 + w);
  const ye = Math.min(png.height, y0 + h);
  if (IS_LE && dst32) {
    // Neutral slate checkerboard (#ECEFF3 / #DCE1E8) keeps both white & dark text legible
    const cEven = (0xff000000 | (242 << 16) | (238 << 8) | 236) >>> 0;
    const cOdd = (0xff000000 | (226 << 16) | (222 << 8) | 220) >>> 0;
    for (let y = ys; y < ye; y++) {
      const ty = Math.floor((y - y0) / tile);
      const row = y * png.width;
      for (let x = xs; x < xe; ) {
        const tx = Math.floor((x - x0) / tile);
        const spanEnd = Math.min(xe, x0 + (tx + 1) * tile);
        dst32.fill(((ty + tx) & 1) === 0 ? cEven : cOdd, row + x, row + spanEnd);
        x = spanEnd;
      }
    }
    return;
  }
  for (let y = ys; y < ye; y++) {
    const ty = Math.floor((y - y0) / tile);
    for (let x = xs; x < xe; x++) {
      const v = ((ty + Math.floor((x - x0) / tile)) & 1) === 0 ? 236 : 220;
      const idx = (y * png.width + x) << 2;
      png.data[idx] = v;
      png.data[idx + 1] = v + 2;
      png.data[idx + 2] = v + 6;
      png.data[idx + 3] = 255;
    }
  }
}

function gridContrast(grid) {
  let sum = 0;
  let cnt = 0;
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const idx = (y * 16 + x) * 3;
      if (x + 1 < 16) {
        const r = idx + 3;
        sum += Math.abs(grid[idx] - grid[r]) + Math.abs(grid[idx + 1] - grid[r + 1]) + Math.abs(grid[idx + 2] - grid[r + 2]);
        cnt += 3;
      }
      if (y + 1 < 16) {
        const d = idx + 48;
        sum += Math.abs(grid[idx] - grid[d]) + Math.abs(grid[idx + 1] - grid[d + 1]) + Math.abs(grid[idx + 2] - grid[d + 2]);
        cnt += 3;
      }
    }
  }
  return cnt > 0 ? sum / cnt : 0;
}

function selectDiverseMotionFrames(samples, maxOut = 3) {
  if (!samples || samples.length <= 1) return { frames: samples || [], heroIndex: 0, hasMotion: false };
  const grids = samples.map((fr) => computeAreaGrid16(fr));
  const contrasts = grids.map(gridContrast);
  const maxContrast = Math.max(...contrasts);
  const quality = samples.map((fr, idx) => {
    const sm = Number(fr.stepMad || 0);
    const dwell = Math.max(1, Number(fr.dwellRatio || 1));
    const blankPenalty = maxContrast >= 6.0 && contrasts[idx] < 3.0 ? 0.05 : 1;
    return (1 / (1 + Math.max(0, sm - 2.2) * 0.14)) * Math.min(2.6, Math.sqrt(dwell)) * blankPenalty;
  });

  // Skip solid black/white fade-in frame 0 when later frames contain clear visual detail
  let startIdx = 0;
  if (contrasts[0] < 3.0 && maxContrast >= 6.0) {
    const threshold = Math.min(6.0, maxContrast * 0.45);
    const firstClear = contrasts.findIndex((c) => c >= threshold);
    if (firstClear > 0) startIdx = firstClear;
  }

  // Same-GIF frames need no ±1px crop shift search (9x faster comparison!)
  let maxRawDiff = 0;
  let bestSecond = startIdx === 0 ? 1 : 0;
  let bestSecondScore = -1;
  for (let i = 0; i < samples.length; i++) {
    if (i === startIdx) continue;
    const m = compareGridPair(grids[startIdx], grids[i], { shiftRange: 0 });
    const rawDiff = m.globalRgbMad + m.peakBlockMad * 0.5;
    if (rawDiff > maxRawDiff) maxRawDiff = rawDiff;
    const weighted = rawDiff * quality[i];
    if (weighted > bestSecondScore) {
      bestSecondScore = weighted;
      bestSecond = i;
    }
  }
  if (maxRawDiff < 4.5) {
    // Visually static pseudo-GIF: pick the single sharpest non-blank frame
    let bestStatic = startIdx;
    let bestStaticScore = -1;
    for (let i = 0; i < samples.length; i++) {
      const sc = contrasts[i] * quality[i];
      if (sc > bestStaticScore) {
        bestStaticScore = sc;
        bestStatic = i;
      }
    }
    return { frames: [samples[bestStatic]], heroIndex: 0, hasMotion: false };
  }

  const chosen = [startIdx, bestSecond];
  const targetCount = Math.min(maxOut, samples.length);
  while (chosen.length < targetCount) {
    let bestIdx = -1;
    let bestScore = -1;
    let bestRawMin = 0;
    for (let i = 0; i < samples.length; i++) {
      if (chosen.includes(i)) continue;
      let minRaw = Infinity;
      for (const c of chosen) {
        const d = compareGridPair(grids[c], grids[i], { shiftRange: 0 });
        const dist = d.globalRgbMad + d.peakBlockMad * 0.4;
        if (dist < minRaw) minRaw = dist;
      }
      const score = minRaw * quality[i];
      if (score > bestScore) {
        bestScore = score;
        bestRawMin = minRaw;
        bestIdx = i;
      }
    }
    if (bestIdx === -1 || bestRawMin < 3.6) break;
    chosen.push(bestIdx);
  }

  chosen.sort((a, b) => a - b);

  // Pick sharpest, highest-contrast held frame among chosen keyframes for the enlarged Hero panel
  let heroIndex = 0;
  let bestHeroScore = -1;
  for (let k = 0; k < chosen.length; k++) {
    const origIdx = chosen[k];
    const heroScore = contrasts[origIdx] * quality[origIdx];
    if (heroScore > bestHeroScore) {
      bestHeroScore = heroScore;
      heroIndex = k;
    }
  }
  return { frames: chosen.map((i) => samples[i]), heroIndex, hasMotion: true };
}

function drawFilmSlot(png, dst32, fr, fi, sx, sy, slotW, slotH, opts) {
  fillCheckerboard(png, dst32, sx, sy, slotW, slotH, opts.tile);
  strokeRect(png, dst32, sx, sy, slotW, slotH, 1, opts.borderR ?? 148, opts.borderG ?? 163, opts.borderB ?? 184);
  blitFittedFrame(png, fr, sx + opts.padX, sy + opts.padTop, slotW - opts.padX * 2, slotH - opts.padTop - opts.padX);
  fillRect(png, dst32, sx + 2, sy + 2, opts.pillW, opts.pillH, opts.pillBgR ?? 15, opts.pillBgG ?? 23, opts.pillBgB ?? 42, 255);
  drawBitmapText(png, dst32, `F${fi + 1}`, sx + opts.pillTextX, sy + opts.pillTextY, 1, 248, 250, 252);
  if (opts.drawArrow) {
    drawBitmapText(png, dst32, '>', sx + slotW + 2, sy + Math.floor((slotH - opts.arrowOff) / 2), 2, 244, 63, 94);
  }
}

/**
 * Encodes a single decoded RGBA frame (e.g. an animated GIF's selected Hero keyframe)
 * into a crisp RGB PNG buffer for precision single-cell inspection.
 * Never upscales; caps the longest edge at maxEdge (default 1024px) to protect memory/disk.
 */
export function encodeFrameToPng(frame, { maxEdge = 1024 } = {}) {
  if (!frame || !frame.data) return null;
  const fw = frame.width;
  const fh = frame.height;
  if (!Number.isInteger(fw) || !Number.isInteger(fh) || fw <= 0 || fh <= 0 || fw * fh > 16_000_000) return null;
  const expectedBytes = fw * fh * 4;
  const src = frame.data;
  if (src.length < expectedBytes) return null;
  const limit = Math.max(64, Number(maxEdge) || 1024);
  const longest = Math.max(fw, fh);
  const scale = longest > limit ? limit / longest : 1;
  const outW = Math.max(1, Math.round(fw * scale));
  const outH = Math.max(1, Math.round(fh * scale));

  const png = new PNG({ width: outW, height: outH });
  const dst32 =
    IS_LE && png.data.byteOffset % 4 === 0
      ? new Uint32Array(png.data.buffer, png.data.byteOffset, png.data.byteLength >> 2)
      : null;

  let hasAlpha = false;
  for (let i = 3; i < expectedBytes; i += 4) {
    if (src[i] < 255) {
      hasAlpha = true;
      break;
    }
  }
  if (hasAlpha) {
    fillCheckerboard(png, dst32, 0, 0, outW, outH, 12);
  }

  if (outW === fw && outH === fh) {
    const dst = png.data;
    if (!hasAlpha) {
      dst.set(src.length === expectedBytes ? src : src.subarray(0, expectedBytes));
    } else {
      for (let i = 0; i < expectedBytes; i += 4) {
        const a = src[i + 3];
        if (a === 255) {
          dst[i] = src[i];
          dst[i + 1] = src[i + 1];
          dst[i + 2] = src[i + 2];
          dst[i + 3] = 255;
        } else if (a > 0) {
          const inv = 255 - a;
          dst[i] = ((src[i] * a + dst[i] * inv + 127) / 255) | 0;
          dst[i + 1] = ((src[i + 1] * a + dst[i + 1] * inv + 127) / 255) | 0;
          dst[i + 2] = ((src[i + 2] * a + dst[i + 2] * inv + 127) / 255) | 0;
          dst[i + 3] = 255;
        }
      }
    }
  } else {
    blitFittedFrame(png, frame, 0, 0, outW, outH, { exactFit: true });
  }

  return PNG.sync.write(png, { colorType: 2, inputHasAlpha: true, filterType: 4, deflateLevel: 6 });
}

/**
 * Stitches up to 16 stickers into a high-clarity numbered contact-sheet PNG.
 * True motion GIFs render a large Hero keyframe (top ~64% full width for crisp faces/text)
 * paired with a chronological F1>F2>F3 motion strip below; visually-static pseudo-GIFs
 * collapse to 1 full-size crisp frame.
 */
export function buildContactSheet(entries, { cellSize = 400, cols = 4, pad = 16 } = {}) {
  const sheetItems = [];
  const directItems = [];

  for (const entry of entries) {
    let decoded = null;
    try {
      decoded = decodeImageRGBA(entry.buffer, { maxGifSamples: 4, densePeaks: true });
    } catch {
      const fmt = detectImageFormat(entry.buffer);
      if (fmt === 'webp') {
        directItems.push(entry);
        continue;
      }
      if (fmt === 'gif') {
        try {
          decoded = decodeImageRGBA(entry.buffer, { maxGifSamples: 1, densePeaks: false, salvageFirstFrame: true });
        } catch {}
      }
    }
    if (!decoded) continue;
    if (decoded.samples.length > 0) {
      const motion = decoded.animated
        ? selectDiverseMotionFrames(decoded.samples, 3)
        : { frames: [decoded.samples[0]], heroIndex: 0, hasMotion: false };
      decoded.samples = motion.frames;
      const heroIndex = motion.heroIndex || 0;
      sheetItems.push({
        ...entry,
        decoded,
        displayFrames: motion.frames,
        heroIndex,
        heroFrame: motion.frames[heroIndex] || motion.frames[0] || null,
        hasMotion: motion.hasMotion,
      });
    } else if (detectImageFormat(entry.buffer) === 'webp') {
      directItems.push(entry);
    }
  }

  if (sheetItems.length === 0) return { pngBuffer: null, sheetItems: [], directItems };

  const actualCols = Math.min(cols, sheetItems.length);
  const rows = Math.ceil(sheetItems.length / actualCols);
  const headerH = 38;
  const cellW = Math.max(240, cellSize);
  const cellH = Math.round(cellW * 0.94) + headerH;
  const width = pad + actualCols * (cellW + pad);
  const height = pad + rows * (cellH + pad);

  const png = new PNG({ width, height });
  const dst32 =
    IS_LE && png.data.byteOffset % 4 === 0
      ? new Uint32Array(png.data.buffer, png.data.byteOffset, png.data.byteLength >> 2)
      : null;
  fillRect(png, dst32, 0, 0, width, height, 241, 245, 249, 255);

  sheetItems.forEach((item, idx) => {
    const num = idx + 1;
    item.cellNumber = num;
    const x0 = pad + (idx % actualCols) * (cellW + pad);
    const y0 = pad + Math.floor(idx / actualCols) * (cellH + pad);

    fillRect(png, dst32, x0, y0, cellW, cellH, 255, 255, 255, 255);
    strokeRect(png, dst32, x0, y0, cellW, cellH, 2, 203, 213, 225);
    fillRect(png, dst32, x0 + 2, y0 + 2, cellW - 4, headerH - 2, 248, 250, 252, 255);
    fillRect(png, dst32, x0 + 2, y0 + headerH, cellW - 4, 1, 226, 232, 240, 255);

    const label = `#${num}`;
    fillRect(png, dst32, x0 + 8, y0 + 6, label.length * 18 + 14, 26, 37, 99, 235, 255);
    drawBitmapText(png, dst32, label, x0 + 15, y0 + 9, 3, 255, 255, 255);

    const frames = item.displayFrames || item.decoded.samples;
    const isAnim = Boolean(item.hasMotion && frames.length > 1);
    const imgX = x0 + 8;
    const imgY = y0 + headerH + 7;
    const imgW = cellW - 16;
    const imgH = cellH - headerH - 14;

    if (isAnim) {
      const seqLabel = frames.length >= 3 ? 'GIF 1>2>3' : 'GIF 1>2';
      const gifW = seqLabel.length * 12 + 12;
      fillRect(png, dst32, x0 + cellW - gifW - 8, y0 + 7, gifW, 24, 219, 39, 119, 255);
      drawBitmapText(png, dst32, seqLabel, x0 + cellW - gifW - 2, y0 + 12, 2, 255, 255, 255);

      fillRect(png, dst32, imgX, imgY, imgW, imgH, 30, 41, 59, 255);
      for (let sx = imgX + 8; sx < imgX + imgW - 10; sx += 18) {
        fillRect(png, dst32, sx, imgY + 3, 8, 5, 226, 232, 240, 255);
        fillRect(png, dst32, sx, imgY + imgH - 8, 8, 5, 226, 232, 240, 255);
      }

      const innerX = imgX + 6;
      const innerY = imgY + 12;
      const innerW = imgW - 12;
      const innerH = imgH - 24;

      const heroIdx = Math.min(frames.length - 1, Math.max(0, Number(item.heroIndex || 0)));
      const heroFrame = frames[heroIdx] || frames[0];
      const heroAspect = heroFrame && heroFrame.height > 0 ? heroFrame.width / heroFrame.height : 1.5;
      const useSideBySide = heroAspect < 1.32;

      if (useSideBySide) {
        // Square/portrait GIF: enlarged Left Hero (~260x338, +59%..+157% more face pixels!) + Right vertical F1>F2>F3 strip
        const gapX = 8;
        const stripW = Math.max(76, Math.round((innerW - gapX) * 0.285));
        const heroW = innerW - stripW - gapX;
        const stripX = innerX + heroW + gapX;

        drawFilmSlot(png, dst32, heroFrame, heroIdx, innerX, innerY, heroW, innerH, {
          tile: 8,
          padX: 2,
          padTop: 2,
          pillW: 22,
          pillH: 13,
          pillTextX: 5,
          pillTextY: 5,
          pillBgR: 217,
          pillBgG: 119,
          pillBgB: 6,
          borderR: 245,
          borderG: 158,
          borderB: 11,
          drawArrow: false,
        });

        const gapY = 8;
        const slotH = Math.floor((innerH - gapY * (frames.length - 1)) / frames.length);
        frames.forEach((fr, fi) => {
          const isHeroSlot = fi === heroIdx;
          const sy = innerY + fi * (slotH + gapY);
          drawFilmSlot(png, dst32, fr, fi, stripX, sy, stripW, slotH, {
            tile: 6,
            padX: 1,
            padTop: 1,
            pillW: 20,
            pillH: 12,
            pillTextX: 4,
            pillTextY: 5,
            pillBgR: isHeroSlot ? 217 : 15,
            pillBgG: isHeroSlot ? 119 : 23,
            pillBgB: isHeroSlot ? 6 : 42,
            borderR: isHeroSlot ? 245 : 148,
            borderG: isHeroSlot ? 158 : 163,
            borderB: isHeroSlot ? 11 : 184,
            drawArrow: false,
          });
          if (fi < frames.length - 1) {
            // Downward flow indicator between vertical strip frames
            const ax = stripX + Math.floor(stripW / 2);
            const ay = sy + slotH + 2;
            fillRect(png, dst32, ax - 4, ay, 9, 2, 248, 250, 252, 255);
            fillRect(png, dst32, ax - 2, ay + 2, 5, 2, 248, 250, 252, 255);
            fillRect(png, dst32, ax, ay + 4, 1, 1, 248, 250, 252, 255);
          }
        });
      } else {
        // Landscape GIF: enlarged Top Hero (~368x206) + Bottom horizontal F1>F2>F3 strip
        const gapY = 8;
        const heroH = Math.round((innerH - gapY) * 0.64);
        const stripY = innerY + heroH + gapY;
        const stripH = Math.max(48, innerH - heroH - gapY);

        drawFilmSlot(png, dst32, heroFrame, heroIdx, innerX, innerY, innerW, heroH, {
          tile: 8,
          padX: 2,
          padTop: 2,
          pillW: 22,
          pillH: 13,
          pillTextX: 5,
          pillTextY: 5,
          pillBgR: 217,
          pillBgG: 119,
          pillBgB: 6,
          borderR: 245,
          borderG: 158,
          borderB: 11,
          drawArrow: false,
        });

        const gapX = 12;
        const slotW = Math.floor((innerW - gapX * (frames.length - 1)) / frames.length);
        frames.forEach((fr, fi) => {
          const isHeroSlot = fi === heroIdx;
          drawFilmSlot(png, dst32, fr, fi, innerX + fi * (slotW + gapX), stripY, slotW, stripH, {
            tile: 6,
            padX: 1,
            padTop: 1,
            pillW: 20,
            pillH: 12,
            pillTextX: 4,
            pillTextY: 5,
            pillBgR: isHeroSlot ? 217 : 15,
            pillBgG: isHeroSlot ? 119 : 23,
            pillBgB: isHeroSlot ? 6 : 42,
            borderR: isHeroSlot ? 245 : 148,
            borderG: isHeroSlot ? 158 : 163,
            borderB: isHeroSlot ? 11 : 184,
            arrowOff: 12,
            drawArrow: fi < frames.length - 1,
          });
        });
      }
    } else {
      fillCheckerboard(png, dst32, imgX, imgY, imgW, imgH, 10);
      blitFittedFrame(png, frames[0], imgX + 4, imgY + 4, imgW - 8, imgH - 8);
    }
  });

  // Fully opaque contact sheet -> 24-bit RGB lossless PNG (Paeth filter + level 6: fast & ~14% smaller than RGBA!)
  const pngBuffer = PNG.sync.write(png, { colorType: 2, inputHasAlpha: true, filterType: 4, deflateLevel: 6 });
  return { pngBuffer, sheetItems, directItems };
}
