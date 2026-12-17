/**
 * 4-Stage Multi-Signal Pixel Cross-Verification Deduplication Engine (Pure JS)
 *
 * Solves the classic sticker-deduplication paradox:
 *   - True duplicates (re-saved JPEG/PNG, resized, slight compression noise, 1-2px border shift) -> CAUGHT
 *   - Near-lookalike DIFFERENT stickers:
 *       * Same character/series with different color/tint -> PRESERVED (chroma + channel mean guard)
 *       * Same template with different text/caption -> PRESERVED (4x4 local patch peak divergence)
 *       * Same face with localized expression/badge edit -> PRESERVED (local peak + outlier pixel ratio)
 *       * Same opening frame GIF with different animation -> PRESERVED (3-keyframe GIF cross-check)
 *       * Static image vs animated GIF -> PRESERVED (animation flag guard)
 */

const GRID = 16;
const GRID_PIXELS = GRID * GRID; // 256
const GRID_BYTES = GRID_PIXELS * 3; // 768

// Fast SWAR 32-bit Hamming weight
export function popcnt32(v) {
  v = v - ((v >>> 1) & 0x55555555);
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
  return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

/**
 * Parse a 128-bit dHash string ("<32hex>[:<6hex>]") into 4 uint32 words + optional RGB tuple.
 */
export function parseDHashWords(dhash) {
  if (!dhash || typeof dhash !== 'string') return null;
  const colon = dhash.indexOf(':');
  const hex = colon === -1 ? dhash : dhash.slice(0, colon);
  if (hex.length !== 32) return null;
  const words = new Uint32Array(4);
  for (let i = 0; i < 4; i++) {
    const w = parseInt(hex.slice(i * 8, i * 8 + 8), 16);
    if (Number.isNaN(w)) return null;
    words[i] = w >>> 0;
  }
  let rgb = null;
  if (colon !== -1 && dhash.length - colon - 1 === 6) {
    const c = dhash.slice(colon + 1);
    const r = parseInt(c.slice(0, 2), 16);
    const g = parseInt(c.slice(2, 4), 16);
    const b = parseInt(c.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      rgb = [r, g, b];
    }
  }
  return { words, rgb };
}

export function fastDHashDistance(parsedA, parsedB) {
  if (!parsedA || !parsedB) return 128;
  const wa = parsedA.words;
  const wb = parsedB.words;
  return (
    popcnt32(wa[0] ^ wb[0]) +
    popcnt32(wa[1] ^ wb[1]) +
    popcnt32(wa[2] ^ wb[2]) +
    popcnt32(wa[3] ^ wb[3])
  );
}

/**
 * Area-averaged (box-filtered) RGB downsampler over white matte for alpha transparency.
 * Shared by both 16x16 pixel cross-verification (dedup) and 9x9 dual-axis dHash (media).
 * Strides very large images cleanly so huge 2000px PNGs remain sub-millisecond.
 */
export function sampleAreaRGB(frame, cols, rows) {
  if (!frame || !frame.width || !frame.height || !frame.data) return null;
  const { width, height, data } = frame;
  const out = new Uint8Array(cols * rows * 3);

  for (let gy = 0; gy < rows; gy++) {
    const y0 = Math.floor((gy * height) / rows);
    const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) * height) / rows));
    const stepY = Math.max(1, Math.floor((y1 - y0) / 8));
    for (let gx = 0; gx < cols; gx++) {
      const x0 = Math.floor((gx * width) / cols);
      const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) * width) / cols));
      const stepX = Math.max(1, Math.floor((x1 - x0) / 8));

      let sr = 0;
      let sg = 0;
      let sb = 0;
      let count = 0;
      for (let y = y0; y < y1; y += stepY) {
        const rowOff = y * width;
        for (let x = x0; x < x1; x += stepX) {
          const idx = (rowOff + x) << 2;
          const a = data[idx + 3];
          if (a === 255) {
            sr += data[idx];
            sg += data[idx + 1];
            sb += data[idx + 2];
          } else if (a === 0) {
            sr += 255;
            sg += 255;
            sb += 255;
          } else {
            const af = a / 255;
            const inv = 255 * (1 - af);
            sr += data[idx] * af + inv;
            sg += data[idx + 1] * af + inv;
            sb += data[idx + 2] * af + inv;
          }
          count++;
        }
      }
      const o = (gy * cols + gx) * 3;
      const invN = count > 0 ? 1 / count : 1;
      out[o] = Math.round(sr * invN);
      out[o + 1] = Math.round(sg * invN);
      out[o + 2] = Math.round(sb * invN);
    }
  }
  return out;
}

export function computeAreaGrid16(frame) {
  return sampleAreaRGB(frame, GRID, GRID);
}

