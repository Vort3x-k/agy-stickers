import { PNG } from 'pngjs';
import { decodeImageRGBA } from './media.mjs';

const MAX_SHEET_PIXELS = 36_000_000; // 36 MP safety cap
const MIN_AUTO_DIM_2D = 180;
const MIN_STRIP_W = 340;
const MIN_STRIP_H = 110;
const MIN_AUTO_CELL_PX = 36;
const MAX_AUTO_GRID = 8; // Supports up to 3x7 (21), 4x7, 6x4 (24), 8x8 sheets!
const MAX_MANUAL_GRID = 10;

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
 * Classify canvas background: 'transparent' | 'solid' | 'none'.
 * Merges nearby soft-gradient border tones (e.g. light-blue card sheet backgrounds) and enforces
 * a global background coverage lock (`globalBgRatio >= 0.16`) so tight dark comic border strokes
 * can NEVER hijack the canvas background classification.
 */
function analyzeBackground(work) {
  const { width: w, height: h, data } = work;
  const stripX = Math.min(w, Math.max(1, Math.floor(w * 0.02)));
  const stripY = Math.min(h, Math.max(1, Math.floor(h * 0.02)));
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

  if (total === 0) return { kind: 'none', r: 255, g: 255, b: 255, globalBgRatio: 0 };
  if (transparent / total >= 0.52) {
    let globalTrans = 0;
    const step = w * h > 120_000 ? 2 : 1;
    let gTot = 0;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        gTot++;
        if (data[((y * w + x) << 2) + 3] < 24) globalTrans++;
      }
    }
    const globalBgRatio = gTot > 0 ? globalTrans / gTot : 0;
    return { kind: 'transparent', r: 0, g: 0, b: 0, globalBgRatio };
  }

  let best = null;
  for (const rec of buckets.values()) {
    if (!best || rec.c > best.c) best = rec;
  }
  if (!best || best.c === 0) return { kind: 'none', r: 255, g: 255, b: 255, globalBgRatio: 0 };
  const seedR = Math.round(best.r / best.c);
  const seedG = Math.round(best.g / best.c);
  const seedB = Math.round(best.b / best.c);

  // Merge neighboring border buckets within soft gradient tolerance (L1 <= 42, maxCh <= 24)
  let mC = 0;
  let mR = 0;
  let mG = 0;
  let mB = 0;
  for (const rec of buckets.values()) {
    const rr = rec.r / rec.c;
    const gg = rec.g / rec.c;
    const bb = rec.b / rec.c;
    const dr = Math.abs(rr - seedR);
    const dg = Math.abs(gg - seedG);
    const db = Math.abs(bb - seedB);
    if (dr + dg + db <= 42 && Math.max(dr, dg, db) <= 24) {
      mC += rec.c;
      mR += rec.r;
      mG += rec.g;
      mB += rec.b;
    }
  }
  const bgR = mC > 0 ? Math.round(mR / mC) : seedR;
  const bgG = mC > 0 ? Math.round(mG / mC) : seedG;
  const bgB = mC > 0 ? Math.round(mB / mC) : seedB;

  // Measure soft background gradient spread across border pixels (0 for flat solid bg, up to 14 for gentle webpage gradients)
  let nearBg = 0;
  let diffSum = 0;
  const checkPx = (x, y) => {
    const p = (y * w + x) << 2;
    if (data[p + 3] < 20) return;
    const dr = Math.abs(data[p] - bgR);
    const dg = Math.abs(data[p + 1] - bgG);
    const db = Math.abs(data[p + 2] - bgB);
    const l1 = dr + dg + db;
    if (l1 <= 44 && Math.max(dr, dg, db) <= 24) {
      nearBg++;
      diffSum += l1;
    }
  };
  for (let y = 0; y < stripY; y++) for (let x = 0; x < w; x++) checkPx(x, y);
  for (let y = h - stripY; y < h; y++) for (let x = 0; x < w; x++) checkPx(x, y);
  for (let y = stripY; y < h - stripY; y++) {
    for (let x = 0; x < stripX; x++) checkPx(x, y);
    for (let x = w - stripX; x < w; x++) checkPx(x, y);
  }
  const meanBorderDiff = nearBg > 0 ? diffSum / nearBg : 0;
  const spread = clamp(Math.round(meanBorderDiff * 1.4), 0, 14);
  const fgL1 = 38 + spread;
  const fgCh = 22 + Math.round(spread * 0.5);

  // Global background presence guard: blocks 1-4px outer black comic borders from impersonating canvas bg!
  let globalBg = 0;
  let gTot = 0;
  const step = w * h > 120_000 ? 2 : 1;
  for (let y = 0; y < h; y += step) {
    const row = y * w;
    for (let x = 0; x < w; x += step) {
      gTot++;
      const p = (row + x) << 2;
      if (data[p + 3] < 20) continue;
      const dr = Math.abs(data[p] - bgR);
      const dg = Math.abs(data[p + 1] - bgG);
      const db = Math.abs(data[p + 2] - bgB);
      if (dr + dg + db <= fgL1 && Math.max(dr, dg, db) <= fgCh) globalBg++;
    }
  }
  const globalBgRatio = gTot > 0 ? globalBg / gTot : 0;

  // Relax border ratio from 0.62 -> 0.54 (allows 1 cropped edge row) while requiring globalBgRatio >= 0.16
  if (nearBg / total >= 0.54 && globalBgRatio >= 0.16) {
    return { kind: 'solid', r: bgR, g: bgG, b: bgB, spread, fgL1, fgCh, globalBgRatio };
  }
  return { kind: 'none', r: bgR, g: bgG, b: bgB, spread: 0, fgL1: 38, fgCh: 22, globalBgRatio };
}

function isFgPixel(data, p, bg) {
  const a = data[p + 3];
  if (a < 24) return false;
  if (bg.kind === 'transparent') return true;
  const dr = Math.abs(data[p] - bg.r);
  const dg = Math.abs(data[p + 1] - bg.g);
  const db = Math.abs(data[p + 2] - bg.b);
  return dr + dg + db > (bg.fgL1 || 38) || Math.max(dr, dg, db) > (bg.fgCh || 22);
}

/**
 * Compute per-cell visual statistics (foreground ratio, internal edge energy, color std, modal ratio, 4x4 signature, fg bbox coverage).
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

  // Align 4x4 cell signature to the foreground bounding box so shifted identical wallpaper tiles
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

/**
 * Full-resolution geometric classification of a cell's primary foreground region.
 * Separates:
 *   - Floating stickers & clean bright UI sticker cards (e.g. LINE/WeChat/Bilibili rounded white cards on soft blue/gray bg)
 * from:
 *   - Drawn dark comic panel frames (xkcd / 4-panel / 9-panel comics with high-contrast dark outer strokes)
 *   - Full-bleed rectangular photo boxes (alignment chart movie/photo cells with non-uniform edges & filled corners)
 * Also computes pure-foreground richness & erosion solidity for 1xN horizontal strips (blocks 4-char text banners!).
 */
