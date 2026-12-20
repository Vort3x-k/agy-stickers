import { PNG } from 'pngjs';
import { decodeImageRGBA } from './media.mjs';

const MAX_SHEET_PIXELS = 36_000_000; // 36 MP safety cap
const MIN_AUTO_DIM = 280;
const MIN_AUTO_CELL_PX = 64;
const MAX_AUTO_GRID = 6;
const MAX_MANUAL_GRID = 8;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Box-downsample RGBA image to max edge `maxEdge` for fast, noise-resistant projection analysis.
 */
function downsampleRGBA(frame, maxEdge = 512) {
  const { width, height, data } = frame;
  const longest = Math.max(width, height);
  if (longest <= maxEdge) {
    return { width, height, data, sx: 1, sy: 1 };
  }
  const scale = maxEdge / longest;
  const dw = Math.max(16, Math.round(width * scale));
  const dh = Math.max(16, Math.round(height * scale));
  const out = new Uint8Array(dw * dh * 4);
  const sx = width / dw;
  const sy = height / dh;

  for (let y = 0; y < dh; y++) {
    const y0 = Math.floor(y * sy);
    const y1 = Math.max(y0 + 1, Math.min(height, Math.ceil((y + 1) * sy)));
    for (let x = 0; x < dw; x++) {
      const x0 = Math.floor(x * sx);
      const x1 = Math.max(x0 + 1, Math.min(width, Math.ceil((x + 1) * sx)));
      let sr = 0;
      let sg = 0;
      let sb = 0;
      let sa = 0;
      let cnt = 0;
      const stepY = y1 - y0 > 4 ? Math.ceil((y1 - y0) / 4) : 1;
      const stepX = x1 - x0 > 4 ? Math.ceil((x1 - x0) / 4) : 1;
      for (let py = y0; py < y1; py += stepY) {
        const row = py * width;
        for (let px = x0; px < x1; px += stepX) {
          const p = (row + px) << 2;
          sr += data[p];
          sg += data[p + 1];
          sb += data[p + 2];
          sa += data[p + 3];
          cnt++;
        }
      }
      const o = (y * dw + x) << 2;
      out[o] = Math.round(sr / cnt);
      out[o + 1] = Math.round(sg / cnt);
      out[o + 2] = Math.round(sb / cnt);
      out[o + 3] = Math.round(sa / cnt);
    }
  }
  return { width: dw, height: dh, data: out, sx, sy };
}

/**
 * Classify image border background: 'transparent' | 'solid' | 'none'.
 */
function analyzeBackground(work) {
  const { width: w, height: h, data } = work;
  const stripX = Math.max(2, Math.floor(w * 0.02));
  const stripY = Math.max(2, Math.floor(h * 0.02));
  let total = 0;
  let transparent = 0;
  const buckets = new Map();

  const samplePx = (x, y) => {
    const p = (y * w + x) << 2;
    total++;
    const a = data[p + 3];
    if (a < 20) {
      transparent++;
      return;
    }
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    let rec = buckets.get(key);
    if (!rec) {
      rec = { c: 0, r: 0, g: 0, b: 0 };
      buckets.set(key, rec);
    }
    rec.c++;
    rec.r += r;
    rec.g += g;
    rec.b += b;
  };

  for (let y = 0; y < stripY; y++) {
    for (let x = 0; x < w; x++) samplePx(x, y);
  }
  for (let y = h - stripY; y < h; y++) {
    for (let x = 0; x < w; x++) samplePx(x, y);
  }
  for (let y = stripY; y < h - stripY; y++) {
    for (let x = 0; x < stripX; x++) samplePx(x, y);
    for (let x = w - stripX; x < w; x++) samplePx(x, y);
  }

  if (total === 0) return { kind: 'none', r: 255, g: 255, b: 255 };
  if (transparent / total >= 0.52) {
    return { kind: 'transparent', r: 0, g: 0, b: 0 };
  }

  let best = null;
  for (const rec of buckets.values()) {
    if (!best || rec.c > best.c) best = rec;
  }
  if (!best || best.c === 0) return { kind: 'none', r: 255, g: 255, b: 255 };
  const bgR = Math.round(best.r / best.c);
  const bgG = Math.round(best.g / best.c);
  const bgB = Math.round(best.b / best.c);

  // Measure fraction of border pixels within tight color distance of modal bg
  let nearBg = 0;
  const checkPx = (x, y) => {
    const p = (y * w + x) << 2;
    if (data[p + 3] < 20) return;
    const dr = Math.abs(data[p] - bgR);
    const dg = Math.abs(data[p + 1] - bgG);
    const db = Math.abs(data[p + 2] - bgB);
    if (dr + dg + db <= 36 && Math.max(dr, dg, db) <= 20) nearBg++;
  };
  for (let y = 0; y < stripY; y++) for (let x = 0; x < w; x++) checkPx(x, y);
  for (let y = h - stripY; y < h; y++) for (let x = 0; x < w; x++) checkPx(x, y);
  for (let y = stripY; y < h - stripY; y++) {
    for (let x = 0; x < stripX; x++) checkPx(x, y);
    for (let x = w - stripX; x < w; x++) checkPx(x, y);
  }

  if (nearBg / total >= 0.62) {
    return { kind: 'solid', r: bgR, g: bgG, b: bgB };
  }
  return { kind: 'none', r: bgR, g: bgG, b: bgB };
}

function isFgPixel(data, p, bg) {
  const a = data[p + 3];
  if (a < 24) return false;
  if (bg.kind === 'transparent') return true;
  const dr = Math.abs(data[p] - bg.r);
  const dg = Math.abs(data[p + 1] - bg.g);
  const db = Math.abs(data[p + 2] - bg.b);
  return dr + dg + db > 38 || Math.max(dr, dg, db) > 22;
}

/**
 * Compute per-cell visual statistics (foreground ratio, internal edge energy, color std, 4x4 signature, fg bbox coverage).
 */
