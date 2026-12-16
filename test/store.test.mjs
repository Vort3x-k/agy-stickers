import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import { StickerStore, withFileLockSync } from '../src/core/store.mjs';
import { searchStickers } from '../src/core/search.mjs';

function makePng(r, g, b, size = 16) {
  const png = new PNG({ width: size, height: size });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

test('StickerStore CRUD, hash dedup, annotation boost & media cleanup', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-store-'));
  try {
    const store = new StickerStore(tmp);
    const img1 = makePng(255, 80, 80);
    const img2 = makePng(80, 120, 255);

    const a1 = store.addSticker({
      name: '红球震惊',
      category: '震惊离谱',
      keywords: '震惊 瞪眼 离谱',
      buffer: img1,
    });
    assert.equal(a1.added, true);
    assert.equal(a1.duplicate, false);

    // Exact byte duplicate skipped cleanly
    const dup = store.addSticker({
      name: '另一名字',
      category: '震惊离谱',
      keywords: '重复',
      buffer: img1,
    });
    assert.equal(dup.added, false);
    assert.equal(dup.duplicate, true);

    const a2 = store.addSticker({
      name: '蓝球绷不住',
      category: '无语吐槽',
      keywords: '绷不住 笑嘻了 无奈',
      buffer: img2,
    });
    assert.equal(a2.added, true);

    // Update annotation -> rename + annotated=true boosts ranking
    const upd = store.updateSticker('蓝球绷不住', {
      newName: '蓝球捂眼绷不住',
      keywords: '绷不住 笑嘻了 无奈 震惊 离谱',
    });
    assert.equal(upd.sticker.name, '蓝球捂眼绷不住');
    assert.equal(upd.sticker.annotated, true);

    const res = searchStickers(store.listAll(), { query: '震惊 离谱' });
    assert.equal(res.returned, 2);
    // Annotated sticker gets priority boost on tied terms or strong keywords
    assert.ok(res.stickers.some((s) => s.name === '蓝球捂眼绷不住' && s.annotated));

    // Delete removes unreferenced media file
    const mediaFile = store.mediaPathFor(a1.sticker);
    assert.equal(fs.existsSync(mediaFile), true);
    store.deleteSticker(a1.sticker.id);
    assert.equal(fs.existsSync(mediaFile), false);
    assert.equal(store.listAll().length, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('withFileLockSync refuses to steal a live PID lock older than 15s and reclaims dead PID locks cleanly', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-lock-'));
  const lockPath = path.join(tmp, '.library.lock');
  try {
    // 1. Live PID lock with mtime 30s ago MUST NOT be stolen!
    fs.writeFileSync(lockPath, `${process.pid}\n${Date.now() - 30000}\nowner-live\n`);
    const past30s = new Date(Date.now() - 30000);
    fs.utimesSync(lockPath, past30s, past30s);
    assert.throws(
      () => withFileLockSync(lockPath, () => 'should-not-run', { timeoutMs: 120 }),
      /图库锁超时/,
    );
    assert.equal(fs.existsSync(lockPath), true);

    // 2. Dead PID lock with mtime 2s ago IS safely reclaimed!
    fs.writeFileSync(lockPath, `99999999\n${Date.now() - 2000}\nowner-dead\n`);
    const past2s = new Date(Date.now() - 2000);
    fs.utimesSync(lockPath, past2s, past2s);
    const out = withFileLockSync(lockPath, () => 'acquired', { timeoutMs: 500 });
    assert.equal(out, 'acquired');
    assert.equal(fs.existsSync(lockPath), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
