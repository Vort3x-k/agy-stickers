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
      /Library lock timed out/,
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

test('Corrupted library.json refuses to overwrite, English category filter works, and manual edit clears pendingTag', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-hardening-'));
  try {
    const store = new StickerStore(tmp);
    const added = store.addSticker({
      name: 'Why Dog',
      category: '疑惑思考',
      keywords: '',
      buffer: makePng(200, 140, 80),
      pendingTag: true,
    });
    assert.equal(added.sticker.pendingTag, true);

    // Manual rename/annotation with empty keywords still marks pendingTag=false (Manual Queue never loops)
    const upd = store.updateSticker(added.sticker.id, {
      newName: 'Skeptical Dog',
      category: 'Confused',
      keywords: '',
      annotated: true,
    });
    assert.equal(upd.sticker.pendingTag, false);
    assert.equal(upd.sticker.category, '疑惑思考');

    // English category filter matches canonical Chinese category key
    const enSearch = searchStickers(store.listAll(), { category: 'Confused' });
    assert.equal(enSearch.returned, 1);
    assert.equal(enSearch.stickers[0].name, 'Skeptical Dog');

    // Corrupted library.json throws instead of silently wiping user data
    fs.writeFileSync(path.join(tmp, 'library.json'), '{broken json', 'utf8');
    const store2 = new StickerStore(tmp);
    assert.throws(() => store2.readIndex({ fresh: true }), /Corrupted or unreadable library\.json/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Fresh install pre-installs 16 bilingual animated ice-cube GIFs, preserves them on user import, removes cleanly via removeStarterPack, and still auto-prunes legacy static starters', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-starter-prune-'));
  try {
    const store = new StickerStore(tmp);
    const pluginRoot = path.resolve('.');
    assert.equal(store.ensureStarterSeeded(pluginRoot, { lang: 'zh' }), true);
    const initial = store.listAll();
    assert.equal(initial.length, 16);
    assert.equal(initial.every((s) => s.isStarter && s.animated && !s.pendingTag), true);
    assert.equal(store.stats().starterCount, 16);
    assert.equal(initial.some((s) => s.name === '冰块点赞稳了' && /lgtm/i.test(s.keywords) && /稳了/.test(s.keywords)), true);
    const starterMedia = store.mediaPathFor(initial[0]);
    assert.equal(fs.existsSync(starterMedia), true);

    // Failed import (0 added) must keep all 16 starters intact
    const failed = store.addStickersBatch([{ name: 'bad', buffer: Buffer.from('not-an-image') }]);
    assert.equal(failed.added.length, 0);
    assert.equal(failed.removedStarter, 0);
    assert.equal(store.listAll().length, 16);

    // Importing user memes must NOT silently delete the 16 animated ice-cube GIFs
    const firstImport = store.addStickersBatch([
      { name: '开心猫猫', category: '开心大笑', keywords: '开心 猫猫 哈哈', buffer: makePng(240, 180, 60) },
      { name: '震惊小狗', category: '震惊离谱', keywords: '震惊 小狗 离谱', buffer: makePng(80, 160, 240) },
    ]);
    assert.equal(firstImport.added.length, 2);
    assert.equal(firstImport.removedStarter, 0);
    assert.equal(store.listAll().length, 18);

    // 1-click removeStarterPack deletes ONLY the 16 starters & media files while keeping user memes untouched
    const rmRes = store.removeStarterPack(pluginRoot);
    assert.equal(rmRes.removedCount, 16);
    const remaining = store.listAll();
    assert.equal(remaining.length, 2);
    assert.equal(remaining.some((s) => s.isStarter), false);
    assert.equal(store.stats().starterCount, 0);
    assert.equal(fs.existsSync(starterMedia), false);

    // Starter pack must never resurrect afterward
    assert.equal(store.ensureStarterSeeded(pluginRoot, { lang: 'zh' }), false);
    assert.equal(store.listAll().length, 2);

    // Legacy static placeholder (isStarter: true, animated: false) still auto-prunes on next real import
    const legacy = store.addStickersBatch([
      { name: '快传你的图', category: '日常反应', keywords: 'welcome', buffer: makePng(120, 130, 140), isStarter: true },
    ]);
    assert.equal(legacy.added.length, 1);
    const legacyMedia = store.mediaPathFor(legacy.added[0]);
    const nextImport = store.addStickersBatch([
      { name: '新来的表情', category: '日常反应', keywords: 'hi', buffer: makePng(15, 25, 35) },
    ]);
    assert.equal(nextImport.added.length, 1);
    assert.equal(nextImport.removedStarter, 1);
    assert.equal(fs.existsSync(legacyMedia), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('deleteStickersBatch removes selected IDs or clears entire library with full media & fingerprint cleanup', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-bulk-del-'));
  try {
    const store = new StickerStore(tmp);
    const batch = store.addStickersBatch([
      { name: '图A', category: '开心大笑', keywords: 'a', buffer: makePng(210, 40, 40), meta: { fingerprint: { g: [1] } } },
      { name: '图B', category: '疑惑思考', keywords: 'b', buffer: makePng(40, 210, 40), meta: { fingerprint: { g: [2] } } },
      { name: '图C', category: '震惊离谱', keywords: 'c', buffer: makePng(40, 40, 210), meta: { fingerprint: { g: [3] } } },
    ]);
    assert.equal(batch.added.length, 3);
    const mediaA = store.mediaPathFor(batch.added[0]);
    const mediaB = store.mediaPathFor(batch.added[1]);
    const mediaC = store.mediaPathFor(batch.added[2]);
    assert.equal(fs.existsSync(mediaA), true);
    assert.equal(fs.existsSync(mediaB), true);
    assert.equal(fs.existsSync(mediaC), true);

    // Partial batch delete (A + B)
    const del1 = store.deleteStickersBatch({ ids: [batch.added[0].id, batch.added[1].id] });
    assert.equal(del1.deletedCount, 2);
    assert.equal(store.listAll().length, 1);
    assert.equal(fs.existsSync(mediaA), false);
    assert.equal(fs.existsSync(mediaB), false);
    assert.equal(fs.existsSync(mediaC), true);
    const fpsAfter1 = store.readFingerprints();
    assert.equal(Boolean(fpsAfter1[batch.added[0].hash]), false);
    assert.equal(Boolean(fpsAfter1[batch.added[2].hash]), true);

    // Clear all removes remaining C & leaves clean empty library
    const delAll = store.deleteStickersBatch({ clearAll: true });
    assert.equal(delAll.deletedCount, 1);
    assert.equal(store.listAll().length, 0);
    assert.equal(fs.existsSync(mediaC), false);
    assert.equal(Object.keys(store.readFingerprints()).length, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('StickerStore evicts media LRU byte accounting accurately on single and batch deletions', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-lru-'));
  try {
    const store = new StickerStore(tmp);
    const added = store.addStickersBatch([
      { name: 'L1', buffer: makePng(210, 50, 50) },
      { name: 'L2', buffer: makePng(50, 210, 50) },
      { name: 'L3', buffer: makePng(50, 50, 210) },
    ]).added;

    for (const s of added) store.readMediaDataUrl(s);
    assert.ok(store._mediaLruBytes > 0);
    assert.equal(store._mediaLru.size, 3);

    store.deleteSticker(added[0].id);
    assert.equal(store._mediaLru.size, 2);
    assert.ok(store._mediaLruBytes > 0);

    store.deleteStickersBatch({ clearAll: true });
    assert.equal(store._mediaLru.size, 0);
    assert.equal(store._mediaLruBytes, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Red-team hardening: batch delete is ID-only, corrupt PNG rejected, and install/uninstall protect foreign dirs', async () => {
  const { buildDedupIndexFromStore, stageStickerCandidate } = await import('../src/core/pack.mjs');
  const { execFileSync } = await import('node:child_process');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-p0-hardening-'));
  try {
    // 1. Batch delete matches strictly by ID (never deletes another sticker whose name equals target ID)
    const store = new StickerStore(path.join(tmp, 'data'));
    const [a, b] = store.addStickersBatch([
      { name: 'StickerA', buffer: makePng(220, 60, 60) },
      { name: 'StickerB', buffer: makePng(60, 60, 220) },
    ]).added;
    store.updateSticker(b.id, { newName: a.id, keywords: 'keep me' });
    const del = store.deleteStickersBatch({ ids: [a.id] });
    assert.equal(del.deletedCount, 1);
    assert.equal(store.listAll().length, 1);
    assert.equal(store.listAll()[0].id, b.id);

    // 2. Corrupt 12-byte PNG header fails decoding & is rejected cleanly before entering store
    const dedup = buildDedupIndexFromStore(store, { includePerceptual: true });
    const truncatedPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    assert.equal(stageStickerCandidate(dedup, truncatedPng).status, 'unsupported');

    // 3. CLI install refuses to overwrite a non-empty unrelated project directory
    const foreignDir = path.join(tmp, 'other-project');
    fs.mkdirSync(foreignDir, { recursive: true });
    fs.writeFileSync(path.join(foreignDir, 'README.md'), 'do not touch');
    const cli = path.resolve('src', 'cli.mjs');
    assert.throws(() => execFileSync(process.execPath, [cli, 'install', '--dir', foreignDir], { stdio: 'pipe' }));
    assert.equal(fs.readFileSync(path.join(foreignDir, 'README.md'), 'utf8'), 'do not touch');

    // 4. CLI uninstall --purge refuses to wipe an env-overridden directory lacking library markers
    const envDir = path.join(tmp, 'unrelated-env-dir');
    fs.mkdirSync(envDir, { recursive: true });
    fs.writeFileSync(path.join(envDir, 'notes.txt'), 'precious');
    assert.throws(() =>
      execFileSync(process.execPath, [cli, 'uninstall', '--dir', path.join(tmp, 'missing-plugin'), '--purge'], {
        stdio: 'pipe',
        env: { ...process.env, AGY_STICKERS_DATA: envDir },
      }),
    );
    assert.equal(fs.existsSync(path.join(envDir, 'notes.txt')), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