function measureCellStats(work, bg, x0, x1, y0, y1) {
  const { width: w, data } = work;
  const cw = Math.max(1, x1 - x0);
  const ch = Math.max(1, y1 - y0);
  const stepX = cw > 48 ? 2 : 1;
  const stepY = ch > 48 ? 2 : 1;

  let total = 0;
  let fgCount = 0;
  let minFx = x1;
  let maxFx = x0;
  let minFy = y1;
  let maxFy = y0;
  let edgeSum = 0;
  let edgeCnt = 0;
  let sumL = 0;
  let sumL2 = 0;
  const colorBuckets = new Map();
  const sigR = new Float64Array(16);
  const sigG = new Float64Array(16);
  const sigB = new Float64Array(16);
  const sigC = new Uint32Array(16);

  for (let y = y0; y < y1; y += stepY) {
    const row = y * w;
    const by = Math.min(3, Math.floor(((y - y0) * 4) / ch));
    for (let x = x0; x < x1; x += stepX) {
      const p = (row + x) << 2;
      total++;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const a = data[p + 3];
      const lum = a < 20 ? 255 : 0.299 * r + 0.587 * g + 0.114 * b;
      sumL += lum;
      sumL2 += lum * lum;
      const bKey = a < 20 ? -1 : ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      colorBuckets.set(bKey, (colorBuckets.get(bKey) || 0) + 1);

      const bx = Math.min(3, Math.floor(((x - x0) * 4) / cw));
      const bi = by * 4 + bx;
      sigR[bi] += a < 20 ? 255 : r;
      sigG[bi] += a < 20 ? 255 : g;
      sigB[bi] += a < 20 ? 255 : b;
      sigC[bi]++;

      if (bg.kind !== 'none' && isFgPixel(data, p, bg)) {
        fgCount++;
        if (x < minFx) minFx = x;
        if (x > maxFx) maxFx = x;
        if (y < minFy) minFy = y;
        if (y > maxFy) maxFy = y;
      }

      if (x + stepX < x1 && y + stepY < y1) {
        const pr = (row + x + stepX) << 2;
        const pd = ((y + stepY) * w + x) << 2;
        const gx = Math.abs(r - data[pr]) + Math.abs(g - data[pr + 1]) + Math.abs(b - data[pr + 2]) + Math.abs(a - data[pr + 3]);
        const gy = Math.abs(r - data[pd]) + Math.abs(g - data[pd + 1]) + Math.abs(b - data[pd + 2]) + Math.abs(a - data[pd + 3]);
        edgeSum += (gx + gy) / 6;
        edgeCnt++;
      }
    }
  }

  const fgRatio = total > 0 ? fgCount / total : 0;
  const edgeEnergy = edgeCnt > 0 ? edgeSum / edgeCnt : 0;
  const meanL = total > 0 ? sumL / total : 0;
  const lumaStd = Math.sqrt(Math.max(0, (total > 0 ? sumL2 / total : 0) - meanL * meanL));
  let maxBucket = 0;
  for (const c of colorBuckets.values()) {
    if (c > maxBucket) maxBucket = c;
  }
  const modalRatio = total > 0 ? maxBucket / total : 1;
  const bboxW = fgCount > 0 ? (maxFx - minFx + 1) / cw : 0;
  const bboxH = fgCount > 0 ? (maxFy - minFy + 1) / ch : 0;

  // For gutter sheets, align the 4x4 cell signature to the foreground bounding box so shifted identical wallpaper tiles
  // register near-zero inter-cell diversity while distinct sticker characters remain clearly diverse.
  if (bg.kind !== 'none' && fgCount > 16 && maxFx > minFx && maxFy > minFy) {
    sigR.fill(0);
    sigG.fill(0);
    sigB.fill(0);
    sigC.fill(0);
    const fw = maxFx - minFx + 1;
    const fh = maxFy - minFy + 1;
    for (let y = minFy; y <= maxFy; y += stepY) {
      const row = y * w;
      const by = Math.min(3, Math.floor(((y - minFy) * 4) / fh));
      for (let x = minFx; x <= maxFx; x += stepX) {
        const p = (row + x) << 2;
        const a = data[p + 3];
        const bx = Math.min(3, Math.floor(((x - minFx) * 4) / fw));
        const bi = by * 4 + bx;
        sigR[bi] += a < 20 ? 255 : data[p];
        sigG[bi] += a < 20 ? 255 : data[p + 1];
        sigB[bi] += a < 20 ? 255 : data[p + 2];
        sigC[bi]++;
      }
    }
  }

  const sig = new Float32Array(48);
  for (let i = 0; i < 16; i++) {
    const c = sigC[i] || 1;
    sig[i * 3] = sigR[i] / c;
    sig[i * 3 + 1] = sigG[i] / c;
    sig[i * 3 + 2] = sigB[i] / c;
  }
  return { fgRatio, edgeEnergy, lumaStd, modalRatio, bboxW, bboxH, sig };
}

function meanCellPairwiseMad(sigs) {
  if (sigs.length < 2) return 0;
  let sum = 0;
  let pairs = 0;
  const cap = Math.min(sigs.length, 16);
  for (let i = 0; i < cap; i++) {
    for (let j = i + 1; j < cap; j++) {
      let d = 0;
      const a = sigs[i];
      const b = sigs[j];
      for (let k = 0; k < 48; k++) d += Math.abs(a[k] - b[k]);
      sum += d / 48;
      pairs++;
    }
  }
  return pairs > 0 ? sum / pairs : 0;
}

/**
 * Find the cleanest valley cut within [lo, hi] in an occupancy array.
 */
function findValleyCut(occ, lo, hi, ideal, maxLow = 0.025) {
  const a = clamp(Math.floor(lo), 1, occ.length - 2);
  const b = clamp(Math.ceil(hi), a, occ.length - 2);
  let bestVal = Infinity;
  let bestIdx = clamp(Math.round(ideal), a, b);

  // First look for contiguous zero/near-zero gutter runs and pick the run closest to `ideal` (tie-break: widest run)
  let bestRunCenter = -1;
  let bestRunWidth = 0;
  let bestRunScore = -Infinity;
  let runStart = -1;
  for (let i = a; i <= b + 1; i++) {
    const isLow = i <= b && occ[i] <= maxLow;
    if (isLow) {
      if (runStart < 0) runStart = i;
    } else if (runStart >= 0) {
      const runEnd = i - 1;
      const runW = runEnd - runStart + 1;
      const center = (runStart + runEnd) / 2;
      let runMin = Infinity;
      for (let k = runStart; k <= runEnd; k++) if (occ[k] < runMin) runMin = occ[k];
      const distNorm = Math.abs(center - ideal) / Math.max(1, b - a + 1);
      const sc = (1 - runMin / (maxLow + 1e-6)) * 2.0 + Math.min(1.5, runW / 6) - distNorm * 0.9;
      if (sc > bestRunScore) {
        bestRunScore = sc;
        bestRunCenter = Math.round(center);
        bestRunWidth = runW;
      }
      runStart = -1;
    }
    if (i <= b && occ[i] < bestVal) {
      bestVal = occ[i];
      bestIdx = i;
    }
  }

  if (bestRunCenter >= 0) {
    return { pos: bestRunCenter, occ: occ[bestRunCenter], valleyWidth: bestRunWidth };
  }
  return { pos: bestIdx, occ: bestVal, valleyWidth: 0 };
}

/**
 * Check whether an axis interval [a, b) still conceals a clean full-span zero-foreground gutter inside its middle region
 * (catching under-split grids like merging 2 panels of a 2x3 comic into one wide column of a bogus 2x2).
 */