function measureFullResCellGeometry(frame, bg, x0, x1, y0, y1, { measureStripRichness = false } = {}) {
  const { width: w, data } = frame;
  const cw = x1 - x0;
  const ch = y1 - y0;
  if (cw < 24 || ch < 24) return null;

  // Locate primary vertical foreground band (excludes detached thin caption lines below a photo box)
  const rowFg = new Float32Array(ch);
  const scanStepX = Math.max(1, Math.floor(cw / 64));
  for (let y = 0; y < ch; y++) {
    const row = (y0 + y) * w;
    let fg = 0;
    let cnt = 0;
    for (let x = x0; x < x1; x += scanStepX) {
      cnt++;
      if (isFgPixel(data, (row + x) << 2, bg)) fg++;
    }
    rowFg[y] = cnt > 0 ? fg / cnt : 0;
  }

  let bestS = 0;
  let bestE = ch - 1;
  let bestLen = 0;
  let runS = -1;
  for (let y = 0; y <= ch; y++) {
    const on = y < ch && rowFg[y] >= 0.04;
    if (on) {
      if (runS < 0) runS = y;
    } else if (runS >= 0) {
      if (y - runS > bestLen) {
        bestLen = y - runS;
        bestS = runS;
        bestE = y - 1;
      }
      runS = -1;
    }
  }
  if (bestLen < 16) return null;

  const my0 = y0 + bestS;
  const my1 = y0 + bestE;
  let minX = x1;
  let maxX = x0;
  const scanStepY = Math.max(1, Math.floor((my1 - my0 + 1) / 64));
  for (let y = my0; y <= my1; y += scanStepY) {
    const row = y * w;
    for (let x = x0; x < x1; x++) {
      if (isFgPixel(data, (row + x) << 2, bg)) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const bw = maxX - minX + 1;
  const bh = my1 - my0 + 1;
  if (bw < 16 || bh < 16) return null;

  // 1) Straight-side coverage within +-2..4px of primary bbox edges
  const band = clamp(Math.round(Math.min(bw, bh) * 0.02), 2, 4);
  const sideCov = (isHoriz, fixed, start, end, dir) => {
    let hit = 0;
    let tot = 0;
    const step = Math.max(1, Math.floor((end - start) / 48));
    for (let t = start; t <= end; t += step) {
      tot++;
      for (let d = 0; d <= band; d++) {
        const px = isHoriz ? t : clamp(fixed + dir * d, x0, x1 - 1);
        const py = isHoriz ? clamp(fixed + dir * d, y0, y1 - 1) : t;
        if (isFgPixel(data, (py * w + px) << 2, bg)) {
          hit++;
          break;
        }
      }
    }
    return tot > 0 ? hit / tot : 0;
  };
  const sides78 = [
    sideCov(true, my0, minX, maxX, 1),
    sideCov(true, my1, minX, maxX, -1),
    sideCov(false, minX, my0, my1, 1),
    sideCov(false, maxX, my0, my1, -1),
  ].filter((v) => v >= 0.78).length;

  // 2) Corner background ratio in 10% corner squares
  const kW = Math.max(3, Math.floor(bw * 0.1));
  const kH = Math.max(3, Math.floor(bh * 0.1));
  let cBg = 0;
  let cTot = 0;
  const corners = [
    [minX, my0],
    [maxX - kW + 1, my0],
    [minX, my1 - kH + 1],
    [maxX - kW + 1, my1 - kH + 1],
  ];
  for (const [qx, qy] of corners) {
    for (let y = qy; y < qy + kH; y++) {
      const row = y * w;
      for (let x = qx; x < qx + kW; x++) {
        cTot++;
        if (!isFgPixel(data, (row + x) << 2, bg)) cBg++;
      }
    }
  }
  const cornerBg = cTot > 0 ? cBg / cTot : 0;

  // 3) Dark comic-frame stroke test vs clean bright UI sticker card interior
  const inOffX = Math.max(5, Math.round(bw * 0.06));
  const inOffY = Math.max(5, Math.round(bh * 0.06));
  let darkFramePts = 0;
  let frameTot = 0;
  let edgeLumSum = 0;
  const innerBuckets = new Map();
  let innerTot = 0;

  const bgLum = bg.kind === 'transparent' ? 255 : 0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b;

  const samplePair = (ex, ey, ix, iy, dirX, dirY) => {
    // Scan along d = 0..band inward from bbox edge so 1-2px thin dark comic border strokes
    // are NEVER stepped over into the white panel interior!
    let bestEl = 255;
    let foundFg = false;
    for (let d = 0; d <= band; d++) {
      const sx = clamp(ex + dirX * d, x0, x1 - 1);
      const sy = clamp(ey + dirY * d, y0, y1 - 1);
      const sp = (sy * w + sx) << 2;
      if (isFgPixel(data, sp, bg)) {
        const l = 0.299 * data[sp] + 0.587 * data[sp + 1] + 0.114 * data[sp + 2];
        if (!foundFg || l < bestEl) {
          bestEl = l;
          foundFg = true;
        }
      }
    }
    const pe = (ey * w + ex) << 2;
    const pi = (iy * w + ix) << 2;
    const el = foundFg ? bestEl : 0.299 * data[pe] + 0.587 * data[pe + 1] + 0.114 * data[pe + 2];
    const il = 0.299 * data[pi] + 0.587 * data[pi + 1] + 0.114 * data[pi + 2];
    edgeLumSum += el;
    frameTot++;
    // High-contrast dark comic border line enclosing a lighter panel interior on a light/neutral canvas
    // (excludes dark-mode sticker sheets where bg itself is dark!)
    if (bgLum >= 140 && foundFg && el < 110 && il - el >= 55) darkFramePts++;
    const k = ((data[pi] >> 4) << 8) | ((data[pi + 1] >> 4) << 4) | (data[pi + 2] >> 4);
    innerBuckets.set(k, (innerBuckets.get(k) || 0) + 1);
    innerTot++;
  };

  if (bw > inOffX * 2 + 4 && bh > inOffY * 2 + 4) {
    const stX = Math.max(2, Math.floor((bw - inOffX * 2) / 24));
    for (let x = minX + inOffX; x <= maxX - inOffX; x += stX) {
      samplePair(x, my0, x, my0 + inOffY, 0, 1);
      samplePair(x, my1, x, my1 - inOffY, 0, -1);
    }
    const stY = Math.max(2, Math.floor((bh - inOffY * 2) / 24));
    for (let y = my0 + inOffY; y <= my1 - inOffY; y += stY) {
      samplePair(minX, y, minX + inOffX, y, 1, 0);
      samplePair(maxX, y, maxX - inOffX, y, -1, 0);
    }
  }
  // High-contrast dark comic frame requires BOTH straight rectangular edges (sides78 >= 2) AND dark border strokes,
  // so thick black outlines on round/irregular cartoon stickers are NEVER mistaken for comic panel borders!
  const darkFrameRatio = sides78 >= 2 && frameTot > 0 ? darkFramePts / frameTot : 0;
  const meanEdgeLum = frameTot > 0 ? edgeLumSum / frameTot : 255;
  let maxInnerB = 0;
  for (const c of innerBuckets.values()) if (c > maxInnerB) maxInnerB = c;
  const innerRingUniformity = innerTot > 0 ? maxInnerB / innerTot : 0;

  // Clean bright UI sticker cards (like white rounded cards on soft blue/gray webpage bg) have
  // uniform bright edges & uniform bright inner margins with NO dark comic frame stroke.
  const isBrightUiCard = darkFrameRatio < 0.12 && innerRingUniformity >= 0.58 && meanEdgeLum >= 200;
  const isPhotoBox = sides78 >= 3 && cornerBg < 0.35 && !isBrightUiCard;

  let sigColorBuckets = 0;
  let fgLumaStd = 0;
  let erosion1px = 0;
  let fgArea = bw * bh;

  if (measureStripRichness) {
    const rStepX = Math.max(1, Math.floor(bw / 80));
    const rStepY = Math.max(1, Math.floor(bh / 80));
    const fgBuckets = new Map();
    let fgN = 0;
    let coreN = 0;
    let sL = 0;
    let sL2 = 0;
    let erHit = 0;
    for (let y = my0; y <= my1; y += rStepY) {
      const row = y * w;
      for (let x = minX; x <= maxX; x += rStepX) {
        const p = (row + x) << 2;
        if (!isFgPixel(data, p, bg)) continue;
        fgN++;
        const isEr1 =
          x > x0 &&
          x + 1 < x1 &&
          y > y0 &&
          y + 1 < y1 &&
          isFgPixel(data, (row + x - 1) << 2, bg) &&
          isFgPixel(data, (row + x + 1) << 2, bg) &&
          isFgPixel(data, ((y - 1) * w + x) << 2, bg) &&
          isFgPixel(data, ((y + 1) * w + x) << 2, bg);
        if (isEr1) erHit++;
        // Measure color richness ONLY on 2px-eroded interior core pixels so anti-aliasing fringes
        // on solid monochrome colored text ("真有你的" / "大无语了") can NEVER fake color diversity!
        const isCore2 =
          x >= x0 + 2 &&
          x + 2 < x1 &&
          y >= y0 + 2 &&
          y + 2 < y1 &&
          isFgPixel(data, (row + x - 2) << 2, bg) &&
          isFgPixel(data, (row + x + 2) << 2, bg) &&
          isFgPixel(data, ((y - 2) * w + x) << 2, bg) &&
          isFgPixel(data, ((y + 2) * w + x) << 2, bg);
        if (isCore2) {
          coreN++;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          sL += lum;
          sL2 += lum * lum;
          const k = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
          fgBuckets.set(k, (fgBuckets.get(k) || 0) + 1);
        }
      }
    }
    if (fgN > 0) erosion1px = erHit / fgN;
    if (coreN > 0) {
      const minBucketCnt = Math.max(2, coreN * 0.02);
      for (const c of fgBuckets.values()) if (c >= minBucketCnt) sigColorBuckets++;
      const mL = sL / coreN;
      fgLumaStd = Math.sqrt(Math.max(0, sL2 / coreN - mL * mL));
    }
    fgArea = bw * bh;
  }

  return {
    bw,
    bh,
    sides78,
    cornerBg,
    darkFrameRatio,
    innerRingUniformity,
    meanEdgeLum,
    isBrightUiCard,
    isPhotoBox,
    sigColorBuckets,
    fgLumaStd,
    erosion1px,
    fgArea,
  };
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
 * where BOTH halves carry substantial panel thickness (>=22% of cell span).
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
 * Detect clipped partial edge bands on top/bottom or left/right (e.g. a sloppy webpage screenshot
 * that accidentally caught half of the next row of stickers at the bottom or top edge).
 * Returns trimmed range `{ start, end, clipped: boolean }`.
 */
function stripClippedEdgeBands(occ, len) {
  const bands = [];
  let runS = -1;
  for (let i = 0; i <= len; i++) {
    const on = i < len && occ[i] > 0.015;
    if (on) {
      if (runS < 0) runS = i;
    } else if (runS >= 0) {
      const runE = i - 1;
      if (runE - runS + 1 >= 4) {
        let pk = 0;
        for (let k = runS; k <= runE; k++) if (occ[k] > pk) pk = occ[k];
        if (pk >= 0.08) bands.push({ s: runS, e: runE, span: runE - runS + 1 });
      }
      runS = -1;
    }
  }
  if (bands.length < 3) return { start: 0, end: len, clipped: false };

  // Compute median thickness of interior (guaranteed unclipped) bands
  const innerSpans = bands.slice(1, -1).map((b) => b.span).sort((a, b) => a - b);
  const medSpan = innerSpans[Math.floor(innerSpans.length / 2)] || 0;
  if (medSpan < 14) return { start: 0, end: len, clipped: false };

  let start = 0;
  let end = len;
  let clipped = false;

  const first = bands[0];
  const second = bands[1];
  if (first.s <= 2 && occ[first.s] >= 0.02 && first.span < medSpan * 0.78 && second.s - first.e - 1 >= 3) {
    start = Math.round((first.e + second.s) / 2);
    clipped = true;
  }

  const last = bands[bands.length - 1];
  const prev = bands[bands.length - 2];
  if (last.e >= len - 3 && occ[last.e] >= 0.02 && last.span < medSpan * 0.78 && last.s - prev.e - 1 >= 3) {
    end = Math.round((prev.e + last.s) / 2);
    clipped = true;
  }

  return { start, end, clipped };
}

/**
 * Evaluate a single 2D candidate (rows >= 2, cols >= 2) on Method A projection arrays.
 * Classifies result as either `autoPrompt: true` (clean floating stickers or clean bright UI cards)
 * or `autoPrompt: false` (comic dark frames / full-bleed photo boxes -> demoted to manualSuggestion only).
 */
function evaluateGutterCandidate2D(frame, work, bg, occX, occY, colCuts, rowCuts, maxCutOcc, meanCutOcc, minValleyW) {
  const { sx, sy } = work;
  const cols = colCuts.length - 1;
  const rows = rowCuts.length - 1;
  if (rows < 2 || cols < 2 || rows > MAX_AUTO_GRID || cols > MAX_AUTO_GRID) return null;
  if (maxCutOcc > 0.032 || meanCutOcc > 0.015) return null;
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
  if (regW > 1.32 || regH > 1.32) return null;

  const estAspect = ((colCuts[cols] - colCuts[0]) * sx / cols) / ((rowCuts[rows] - rowCuts[0]) * sy / rows);
  if (estAspect < 0.45 || estAspect > 2.25) return null;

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

  const origColCuts = colCuts.map((x, idx) =>
    idx === 0 ? Math.max(0, Math.round(x * sx)) : idx === cols ? Math.min(frame.width, Math.round(x * sx)) : Math.round(x * sx),
  );
  const origRowCuts = rowCuts.map((y, idx) =>
    idx === 0 ? Math.max(0, Math.round(y * sy)) : idx === rows ? Math.min(frame.height, Math.round(y * sy)) : Math.round(y * sy),
  );

  // Per-cell content, diversity & full-res comic-frame / photo-box discrimination
  let populated = 0;
  const sigs = [];
  let geomCnt = 0;
  let darkFrameSum = 0;
  let photoBoxCnt = 0;
  let cornerBgSum = 0;
  let brightCardCnt = 0;
  let sides78Sum = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const st = measureCellStats(work, bg, colCuts[c], colCuts[c + 1], rowCuts[r], rowCuts[r + 1]);
      if (
        st.fgRatio >= 0.045 &&
        st.fgRatio <= 0.96 &&
        st.edgeEnergy >= 4.2 &&
        st.bboxW >= 0.22 &&
        st.bboxH >= 0.22
      ) {
        populated++;
        sigs.push(st.sig);
        const geom = measureFullResCellGeometry(frame, bg, origColCuts[c], origColCuts[c + 1], origRowCuts[r], origRowCuts[r + 1]);
        if (geom) {
          geomCnt++;
          darkFrameSum += geom.darkFrameRatio;
          cornerBgSum += geom.cornerBg;
          sides78Sum += geom.sides78;
          if (geom.isPhotoBox) photoBoxCnt++;
          if (geom.isBrightUiCard) brightCardCnt++;
        }
      }
    }
  }
  const totalCells = rows * cols;
  const populatedRatio = populated / totalCells;
  if (populated < 4 || populatedRatio < 0.75) return null;

  const cellDiv = meanCellPairwiseMad(sigs);
  if (cellDiv < 7.5) return null;

  const avgDarkFrame = geomCnt > 0 ? darkFrameSum / geomCnt : 0;
  const photoBoxFrac = geomCnt > 0 ? photoBoxCnt / geomCnt : 0;
  const avgCornerBg = geomCnt > 0 ? cornerBgSum / geomCnt : 1;
  const avgSides78 = geomCnt > 0 ? sides78Sum / geomCnt : 0;
  const brightCardFrac = geomCnt > 0 ? brightCardCnt / geomCnt : 0;
  const bgLum = bg.kind === 'transparent' ? 255 : 0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b;

  const cleanScore = clamp(1 - maxCutOcc / 0.035, 0, 1) * 0.6 + clamp(1 - meanCutOcc / 0.016, 0, 1) * 0.4;
  const regScore = clamp(1 - (Math.max(regW, regH) - 1) / 0.4, 0, 1);
  const aspectDist = Math.abs(Math.log(estAspect));
  const aspectScore = clamp(1 - aspectDist / 0.85, 0, 1);
  const contrastScore = clamp((contrastRatio - 5) / 18, 0, 1);
  const confidence = clamp(
    0.38 * cleanScore + 0.24 * populatedRatio + 0.16 * regScore + 0.12 * contrastScore + 0.1 * aspectScore,
    0,
    0.99,
  );
  if (confidence < 0.72) return null;

  // Distinguish genuine sticker sheets (floating cutouts, bright UI card grids, OR large dark-mode UI drawers
  // like WeChat/QQ 4x5 panels) from drawn dark-frame comic strips & 2x2/3x3 black-canvas alignment charts!
  const isDrawnComicFrame = avgDarkFrame >= 0.22;
  const isLargeDarkUiGrid =
    bgLum < 45 &&
    totalCells >= 12 &&
    Math.max(regW, regH) <= 1.25 &&
    estAspect >= 0.75 &&
    estAspect <= 1.33 &&
    avgDarkFrame < 0.12 &&
    confidence >= 0.76;
  const isDarkCanvasRectChart = !isLargeDarkUiGrid && bgLum < 45 && avgSides78 >= 2.8 && avgCornerBg < 0.32 && brightCardFrac < 0.5;
  const isPhotoBoxGrid = isDarkCanvasRectChart || (!isLargeDarkUiGrid && photoBoxFrac >= 0.45 && brightCardFrac < 0.5);
  const isStrict2x2Risk =
    rows === 2 &&
    cols === 2 &&
    (photoBoxCnt > 0 || avgDarkFrame >= 0.16 || (brightCardFrac < 0.5 && avgCornerBg < 0.55) || Math.max(regW, regH) > 1.22);

  const autoEligible = !isDrawnComicFrame && !isPhotoBoxGrid && !isStrict2x2Risk && (rows * cols > 4 || confidence >= 0.78);
  const selectionScore = confidence + Math.min(0.22, Math.log2(totalCells) * 0.05) + (minValleyW >= 3 ? 0.02 : 0);

  return {
    detected: autoEligible,
    autoPrompt: autoEligible,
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
 * Evaluate a single horizontal sticker strip (1 x N, 3 <= N <= 8) with 6-layer text-banner & comic guards.
 */
function detectHorizontalStrip1xN(frame, work, bg, xStart, xEnd, yStart, yEnd) {
  const { width: w, height: h, data, sx, sy } = work;
  const origW = (xEnd - xStart) * sx;
  const origH = (yEnd - yStart) * sy;
  const aspect = origW / Math.max(1, origH);
  if (origW < MIN_STRIP_W || origH < MIN_STRIP_H || aspect < 2.2 || aspect > 8.5) return null;
  if (bg.kind === 'none' || bg.globalBgRatio < 0.22) return null;

  const sliceH = yEnd - yStart;
  const occX = new Float32Array(w);
  const occY = new Float32Array(h);
  for (let y = yStart; y < yEnd; y++) {
    const row = y * w;
    let rf = 0;
    for (let x = xStart; x < xEnd; x++) {
      if (isFgPixel(data, (row + x) << 2, bg)) {
        rf++;
        occX[x]++;
      }
    }
    occY[y] = rf / Math.max(1, xEnd - xStart);
  }
  for (let x = xStart; x < xEnd; x++) occX[x] /= Math.max(1, sliceH);

  const trimThresh = 0.015;
  let x0 = xStart;
  while (x0 < xEnd - 1 && occX[x0] < trimThresh) x0++;
  let x1 = xEnd - 1;
  while (x1 > x0 && occX[x1] < trimThresh) x1--;
  let y0 = yStart;
  while (y0 < yEnd - 1 && occY[y0] < trimThresh) y0++;
  let y1 = yEnd - 1;
  while (y1 > y0 && occY[y1] < trimThresh) y1--;

  const cw = x1 - x0 + 1;
  const ch = y1 - y0 + 1;
  if (cw / Math.max(1, xEnd - xStart) < 0.5 || ch * sy < 56) return null;

  const padX = Math.min(Math.floor(cw * 0.025), x0 - xStart, xEnd - 1 - x1);
  const padY = Math.min(Math.floor(ch * 0.08), y0 - yStart, yEnd - 1 - y1);
  const bx0 = Math.max(xStart, x0 - padX);
  const bx1 = Math.min(xEnd, x1 + 1 + padX);
  const by0 = Math.max(yStart, y0 - padY);
  const by1 = Math.min(yEnd, y1 + 1 + padY);
  const bw = bx1 - bx0;
  const bh = by1 - by0;
  if (bh * sy < 72) return null;

  let best = null;
  for (let cols = 3; cols <= MAX_AUTO_GRID; cols++) {
    const stepW = bw / cols;
    const estCellOrigW = stepW * sx;
    const estCellOrigH = bh * sy;
    if (estCellOrigW < 72 || estCellOrigH < 72) continue;
    const cellAspect = estCellOrigW / estCellOrigH;
    if (cellAspect < 0.55 || cellAspect > 1.85) continue;

    const colCuts = [bx0];
    let maxCutOcc = 0;
    let sumCutOcc = 0;
    let minValleyW = Infinity;
    const tolX = Math.max(3, stepW * 0.14);
    for (let c = 1; c < cols; c++) {
      const ideal = bx0 + c * stepW;
      const v = findValleyCut(occX, ideal - tolX, ideal + tolX, ideal, 0.015);
      colCuts.push(v.pos);
      if (v.occ > maxCutOcc) maxCutOcc = v.occ;
      sumCutOcc += v.occ;
      if (v.valleyWidth < minValleyW) minValleyW = v.valleyWidth;
    }
    colCuts.push(bx1);

    const meanCutOcc = sumCutOcc / (cols - 1);
    // Strict pure-background gutter separation & generous gutter width (wider than normal text kerning!)
    if (maxCutOcc > 0.012 || meanCutOcc > 0.006 || minValleyW < Math.max(4, stepW * 0.08)) continue;

    let minSpanW = Infinity;
    let maxSpanW = 0;
    let internalFail = false;
    for (let c = 0; c < cols; c++) {
      const s = colCuts[c + 1] - colCuts[c];
      if (s < minSpanW) minSpanW = s;
      if (s > maxSpanW) maxSpanW = s;
      if (hasInternalCleanSplit(occX, colCuts[c], colCuts[c + 1])) internalFail = true;
    }
    if (internalFail || minSpanW <= 0 || maxSpanW / minSpanW > 1.22) continue;

    const origColCuts = colCuts.map((x, idx) =>
      idx === 0 ? Math.max(0, Math.round(x * sx)) : idx === cols ? Math.min(frame.width, Math.round(x * sx)) : Math.round(x * sx),
    );
    const origRowCuts = [Math.max(0, Math.round(by0 * sy)), Math.min(frame.height, Math.round(by1 * sy))];

    let richStickers = 0;
    let darkFrameSum = 0;
    let photoBoxCnt = 0;
    let cornerBgSum = 0;
    let brightCardCnt = 0;
    let minArea = Infinity;
    let maxArea = 0;
    const sigs = [];

    for (let c = 0; c < cols; c++) {
      const st = measureCellStats(work, bg, colCuts[c], colCuts[c + 1], by0, by1);
      if (st.fgRatio < 0.06 || st.fgRatio > 0.94 || st.edgeEnergy < 4.5 || st.bboxW < 0.28 || st.bboxH < 0.32) continue;
      const geom = measureFullResCellGeometry(
        frame,
        bg,
        origColCuts[c],
        origColCuts[c + 1],
        origRowCuts[0],
        origRowCuts[1],
        { measureStripRichness: true },
      );
      if (!geom) continue;
      if (geom.bw < 48 || geom.bh < 48) continue;
      const subjAspect = geom.bw / Math.max(1, geom.bh);
      if (subjAspect < 0.5 || subjAspect > 1.75) continue;

      // Text-banner killer (on 2px-eroded core pixels!): require multi-color richness AND luma spread AND solid body
      // Blocks black, red, blue monochrome 4-char banners ("已 读 不 回" / "真 有 你 的" / "N O P E") with zero false splits!
      const isRichPictorial = geom.sigColorBuckets >= 3 && geom.fgLumaStd >= 22 && geom.erosion1px >= 0.42;
      if (!isRichPictorial) continue;

      richStickers++;
      sigs.push(st.sig);
      darkFrameSum += geom.darkFrameRatio;
      cornerBgSum += geom.cornerBg;
      if (geom.isPhotoBox) photoBoxCnt++;
      if (geom.isBrightUiCard) brightCardCnt++;
      if (geom.fgArea < minArea) minArea = geom.fgArea;
      if (geom.fgArea > maxArea) maxArea = geom.fgArea;
    }

    if (richStickers < Math.ceil(cols * 0.75) || richStickers < 3) continue;
    if (minArea <= 0 || maxArea / minArea > 3.0) continue;
    if (darkFrameSum / richStickers >= 0.2) continue;
    if (photoBoxCnt > 0 && brightCardCnt / richStickers < 0.5) continue;
    if (brightCardCnt / richStickers < 0.5 && cornerBgSum / richStickers < 0.52) continue;

    const cellDiv = meanCellPairwiseMad(sigs);
    if (cellDiv < 8.5) continue;

    const confidence = clamp(
      0.78 + clamp((minValleyW / stepW - 0.08) * 0.5, 0, 0.12) + clamp((1.22 - maxSpanW / minSpanW) * 0.4, 0, 0.08),
      0,
      0.98,
    );
    const selectionScore = confidence + Math.min(0.16, Math.log2(cols) * 0.045);
    if (!best || selectionScore > best.selectionScore) {
      best = {
        detected: true,
        autoPrompt: true,
        method: 'gutter_strip',
        confidence: Number(confidence.toFixed(3)),
        selectionScore,
        rows: 1,
        cols,
        colCuts: origColCuts,
        rowCuts: origRowCuts,
        nonEmptyCount: richStickers,
        totalCells: cols,
      };
    }
  }

  return best;
}

/**
 * Run Method A gutter projection within [xStart, xEnd) x [yStart, yEnd).
 */
function runGutterProjectionInRange(frame, work, bg, xStart, xEnd, yStart, yEnd) {
  const { width: w, height: h, data, sx, sy } = work;
  const sliceW = xEnd - xStart;
  const sliceH = yEnd - yStart;
  if (sliceW < 32 || sliceH < 24) return { autoHit: null, manualHit: null };

  const occX = new Float32Array(w);
  const occY = new Float32Array(h);
  for (let y = yStart; y < yEnd; y++) {
    const row = y * w;
    let rowFg = 0;
    for (let x = xStart; x < xEnd; x++) {
      if (isFgPixel(data, (row + x) << 2, bg)) {
        rowFg++;
        occX[x]++;
      }
    }
    occY[y] = rowFg / sliceW;
  }
  for (let x = xStart; x < xEnd; x++) occX[x] /= sliceH;

  let bestAuto = null;
  let bestManual = null;

  // Locate tight content bounding box inside range
  const trimThresh = 0.015;
  let x0 = xStart;
  while (x0 < xEnd - 1 && occX[x0] < trimThresh) x0++;
  let x1 = xEnd - 1;
  while (x1 > x0 && occX[x1] < trimThresh) x1--;
  let y0 = yStart;
  while (y0 < yEnd - 1 && occY[y0] < trimThresh) y0++;
  let y1 = yEnd - 1;
  while (y1 > y0 && occY[y1] < trimThresh) y1--;

  const cw = x1 - x0 + 1;
  const ch = y1 - y0 + 1;
  const origContentW = cw * sx;
  const origContentH = ch * sy;

  if (cw / sliceW >= 0.38 && ch / sliceH >= 0.38 && origContentW >= 160 && origContentH >= 150) {
    const padX = Math.min(Math.floor(cw * 0.025), x0 - xStart, xEnd - 1 - x1);
    const padY = Math.min(Math.floor(ch * 0.025), y0 - yStart, yEnd - 1 - y1);
    const bx0 = Math.max(xStart, x0 - padX);
    const bx1 = Math.min(xEnd, x1 + 1 + padX);
    const by0 = Math.max(yStart, y0 - padY);
    const by1 = Math.min(yEnd, y1 + 1 + padY);
    const bw = bx1 - bx0;
    const bh = by1 - by0;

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
        const cand = evaluateGutterCandidate2D(frame, work, bg, occX, occY, colCuts, rowCuts, maxCutOcc, meanCutOcc, minValleyW);
        if (!cand) continue;
        if (cand.autoPrompt) {
          if (!bestAuto || cand.selectionScore > bestAuto.selectionScore) bestAuto = cand;
        } else if (!bestManual || cand.selectionScore > bestManual.selectionScore) {
          bestManual = cand;
        }
      }
    }
  }

  // If no 2D grid matched, check single-row horizontal sticker strips (1 x 3..8)
  if (!bestAuto) {
    const stripHit = detectHorizontalStrip1xN(frame, work, bg, xStart, xEnd, yStart, yEnd);
    if (stripHit) bestAuto = stripHit;
  }

  return { autoHit: bestAuto, manualHit: bestManual };
}

/**
 * Method A: High-confidence gutter/valley projection on uniform solid/soft-gradient or transparent sticker sheets.
 * Automatically handles:
 *   1) Full 2D grids up to 8x8 (e.g. 3x7 rounded card sheets, 5x4, 6x4 LINE charts)
 *   2) Single-row horizontal sticker strips 1x3..1x8 (with text-banner rejection)
 *   3) Sloppy webpage screenshots with a clipped partial row/col on any of the 4 edges
 *   4) Narrow spanning top title banners (<=16% height) separated by a clean gap
 */
function detectByGutterProjection(frame, work, bg) {
  if (bg.kind === 'none') return { autoHit: null, manualHit: null };
  const { width: w, height: h, data } = work;

  const full = runGutterProjectionInRange(frame, work, bg, 0, w, 0, h);
  if (full.autoHit) return full;

  // Compute global projections to check clipped edge rows/cols (e.g. half-cropped bottom row in sloppy screenshots)
  const occX = new Float32Array(w);
  const occY = new Float32Array(h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let rf = 0;
    for (let x = 0; x < w; x++) {
      if (isFgPixel(data, (row + x) << 2, bg)) {
        rf++;
        occX[x]++;
      }
    }
    occY[y] = rf / w;
  }
  for (let x = 0; x < w; x++) occX[x] /= h;

  const trimY = stripClippedEdgeBands(occY, h);
  const trimX = stripClippedEdgeBands(occX, w);
  if (trimY.clipped || trimX.clipped) {
    const trimmed = runGutterProjectionInRange(frame, work, bg, trimX.start, trimX.end, trimY.start, trimY.end);
    if (trimmed.autoHit) return trimmed;
    if (!full.manualHit && trimmed.manualHit) full.manualHit = trimmed.manualHit;
  }

  // Fallback: narrow spanning top title banner (<=16% height) separated by a clean horizontal gap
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
    const body = runGutterProjectionInRange(frame, work, bg, 0, w, lastGapCenter, h);
    if (body.autoHit) return body;
    if (!full.manualHit && body.manualHit) full.manualHit = body.manualHit;
  }

  return full;
}

