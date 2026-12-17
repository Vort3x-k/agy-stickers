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
    assert.equal(imp.added, 4);
    assert.equal(store1.stats().pendingTag, 4);

    // Re-importing same folder skips all 4 duplicates
    const imp2 = importLocalFolder(store1, DEMO_DIR, { dedupePerceptual: true });
    assert.equal(imp2.added, 0);
    assert.equal(imp2.skippedDuplicate, 4);

    // Export pack -> import into fresh store2
    const exp = exportStickerPack(store1);
    assert.equal(exp.count, 4);
    assert.ok(fs.existsSync(exp.path));

    const store2 = new StickerStore(tmp2);
    const res2 = importStickerPack(store2, fs.readFileSync(exp.path));
    assert.equal(res2.added, 4);
    assert.equal(store2.listAll().length, 4);
  } finally {
    fs.rmSync(tmp1, { recursive: true, force: true });
    fs.rmSync(tmp2, { recursive: true, force: true });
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