function hasInternalCleanSplit(occ, a, b) {
  const span = b - a;
  if (span < 28) return false;
  const margin = Math.max(8, Math.floor(span * 0.2));
  const lo = a + margin;
  const hi = b - margin;
  if (hi <= lo + 2) return false;

  let runStart = -1;
  for (let i = lo; i <= hi + 1; i++) {
    const isZero = i <= hi && occ[i] <= 0.004;
    if (isZero) {
      if (runStart < 0) runStart = i;
    } else if (runStart >= 0) {
      const runEnd = i - 1;
      if (runEnd - runStart + 1 >= 3) {
        let leftPk = 0;
        let leftThick = 0;
        for (let k = a; k < runStart; k++) {
          if (occ[k] > leftPk) leftPk = occ[k];
          if (occ[k] >= 0.05) leftThick++;
        }
        let rightPk = 0;
        let rightThick = 0;
        for (let k = runEnd + 1; k < b; k++) {
          if (occ[k] > rightPk) rightPk = occ[k];
          if (occ[k] >= 0.05) rightThick++;
        }
        // Only reject when BOTH halves carry substantial panel thickness (>=22% of cell span),
        // so caption labels sitting below an image inside the same cell are never mistaken for an unsplit row.
        if (leftPk >= 0.14 && rightPk >= 0.14 && leftThick >= span * 0.22 && rightThick >= span * 0.22) {
          return true;
        }
      }
      runStart = -1;
    }
  }
  return false;
}

/**
 * Extract all clean full-span zero/near-zero gutter centers inside [lo, hi) bounded by strong foreground bands.
 */
function extractCleanValleys(occ, lo, hi) {
  const valleys = [];
  let runStart = -1;
  const edgePad = Math.max(8, Math.floor((hi - lo) * 0.08));
  const start = lo + edgePad;
  const end = hi - edgePad;
  if (end <= start + 4) return valleys;

  for (let i = start; i <= end + 1; i++) {
    const isLow = i <= end && occ[i] <= 0.006;
    if (isLow) {
      if (runStart < 0) runStart = i;
    } else if (runStart >= 0) {
      const runEnd = i - 1;
      const width = runEnd - runStart + 1;
      if (width >= 3) {
        const center = Math.round((runStart + runEnd) / 2);
        let mn = 1;
        for (let k = runStart; k <= runEnd; k++) if (occ[k] < mn) mn = occ[k];
        valleys.push({ pos: center, occ: mn, valleyWidth: width });
      }
      runStart = -1;
    }
  }
  return valleys;
}

/**
 * Evaluate a single candidate (colCuts, rowCuts) on work projection arrays for Method A.
 */
function evaluateGutterCandidate(frame, work, bg, occX, occY, colCuts, rowCuts, maxCutOcc, meanCutOcc, minValleyW, maxReg = 1.4) {
  const { sx, sy } = work;
  const cols = colCuts.length - 1;
  const rows = rowCuts.length - 1;
  if (rows < 2 || cols < 2 || rows > MAX_AUTO_GRID || cols > MAX_AUTO_GRID) return null;
  if (maxCutOcc > 0.032 || meanCutOcc > 0.014) return null;
  if (minValleyW < 2 && maxCutOcc > 0.008) return null;

  let minSpanW = Infinity;
  let maxSpanW = 0;
  for (let c = 0; c < cols; c++) {
    const s = colCuts[c + 1] - colCuts[c];
    if (s < minSpanW) minSpanW = s;
    if (s > maxSpanW) maxSpanW = s;
    if (hasInternalCleanSplit(occX, colCuts[c], colCuts[c + 1])) return null;
  }
  let minSpanH = Infinity;
  let maxSpanH = 0;
  for (let r = 0; r < rows; r++) {
    const s = rowCuts[r + 1] - rowCuts[r];
    if (s < minSpanH) minSpanH = s;
    if (s > maxSpanH) maxSpanH = s;
    if (hasInternalCleanSplit(occY, rowCuts[r], rowCuts[r + 1])) return null;
  }
  if (minSpanW <= 0 || minSpanH <= 0) return null;
  if (minSpanW * sx < MIN_AUTO_CELL_PX || minSpanH * sy < MIN_AUTO_CELL_PX) return null;
  const regW = maxSpanW / minSpanW;
  const regH = maxSpanH / minSpanH;
  if (regW > maxReg || regH > maxReg) return null;

  const estAspect = ((colCuts[cols] - colCuts[0]) * sx / cols) / ((rowCuts[rows] - rowCuts[0]) * sy / rows);
  if (estAspect < 0.45 || estAspect > 2.25) return null;

  // Verify interior occupancy contrast in every row & col band (blocks single-object split!)
  let bandPeakOk = true;
  let bandMeanSum = 0;
  for (let c = 0; c < cols; c++) {
    let pk = 0;
    let sm = 0;
    const a = colCuts[c];
    const b = colCuts[c + 1];
    for (let x = a; x < b; x++) {
      if (occX[x] > pk) pk = occX[x];
      sm += occX[x];
    }
    if (pk < 0.14) bandPeakOk = false;
    bandMeanSum += sm / Math.max(1, b - a);
  }
  for (let r = 0; r < rows; r++) {
    let pk = 0;
    let sm = 0;
    const a = rowCuts[r];
    const b = rowCuts[r + 1];
    for (let y = a; y < b; y++) {
      if (occY[y] > pk) pk = occY[y];
      sm += occY[y];
    }
    if (pk < 0.14) bandPeakOk = false;
    bandMeanSum += sm / Math.max(1, b - a);
  }
  if (!bandPeakOk) return null;
  const meanBandOcc = bandMeanSum / (rows + cols);
  const contrastRatio = meanBandOcc / (meanCutOcc + 0.004);
  if (contrastRatio < 6.5) return null;

  // Per-cell content & diversity verification
  let populated = 0;
  const sigs = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const st = measureCellStats(work, bg, colCuts[c], colCuts[c + 1], rowCuts[r], rowCuts[r + 1]);
      if (
        st.fgRatio >= 0.045 &&
        st.fgRatio <= 0.95 &&
        st.edgeEnergy >= 4.2 &&
        st.bboxW >= 0.22 &&
        st.bboxH >= 0.22
      ) {
        populated++;
        sigs.push(st.sig);
      }
    }
  }
  const totalCells = rows * cols;
  const populatedRatio = populated / totalCells;
  if (populated < 4 || populatedRatio < 0.75) return null;

  // Reject repetitive patterns / symmetric decorative frames / checkerboard tiles (low inter-cell diversity)
  const cellDiv = meanCellPairwiseMad(sigs);
  if (cellDiv < 7.5) return null;

  const cleanScore = clamp(1 - maxCutOcc / 0.035, 0, 1) * 0.6 + clamp(1 - meanCutOcc / 0.016, 0, 1) * 0.4;
  const regScore = clamp(1 - (Math.max(regW, regH) - 1) / (maxReg - 0.95), 0, 1);
  const aspectDist = Math.abs(Math.log(estAspect));
  const aspectScore = clamp(1 - aspectDist / 0.85, 0, 1);
  const contrastScore = clamp((contrastRatio - 5) / 18, 0, 1);
  const confidence = clamp(
    0.38 * cleanScore + 0.24 * populatedRatio + 0.16 * regScore + 0.12 * contrastScore + 0.1 * aspectScore,
    0,
    0.99,
  );
  if (confidence < 0.72) return null;

  const selectionScore = confidence + Math.min(0.18, Math.log2(totalCells) * 0.045) + (minValleyW >= 3 ? 0.02 : 0);
  const origColCuts = colCuts.map((x, idx) =>
    idx === 0 ? Math.max(0, Math.round(x * sx)) : idx === cols ? Math.min(frame.width, Math.round(x * sx)) : Math.round(x * sx),
  );
  const origRowCuts = rowCuts.map((y, idx) =>
    idx === 0 ? Math.max(0, Math.round(y * sy)) : idx === rows ? Math.min(frame.height, Math.round(y * sy)) : Math.round(y * sy),
  );
  return {
    detected: true,
    method: 'gutter',
    confidence: Number(confidence.toFixed(3)),
    selectionScore,
    rows,
    cols,
    colCuts: origColCuts,
    rowCuts: origRowCuts,
    nonEmptyCount: populated,
    totalCells,
  };
}