/**
 * Method B: Edge-gradient & straight-divider seam detector for full-bleed / drawn-line photo collages.
 * Because pure pixels cannot distinguish a full-bleed 3x3 avatar pack from a full-bleed 3x3 meme/alignment chart,
 * Method B NEVER auto-prompts on drop — it returns a high-precision `manualSuggestion` for instant snap when the
 * user explicitly opens the Split Sheet tool.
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
      const sc =
        (isDrawnLine ? 1.0 + clamp((6.5 - varAlong[i]) / 12, 0, 0.4) : 0.85 + clamp((spanJump[i] - 0.7) * 1.5, 0, 0.35)) +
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
          detected: false,
          autoPrompt: false,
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
 * Compute uniform or gutter-snapped cut coordinates for manual user grid selection (rows 1..10, cols 1..10).
 */
export function computeManualGridCuts(frame, rows, cols, { marginPct = 0, snapToGutters = false } = {}) {
  const { width: w, height: h } = frame;
  const maxC = Math.max(1, Math.min(MAX_MANUAL_GRID, Math.floor(w / 8) || 1));
  const maxR = Math.max(1, Math.min(MAX_MANUAL_GRID, Math.floor(h / 8) || 1));
  const r = clamp(Math.round(Number(rows) || 2), 1, maxR);
  const c = clamp(Math.round(Number(cols) || 2), 1, maxC);
  const mPct = clamp(Number(marginPct) || 0, 0, 18) / 100;

  let bx0 = clamp(Math.round(w * mPct), 0, Math.max(0, w - c * 8));
  let bx1 = clamp(Math.round(w * (1 - mPct)), Math.min(w, bx0 + c * 8), w);
  let by0 = clamp(Math.round(h * mPct), 0, Math.max(0, h - r * 8));
  let by1 = clamp(Math.round(h * (1 - mPct)), Math.min(h, by0 + r * 8), h);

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
        if (v.occ <= 0.03) {
          const cand = clamp(Math.round(v.pos * work.sx), 1, Math.max(1, w - 1));
          if (cand > colCuts[i - 1] && cand < colCuts[i + 1]) colCuts[i] = cand;
        }
      }
      const stepH = work.height / r;
      const tolY = Math.max(2, stepH * 0.1);
      for (let i = 1; i < r; i++) {
        const v = findValleyCut(occY, i * stepH - tolY, i * stepH + tolY, i * stepH, 0.03);
        if (v.occ <= 0.03) {
          const cand = clamp(Math.round(v.pos * work.sy), 1, Math.max(1, h - 1));
          if (cand > rowCuts[i - 1] && cand < rowCuts[i + 1]) rowCuts[i] = cand;
        }
      }
    }
  }

  return { rows: r, cols: c, colCuts, rowCuts };
}

