import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import { GifWriter } from 'omggif';
import { zipSync, strToU8 } from 'fflate';

import { StickerStore, sha256Hex } from '../src/core/store.mjs';
import { inspectImage } from '../src/core/media.mjs';
import { splitStickerSheetBuffer } from '../src/core/splitter.mjs';
import {
  buildDedupIndexFromStore,
  importLocalFolder,
  importStickerPack,
  safeUnzipLimited,
  stageStickerCandidate,
} from '../src/core/pack.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';

function makePatternPng(w, h, seed) {
  const png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) << 2;
      png.data[idx] = (seed * 53 + x * 7 + y * 3) & 255;
      png.data[idx + 1] = (seed * 97 + x * 5 + y * 11) & 255;
      png.data[idx + 2] = (seed * 149 + x * 13 + y * 17) & 255;
      png.data[idx + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

function make2x2Sheet({ w = 240, h = 240, seedBase = 10 } = {}) {
  const png = new PNG({ width: w, height: h });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = 255;
    png.data[i + 1] = 255;
    png.data[i + 2] = 255;
    png.data[i + 3] = 255;
  }
  const halfW = w >> 1;
  const halfH = h >> 1;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const seed = seedBase + r * 7 + c * 13;
      const x0 = c * halfW + 16;
      const x1 = (c + 1) * halfW - 16;
      const y0 = r * halfH + 16;
      const y1 = (r + 1) * halfH - 16;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const idx = (y * w + x) << 2;
          png.data[idx] = (seed * 41 + (x - x0) * 5) & 255;
          png.data[idx + 1] = (seed * 83 + (y - y0) * 7) & 255;
          png.data[idx + 2] = (seed * 127 + ((x + y) * 3)) & 255;
          png.data[idx + 3] = 255;
        }
      }
    }
  }
  return PNG.sync.write(png);
}

function makeAnimatedGif(seed = 1) {
  const w = 24;
  const h = 24;
  const raw = Buffer.alloc(16384);
  const pal = [0x111827, 0xf8fafc, (0xe11d48 + seed * 17) & 0xffffff, (0x0284c7 + seed * 31) & 0xffffff];
  const gw = new GifWriter(raw, w, h, { loop: 0 });
  for (let f = 0; f < 3; f++) {
    const px = new Uint8Array(w * h).fill(1);
    for (let y = 3; y < h - 3; y++) {
      for (let x = 3; x < w - 3; x++) {
        px[y * w + x] = (x + y + f + seed) % 2 === 0 ? 2 : 3;
      }
    }
    gw.addFrame(0, 0, w, h, px, { palette: pal, delay: 10 });
  }
  return Buffer.from(raw.subarray(0, gw.end()));
}

function makeMinimalVp8Webp(seed = 1) {
  // Minimal valid RIFF WEBP VP8X container (16x16) recognized by inspectImage -> direct_items path
  const payload = Buffer.alloc(18);
  payload.write('VP8X', 0, 'ascii');
  payload.writeUInt32LE(10, 4);
  payload[8] = 0;
  // 24-bit width-1 = 15 + (seed % 4), height-1 = 15
  const wMinus1 = 15 + (seed % 4);
  const hMinus1 = 15;
  payload[12] = wMinus1 & 0xff;
  payload[13] = (wMinus1 >> 8) & 0xff;
  payload[14] = (wMinus1 >> 16) & 0xff;
  payload[15] = hMinus1 & 0xff;
  payload[16] = (hMinus1 >> 8) & 0xff;
  payload[17] = (hMinus1 >> 16) & 0xff;
  const header = Buffer.alloc(12);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(4 + payload.length, 4);
  header.write('WEBP', 8, 'ascii');
  return Buffer.concat([header, payload]);
}