/**
 * Run Method A gutter projection within vertical slice [yStart, yEnd).
 */
function runGutterProjectionInRange(frame, work, bg, yStart, yEnd) {
  const { width: w, height: h, data, sx, sy } = work;
  const sliceH = yEnd - yStart;
  if (sliceH < 32) return null;

  const occX = new Float32Array(w);
  const occY = new Float32Array(h);
  for (let y = yStart; y < yEnd; y++) {
    const row = y * w;
    let rowFg = 0;
    for (let x = 0; x < w; x++) {
      if (isFgPixel(data, (row + x) << 2, bg)) {
        rowFg++;
        occX[x]++;
      }
    }
    occY[y] = rowFg / w;
  }
  for (let x = 0; x < w; x++) occX[x] /= sliceH;

  // Locate tight content bounding box (strips white/transparent outer margins!)
  const trimThresh = 0.015;
  let x0 = 0;
  while (x0 < w - 1 && occX[x0] < trimThresh) x0++;
  let x1 = w - 1;
  while (x1 > x0 && occX[x1] < trimThresh) x1--;
  let y0 = yStart;
  while (y0 < yEnd - 1 && occY[y0] < trimThresh) y0++;
  let y1 = yEnd - 1;
  while (y1 > y0 && occY[y1] < trimThresh) y1--;

  const cw = x1 - x0 + 1;
  const ch = y1 - y0 + 1;
  const origContentW = cw * sx;
  const origContentH = ch * sy;
  if (cw / w < 0.38 || ch / h < 0.38 || origContentW < 220 || origContentH < 220) return null;

  // Pad outer content bounds slightly into margin so edge stickers aren't clipped
  const padX = Math.min(Math.floor(cw * 0.025), x0, w - 1 - x1);
  const padY = Math.min(Math.floor(ch * 0.025), y0 - yStart, yEnd - 1 - y1);
  const bx0 = Math.max(0, x0 - padX);
  const bx1 = Math.min(w, x1 + 1 + padX);
  const by0 = Math.max(yStart, y0 - padY);
  const by1 = Math.min(yEnd, y1 + 1 + padY);
  const bw = bx1 - bx0;
  const bh = by1 - by0;

  let best = null;

  for (let rows = 2; rows <= MAX_AUTO_GRID; rows++) {
    const estCellOrigH = (bh * sy) / rows;
    if (estCellOrigH < MIN_AUTO_CELL_PX) continue;
    for (let cols = 2; cols <= MAX_AUTO_GRID; cols++) {
      const estCellOrigW = (bw * sx) / cols;
      if (estCellOrigW < MIN_AUTO_CELL_PX) continue;
      const estAspect = estCellOrigW / estCellOrigH;
      if (estAspect < 0.45 || estAspect > 2.25) continue;

      const colCuts = [bx0];
      const rowCuts = [by0];
      let maxCutOcc = 0;
      let sumCutOcc = 0;
      let minValleyW = Infinity;
      let cutCount = 0;

      const stepW = bw / cols;
      const tolX = Math.max(3, stepW * 0.14);
      for (let c = 1; c < cols; c++) {
        const ideal = bx0 + c * stepW;
        const v = findValleyCut(occX, ideal - tolX, ideal + tolX, ideal, 0.025);
        colCuts.push(v.pos);
        if (v.occ > maxCutOcc) maxCutOcc = v.occ;
        sumCutOcc += v.occ;
        if (v.valleyWidth < minValleyW) minValleyW = v.valleyWidth;
        cutCount++;
      }
      colCuts.push(bx1);

      const stepH = bh / rows;
      const tolY = Math.max(3, stepH * 0.14);
      for (let r = 1; r < rows; r++) {
        const ideal = by0 + r * stepH;
        const v = findValleyCut(occY, ideal - tolY, ideal + tolY, ideal, 0.025);
        rowCuts.push(v.pos);
        if (v.occ > maxCutOcc) maxCutOcc = v.occ;
        sumCutOcc += v.occ;
        if (v.valleyWidth < minValleyW) minValleyW = v.valleyWidth;
        cutCount++;
      }
      rowCuts.push(by1);

      const meanCutOcc = cutCount > 0 ? sumCutOcc / cutCount : 1;
      const cand = evaluateGutterCandidate(frame, work, bg, occX, occY, colCuts, rowCuts, maxCutOcc, meanCutOcc, minValleyW, 1.4);
      if (cand && (!best || cand.selectionScore > best.selectionScore)) {
        best = cand;
      }
    }
  }

  // Also test exact clean global-valley partition for slightly uneven comic grids (e.g. 2x3 comic where col 1 is wider)
  const cleanX = extractCleanValleys(occX, bx0, bx1);
  const cleanY = extractCleanValleys(occY, by0, by1);
  if (cleanX.length >= 1 && cleanX.length < MAX_AUTO_GRID && cleanY.length >= 1 && cleanY.length < MAX_AUTO_GRID) {
    const colCuts = [bx0, ...cleanX.map((v) => v.pos), bx1];
    const rowCuts = [by0, ...cleanY.map((v) => v.pos), by1];
    const allV = [...cleanX, ...cleanY];
    const maxCutOcc = Math.max(...allV.map((v) => v.occ));
    const meanCutOcc = allV.reduce((s, v) => s + v.occ, 0) / allV.length;
    const minValleyW = Math.min(...allV.map((v) => v.valleyWidth));
    const cand = evaluateGutterCandidate(frame, work, bg, occX, occY, colCuts, rowCuts, maxCutOcc, meanCutOcc, minValleyW, 1.65);
    if (cand && (!best || cand.selectionScore > best.selectionScore)) {
      best = cand;
    }
  }

  return best;
}

/**
 * Method A: High-confidence gutter/valley projection on uniform solid or transparent sticker sheets.
 * Falls back once to stripping a single narrow top title banner (<=14% height) separated by a clean horizontal gutter.
 */