/**
 * High-confidence pure-Node sticker-sheet grid detector.
 * - `detected` / `autoPrompt`: `true` ONLY for high-confidence sticker sheets (floating sticker arrays,
 *   bright UI card grids like 3x7, clipped-edge webpage screenshots, and 1x3..1x8 horizontal sticker strips)
 *   so comics, alignment charts, storyboards, and transparent single stickers are NEVER falsely prompted.
 * - `manualSuggestion`: populated for ambiguous full-bleed / framed grids so manual Split Sheet opens pre-snapped!
 */
export function detectStickerGrid(frame) {
  if (!frame || !frame.data || frame.width <= 0 || frame.height <= 0) {
    return { canSplit: false, detected: false, autoPrompt: false, reason: 'invalid_frame' };
  }
  const { width, height } = frame;
  if (width * height > MAX_SHEET_PIXELS) {
    return { canSplit: false, detected: false, autoPrompt: false, width, height, reason: 'too_large' };
  }
  const aspect = width / height;
  const fallback = computeManualGridCuts(frame, 2, 2);

  const is2dSize = width >= MIN_AUTO_DIM_2D && height >= MIN_AUTO_DIM_2D && aspect <= 3.5 && aspect >= 1 / 3.5;
  const isStripSize = width >= MIN_STRIP_W && height >= MIN_STRIP_H && aspect >= 2.2 && aspect <= 8.5;

  if (!is2dSize && !isStripSize) {
    return {
      canSplit: width >= 64 && height >= 64,
      detected: false,
      autoPrompt: false,
      method: 'none',
      confidence: 0,
      width,
      height,
      ...fallback,
      nonEmptyCount: 4,
      totalCells: 4,
      manualSuggestion: null,
    };
  }

  const work = downsampleRGBA(frame, 512);
  const bg = analyzeBackground(work);

  const gutterRes = detectByGutterProjection(frame, work, bg);
  const edgeHit = is2dSize ? detectByEdgeGradientGrid(frame, work, bg) : null;

  if (gutterRes.autoHit) {
    const wHit = gutterRes.autoHit;
    return {
      canSplit: true,
      detected: true,
      autoPrompt: true,
      method: wHit.method,
      confidence: wHit.confidence,
      width,
      height,
      rows: wHit.rows,
      cols: wHit.cols,
      colCuts: wHit.colCuts,
      rowCuts: wHit.rowCuts,
      nonEmptyCount: wHit.nonEmptyCount,
      totalCells: wHit.totalCells,
      manualSuggestion: null,
    };
  }

  // Pick strongest manual snap suggestion (demoted framed/photo grid or full-bleed Method B grid)
  let manual = null;
  if (gutterRes.manualHit && edgeHit) {
    manual = gutterRes.manualHit.selectionScore >= edgeHit.selectionScore ? gutterRes.manualHit : edgeHit;
  } else {
    manual = gutterRes.manualHit || edgeHit;
  }

  const manualSuggestion = manual
    ? {
        method: manual.method,
        confidence: manual.confidence,
        rows: manual.rows,
        cols: manual.cols,
        colCuts: manual.colCuts,
        rowCuts: manual.rowCuts,
        nonEmptyCount: manual.nonEmptyCount,
        totalCells: manual.totalCells,
      }
    : null;

  return {
    canSplit: true,
    detected: false,
    autoPrompt: false,
    method: 'none',
    confidence: 0,
    width,
    height,
    ...fallback,
    nonEmptyCount: 4,
    totalCells: 4,
    manualSuggestion,
  };
}

