import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { GifWriter } from 'omggif';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'demo-pack');

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const old of fs.readdirSync(OUT_DIR)) {
  fs.unlinkSync(path.join(OUT_DIR, old));
}

function makeCanvas(size = 192) {
  const png = new PNG({ width: size, height: size });
  png.data.fill(0);
  return png;
}

function setPixel(png, x, y, r, g, b, a = 255) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix < 0 || iy < 0 || ix >= png.width || iy >= png.height) return;
  const idx = (iy * png.width + ix) * 4;
  const sa = a / 255;
  const da = png.data[idx + 3] / 255;
  const outA = sa + da * (1 - sa);
  if (outA <= 0) return;
  png.data[idx] = Math.round((r * sa + png.data[idx] * da * (1 - sa)) / outA);
  png.data[idx + 1] = Math.round((g * sa + png.data[idx + 1] * da * (1 - sa)) / outA);
  png.data[idx + 2] = Math.round((b * sa + png.data[idx + 2] * da * (1 - sa)) / outA);
  png.data[idx + 3] = Math.round(outA * 255);
}

function fillCircle(png, cx, cy, rad, r, g, b, a = 255) {
  for (let y = Math.floor(cy - rad - 1); y <= Math.ceil(cy + rad + 1); y++) {
    for (let x = Math.floor(cx - rad - 1); x <= Math.ceil(cx + rad + 1); x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d <= rad - 0.5) setPixel(png, x, y, r, g, b, a);
      else if (d <= rad + 0.5) setPixel(png, x, y, r, g, b, Math.round(a * (rad + 0.5 - d)));
    }
  }
}

function fillEllipse(png, cx, cy, rx, ry, r, g, b, a = 255) {
  for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) {
    for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
      if (d <= 0.96) setPixel(png, x, y, r, g, b, a);
      else if (d <= 1.04) setPixel(png, x, y, r, g, b, Math.round(a * ((1.04 - d) / 0.08)));
    }
  }
}

function drawLine(png, x0, y0, x1, y1, thickness, r, g, b) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    fillCircle(png, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, thickness / 2, r, g, b, 255);
  }
}

function drawArc(png, cx, cy, rad, startAng, endAng, thickness, r, g, b) {
  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const a = startAng + ((endAng - startAng) * i) / steps;
    fillCircle(png, cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, thickness / 2, r, g, b, 255);
  }
}

function drawDieCutBlob(png, cx, cy, rx, ry, fillRgb, strokeRgb) {
  // White die-cut sticker rim
  fillEllipse(png, cx, cy, rx + 11, ry + 11, 255, 253, 249, 255);
  // Crisp outline + soft fill
  fillEllipse(png, cx, cy, rx + 4, ry + 4, ...strokeRgb);
  fillEllipse(png, cx, cy, rx, ry, ...fillRgb);
}

// 1. 真实 8 帧动图 GIF · 团子元气蹦迪
{
  const S = 144;
  const pal = [
    0x000000, // 0: transparent key
    0xfffdf9, // 1: white sticker rim
    0xb45309, // 2: warm amber stroke
    0xfef08a, // 3: warm butter yellow fill
    0x1e293b, // 4: ink eyes/mouth
    0xfb7185, // 5: coral blush & confetti
    0x38bdf8, // 6: sky confetti
    0x34d399, // 7: mint confetti
  ];
  const buf = Buffer.alloc(1024 * 256);
  const gw = new GifWriter(buf, S, S, { loop: 0, palette: pal });

  for (let f = 0; f < 8; f++) {
    const phase = (f / 8) * Math.PI * 2;
    const bounce = Math.abs(Math.sin(phase));
    const cy = Math.round(86 - bounce * 20);
    const rx = Math.round(48 + (1 - bounce) * 5);
    const ry = Math.round(43 - (1 - bounce) * 4);
    const idx = new Uint8Array(S * S).fill(0);

    const setIdx = (x, y, c) => {
      const ix = Math.round(x);
      const iy = Math.round(y);
      if (ix >= 0 && iy >= 0 && ix < S && iy < S) idx[iy * S + ix] = c;
    };
    const disc = (cx, cy0, rad, c) => {
      for (let y = Math.floor(cy0 - rad); y <= Math.ceil(cy0 + rad); y++) {
        for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x++) {
          if ((x - cx) ** 2 + (y - cy0) ** 2 <= rad * rad) setIdx(x, y, c);
        }
      }
    };
    const ell = (cx, cy0, erx, ery, c) => {
      for (let y = Math.floor(cy0 - ery); y <= Math.ceil(cy0 + ery); y++) {
        for (let x = Math.floor(cx - erx); x <= Math.ceil(cx + erx); x++) {
          if (((x - cx) / erx) ** 2 + ((y - cy0) / ery) ** 2 <= 1) setIdx(x, y, c);
        }
      }
    };

    // White rim + stroke + body
    ell(72, cy, rx + 7, ry + 7, 1);
    ell(72, cy, rx + 3, ry + 3, 2);
    ell(72, cy, rx, ry, 3);
    // Cheeks
    disc(47, cy + 7, 7, 5);
    disc(97, cy + 7, 7, 5);
    // Joyful eyes (^ ^)
    for (let a = Math.PI * 1.15; a <= Math.PI * 1.85; a += 0.08) {
      disc(55 + Math.cos(a) * 9, cy - 3 + Math.sin(a) * 9, 2.6, 4);
      disc(89 + Math.cos(a) * 9, cy - 3 + Math.sin(a) * 9, 2.6, 4);
    }
    // Open happy mouth
    for (let a = 0.15; a <= Math.PI - 0.15; a += 0.07) {
      disc(72 + Math.cos(a) * 14, cy + 6 + Math.sin(a) * 12, 3, 4);
    }
    // Orbiting sparkles/confetti
    const s1y = 22 + Math.sin(phase) * 8;
    const s2y = 26 + Math.cos(phase) * 8;
    disc(26, s1y, 5, 5);
    disc(118, s2y, 5, 6);
    disc(72 + Math.sin(phase) * 28, 16, 4, 7);

    gw.addFrame(0, 0, S, S, idx, { delay: 9, transparent: 0, disposal: 2 });
  }
  fs.writeFileSync(path.join(OUT_DIR, 'demo_party.gif'), buf.subarray(0, gw.end()));
}