function detectByGutterProjection(frame, work, bg) {
  if (bg.kind === 'none') return null;
  const { width: w, height: h, data } = work;

  const fullHit = runGutterProjectionInRange(frame, work, bg, 0, h);
  if (fullHit) return fullHit;

  // Fallback: check if a narrow single-line header/title sits in the top <=16% separated by a clean horizontal gap
  const occY = new Float32Array(h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let rf = 0;
    for (let x = 0; x < w; x++) if (isFgPixel(data, (row + x) << 2, bg)) rf++;
    occY[y] = rf / w;
  }
  const maxHeaderY = Math.min(h - 1, Math.floor(h * 0.16));
  let seenHeaderInk = false;
  let lastGapCenter = -1;
  let runStart = -1;
  for (let y = 0; y <= maxHeaderY + 1; y++) {
    const val = y <= maxHeaderY ? occY[y] : 1;
    if (val >= 0.06 && y <= maxHeaderY) seenHeaderInk = true;
    const isGap = y <= maxHeaderY && val <= 0.018;
    if (isGap) {
      if (runStart < 0) runStart = y;
    } else if (runStart >= 0) {
      const runEnd = y - 1;
      if (seenHeaderInk && runEnd - runStart + 1 >= 3 && runStart >= 6) {
        lastGapCenter = Math.round((runStart + runEnd) / 2);
      }
      runStart = -1;
    }
  }
  if (lastGapCenter > 0 && (h - lastGapCenter) / h >= 0.8) {
    return runGutterProjectionInRange(frame, work, bg, lastGapCenter, h);
  }

  return null;
}

/**
 * Method B: Edge-gradient & straight-divider seam detector for full-bleed / drawn-line photo collages.
 */