test('A01-1 & A01-4: hasLiveMedia & buildDedupIndexFromStore skip missing/0-byte entries, and import_folder/addSticker self-heal media in-place without duplicate records', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-a01-heal-'));
  const srcFolder = path.join(tmp, 'src-folder');
  fs.mkdirSync(srcFolder, { recursive: true });
  try {
    const store = new StickerStore(path.join(tmp, 'data'));
    const bufLive = makePatternPng(32, 32, 1);
    const bufMissing = makePatternPng(32, 32, 2);
    const bufZero = makePatternPng(32, 32, 3);

    const recLive = store.addSticker({
      name: 'live_pic',
      category: '开心大笑',
      keywords: 'live ok',
      buffer: bufLive,
      meta: inspectImage(bufLive, { includeFingerprint: true }),
      annotated: true,
    }).sticker;
    const recMissing = store.addSticker({
      name: 'missing_pic',
      category: '调侃阴阳',
      keywords: 'missing custom kw',
      lore: '人工珍贵备注不丢失',
      buffer: bufMissing,
      meta: inspectImage(bufMissing, { includeFingerprint: true }),
      annotated: true,
    }).sticker;
    const recZero = store.addSticker({
      name: 'zero_pic',
      category: '疑惑思考',
      keywords: 'zero byte kw',
      buffer: bufZero,
      meta: inspectImage(bufZero, { includeFingerprint: true }),
      annotated: true,
    }).sticker;

    // Warm LRU cache on recZero before corrupting disk file, and also mismatch its ext in library.json to test ext self-healing
    assert.match(store.readMediaDataUrl(recZero), /^data:image\/png;base64,/);
    fs.unlinkSync(store.mediaPathFor(recMissing));
    fs.truncateSync(store.mediaPathFor(recZero), 0);

    assert.equal(store.hasLiveMedia(recLive), true);
    assert.equal(store.hasLiveMedia(recMissing), false, 'Deleted media file must report hasLiveMedia=false');
    assert.equal(store.hasLiveMedia(recZero), false, '0-byte media file must report hasLiveMedia=false');
    assert.equal(store.hasLiveMedia(null), false);
    assert.equal(store.hasLiveMedia({ hash: '../escape', ext: 'png' }), false);

    // 1. buildDedupIndexFromStore skips both missing and 0-byte broken entries (exact + perceptual)
    for (const includePerceptual of [true, false]) {
      const idx = buildDedupIndexFromStore(store, { includePerceptual });
      assert.equal(idx.hasExactHash(recLive.hash), true);
      assert.equal(idx.hasExactHash(recMissing.hash), false, 'Broken missing-file entry must NOT enter DedupIndex');
      assert.equal(idx.hasExactHash(recZero.hash), false, 'Broken 0-byte entry must NOT enter DedupIndex');
    }
    const dedupPerc = buildDedupIndexFromStore(store, { includePerceptual: true });
    // Even a 1-pixel modified perceptual near-duplicate of recMissing must NOT be blocked by the dead entry
    const nearPng = PNG.sync.read(bufMissing);
    nearPng.data[0] = (nearPng.data[0] + 1) & 255;
    const nearCandidate = stageStickerCandidate(dedupPerc, PNG.sync.write(nearPng), { name: 'near_missing' });
    assert.equal(nearCandidate.status, 'ok', 'Dead missing entry must not block perceptual near-duplicates either');

    // 2. Re-importing via importLocalFolder heals missing_pic and zero_pic in-place without creating duplicate index entries
    fs.writeFileSync(path.join(srcFolder, 'live.png'), bufLive);
    fs.writeFileSync(path.join(srcFolder, 'missing.png'), bufMissing);
    fs.writeFileSync(path.join(srcFolder, 'zero.png'), bufZero);

    const impRes = importLocalFolder(store, srcFolder, { dedupePerceptual: true });
    assert.equal(impRes.added, 0, 'In-place self-heal must not add duplicate index records');
    assert.equal(impRes.repaired, 2, 'Expected 2 broken media files repaired in-place');
    assert.equal(store.listAll({ fresh: true }).length, 3);

    const healedMissing = store.getById(recMissing.id, { fresh: true });
    const healedZero = store.getById(recZero.id, { fresh: true });
    assert.equal(store.hasLiveMedia(healedMissing), true);
    assert.equal(store.hasLiveMedia(healedZero), true);
    assert.deepEqual(store.readMediaBytes(healedMissing), bufMissing);
    assert.deepEqual(store.readMediaBytes(healedZero), bufZero);
    assert.equal(healedMissing.lore, '人工珍贵备注不丢失', 'Existing user metadata must be preserved on self-heal');
    assert.equal(healedMissing.keywords, 'missing custom kw');

    // 3. Direct store.addSticker self-heals when media is deleted again (and fixes mismatched ext in index + persists to disk)
    fs.unlinkSync(store.mediaPathFor(healedZero));
    const doc = store.readIndex({ fresh: true });
    const rawZero = doc.stickers.find((s) => s.id === recZero.id);
    rawZero.ext = 'jpg';
    rawZero.bytes = 0;
    fs.writeFileSync(store.indexPath, JSON.stringify(doc, null, 2), 'utf8');
    // Leave a 0-byte stale .jpg file as well
    fs.writeFileSync(path.join(store.mediaDir, `${recZero.hash}.jpg`), Buffer.alloc(0));

    const freshStore = new StickerStore(path.join(tmp, 'data'));
    assert.equal(freshStore.hasLiveMedia(freshStore.getById(recZero.id, { fresh: true })), false);

    const addHeal = freshStore.addSticker({
      name: 'zero_pic',
      buffer: bufZero,
      meta: inspectImage(bufZero, { includeFingerprint: true }),
    });
    assert.equal(addHeal.added, false);
    assert.equal(addHeal.duplicate, true);
    assert.equal(addHeal.repaired, true);
    assert.equal(freshStore.listAll({ fresh: true }).length, 3);

    // Cold-read from disk with a 3rd StickerStore instance to prove _writeIndex persisted repaired ext/bytes
    const coldStore = new StickerStore(path.join(tmp, 'data'));
    const coldZero = coldStore.getById(recZero.id, { fresh: true });
    assert.equal(coldZero.ext, 'png');
    assert.equal(coldZero.bytes, bufZero.length);
    assert.equal(coldStore.hasLiveMedia(coldZero), true);
    assert.equal(fs.existsSync(path.join(coldStore.mediaDir, `${recZero.hash}.jpg`)), false, '0-byte stale wrong-ext file cleaned');
    assert.equal(coldStore.doctor({ repair: false }).healthy, true);

    // Also test sameName + dedupeByHash:false self-heal path & importStickerPack ZIP self-heal
    fs.unlinkSync(coldStore.mediaPathFor(coldZero));
    assert.equal(coldStore.hasLiveMedia(coldZero), false);
    const sameNameBatch = coldStore.addStickersBatch([
      { name: 'zero_pic', buffer: bufZero, dedupeByHash: false, autoRename: false },
    ]);
    assert.equal(sameNameBatch.repaired, 1);
    assert.equal(coldStore.hasLiveMedia(coldStore.getById(recZero.id, { fresh: true })), true);

    fs.unlinkSync(coldStore.mediaPathFor(coldStore.getById(recMissing.id, { fresh: true })));
    const healZip = Buffer.from(zipSync({ 'missing_again.png': bufMissing }, { level: 0 }));
    const zipHealRes = importStickerPack(coldStore, healZip, { dedupePerceptual: true });
    assert.equal(zipHealRes.added, 0);
    assert.equal(zipHealRes.repaired, 1);
    assert.equal(coldStore.listAll({ fresh: true }).length, 3);
    assert.equal(coldStore.hasLiveMedia(coldStore.getById(recMissing.id, { fresh: true })), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('A01-2 & A01-3: ui_split_sheet(deleteOriginal: true) heals broken slice entries before deleting original, and strictly preserves original on write failure or missing live media', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-a01-split-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const sheetBuf = make2x2Sheet({ w: 240, h: 240, seedBase: 30 });
    const colCuts = [0, 120, 240];
    const rowCuts = [0, 120, 240];
    const preSliced = splitStickerSheetBuffer(sheetBuf, {
      rows: 2,
      cols: 2,
      colCuts,
      rowCuts,
      trimMargins: true,
      skipEmpty: true,
    });
    assert.equal(preSliced.cells.length, 4);

    // Pre-insert cell 0 and cell 1, then break cell 0 (delete file) and cell 1 (truncate to 0 bytes)
    const pre0 = store.addSticker({
      name: 'saved_cell_0',
      category: '点赞收到',
      keywords: '已标切片0',
      lore: '切片0原有备注',
      buffer: preSliced.cells[0].buffer,
      meta: inspectImage(preSliced.cells[0].buffer, { includeFingerprint: true }),
      annotated: true,
    }).sticker;
    const pre1 = store.addSticker({
      name: 'saved_cell_1',
      category: '开心大笑',
      keywords: '已标切片1',
      buffer: preSliced.cells[1].buffer,
      meta: inspectImage(preSliced.cells[1].buffer, { includeFingerprint: true }),
      annotated: true,
    }).sticker;

    fs.unlinkSync(store.mediaPathFor(pre0));
    fs.truncateSync(store.mediaPathFor(pre1), 0);
    assert.equal(store.hasLiveMedia(pre0), false);
    assert.equal(store.hasLiveMedia(pre1), false);

    // Scenario A01-3a: Write failure for a slice MUST preserve original sheet!
    const origFail = store.addSticker({
      name: 'orig_sheet_keep_on_io_err',
      category: '日常反应',
      keywords: '',
      buffer: sheetBuf,
      meta: inspectImage(sheetBuf, { includeFingerprint: true }),
      pendingTag: true,
    }).sticker;

    const targetBlockedHash = sha256Hex(preSliced.cells[2].buffer);
    const origWriteFileSync = fs.writeFileSync;
    fs.writeFileSync = (fp, ...rest) => {
      if (String(fp).includes(targetBlockedHash)) {
        throw new Error('ENOSPC: simulated disk full while writing slice');
      }
      return origWriteFileSync.call(fs, fp, ...rest);
    };
    let ioErrRes;
    try {
      ioErrRes = invokeTool('ui_split_sheet', {
        id: origFail.id,
        rows: 2,
        cols: 2,
        colCuts,
        rowCuts,
        deleteOriginal: true,
      }).structuredContent;
    } finally {
      fs.writeFileSync = origWriteFileSync;
    }
    assert.equal(ioErrRes.deletedOriginal, false, 'Original sheet MUST NOT be deleted when any slice fails to write');
    assert.ok(ioErrRes.errors.some((e) => /ENOSPC/.test(e)));
    assert.ok(store.getById(origFail.id, { fresh: true }), 'Original record must remain in index');
    assert.equal(store.hasLiveMedia(origFail), true, 'Original sheet media file must remain intact on disk');

    // Scenario A01-3b: Defense-in-depth post-check blocks deleteOriginal even if addStickersBatch returned 0 errors while a cell lacked live media
    fs.unlinkSync(store.mediaPathFor(store.getById(pre0.id, { fresh: true })));
    const origAddBatch = store.addStickersBatch.bind(store);
    store.addStickersBatch = () => ({
      added: [],
      duplicates: preSliced.cells.map((_, i) => ({ id: `mock_${i}` })),
      repaired: 1,
      errors: [],
      removedStarter: 0,
    });
    let blockedByFinalVerify;
    try {
      blockedByFinalVerify = invokeTool('ui_split_sheet', {
        id: origFail.id,
        rows: 2,
        cols: 2,
        colCuts,
        rowCuts,
        deleteOriginal: true,
      }).structuredContent;
    } finally {
      store.addStickersBatch = origAddBatch;
    }
    assert.equal(blockedByFinalVerify.deletedOriginal, false, 'Final live-media verification must block deleting original when any cell lacks live media');
    assert.ok(store.getById(origFail.id, { fresh: true }));
    assert.equal(store.hasLiveMedia(origFail), true);

    // Scenario A01-2a: Normal recovery — ui_split_sheet(deleteOriginal: true) heals broken cell 0, adds missing cell 2, verifies all 4 live on disk, and safely deletes original
    const okSplit = invokeTool('ui_split_sheet', {
      id: origFail.id,
      rows: 2,
      cols: 2,
      colCuts,
      rowCuts,
      deleteOriginal: true,
    }).structuredContent;
    assert.equal(okSplit.errors.length, 0);
    assert.equal(okSplit.deletedOriginal, true, 'Original sheet should be deleted once all 4 slices are verified live on disk');
    assert.equal(store.getById(origFail.id, { fresh: true }), null);
    assert.equal(store.listAll({ fresh: true }).length, 4, 'Exactly 4 distinct slice stickers must remain without duplicates');
    for (const cell of preSliced.cells) {
      const h = sha256Hex(cell.buffer);
      const rec = store.listAll({ fresh: true }).find((s) => s.hash === h);
      assert.ok(rec, `Slice ${h.slice(0, 8)} must exist in index`);
      assert.equal(store.hasLiveMedia(rec), true, `Slice ${rec.name} must have live media on disk`);
    }
    assert.equal(store.getById(pre0.id, { fresh: true }).lore, '切片0原有备注');

    // Scenario A01-2b: All 4 slices already exist in index but ALL 4 media files are missing (0 added, 4 repaired) -> heals all 4 and safely deletes re-imported sheet
    for (const rec of store.listAll({ fresh: true })) {
      fs.unlinkSync(store.mediaPathFor(rec));
      assert.equal(store.hasLiveMedia(rec), false);
    }
    const origAllBroken = store.addSticker({
      name: 'orig_sheet_all_4_broken',
      category: '日常反应',
      keywords: '',
      buffer: sheetBuf,
      meta: inspectImage(sheetBuf, { includeFingerprint: true }),
      pendingTag: true,
    }).sticker;
    const allHealedSplit = invokeTool('ui_split_sheet', {
      id: origAllBroken.id,
      rows: 2,
      cols: 2,
      colCuts,
      rowCuts,
      deleteOriginal: true,
    }).structuredContent;
    assert.equal(allHealedSplit.added, 0);
    assert.equal(allHealedSplit.exactDuplicates, 4);
    assert.equal(allHealedSplit.deletedOriginal, true);
    assert.equal(store.getById(origAllBroken.id, { fresh: true }), null);
    assert.equal(store.listAll({ fresh: true }).every((s) => store.hasLiveMedia(s)), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('A01-5: safeUnzipLimited rejects archives stuffed with excessive empty directory entries before wasting CPU', () => {
  const archiveEntries = {
    'valid.png': makePatternPng(16, 16, 9),
  };
  for (let i = 0; i < 4200; i++) {
    archiveEntries[`empty_dir_${i}/`] = new Uint8Array(0);
  }
  const dirBombZip = Buffer.from(zipSync(archiveEntries, { level: 0 }));
  assert.throws(
    () => safeUnzipLimited(dirBombZip, { maxEntries: 10 }),
    /Too many entries in pack/i,
  );

  // Sanity check: normal archive with a few directory entries still unzips cleanly
  const normalZip = Buffer.from(
    zipSync(
      {
        'media/': new Uint8Array(0),
        'media/0.png': makePatternPng(16, 16, 5),
      },
      { level: 0 },
    ),
  );
  const unpacked = safeUnzipLimited(normalZip, { maxEntries: 10 });
  assert.deepEqual(Object.keys(unpacked), ['media/0.png']);
});

test('A02-1 & A02-2: per-batch snapshot isolation blocks stale batch 1 from clobbering mid-flight manual edits while allowing fresh batch 2', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-a02-race-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const recX = store.addSticker({
      name: 'raw_untagged_x',
      category: '日常反应',
      keywords: '',
      buffer: makePatternPng(32, 32, 71),
      pendingTag: true,
      annotated: false,
    }).sticker;
    const t0 = recX.updatedAt;

    // 1. Prepare Batch 1 at updatedAt = T0
    const prep1 = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'zh' }).structuredContent;
    assert.equal(prep1.done, false);
    const sheet1 = prep1.contact_sheet_path;
    const snap1 = sheet1.replace(/\.png$/i, '.snap.json');
    assert.equal(fs.existsSync(sheet1), true);
    assert.equal(fs.existsSync(snap1), true);

    // 2. Mid-flight user edit: rename + lore + ai_policy='dampen' (keeps pendingTag=true, advances updatedAt to T1)
    invokeTool('update_sticker', {
      name: recX.id,
      new_name: '人工精修名',
      lore: '人工补充的关键潜台词',
      ai_policy: 'dampen',
    });
    const midRec = store.getById(recX.id, { fresh: true });
    const t1 = midRec.updatedAt;
    assert.notEqual(t1, t0, 'Mid-flight update must strictly advance updatedAt');
    assert.equal(midRec.pendingTag, true);
    assert.equal(midRec.annotated, false);

    // 3. Prepare Batch 2 at updatedAt = T1 (previously this overwrote global preparedSnapshots[recX.id] = T1!)
    const prep2 = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'zh' }).structuredContent;
    const sheet2 = prep2.contact_sheet_path;
    const snap2 = sheet2.replace(/\.png$/i, '.snap.json');
    assert.notEqual(sheet1, sheet2);
    assert.equal(fs.existsSync(sheet2), true);
    assert.equal(fs.existsSync(snap2), true);

    // 4. Stale Batch 1 calls apply_tag_batch with cleanup_sheet_path = sheet_1 -> MUST apply 0 updates & preserve manual edits!
    const staleApply = invokeTool('apply_tag_batch', {
      items: [
        {
          id: recX.id,
          name: '旧批次AI覆写名',
          category: '震惊离谱',
          keywords: '旧批次 错误 覆盖',
          lore: '旧批次错误潜台词',
        },
      ],
      cleanup_sheet_path: sheet1,
    }).structuredContent;

    assert.equal(staleApply.updated, 0, 'Stale batch 1 MUST be blocked by its own T0 snapshot');
    assert.equal(staleApply.remaining_pending, 1);
    assert.equal(fs.existsSync(sheet1), false, 'Consumed sheet_1 PNG should be cleaned up');
    assert.equal(fs.existsSync(snap1), false, 'Consumed sheet_1 .snap.json should be cleaned up');
    assert.equal(fs.existsSync(sheet2), true, 'Active sheet_2 PNG must remain intact');
    assert.equal(fs.existsSync(snap2), true, 'Active sheet_2 .snap.json must remain intact');

    const afterStale = store.getById(recX.id, { fresh: true });
    assert.equal(afterStale.name, '人工精修名');
    assert.equal(afterStale.lore, '人工补充的关键潜台词');
    assert.equal(afterStale.aiPolicy, 'dampen');
    assert.equal(afterStale.keywords, '');
    assert.equal(afterStale.pendingTag, true);

    // Replaying consumed sheet_1 a second time in the same process is also rejected
    const replayConsumed = invokeTool('apply_tag_batch', {
      items: [{ id: recX.id, name: '重放攻击', category: '日常反应', keywords: '重放' }],
      cleanup_sheet_path: sheet1,
    }).structuredContent;
    assert.equal(replayConsumed.updated, 0);

    // 5. Fresh Batch 2 calls apply_tag_batch with cleanup_sheet_path = sheet_2 -> SUCCEEDS!
    const freshApply = invokeTool('apply_tag_batch', {
      items: [
        {
          id: recX.id,
          name: '新批次确认名',
          category: '调侃阴阳',
          keywords: '新批次 精准 关键词',
        },
      ],
      cleanup_sheet_path: sheet2,
    }).structuredContent;

    assert.equal(freshApply.updated, 1, 'Fresh batch 2 matching T1 must succeed');
    assert.equal(freshApply.remaining_pending, 0);
    assert.equal(fs.existsSync(sheet2), false);
    assert.equal(fs.existsSync(snap2), false);

    const finalRec = store.getById(recX.id, { fresh: true });
    assert.equal(finalRec.name, '新批次确认名');
    assert.equal(finalRec.keywords, '新批次 精准 关键词');
    assert.equal(finalRec.lore, '人工补充的关键潜台词', 'User-added lore preserved when batch 2 omits lore');
    assert.equal(finalRec.aiPolicy, 'dampen', 'User-set dampen policy preserved');
    assert.equal(finalRec.pendingTag, false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('A02-3: apply_tag_batch WITHOUT cleanup_sheet_path conservatively uses earliest active snapshot to block stale overwrites (sheet & direct WebP)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-a02-nosheet-'));
  try {
    const { store, invokeTool } = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const recPng = store.addSticker({
      name: 'pending_png_x',
      category: '日常反应',
      keywords: '',
      buffer: makePatternPng(28, 28, 81),
      pendingTag: true,
    }).sticker;
    const recWebp = store.addSticker({
      name: 'pending_webp_y',
      category: '日常反应',
      keywords: '',
      buffer: makeMinimalVp8Webp(1),
      meta: { ext: 'webp', width: 16, height: 16, animated: false },
      pendingTag: true,
    }).sticker;

    // Prepare Batch 1 (captures T0 for both recPng and WebP direct_items)
    const prep1 = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'zh' }).structuredContent;
    assert.equal(prep1.sheet_items.length, 1);
    assert.equal(prep1.direct_items.length, 1);

    // User edits recPng mid-flight (advancing recPng to T1 while recWebp stays at T0; both keep pendingTag=true)
    invokeTool('ui_update', {
      id: recPng.id,
      new_name: '中途手改PNG名',
      category: '日常反应',
      keywords: '',
      lore: '手改PNG备注',
      ai_policy: 'manual_only',
    });
    assert.equal(store.getById(recPng.id, { fresh: true }).pendingTag, true);

    // Prepare Batch 2 (captures T1 for recPng, T0 for recWebp)
    const prep2 = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'zh' }).structuredContent;

    // Stale caller omits cleanup_sheet_path!
    // recPng has divergent snapshots [T0, T1] -> conservative earliest T0 != current T1 -> BLOCKED!
    // recWebp has consistent snapshot [T0, T0] == current T0 -> ALLOWED & pruned from active snapshots!
    const noPathRes = invokeTool('apply_tag_batch', {
      items: [
        { id: recPng.id, name: '旧无路径覆盖名', category: '开心大笑', keywords: '错误覆盖' },
        { id: recWebp.id, name: '正常WebP打标', category: '可爱卖萌', keywords: 'webp 正常 打标' },
      ],
    }).structuredContent;

    assert.equal(noPathRes.updated, 1, 'Unmodified WebP updates while mid-edited PNG is protected');
    assert.equal(noPathRes.remaining_pending, 1);

    const pngAfter = store.getById(recPng.id, { fresh: true });
    assert.equal(pngAfter.name, '中途手改PNG名');
    assert.equal(pngAfter.lore, '手改PNG备注');
    assert.equal(pngAfter.aiPolicy, 'manual_only');
    assert.equal(pngAfter.pendingTag, true);
    assert.equal(store.getById(recWebp.id, { fresh: true }).pendingTag, false);

    // Fresh Batch 2 supplying its own cleanup_sheet_path now updates recPng cleanly and wipes all remaining batch files
    const finishRes = invokeTool('apply_tag_batch', {
      items: [{ id: recPng.id, name: '新批次PNG终名', category: '调侃阴阳', keywords: '新批次 终名' }],
      cleanup_sheet_path: prep2.contact_sheet_path,
    }).structuredContent;
    assert.equal(finishRes.updated, 1);
    assert.equal(finishRes.remaining_pending, 0);
    assert.equal(store.getById(recPng.id, { fresh: true }).aiPolicy, 'manual_only');
    assert.equal(fs.readdirSync(store.batchesDir).length, 0, 'All temporary PNG & .snap.json files cleaned when pending reaches 0');

    // Also test pure direct_items (WebP-only batch with contact_sheet_path === null)
    const pureWebp = store.addSticker({
      name: 'pure_webp_only',
      category: '日常反应',
      keywords: '',
      buffer: makeMinimalVp8Webp(2),
      meta: { ext: 'webp', width: 17, height: 16, animated: false },
      pendingTag: true,
    }).sticker;
    const wPrep1 = invokeTool('prepare_tag_batch', { batch_size: 16 }).structuredContent;
    assert.equal(wPrep1.contact_sheet_path, null);
    invokeTool('update_sticker', { name: pureWebp.id, lore: '纯WebP中途补梗' });
    invokeTool('prepare_tag_batch', { batch_size: 16 });
    const wBlocked = invokeTool('apply_tag_batch', {
      items: [{ id: pureWebp.id, name: '旧WebP批', category: '日常反应', keywords: '旧词' }],
    }).structuredContent;
    assert.equal(wBlocked.updated, 0, 'Pure direct_items batch race without sheet path is also blocked');
    assert.equal(store.getById(pureWebp.id, { fresh: true }).lore, '纯WebP中途补梗');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('A02-4: restart-safe companion .snap.json blocks stale batch across fresh MCP instances, cleans .png + .snap.json + tag_hero_*.png, and integrates with doctor', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-a02-restart-'));
  try {
    const handler1 = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const gifX = handler1.store.addSticker({
      name: 'restart_gif_x',
      category: '日常反应',
      keywords: '',
      buffer: makeAnimatedGif(1),
      pendingTag: true,
    }).sticker;
    const pngKeepPending = handler1.store.addSticker({
      name: 'keep_pending_extra',
      category: '日常反应',
      keywords: '',
      buffer: makePatternPng(24, 24, 91),
      pendingTag: true,
    }).sticker;

    // 1. Prepare Precision Batch 1 in process 1 (writes tag_batch_<s1>.png, tag_batch_<s1>.snap.json, tag_hero_<s1>_c1.png)
    const prep1 = handler1.invokeTool('prepare_tag_batch', {
      batch_size: 1,
      mode: 'precision',
      lang: 'zh',
    }).structuredContent;
    const sheet1 = prep1.contact_sheet_path;
    const snap1 = sheet1.replace(/\.png$/i, '.snap.json');
    const hero1 = prep1.sheet_items[0].zoom_path;
    assert.equal(fs.existsSync(sheet1), true);
    assert.equal(fs.existsSync(snap1), true);
    assert.equal(fs.existsSync(hero1), true);

    // Mid-flight manual edit on gifX
    handler1.invokeTool('update_sticker', {
      name: gifX.id,
      new_name: '重启前手改名',
      lore: '重启前手改潜台词',
    });

    // Prepare Precision Batch 2 in process 1 (captures new T1 in tag_batch_<s2>.snap.json)
    const prep2 = handler1.invokeTool('prepare_tag_batch', {
      batch_size: 1,
      mode: 'precision',
      lang: 'zh',
    }).structuredContent;
    const sheet2 = prep2.contact_sheet_path;
    const snap2 = sheet2.replace(/\.png$/i, '.snap.json');
    const hero2 = prep2.sheet_items[0].zoom_path;
    assert.equal(fs.existsSync(sheet2), true);
    assert.equal(fs.existsSync(snap2), true);
    assert.equal(fs.existsSync(hero2), true);

    // 2. Simulate MCP server restart (brand-new handler2 with empty in-memory maps!)
    const handler2 = createMcpHandler({ dataDir: tmp, seedStarter: false });

    // Even WITHOUT cleanup_sheet_path after restart, cold disk .snap.json recovery conservatively blocks stale overwrite!
    const staleNoPathAfterRestart = handler2.invokeTool('apply_tag_batch', {
      items: [{ id: gifX.id, name: '重启无路径旧批', category: '震惊离谱', keywords: '错误 覆盖' }],
    }).structuredContent;
    assert.equal(staleNoPathAfterRestart.updated, 0, 'Cold restart without cleanup_sheet_path must also block stale overwrite via disk .snap.json');

    // Stale Batch 1 arrives after restart WITH cleanup_sheet_path -> companion snap1 on disk MUST block it and NEVER fall back to snap2!
    const staleAfterRestart = handler2.invokeTool('apply_tag_batch', {
      items: [{ id: gifX.id, name: '重启后旧批名', category: '震惊离谱', keywords: '错误 覆盖' }],
      cleanup_sheet_path: sheet1,
    }).structuredContent;
    assert.equal(staleAfterRestart.updated, 0, 'Restarted server must block stale batch 1 via companion .snap.json');
    assert.equal(staleAfterRestart.remaining_pending, 2);
    assert.equal(fs.existsSync(sheet1), false);
    assert.equal(fs.existsSync(snap1), false);
    assert.equal(fs.existsSync(hero1), false);
    // Batch 2 artifacts on disk remain untouched while 2 stickers are still pending
    assert.equal(fs.existsSync(sheet2), true);
    assert.equal(fs.existsSync(snap2), true);
    assert.equal(fs.existsSync(hero2), true);

    // Even after a 2nd restart (when snap1 & sheet1 no longer exist on disk), replaying sheet1 is still blocked!
    const handler3 = createMcpHandler({ dataDir: tmp, seedStarter: false });
    const replayDeletedAfterRestart = handler3.invokeTool('apply_tag_batch', {
      items: [{ id: gifX.id, name: '删后重启重放', category: '震惊离谱', keywords: '错误 覆盖' }],
      cleanup_sheet_path: sheet1,
    }).structuredContent;
    assert.equal(replayDeletedAfterRestart.updated, 0);
    assert.equal(handler3.store.getById(gifX.id, { fresh: true }).name, '重启前手改名');

    // 3. Valid unmodified Batch 2 arrives after restart -> updates cleanly and deletes .png + .snap.json + tag_hero_*.png
    //    (even while pngKeepPending remains pending so remaining_pending === 1!)
    const validAfterRestart = handler3.invokeTool('apply_tag_batch', {
      items: [{ id: gifX.id, name: '重启后新批成功', category: '开心大笑', keywords: '成功 动图关键词' }],
      cleanup_sheet_path: sheet2,
    }).structuredContent;
    assert.equal(validAfterRestart.updated, 1);
    assert.equal(validAfterRestart.remaining_pending, 1, 'pngKeepPending is still pending so single-batch cleanup path is exercised');
    assert.equal(fs.existsSync(sheet2), false, 'sheet2 .png must be deleted');
    assert.equal(fs.existsSync(snap2), false, 'sheet2 .snap.json must be deleted');
    assert.equal(fs.existsSync(hero2), false, 'hero2 .png must be deleted');
    const updatedGif = handler3.store.getById(gifX.id, { fresh: true });
    assert.equal(updatedGif.name, '重启后新批成功');
    assert.equal(updatedGif.lore, '重启前手改潜台词');
    assert.equal(updatedGif.pendingTag, false);

    // 4. Orphan .snap.json is flagged by doctor({ repair: false }) and cleaned by doctor({ repair: true }) & >24h cleanupOldBatches
    const staleOldSnap = path.join(handler3.store.batchesDir, 'tag_batch_1700000000000_dead01.snap.json');
    const staleRecentSnap = path.join(handler3.store.batchesDir, 'tag_batch_1700000000001_beef02.snap.json');
    const userNote = path.join(handler3.store.batchesDir, 'user_keep.txt');
    fs.writeFileSync(staleOldSnap, JSON.stringify({ [pngKeepPending.id]: '' }), 'utf8');
    const twoDaysAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
    fs.utimesSync(staleOldSnap, twoDaysAgo, twoDaysAgo);
    fs.writeFileSync(staleRecentSnap, JSON.stringify({ [pngKeepPending.id]: '' }), 'utf8');
    fs.writeFileSync(userNote, 'do not delete', 'utf8');

    // Trigger cleanupOldBatches via prepare_tag_batch -> >24h staleOldSnap is auto-purged
    const prepExtra = handler3.invokeTool('prepare_tag_batch', { batch_size: 1 }).structuredContent;
    assert.equal(fs.existsSync(staleOldSnap), false, '>24h .snap.json must be cleaned by cleanupOldBatches()');
    assert.equal(fs.existsSync(staleRecentSnap), true);

    const audit = handler3.store.doctor({ repair: false });
    assert.equal(audit.healthy, false);
    assert.equal(audit.issues.staleBatches.includes(path.basename(staleRecentSnap)), true);
    assert.equal(audit.issues.staleBatches.includes(path.basename(prepExtra.contact_sheet_path)), true);

    const repaired = handler3.store.doctor({ repair: true });
    assert.equal(repaired.healthy, true);
    assert.equal(fs.existsSync(staleRecentSnap), false);
    assert.equal(fs.existsSync(userNote), true, 'Non-temp file in batches/ must remain untouched');

    // 5. 64-batch memory cap check (pure direct_items WebP batches so disk I/O stays minimal and bounded)
    const capDir = path.join(tmp, 'cap-check');
    const capHandler = createMcpHandler({ dataDir: capDir, seedStarter: false });
    const wRec = capHandler.store.addSticker({
      name: 'cap_webp',
      category: '日常反应',
      keywords: '',
      buffer: makeMinimalVp8Webp(3),
      meta: { ext: 'webp', width: 18, height: 16, animated: false },
      pendingTag: true,
    }).sticker;
    for (let i = 0; i < 70; i++) {
      capHandler.invokeTool('prepare_tag_batch', { batch_size: 1 });
    }
    const capApplied = capHandler.invokeTool('apply_tag_batch', {
      items: [{ id: wRec.id, name: '容量上限正常', category: '日常反应', keywords: '容量 正常' }],
    }).structuredContent;
    assert.equal(capApplied.updated, 1);

    // 6. Post-restart memory+disk union check: preparing a brand-new batch in memory after restart
    //    must NOT shadow an older uncleaned pre-restart .snap.json on disk when cleanup_sheet_path is omitted
    const mixDir = path.join(tmp, 'mix-mem-disk');
    const mixH1 = createMcpHandler({ dataDir: mixDir, seedStarter: false });
    const mixRec = mixH1.store.addSticker({
      name: 'mix_png_x',
      category: '日常反应',
      keywords: '',
      buffer: makePatternPng(24, 24, 99),
      pendingTag: true,
    }).sticker;
    mixH1.invokeTool('prepare_tag_batch', { batch_size: 4, lang: 'zh' });
    mixH1.invokeTool('update_sticker', { name: mixRec.id, new_name: '重启前已改', lore: '不许被旧批覆盖' });
    const mixH2 = createMcpHandler({ dataDir: mixDir, seedStarter: false });
    const postRestartPrep = mixH2.invokeTool('prepare_tag_batch', { batch_size: 4, lang: 'zh' }).structuredContent;
    const blockedUnion = mixH2.invokeTool('apply_tag_batch', {
      items: [{ id: mixRec.id, name: '错误覆盖名', category: '震惊离谱', keywords: '错误 覆盖' }],
    }).structuredContent;
    assert.equal(blockedUnion.updated, 0, 'In-memory post-restart batch must NOT shadow older pre-restart disk .snap.json');
    assert.equal(mixH2.store.getById(mixRec.id, { fresh: true }).name, '重启前已改');
    // Supplying postRestartPrep.contact_sheet_path succeeds cleanly
    const okPostRestart = mixH2.invokeTool('apply_tag_batch', {
      items: [{ id: mixRec.id, name: '新批次最终名', category: '开心大笑', keywords: '最终 关键词' }],
      cleanup_sheet_path: postRestartPrep.contact_sheet_path,
    }).structuredContent;
    assert.equal(okPostRestart.updated, 1);
    assert.equal(mixH2.store.getById(mixRec.id, { fresh: true }).lore, '不许被旧批覆盖');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