// 2. 疑惑思考 · 歪头小问号
{
  const p = makeCanvas();
  drawDieCutBlob(p, 90, 108, 62, 58, [219, 234, 254], [37, 99, 235]);
  fillCircle(p, 68, 98, 9.5, 15, 23, 42);
  fillCircle(p, 65, 95, 3.2, 255, 255, 255);
  fillCircle(p, 112, 102, 10.5, 15, 23, 42);
  fillCircle(p, 109, 99, 3.2, 255, 255, 255);
  drawLine(p, 98, 79, 124, 75, 6, 15, 23, 42);
  drawLine(p, 78, 132, 104, 128, 6.5, 15, 23, 42);
  // Die-cut red question mark
  drawArc(p, 150, 46, 14, Math.PI * 0.95, Math.PI * 2.25, 16, 255, 253, 249);
  drawArc(p, 150, 46, 14, Math.PI * 0.95, Math.PI * 2.25, 8, 244, 63, 94);
  drawLine(p, 150, 60, 150, 67, 8, 244, 63, 94);
  fillCircle(p, 150, 80, 9, 255, 253, 249);
  fillCircle(p, 150, 80, 5, 244, 63, 94);
  fs.writeFileSync(path.join(OUT_DIR, 'demo_huh.png'), PNG.sync.write(p));
}

// 3. 点赞收到 · 团子说稳了
{
  const p = makeCanvas();
  drawDieCutBlob(p, 90, 108, 62, 58, [209, 250, 229], [5, 150, 105]);
  fillCircle(p, 68, 98, 8.5, 15, 23, 42);
  fillCircle(p, 112, 98, 8.5, 15, 23, 42);
  fillCircle(p, 52, 112, 8, 251, 113, 133, 150);
  fillCircle(p, 128, 112, 8, 251, 113, 133, 150);
  drawArc(p, 90, 112, 18, Math.PI * 0.14, Math.PI * 0.86, 7, 15, 23, 42);
  // Crisp check badge
  fillCircle(p, 148, 48, 28, 255, 253, 249);
  fillCircle(p, 148, 48, 22, 16, 185, 129);
  drawLine(p, 137, 49, 145, 57, 6.5, 255, 255, 255);
  drawLine(p, 145, 57, 160, 39, 6.5, 255, 255, 255);
  fs.writeFileSync(path.join(OUT_DIR, 'demo_ok.png'), PNG.sync.write(p));
}

// 4. 无语吐槽 · 流汗蚌埠住
{
  const p = makeCanvas();
  drawDieCutBlob(p, 92, 108, 62, 58, [255, 237, 213], [234, 88, 12]);
  drawLine(p, 56, 98, 82, 98, 7, 15, 23, 42);
  fillCircle(p, 69, 105, 5.5, 15, 23, 42);
  drawLine(p, 104, 98, 130, 98, 7, 15, 23, 42);
  fillCircle(p, 117, 105, 5.5, 15, 23, 42);
  drawLine(p, 72, 134, 86, 129, 6, 15, 23, 42);
  drawLine(p, 86, 129, 102, 136, 6, 15, 23, 42);
  drawLine(p, 102, 136, 116, 130, 6, 15, 23, 42);
  fillCircle(p, 146, 78, 16, 255, 253, 249);
  fillCircle(p, 146, 78, 11, 56, 189, 248);
  drawLine(p, 146, 56, 146, 74, 10, 56, 189, 248);
  fs.writeFileSync(path.join(OUT_DIR, 'demo_sweat.png'), PNG.sync.write(p));
}

const manifest = {
  format: 'agy-stickers/1',
  license: 'CC0-1.0',
  note: 'Original procedurally generated CC0 demo stickers (including an animated GIF) bundled with agy-stickers.',
  stickers: [
    {
      name: '团子元气蹦迪',
      category: '开心大笑',
      keywords: '黄色团子 动图 跳跃 开心 大笑 庆祝 撒花 搞定 爽了 高兴',
      file: 'demo_party.gif',
    },
    {
      name: '歪头小问号',
      category: '疑惑思考',
      keywords: '蓝色团子 红色问号 疑惑 不懂 什么情况 真的假的 好奇 思考',
      file: 'demo_huh.png',
    },
    {
      name: '团子说稳了',
      category: '点赞收到',
      keywords: '绿色团子 对勾 OK 没问题 收到 稳了 妥妥的 赞成 肯定',
      file: 'demo_ok.png',
    },
    {
      name: '流汗无语子',
      category: '无语吐槽',
      keywords: '橙色团子 流汗 无语 尴尬 绷不住 沉默 汗颜 吐槽 离谱',
      file: 'demo_sweat.png',
    },
  ],
};

fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log('[demo-pack] Generated 4 CC0 die-cut demo stickers (1 animated GIF + 3 PNG) in', OUT_DIR);