function detectByEdgeGradientGrid(frame, work, bg) {
  const { width: w, height: h, data } = frame;
  const stride = Math.max(1, Math.floor(Math.max(w, h) / 960));
  const sw = Math.floor(w / stride);
  const sh = Math.floor(h / stride);
  if (sw < 160 || sh < 160) return null;

  const gradX = new Float32Array(sw);
  const varAlongX = new Float32Array(sw);
  const spanJumpX = new Float32Array(sw);

  const gradY = new Float32Array(sh);
  const varAlongY = new Float32Array(sh);
  const spanJumpY = new Float32Array(sh);

  const yStep = Math.max(1, Math.floor(sh / 180));
  const xStep = Math.max(1, Math.floor(sw / 180));

  const wideStep = Math.min(3 * stride, Math.max(2 * stride, Math.round(Math.max(w, h) / 480)));

  for (let gx = 1; gx < sw - 1; gx++) {
    const ox = gx * stride;
    const oxL = Math.max(0, ox - stride);
    const oxR = Math.min(w - 1, ox + stride);
    const oxL3 = Math.max(0, ox - wideStep);
    const oxR3 = Math.min(w - 1, ox + wideStep);
    let gSum = 0;
    let vSum = 0;
    let jumps = 0;
    let samples = 0;
    let prevR = -1;
    let prevG = -1;
    let prevB = -1;
    for (let gy = 0; gy < sh; gy += yStep) {
      const row = gy * stride * w;
      const p = (row + ox) << 2;
      const pL = (row + oxL) << 2;
      const pR = (row + oxR) << 2;
      const pL3 = (row + oxL3) << 2;
      const pR3 = (row + oxR3) << 2;
      const diffLR = (Math.abs(data[pR] - data[pL]) + Math.abs(data[pR + 1] - data[pL + 1]) + Math.abs(data[pR + 2] - data[pL + 2])) / 3;
      const diffLR3 = (Math.abs(data[pR3] - data[pL3]) + Math.abs(data[pR3 + 1] - data[pL3 + 1]) + Math.abs(data[pR3 + 2] - data[pL3 + 2])) / 3;
      const diffC =
        (Math.abs(data[p] - data[pL]) + Math.abs(data[p + 1] - data[pL + 1]) + Math.abs(data[p + 2] - data[pL + 2]) +
          Math.abs(data[p] - data[pR]) + Math.abs(data[p + 1] - data[pR + 1]) + Math.abs(data[p + 2] - data[pR + 2])) / 6;
      const gVal = Math.max(diffLR, diffC, diffLR3 * 0.85);
      gSum += gVal;
      if (Math.max(diffLR, diffC, diffLR3) >= 18) jumps++;
      if (prevR >= 0) {
        vSum += (Math.abs(data[p] - prevR) + Math.abs(data[p + 1] - prevG) + Math.abs(data[p + 2] - prevB)) / 3;
      }
      prevR = data[p];
      prevG = data[p + 1];
      prevB = data[p + 2];
      samples++;
    }
    gradX[gx] = samples > 0 ? gSum / samples : 0;
    varAlongX[gx] = samples > 1 ? vSum / (samples - 1) : 255;
    spanJumpX[gx] = samples > 0 ? jumps / samples : 0;
  }

  for (let gy = 1; gy < sh - 1; gy++) {
    const oy = gy * stride;
    const oyU = Math.max(0, oy - stride);
    const oyD = Math.min(h - 1, oy + stride);
    const oyU3 = Math.max(0, oy - wideStep);
    const oyD3 = Math.min(h - 1, oy + wideStep);
    let gSum = 0;
    let vSum = 0;
    let jumps = 0;
    let samples = 0;
    let prevR = -1;
    let prevG = -1;
    let prevB = -1;
    for (let gx = 0; gx < sw; gx += xStep) {
      const ox = gx * stride;
      const p = (oy * w + ox) << 2;
      const pU = (oyU * w + ox) << 2;
      const pD = (oyD * w + ox) << 2;
      const pU3 = (oyU3 * w + ox) << 2;
      const pD3 = (oyD3 * w + ox) << 2;
      const diffUD = (Math.abs(data[pD] - data[pU]) + Math.abs(data[pD + 1] - data[pU + 1]) + Math.abs(data[pD + 2] - data[pU + 2])) / 3;
      const diffUD3 = (Math.abs(data[pD3] - data[pU3]) + Math.abs(data[pD3 + 1] - data[pU3 + 1]) + Math.abs(data[pD3 + 2] - data[pU3 + 2])) / 3;
      const diffC =
        (Math.abs(data[p] - data[pU]) + Math.abs(data[p + 1] - data[pU + 1]) + Math.abs(data[p + 2] - data[pU + 2]) +
          Math.abs(data[p] - data[pD]) + Math.abs(data[p + 1] - data[pD + 1]) + Math.abs(data[p + 2] - data[pD + 2])) / 6;
      const gVal = Math.max(diffUD, diffC, diffUD3 * 0.85);
      gSum += gVal;
      if (Math.max(diffUD, diffC, diffUD3) >= 18) jumps++;
      if (prevR >= 0) {
        vSum += (Math.abs(data[p] - prevR) + Math.abs(data[p + 1] - prevG) + Math.abs(data[p + 2] - prevB)) / 3;
      }
      prevR = data[p];
      prevG = data[p + 1];
      prevB = data[p + 2];
      samples++;
    }
    gradY[gy] = samples > 0 ? gSum / samples : 0;
    varAlongY[gy] = samples > 1 ? vSum / (samples - 1) : 255;
    spanJumpY[gy] = samples > 0 ? jumps / samples : 0;
  }

  const localMedian = (arr, center, radius) => {
    const vals = [];
    const lo = Math.max(1, center - radius);
    const hi = Math.min(arr.length - 2, center + radius);
    for (let i = lo; i <= hi; i++) {
      if (Math.abs(i - center) <= 3) continue;
      vals.push(arr[i]);
    }
    if (vals.length === 0) return 1;
    vals.sort((a, b) => a - b);
    return Math.max(1.5, vals[Math.floor(vals.length / 2)]);
  };

  const evaluateSeam = (grad, varAlong, spanJump, ideal, tol) => {
    const lo = clamp(Math.floor(ideal - tol), 2, grad.length - 3);
    const hi = clamp(Math.ceil(ideal + tol), lo, grad.length - 3);
    const baseGrad = localMedian(grad, Math.round(ideal), Math.max(14, Math.round(tol * 2.2)));

    let bestPos = Math.round(ideal);
    let bestScore = -1;
    let bestKind = 'none';
    for (let i = lo; i <= hi; i++) {
      const peakGrad = Math.max(grad[i], grad[i - 1] || 0, grad[i + 1] || 0);
      const ratio = peakGrad / baseGrad;
      const isDrawnLine = varAlong[i] <= 6.5 && peakGrad >= 18 && ratio >= 2.0;
      const isFlushSeam = ratio >= 2.9 && spanJump[i] >= 0.72 && peakGrad >= 20;
      if (!isDrawnLine && !isFlushSeam) continue;
      const distPen = (Math.abs(i - ideal) / Math.max(1, tol)) * 0.15;
      const sc = (isDrawnLine ? 1.0 + clamp((6.5 - varAlong[i]) / 12, 0, 0.4) : 0.85 + clamp((spanJump[i] - 0.7) * 1.5, 0, 0.35)) +
        clamp((ratio - 2.0) / 8, 0, 0.35) -
        distPen;
      if (sc > bestScore) {
        bestScore = sc;
        bestPos = i;
        bestKind = isDrawnLine ? 'drawn' : 'flush';
      }
    }
    return bestScore > 0 ? { ok: true, pos: bestPos, score: bestScore, kind: bestKind } : { ok: false, pos: Math.round(ideal), score: 0, kind: 'none' };
  };

  let best = null;
  for (let rows = 2; rows <= MAX_AUTO_GRID; rows++) {
    const estCellH = h / rows;
    if (estCellH < MIN_AUTO_CELL_PX) continue;
    for (let cols = 2; cols <= MAX_AUTO_GRID; cols++) {
      const estCellW = w / cols;
      if (estCellW < MIN_AUTO_CELL_PX) continue;
      const estAspect = estCellW / estCellH;
      if (estAspect < 0.45 || estAspect > 2.25) continue;

      const colCuts = [0];
      const rowCuts = [0];
      let seamSum = 0;
      let cutCnt = 0;
      let allOk = true;
      let drawnCount = 0;

      const stepW = sw / cols;
      const tolX = Math.max(3, stepW * 0.045);
      for (let c = 1; c < cols; c++) {
        const res = evaluateSeam(gradX, varAlongX, spanJumpX, c * stepW, tolX);
        if (!res.ok) {
          allOk = false;
          break;
        }
        colCuts.push(res.pos * stride);
        seamSum += res.score;
        if (res.kind === 'drawn') drawnCount++;
        cutCnt++;
      }
      if (!allOk) continue;
      colCuts.push(w);

      const stepH = sh / rows;
      const tolY = Math.max(3, stepH * 0.045);
      for (let r = 1; r < rows; r++) {
        const res = evaluateSeam(gradY, varAlongY, spanJumpY, r * stepH, tolY);
        if (!res.ok) {
          allOk = false;
          break;
        }
        rowCuts.push(res.pos * stride);
        seamSum += res.score;
        if (res.kind === 'drawn') drawnCount++;
        cutCnt++;
      }
      if (!allOk) continue;
      rowCuts.push(h);

      // Verify cells contain real varied pictorial content on an INSET inner rect (excludes gridlines & rejects blank tables!)
      let detailedCells = 0;
      const sigs = [];
      for (let r = 0; r < rows; r++) {
        const wy0 = Math.floor(rowCuts[r] / work.sy);
        const wy1 = Math.min(work.height, Math.ceil(rowCuts[r + 1] / work.sy));
        const cellH = wy1 - wy0;
        const inY = Math.min(Math.floor(cellH * 0.14), Math.max(4, Math.floor(cellH * 0.08)));
        for (let c = 0; c < cols; c++) {
          const wx0 = Math.floor(colCuts[c] / work.sx);
          const wx1 = Math.min(work.width, Math.ceil(colCuts[c + 1] / work.sx));
          const cellW = wx1 - wx0;
          const inX = Math.min(Math.floor(cellW * 0.14), Math.max(4, Math.floor(cellW * 0.08)));
          const st = measureCellStats(work, bg, wx0 + inX, wx1 - inX, wy0 + inY, wy1 - inY);
          if (st.edgeEnergy >= 5.5 && st.lumaStd >= 12.0 && st.modalRatio <= 0.84) {
            detailedCells++;
            sigs.push(st.sig);
          }
        }
      }
      const totalCells = rows * cols;
      const detailedRatio = detailedCells / totalCells;
      if (detailedCells < 4 || detailedRatio < 0.8) continue;

      const cellDiv = meanCellPairwiseMad(sigs);
      if (cellDiv < 10.5) continue;

      const meanSeam = seamSum / Math.max(1, cutCnt);
      const confidence = clamp(
        0.55 + clamp((meanSeam - 0.85) * 0.35, 0, 0.25) + (drawnCount === cutCnt ? 0.08 : 0) + (detailedRatio - 0.8) * 0.4,
        0,
        0.96,
      );
      if (confidence < 0.74) continue;

      const selectionScore = confidence + Math.min(0.16, Math.log2(totalCells) * 0.04);
      if (!best || selectionScore > best.selectionScore) {
        best = {
          detected: true,
          method: 'gradient',
          confidence: Number(confidence.toFixed(3)),
          selectionScore,
          rows,
          cols,
          colCuts,
          rowCuts,
          nonEmptyCount: detailedCells,
          totalCells,
        };
      }
    }
  }

  return best;
}

/**
 * Compute uniform or gutter-snapped cut coordinates for manual user grid selection (rows 1..8, cols 1..8).
 */
