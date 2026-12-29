import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync, strToU8 } from 'fflate';
import { StickerStore } from '../src/core/store.mjs';
import { exportStickerPack, importLocalFolder, importStickerPack, safeUnzipLimited } from '../src/core/pack.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEMO_DIR = path.resolve(__dirname, '..', 'assets', 'demo-pack');

test('importLocalFolder stages untagged stickers, dedups, and ZIP pack roundtrips cleanly', () => {
  const tmp1 = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-p1-'));
  const tmp2 = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-p2-'));
  try {
    const store1 = new StickerStore(tmp1);
    const imp = importLocalFolder(store1, DEMO_DIR, { dedupePerceptual: true });
    assert.equal(imp.added, 16);
    assert.equal(store1.stats().pendingTag, 16);

    // Re-importing same folder skips all 16 duplicates
    const imp2 = importLocalFolder(store1, DEMO_DIR, { dedupePerceptual: true });
    assert.equal(imp2.added, 0);
    assert.equal(imp2.skippedDuplicate, 16);

    // Export pack -> import into fresh store2
    const exp = exportStickerPack(store1);
    assert.equal(exp.count, 16);
    assert.ok(fs.existsSync(exp.path));

    const store2 = new StickerStore(tmp2);
    const res2 = importStickerPack(store2, fs.readFileSync(exp.path));
    assert.equal(res2.added, 16);
    assert.equal(store2.listAll().length, 16);
  } finally {
    fs.rmSync(tmp1, { recursive: true, force: true });
    fs.rmSync(tmp2, { recursive: true, force: true });
  }
});

test('re-zipping an exported folder preserves sticker metadata and manual-only policy', (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-wrapped-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const source = new StickerStore(path.join(tmp, 'source'));
  const fields = {
    name: '收到', category: '开心大笑', keywords: '确认 收到', lore: '仅回复熟人',
    aiPolicy: 'manual_only', annotated: true, pendingTag: false,
  };
  source.addSticker({ ...fields, buffer: fs.readFileSync(path.join(DEMO_DIR, 'ice_thumbs_up.gif')) });
  const exported = safeUnzipLimited(fs.readFileSync(exportStickerPack(source).path));
  const wrapped = Buffer.from(zipSync({
    '我的表情': exported,
    '__MACOSX/._我的表情': strToU8('ignored'),
  }));

  const dest = new StickerStore(path.join(tmp, 'dest'));
  const result = importStickerPack(dest, wrapped);
  assert.deepEqual(result.errors, []);
  assert.equal(result.added, 1);
  const [sticker] = dest.listAll();
  for (const [key, value] of Object.entries(fields)) assert.equal(sticker[key], value, key);
  assert.equal(result.pendingTag, 0);
  assert.equal(importStickerPack(dest, wrapped).skippedExact, 1);
});

test('nested manifests do not take over unrelated or mixed plain-image ZIPs', (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-plain-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const image = fs.readFileSync(path.join(DEMO_DIR, 'ice_thumbs_up.gif'));
  const other = Buffer.from(zipSync({
    'photos/manifest.json': strToU8(JSON.stringify({ format: 'other', stickers: [] })),
    'photos/ok.gif': image,
  }));
  const plain = importStickerPack(new StickerStore(path.join(tmp, 'other')), other);
  assert.equal(plain.added, 1);
  assert.equal(plain.pendingTag, 1);

  const mixed = Buffer.from(zipSync({
    'pack/manifest.json': strToU8(JSON.stringify({ format: 'agy-stickers/1', stickers: [] })),
    'pack/ok.gif': image,
    'party.gif': fs.readFileSync(path.join(DEMO_DIR, 'ice_cheer.gif')),
  }));
  assert.equal(importStickerPack(new StickerStore(path.join(tmp, 'mixed')), mixed).added, 2);
});

test('a recognized wrapped pack uses the same manifest validation as a root pack', (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-invalid-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const store = new StickerStore(tmp);
  const invalid = strToU8(JSON.stringify({ format: 'agy-stickers/1', stickers: null }));
  for (const prefix of ['', 'backup/pack/']) {
    const bytes = Buffer.from(zipSync({ [prefix + 'manifest.json']: invalid }));
    assert.throws(() => importStickerPack(store, bytes), /stickers must be an array/);
  }
});

test('safeUnzipLimited aborts oversized ZIP bombs and path-traversal entries before exhausting memory', () => {
  const bigZip = Buffer.from(
    zipSync({ 'media/bomb.png': new Uint8Array(64 * 1024).fill(65) }, { level: 9 }),
  );
  assert.throws(
    () => safeUnzipLimited(bigZip, { maxTotalBytes: 8192, maxEntryBytes: 8192 }),
    /exceeds per-image size limit|exceeds safety limit/,
  );

  const traversalZip = Buffer.from(
    zipSync({ '../evil.png': strToU8('nope') }, { level: 0 }),
  );
  assert.throws(() => safeUnzipLimited(traversalZip), /Invalid archive path/);
});