/**
 * Analyze a raw image buffer (PNG/JPEG/GIF) for sticker-sheet splitting.
 */
export function analyzeStickerSheetBuffer(buf) {
  const decoded = decodeImageRGBA(buf, { maxGifSamples: 2 });
  if (decoded.animated) {
    return {
      canSplit: false,
      detected: false,
      autoPrompt: false,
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
      autoPrompt: false,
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
  if (!Number.isFinite(cuts[count])) return null;
  for (let i = 0; i < count; i++) {
    if (!Number.isFinite(cuts[i]) || !Number.isFinite(cuts[i + 1]) || cuts[i + 1] - cuts[i] < 8) return null;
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

  // 1) Strip up to 4px straight single-color border line hugging the cut seam.
  // Skip when the border pixel is already plain canvas background so thin ahoge/ear tips (<8% width) stay intact!
  const isUniformLineRow = (y) => {
    const baseP = (y * w + rx0) << 2;
    if (bg.kind !== 'none' && !isFgPixel(data, baseP, bg)) return false;
    const r0 = data[baseP];
    const g0 = data[baseP + 1];
    const b0 = data[baseP + 2];
    const a0 = data[baseP + 3];
    let match = 0;
    const step = Math.max(1, Math.floor((rx1 - rx0) / 48));
    let tot = 0;
    for (let x = rx0; x < rx1; x += step) {
      const p = (y * w + x) << 2;
      const diff = Math.abs(data[p] - r0) + Math.abs(data[p + 1] - g0) + Math.abs(data[p + 2] - b0) + Math.abs(data[p + 3] - a0);
      if (diff > 72) return false;
      tot++;
      if (diff <= 28) match++;
    }
    return tot > 0 && match / tot >= 0.92;
  };
  const isUniformLineCol = (x) => {
    const baseP = (ry0 * w + x) << 2;
    if (bg.kind !== 'none' && !isFgPixel(data, baseP, bg)) return false;
    const r0 = data[baseP];
    const g0 = data[baseP + 1];
    const b0 = data[baseP + 2];
    const a0 = data[baseP + 3];
    let match = 0;
    const step = Math.max(1, Math.floor((ry1 - ry0) / 48));
    let tot = 0;
    for (let y = ry0; y < ry1; y += step) {
      const p = (y * w + x) << 2;
      const diff = Math.abs(data[p] - r0) + Math.abs(data[p + 1] - g0) + Math.abs(data[p + 2] - b0) + Math.abs(data[p + 3] - a0);
      if (diff > 72) return false;
      tot++;
      if (diff <= 28) match++;
    }
    return tot > 0 && match / tot >= 0.92;
  };

  for (let k = 0; k < 4 && ry1 - ry0 > 24 && isUniformLineRow(ry0); k++) ry0++;
  for (let k = 0; k < 4 && ry1 - ry0 > 24 && isUniformLineRow(ry1 - 1); k++) ry1--;
  for (let k = 0; k < 4 && rx1 - rx0 > 24 && isUniformLineCol(rx0); k++) rx0++;
  for (let k = 0; k < 4 && rx1 - rx0 > 24 && isUniformLineCol(rx1 - 1); k++) rx1--;

  // Lock post-strip boundaries so breathing padding NEVER re-consumes stripped divider strokes!
  const stripX0 = rx0;
  const stripX1 = rx1;
  const stripY0 = ry0;
  const stripY1 = ry1;

  // 2) If sheet had transparent or solid uniform background, trim outer empty margin cleanly.
  // Decouple trim foreground sensitivity from coarse grid-detection thresholds:
  //   - For flat solid backgrounds (e.g. lossless dark-mode PNGs), use tight tolerance so dark hair/ahoge
  //     and fine dark outlines are NEVER trimmed away!
  //   - For soft gradient/card backgrounds, sample the cell's own perimeter background tone so middle columns
  //     don't retain leftover gradient fringes!
  if (bg.kind !== 'none') {
    let trimBg = bg;
    if (bg.kind === 'solid') {
      let cNear = 0;
      let cTot = 0;
      let cR = 0;
      let cG = 0;
      let cB = 0;
      const borderPts = [];
      const bStepX = Math.max(1, Math.floor((stripX1 - stripX0) / 36));
      const bStepY = Math.max(1, Math.floor((stripY1 - stripY0) / 36));
      const sampleEdge = (x, y) => {
        const p = (y * w + x) << 2;
        if (data[p + 3] < 20) return;
        cTot++;
        const dr = Math.abs(data[p] - bg.r);
        const dg = Math.abs(data[p + 1] - bg.g);
        const db = Math.abs(data[p + 2] - bg.b);
        if (dr + dg + db <= 56 && Math.max(dr, dg, db) <= 28) {
          cNear++;
          cR += data[p];
          cG += data[p + 1];
          cB += data[p + 2];
          borderPts.push([data[p], data[p + 1], data[p + 2]]);
        }
      };
      for (let x = stripX0; x < stripX1; x += bStepX) {
        sampleEdge(x, stripY0);
        sampleEdge(x, stripY1 - 1);
      }
      for (let y = stripY0; y < stripY1; y += bStepY) {
        sampleEdge(stripX0, y);
        sampleEdge(stripX1 - 1, y);
      }
      if (cNear >= 12 && cNear / Math.max(1, cTot) >= 0.45) {
        const lr = Math.round(cR / cNear);
        const lg = Math.round(cG / cNear);
        const lb = Math.round(cB / cNear);
        let dSum = 0;
        for (const [r, g, b] of borderPts) {
          dSum += Math.abs(r - lr) + Math.abs(g - lg) + Math.abs(b - lb);
        }
        const localDiff = dSum / borderPts.length;
        // Pure flat PNG has localDiff ~ 0 -> tight trim (L1>14, maxCh>8) preserves dark ahoge on dark bg!
        // Soft shadow/gradient card JPEG has localDiff > 2 -> adapts cleanly up to L1~40 to strip blue shadow fringe!
        const trimL1 = localDiff <= 1.2 ? 14 : clamp(Math.round(18 + localDiff * 2.4), 20, 42);
        const trimCh = localDiff <= 1.2 ? 8 : clamp(Math.round(10 + localDiff * 1.3), 12, 24);
        trimBg = { kind: 'solid', r: lr, g: lg, b: lb, fgL1: trimL1, fgCh: trimCh };
      } else if ((bg.spread || 0) <= 1) {
        trimBg = { ...bg, fgL1: 14, fgCh: 8 };
      }
    }

    const rowHasFg = (y) => {
      for (let x = stripX0; x < stripX1; x++) if (isFgPixel(data, (y * w + x) << 2, trimBg)) return true;
      return false;
    };
    const colHasFg = (x) => {
      for (let y = stripY0; y < stripY1; y++) if (isFgPixel(data, (y * w + x) << 2, trimBg)) return true;
      return false;
    };

    let tx0 = stripX0;
    while (tx0 < stripX1 && !colHasFg(tx0)) tx0++;
    if (tx0 >= stripX1) return { empty: true, x0: stripX0, x1: stripX1, y0: stripY0, y1: stripY1 };
    let tx1 = stripX1 - 1;
    while (tx1 > tx0 && !colHasFg(tx1)) tx1--;
    let ty0 = stripY0;
    while (ty0 < stripY1 && !rowHasFg(ty0)) ty0++;
    let ty1 = stripY1 - 1;
    while (ty1 > ty0 && !rowHasFg(ty1)) ty1--;

    const fgW = tx1 - tx0 + 1;
    const fgH = ty1 - ty0 + 1;
    const stepX = Math.max(1, Math.floor(fgW / 40));
    const stepY = Math.max(1, Math.floor(fgH / 40));
    let fgPx = 0;
    let totalPx = 0;
    for (let y = ty0; y <= ty1; y += stepY) {
      for (let x = tx0; x <= tx1; x += stepX) {
        totalPx++;
        if (isFgPixel(data, (y * w + x) << 2, trimBg)) fgPx++;
      }
    }
    const fgDensity = fgPx / Math.max(1, totalPx);
    const estFgArea = fgW * fgH * fgDensity;
    const minSide = Math.min(fgW, fgH);
    const maxSide = Math.max(fgW, fgH);
    const touchesStripEdge =
      tx0 === stripX0 || tx1 === stripX1 - 1 || ty0 === stripY0 || ty1 === stripY1 - 1;
    const isTinySpeck = minSide < 3 || (fgW < 12 && fgH < 12);
    const isThinNoise =
      (fgW < 12 || fgH < 12) &&
      (maxSide < 24 || fgDensity < 0.25 || estFgArea < 120 || (minSide <= 3 && touchesStripEdge));
    const cellAreaRatio = (fgW * fgH) / Math.max(1, cw * ch);
    if (isTinySpeck || isThinNoise || (cellAreaRatio < 0.015 && fgDensity < 0.15)) {
      return { empty: true, x0: stripX0, x1: stripX1, y0: stripY0, y1: stripY1 };
    }

    const pad = Math.max(2, Math.round(maxSide * 0.02));
    rx0 = Math.max(stripX0, tx0 - pad);
    rx1 = Math.min(stripX1, tx1 + 1 + pad);
    ry0 = Math.max(stripY0, ty0 - pad);
    ry1 = Math.min(stripY1, ty1 + 1 + pad);
    if (rx1 - rx0 < 8 && stripX1 - stripX0 >= 8) {
      const needX = 8 - (rx1 - rx0);
      const growLeft = Math.min(rx0 - stripX0, Math.ceil(needX / 2));
      rx0 -= growLeft;
      rx1 = Math.min(stripX1, rx0 + 8);
      rx0 = Math.max(stripX0, rx1 - 8);
    }
    if (ry1 - ry0 < 8 && stripY1 - stripY0 >= 8) {
      const needY = 8 - (ry1 - ry0);
      const growTop = Math.min(ry0 - stripY0, Math.ceil(needY / 2));
      ry0 -= growTop;
      ry1 = Math.min(stripY1, ry0 + 8);
      ry0 = Math.max(stripY0, ry1 - 8);
    }
  }

  return { empty: false, x0: rx0, x1: rx1, y0: ry0, y1: ry1 };
}

/**
 * Slice a static image buffer into PNG sticker buffers using detected or custom grid cuts.
 */
export function splitStickerSheetBuffer(
  buf,
  { rows = 2, cols = 2, colCuts = null, rowCuts = null, marginPct = 0, trimMargins = true, skipEmpty = true, excludedCells = null } = {},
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
  if (frame.width < c * 8 || frame.height < r * 8) {
    throw new Error(`Image (${frame.width}×${frame.height}) is too small for a ${r}×${c} grid`);
  }

  const computed = computeManualGridCuts(frame, r, c, { marginPct, snapToGutters: !colCuts && !rowCuts && marginPct === 0 });
  const xCuts = normalizeCutArray(colCuts, c, frame.width) || computed.colCuts;
  const yCuts = normalizeCutArray(rowCuts, r, frame.height) || computed.rowCuts;

  const excludedSet = new Set();
  if (Array.isArray(excludedCells)) {
    for (const item of excludedCells) {
      if (typeof item === 'string') {
        const m = item.trim().match(/^(\d+)\s*,\s*(\d+)$/);
        if (m) excludedSet.add(`${Number(m[1])},${Number(m[2])}`);
      } else if (Array.isArray(item) && item.length >= 2) {
        const er = Math.floor(Number(item[0]));
        const ec = Math.floor(Number(item[1]));
        if (Number.isInteger(er) && Number.isInteger(ec) && er >= 0 && ec >= 0) excludedSet.add(`${er},${ec}`);
      }
    }
  }

  const work = downsampleRGBA(frame, 360);
  const bg = analyzeBackground(work);

  const cells = [];
  let skippedEmpty = 0;
  let skippedExcluded = 0;
  let index = 0;

  for (let row = 0; row < r; row++) {
    for (let col = 0; col < c; col++) {
      if (excludedSet.has(`${row},${col}`)) {
        skippedExcluded++;
        continue;
      }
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
    skippedExcluded,
  };
}