export function computeManualGridCuts(frame, rows, cols, { marginPct = 0, snapToGutters = false } = {}) {
  const { width: w, height: h } = frame;
  const r = clamp(Math.round(Number(rows) || 2), 1, MAX_MANUAL_GRID);
  const c = clamp(Math.round(Number(cols) || 2), 1, MAX_MANUAL_GRID);
  const mPct = clamp(Number(marginPct) || 0, 0, 18) / 100;

  let bx0 = Math.round(w * mPct);
  let bx1 = Math.max(bx0 + c * 8, Math.round(w * (1 - mPct)));
  let by0 = Math.round(h * mPct);
  let by1 = Math.max(by0 + r * 8, Math.round(h * (1 - mPct)));

  const colCuts = [bx0];
  for (let i = 1; i < c; i++) colCuts.push(Math.round(bx0 + ((bx1 - bx0) * i) / c));
  colCuts.push(bx1);

  const rowCuts = [by0];
  for (let i = 1; i < r; i++) rowCuts.push(Math.round(by0 + ((by1 - by0) * i) / r));
  rowCuts.push(by1);

  if (snapToGutters && mPct === 0 && (r >= 2 || c >= 2)) {
    const work = downsampleRGBA(frame, 420);
    const bg = analyzeBackground(work);
    if (bg.kind !== 'none') {
      const occX = new Float32Array(work.width);
      const occY = new Float32Array(work.height);
      for (let y = 0; y < work.height; y++) {
        const row = y * work.width;
        let rowFg = 0;
        for (let x = 0; x < work.width; x++) {
          if (isFgPixel(work.data, (row + x) << 2, bg)) {
            rowFg++;
            occX[x]++;
          }
        }
        occY[y] = rowFg / work.width;
      }
      for (let x = 0; x < work.width; x++) occX[x] /= work.height;

      const stepW = work.width / c;
      const tolX = Math.max(2, stepW * 0.1);
      for (let i = 1; i < c; i++) {
        const v = findValleyCut(occX, i * stepW - tolX, i * stepW + tolX, i * stepW, 0.03);
        if (v.occ <= 0.03) colCuts[i] = clamp(Math.round(v.pos * work.sx), 1, w - 1);
      }
      const stepH = work.height / r;
      const tolY = Math.max(2, stepH * 0.1);
      for (let i = 1; i < r; i++) {
        const v = findValleyCut(occY, i * stepH - tolY, i * stepH + tolY, i * stepH, 0.03);
        if (v.occ <= 0.03) rowCuts[i] = clamp(Math.round(v.pos * work.sy), 1, h - 1);
      }
    }
  }

  return { rows: r, cols: c, colCuts, rowCuts };
}

/**
 * High-confidence pure-Node sticker-sheet grid detector.
 * Returns `{ canSplit, detected, method, confidence, width, height, rows, cols, colCuts, rowCuts, nonEmptyCount, totalCells }`.
 */
export function detectStickerGrid(frame) {
  if (!frame || !frame.data || frame.width <= 0 || frame.height <= 0) {
    return { canSplit: false, detected: false, reason: 'invalid_frame' };
  }
  const { width, height } = frame;
  if (width * height > MAX_SHEET_PIXELS) {
    return { canSplit: false, detected: false, width, height, reason: 'too_large' };
  }
  const aspect = width / height;
  const fallback = computeManualGridCuts(frame, 2, 2);

  if (width < MIN_AUTO_DIM || height < MIN_AUTO_DIM || aspect > 3.5 || aspect < 1 / 3.5) {
    return {
      canSplit: width >= 64 && height >= 64,
      detected: false,
      method: 'none',
      confidence: 0,
      width,
      height,
      ...fallback,
      nonEmptyCount: 4,
      totalCells: 4,
    };
  }

  const work = downsampleRGBA(frame, 512);
  const bg = analyzeBackground(work);

  const gutterHit = detectByGutterProjection(frame, work, bg);
  const edgeHit = detectByEdgeGradientGrid(frame, work, bg);

  let winner = null;
  if (gutterHit && edgeHit) {
    winner = gutterHit.selectionScore >= edgeHit.selectionScore ? gutterHit : edgeHit;
  } else {
    winner = gutterHit || edgeHit;
  }

  if (winner) {
    return {
      canSplit: true,
      detected: true,
      method: winner.method,
      confidence: winner.confidence,
      width,
      height,
      rows: winner.rows,
      cols: winner.cols,
      colCuts: winner.colCuts,
      rowCuts: winner.rowCuts,
      nonEmptyCount: winner.nonEmptyCount,
      totalCells: winner.totalCells,
    };
  }

  return {
    canSplit: true,
    detected: false,
    method: 'none',
    confidence: 0,
    width,
    height,
    ...fallback,
    nonEmptyCount: 4,
    totalCells: 4,
  };
}

/**
 * Analyze a raw image buffer (PNG/JPEG/GIF) for sticker-sheet splitting.
 * Animated GIFs and unsupported formats (WebP without pixel decoder) return `canSplit: false`.
 */
export function analyzeStickerSheetBuffer(buf) {
  const decoded = decodeImageRGBA(buf, { maxGifSamples: 2 });
  if (decoded.animated) {
    return {
      canSplit: false,
      detected: false,
      isAnimated: true,
      ext: decoded.ext,
      width: decoded.width,
      height: decoded.height,
      reason: 'animated_gif',
    };
  }
  const frame = decoded.samples?.[0];
  if (!frame || !frame.data) {
    return {
      canSplit: false,
      detected: false,
      isAnimated: false,
      ext: decoded.ext,
      width: decoded.width || 0,
      height: decoded.height || 0,
      reason: decoded.ext === 'webp' ? 'webp_unsupported' : 'decode_failed',
    };
  }
  const det = detectStickerGrid(frame);
  return { ...det, isAnimated: false, ext: decoded.ext };
}

function normalizeCutArray(raw, count, maxVal) {
  if (!Array.isArray(raw) || raw.length !== count + 1) return null;
  const cuts = raw.map((v) => clamp(Math.round(Number(v)), 0, maxVal));
  for (let i = 0; i < count; i++) {
    if (!Number.isFinite(cuts[i]) || cuts[i + 1] - cuts[i] < 8) return null;
  }
  return cuts;
}

/**
 * Trim straight border-line remnants & outer solid/transparent margins around a single sliced cell.
 */