export function encodeGridBase64(grid) {
  return Buffer.from(grid.buffer, grid.byteOffset, grid.byteLength).toString('base64');
}

export function decodeGridBase64(b64) {
  if (!b64 || typeof b64 !== 'string') return null;
  const buf = Buffer.from(b64, 'base64');
  if (buf.length !== GRID_BYTES) return null;
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

/**
 * Compare two 16x16 RGB grids with ±1px micro-shift tolerance (handles 1-2px compression crop)
 * and compute 4 orthogonal metrics:
 *   - globalRgbMad: mean absolute RGB difference across all overlapping pixels
 *   - chromaMad: mean absolute chrominance (R-G, B-Y) difference (catches recolors!)
 *   - maxChannelMeanDiff: max(|meanR_a - meanR_b|, |meanG_a - meanG_b|, |meanB_a - meanB_b|)
 *   - peakBlockMad & peakBlockChroma: worst 4x4 local patch divergence (catches caption/face edits!)
 *   - outlierRatio: fraction of pixels with strong localized contrast change (|dR|+|dG|+|dB| > 55)
 */
export function compareGridPair(gridA, gridB, { shiftRange = 1 } = {}) {
  let best = null;
  const blockSum = new Float32Array(16);
  const blockChroma = new Float32Array(16);
  const blockCnt = new Uint16Array(16);

  for (let dy = -shiftRange; dy <= shiftRange; dy++) {
    for (let dx = -shiftRange; dx <= shiftRange; dx++) {
      blockSum.fill(0);
      blockChroma.fill(0);
      blockCnt.fill(0);

      let sumRgb = 0;
      let sumChroma = 0;
      let sumRa = 0;
      let sumGa = 0;
      let sumBa = 0;
      let sumRb = 0;
      let sumGb = 0;
      let sumBb = 0;
      let outliers = 0;
      let count = 0;

      const yStart = Math.max(0, -dy);
      const yEnd = Math.min(GRID, GRID - dy);
      const xStart = Math.max(0, -dx);
      const xEnd = Math.min(GRID, GRID - dx);

      for (let y = yStart; y < yEnd; y++) {
        const yb = y + dy;
        const by = y >> 2; // 0..3
        for (let x = xStart; x < xEnd; x++) {
          const xb = x + dx;
          const ia = (y * GRID + x) * 3;
          const ib = (yb * GRID + xb) * 3;

          const ra = gridA[ia];
          const ga = gridA[ia + 1];
          const ba = gridA[ia + 2];
          const rb = gridB[ib];
          const gb = gridB[ib + 1];
          const bb = gridB[ib + 2];

          sumRa += ra;
          sumGa += ga;
          sumBa += ba;
          sumRb += rb;
          sumGb += gb;
          sumBb += bb;

          const dr = Math.abs(ra - rb);
          const dg = Math.abs(ga - gb);
          const db = Math.abs(ba - bb);
          const rgbDiff = (dr + dg + db) / 3;

          // Chrominance difference (invariant to luminance shifts, hypersensitive to hue/tint recolor)
          const rgA = ra - ga;
          const rgB = rb - gb;
          const byA = ba - ((ra + ga) >> 1);
          const byB = bb - ((rb + gb) >> 1);
          const chromaDiff = (Math.abs(rgA - rgB) + Math.abs(byA - byB)) * 0.5;

          sumRgb += rgbDiff;
          sumChroma += chromaDiff;
          if (dr + dg + db > 96) {
            outliers++;
          }

          const bIdx = (by << 2) | (x >> 2);
          blockSum[bIdx] += rgbDiff;
          blockChroma[bIdx] += chromaDiff;
          blockCnt[bIdx]++;
          count++;
        }
      }

      const globalRgbMad = sumRgb / count;
      const chromaMad = sumChroma / count;
      const maxChannelMeanDiff = Math.max(
        Math.abs(sumRa - sumRb),
        Math.abs(sumGa - sumGb),
        Math.abs(sumBa - sumBb),
      ) / count;
      const outlierRatio = outliers / count;

      let peakBlockMad = 0;
      let peakBlockChroma = 0;
      for (let b = 0; b < 16; b++) {
        if (blockCnt[b] < 6) continue;
        const bm = blockSum[b] / blockCnt[b];
        const bc = blockChroma[b] / blockCnt[b];
        if (bm > peakBlockMad) peakBlockMad = bm;
        if (bc > peakBlockChroma) peakBlockChroma = bc;
      }

      // Composite error favors zero shift when equal
      const score = globalRgbMad + peakBlockMad * 0.45 + chromaMad * 0.5 + (dx === 0 && dy === 0 ? 0 : 0.25);
      if (!best || score < best.score) {
        best = {
          score,
          dx,
          dy,
          globalRgbMad,
          chromaMad,
          maxChannelMeanDiff,
          peakBlockMad,
          peakBlockChroma,
          outlierRatio,
        };
      }
    }
  }
  return best;
}

export const DEFAULT_DEDUP_THRESHOLDS = {
  maxDHashDist: 24,
  maxAspectDelta: 0.10,
  maxGlobalRgbMad: 11.5,
  maxChromaMad: 7.5,
  maxChannelMeanDiff: 10.0,
  maxPeakBlockMad: 22.0,
  maxPeakBlockChroma: 15.0,
  maxOutlierRatio: 0.055,
};

/**
 * Full 4-stage cross-verification between two visual fingerprints.
 * Every check must pass for the pair to be declared a true duplicate.
 */
export function verifyDuplicateFingerprints(fpA, fpB, thresholds = DEFAULT_DEDUP_THRESHOLDS) {
  if (!fpA || !fpB) return { duplicate: false, reason: 'missing_fp' };

  // Guard 1: Static vs animated GIF are NEVER duplicates
  if (Boolean(fpA.animated) !== Boolean(fpB.animated)) {
    return { duplicate: false, reason: 'animation_mismatch' };
  }

  // Guard 2: Aspect ratio check
  if (fpA.aspect > 0 && fpB.aspect > 0) {
    const ratioDiff = Math.abs(fpA.aspect - fpB.aspect) / Math.max(fpA.aspect, fpB.aspect);
    if (ratioDiff > thresholds.maxAspectDelta) {
      return { duplicate: false, reason: 'aspect_mismatch', ratioDiff };
    }
  }

  // Guard 3: Animated GIF frame count sanity (different length animations)
  if (fpA.animated && fpA.frameCount >= 4 && fpB.frameCount >= 4) {
    const fcDiff = Math.abs(fpA.frameCount - fpB.frameCount) / Math.max(fpA.frameCount, fpB.frameCount);
    if (fcDiff > 0.25) {
      return { duplicate: false, reason: 'gif_frame_count_mismatch', fcDiff };
    }
  }

  // Stage 1: Fast 128-bit dual-axis dHash pre-filter
  const pA = fpA._parsedDHash || parseDHashWords(fpA.dhash);
  const pB = fpB._parsedDHash || parseDHashWords(fpB.dhash);
  const dhashDist = fastDHashDistance(pA, pB);
  if (dhashDist > thresholds.maxDHashDist) {
    return { duplicate: false, reason: 'dhash_far', dhashDist };
  }

  // Stage 2: Pixel-level cross-verification across all keyframes (1 for static, 3 for GIF)
  const gridsA = fpA._grids || (fpA.grids || []).map(decodeGridBase64).filter(Boolean);
  const gridsB = fpB._grids || (fpB.grids || []).map(decodeGridBase64).filter(Boolean);
  if (gridsA.length === 0 || gridsB.length === 0) {
    // Fallback when pixel grids unavailable (e.g. legacy entries before migration): ultra-strict dHash + RGB guard
    if (pA?.rgb && pB?.rgb) {
      const rgbSum =
        Math.abs(pA.rgb[0] - pB.rgb[0]) +
        Math.abs(pA.rgb[1] - pB.rgb[1]) +
        Math.abs(pA.rgb[2] - pB.rgb[2]);
      if (rgbSum > 12) return { duplicate: false, reason: 'legacy_color_diff', rgbSum };
    }
    return { duplicate: dhashDist <= 3, reason: dhashDist <= 3 ? 'legacy_strict_dhash' : 'legacy_dhash_far', dhashDist };
  }

  if (fpA.animated && gridsA.length !== gridsB.length) {
    return { duplicate: false, reason: 'gif_keyframe_count_mismatch' };
  }

  const pairCount = Math.min(gridsA.length, gridsB.length);
  let worstMetrics = null;
  for (let i = 0; i < pairCount; i++) {
    const m = compareGridPair(gridsA[i], gridsB[i]);
    if (!worstMetrics || m.score > worstMetrics.score) worstMetrics = m;

    if (m.chromaMad > thresholds.maxChromaMad || m.maxChannelMeanDiff > thresholds.maxChannelMeanDiff) {
      return { duplicate: false, reason: 'color_or_recolor_mismatch', frame: i, dhashDist, metrics: m };
    }
    if (m.globalRgbMad > thresholds.maxGlobalRgbMad) {
      return { duplicate: false, reason: 'global_pixel_mismatch', frame: i, dhashDist, metrics: m };
    }
    if (m.peakBlockMad > thresholds.maxPeakBlockMad || m.peakBlockChroma > thresholds.maxPeakBlockChroma) {
      return { duplicate: false, reason: 'local_patch_edit_detected', frame: i, dhashDist, metrics: m };
    }
    if (m.outlierRatio > thresholds.maxOutlierRatio) {
      return { duplicate: false, reason: 'outlier_pixels_detected', frame: i, dhashDist, metrics: m };
    }
  }

  return { duplicate: true, reason: 'pixel_cross_verified', dhashDist, metrics: worstMetrics };
}

/**
 * In-memory deduplicator using fast short-circuit pre-filters (SHA-256, animation flag,
 * aspect ratio, 32-bit SWAR dHash) followed by full 16x16 pixel cross-verification.
 */
export class DedupIndex {
  constructor(initialFingerprints = [], thresholds = DEFAULT_DEDUP_THRESHOLDS) {
    this.thresholds = thresholds;
    this.entries = [];
    this.bySha = new Set();
    for (const fp of initialFingerprints) {
      this.add(fp);
    }
  }

  _prepare(fp) {
    if (!fp) return null;
    if (!(fp._parsedDHash?.words instanceof Uint32Array) && fp.dhash) {
      Object.defineProperty(fp, '_parsedDHash', {
        value: parseDHashWords(fp.dhash),
        enumerable: false,
        writable: true,
        configurable: true,
      });
    }
    const hasTypedGrids = Array.isArray(fp._grids) && fp._grids.length > 0 && fp._grids.every((g) => g instanceof Uint8Array);
    if (!hasTypedGrids && Array.isArray(fp.grids)) {
      Object.defineProperty(fp, '_grids', {
        value: fp.grids.map((g) => (g instanceof Uint8Array ? g : decodeGridBase64(g))).filter(Boolean),
        enumerable: false,
        writable: true,
        configurable: true,
      });
    }
    return fp;
  }

  add(fp, sha256 = null, getBuffer = null) {
    if (sha256) this.bySha.add(sha256);
    if (!fp) return;
    if (fp.sha256) this.bySha.add(fp.sha256);
    if (getBuffer) {
      Object.defineProperty(fp, '_getBuffer', {
        value: getBuffer,
        enumerable: false,
        writable: true,
        configurable: true,
      });
    }
    this.entries.push(this._prepare(fp));
  }

  hasExactHash(sha256) {
    return Boolean(sha256 && this.bySha.has(sha256));
  }

  findDuplicate(candidateFp, sha256 = null, { upgradeGifFp = null, getCandidateBuffer = null } = {}) {
    if (sha256 && this.bySha.has(sha256)) {
      return { duplicate: true, reason: 'exact_sha256' };
    }
    if (!candidateFp || this.entries.length === 0) {
      return { duplicate: false, reason: 'unique' };
    }
    const cand = this._prepare(candidateFp);
    const maxDist = this.thresholds.maxDHashDist;
    const candAnim = Boolean(cand.animated);
    const candAspect = cand.aspect || 0;

    for (let i = 0; i < this.entries.length; i++) {
      const existing = this.entries[i];
      if (Boolean(existing.animated) !== candAnim) continue;
      if (candAspect > 0 && existing.aspect > 0) {
        const rd = Math.abs(candAspect - existing.aspect) / Math.max(candAspect, existing.aspect);
        if (rd > this.thresholds.maxAspectDelta) continue;
      }
      if (cand._parsedDHash && existing._parsedDHash) {
        if (fastDHashDistance(cand._parsedDHash, existing._parsedDHash) > maxDist) continue;
      }
      let verdict = verifyDuplicateFingerprints(cand, existing, this.thresholds);
      // Lazy 3-keyframe upgrade: when two animated GIFs match on frame 0 OR one side was already upgraded
      if (
        (verdict.duplicate || verdict.reason === 'gif_keyframe_count_mismatch') &&
        candAnim &&
        upgradeGifFp &&
        (!cand.fullKeyframes || !existing.fullKeyframes)
      ) {
        if (!cand.fullKeyframes && getCandidateBuffer) {
          const upgraded = upgradeGifFp(getCandidateBuffer());
          if (upgraded) {
            Object.assign(cand, upgraded);
            delete cand._grids;
          }
          this._prepare(cand);
        }
        if (!existing.fullKeyframes && existing._getBuffer) {
          const upgraded = upgradeGifFp(existing._getBuffer());
          if (upgraded) {
            Object.assign(existing, upgraded);
            delete existing._grids;
          }
          this._prepare(existing);
        }
        verdict = verifyDuplicateFingerprints(cand, existing, this.thresholds);
      }
      if (verdict.duplicate) return verdict;
    }
    return { duplicate: false, reason: 'unique' };
  }
}