function trimCellRect(frame, x0, x1, y0, y1, bg) {
  const { width: w, data } = frame;
  let rx0 = x0;
  let rx1 = x1;
  let ry0 = y0;
  let ry1 = y1;
  const cw = x1 - x0;
  const ch = y1 - y0;

  // 1) Strip up to 4px straight single-color border line hugging the cut seam (e.g. black/white collage gridlines)
  const isUniformLineRow = (y) => {
    const baseP = (y * w + rx0) << 2;
    const r0 = data[baseP];
    const g0 = data[baseP + 1];
    const b0 = data[baseP + 2];
    const a0 = data[baseP + 3];
    let match = 0;
    const step = Math.max(1, Math.floor((rx1 - rx0) / 48));
    let tot = 0;
    for (let x = rx0; x < rx1; x += step) {
      const p = (y * w + x) << 2;
      tot++;
      if (Math.abs(data[p] - r0) + Math.abs(data[p + 1] - g0) + Math.abs(data[p + 2] - b0) + Math.abs(data[p + 3] - a0) <= 28) {
        match++;
      }
    }
    return tot > 0 && match / tot >= 0.92;
  };
  const isUniformLineCol = (x) => {
    const baseP = (ry0 * w + x) << 2;
    const r0 = data[baseP];
    const g0 = data[baseP + 1];
    const b0 = data[baseP + 2];
    const a0 = data[baseP + 3];
    let match = 0;
    const step = Math.max(1, Math.floor((ry1 - ry0) / 48));
    let tot = 0;
    for (let y = ry0; y < ry1; y += step) {
      const p = (y * w + x) << 2;
      tot++;
      if (Math.abs(data[p] - r0) + Math.abs(data[p + 1] - g0) + Math.abs(data[p + 2] - b0) + Math.abs(data[p + 3] - a0) <= 28) {
        match++;
      }
    }
    return tot > 0 && match / tot >= 0.92;
  };

  for (let k = 0; k < 4 && ry1 - ry0 > 24 && isUniformLineRow(ry0); k++) ry0++;
  for (let k = 0; k < 4 && ry1 - ry0 > 24 && isUniformLineRow(ry1 - 1); k++) ry1--;
  for (let k = 0; k < 4 && rx1 - rx0 > 24 && isUniformLineCol(rx0); k++) rx0++;
  for (let k = 0; k < 4 && rx1 - rx0 > 24 && isUniformLineCol(rx1 - 1); k++) rx1--;

  // 2) If sheet had transparent or solid uniform background, trim outer empty margin with clean breathing pad
  if (bg.kind !== 'none') {
    const rowHasFg = (y) => {
      for (let x = rx0; x < rx1; x++) if (isFgPixel(data, (y * w + x) << 2, bg)) return true;
      return false;
    };
    const colHasFg = (x) => {
      for (let y = ry0; y < ry1; y++) if (isFgPixel(data, (y * w + x) << 2, bg)) return true;
      return false;
    };

    let tx0 = rx0;
    while (tx0 < rx1 && !colHasFg(tx0)) tx0++;
    if (tx0 >= rx1) return { empty: true, x0: rx0, x1: rx1, y0: ry0, y1: ry1 };
    let tx1 = rx1 - 1;
    while (tx1 > tx0 && !colHasFg(tx1)) tx1--;
    let ty0 = ry0;
    while (ty0 < ry1 && !rowHasFg(ty0)) ty0++;
    let ty1 = ry1 - 1;
    while (ty1 > ty0 && !rowHasFg(ty1)) ty1--;

    const fgW = tx1 - tx0 + 1;
    const fgH = ty1 - ty0 + 1;
    // Count foreground ratio inside trimmed box to skip tiny dust/blank cells
    const stepX = Math.max(1, Math.floor(fgW / 40));
    const stepY = Math.max(1, Math.floor(fgH / 40));
    let fgPx = 0;
    let totalPx = 0;
    for (let y = ty0; y <= ty1; y += stepY) {
      for (let x = tx0; x <= tx1; x += stepX) {
        totalPx++;
        if (isFgPixel(data, (y * w + x) << 2, bg)) fgPx++;
      }
    }
    const cellAreaRatio = (fgW * fgH) / Math.max(1, cw * ch);
    if (fgW < 12 || fgH < 12 || (cellAreaRatio < 0.015 && fgPx / Math.max(1, totalPx) < 0.15)) {
      return { empty: true, x0: rx0, x1: rx1, y0: ry0, y1: ry1 };
    }

    const pad = Math.max(2, Math.round(Math.max(fgW, fgH) * 0.025));
    rx0 = Math.max(x0, tx0 - pad);
    rx1 = Math.min(x1, tx1 + 1 + pad);
    ry0 = Math.max(y0, ty0 - pad);
    ry1 = Math.min(y1, ty1 + 1 + pad);
  }

  return { empty: false, x0: rx0, x1: rx1, y0: ry0, y1: ry1 };
}

/**
 * Slice a static image buffer into PNG sticker buffers using detected or custom grid cuts.
 */
export function splitStickerSheetBuffer(
  buf,
  { rows = 2, cols = 2, colCuts = null, rowCuts = null, marginPct = 0, trimMargins = true, skipEmpty = true } = {},
) {
  const decoded = decodeImageRGBA(buf, { maxGifSamples: 2 });
  if (decoded.animated) throw new Error('Animated GIFs cannot be split into static tiles');
  const frame = decoded.samples?.[0];
  if (!frame || !frame.data) {
    throw new Error(decoded.ext === 'webp' ? 'WebP sheet splitting is not supported yet; convert to PNG/JPG first' : 'Failed to decode image');
  }
  if (frame.width * frame.height > MAX_SHEET_PIXELS) {
    throw new Error('Image dimensions exceed safety limit');
  }

  const r = clamp(Math.round(Number(rows) || 2), 1, MAX_MANUAL_GRID);
  const c = clamp(Math.round(Number(cols) || 2), 1, MAX_MANUAL_GRID);
  if (r * c < 2) throw new Error('Grid must contain at least 2 cells');

  const computed = computeManualGridCuts(frame, r, c, { marginPct, snapToGutters: !colCuts && !rowCuts && marginPct === 0 });
  const xCuts = normalizeCutArray(colCuts, c, frame.width) || computed.colCuts;
  const yCuts = normalizeCutArray(rowCuts, r, frame.height) || computed.rowCuts;

  const work = downsampleRGBA(frame, 360);
  const bg = analyzeBackground(work);

  const cells = [];
  let skippedEmpty = 0;
  let index = 0;

  for (let row = 0; row < r; row++) {
    for (let col = 0; col < c; col++) {
      let cx0 = xCuts[col];
      let cx1 = xCuts[col + 1];
      let cy0 = yCuts[row];
      let cy1 = yCuts[row + 1];

      if (trimMargins || skipEmpty) {
        const tr = trimCellRect(frame, cx0, cx1, cy0, cy1, bg);
        if (tr.empty && skipEmpty) {
          skippedEmpty++;
          continue;
        }
        if (trimMargins && !tr.empty) {
          cx0 = tr.x0;
          cx1 = tr.x1;
          cy0 = tr.y0;
          cy1 = tr.y1;
        }
      }

      const outW = cx1 - cx0;
      const outH = cy1 - cy0;
      if (outW < 8 || outH < 8) {
        skippedEmpty++;
        continue;
      }

      const png = new PNG({ width: outW, height: outH });
      let hasTransparency = false;
      for (let y = 0; y < outH; y++) {
        const srcRow = (cy0 + y) * frame.width + cx0;
        const dstRow = y * outW;
        for (let x = 0; x < outW; x++) {
          const sp = (srcRow + x) << 2;
          const dp = (dstRow + x) << 2;
          const a = frame.data[sp + 3];
          if (a < 255) hasTransparency = true;
          png.data[dp] = frame.data[sp];
          png.data[dp + 1] = frame.data[sp + 1];
          png.data[dp + 2] = frame.data[sp + 2];
          png.data[dp + 3] = a;
        }
      }

      const pngBuf = PNG.sync.write(png, {
        colorType: hasTransparency ? 6 : 2,
        inputHasAlpha: true,
        filterType: 4,
        deflateLevel: 6,
      });

      index++;
      cells.push({ row, col, index, width: outW, height: outH, buffer: pngBuf });
    }
  }

  return {
    rows: r,
    cols: c,
    colCuts: xCuts,
    rowCuts: yCuts,
    cells,
    skippedEmpty,
  };
}
