import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { DEFAULT_CATEGORIES, StickerStore, detectImageFormat, mergeBilingualKeywords, normalizeBubbleSize } from '../src/core/store.mjs';
import { decodeImageRGBA, inspectImage } from '../src/core/media.mjs';
import { searchStickers } from '../src/core/search.mjs';
import { readUsageState, updateUsageState } from '../src/core/usage.mjs';
import { runHookPayload } from '../src/hook/pre-invocation.mjs';
import { buildCdpOverlayScript, buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function callMcpTool(handleMessage, name, args = {}, id = 1) {
  const resp = handleMessage({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
  assert.equal(resp.error, undefined, `MCP error for ${name}: ${JSON.stringify(resp.error)}`);
  assert.notEqual(resp.result?.isError, true, `Tool error for ${name}: ${JSON.stringify(resp.result)}`);
  return resp.result;
}

function makeTempDir(prefix = 'agy-v140-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function makeTinyPng(r, g, b) {
  const png = new PNG({ width: 4, height: 4 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

describe('v1.4.0 starter ice-cube pack, bubble size, orphan recovery & npm readiness', () => {
  it('bundles 16 valid original CC0 animated ice-cube GIF stickers covering all 10 categories', async () => {
    const demoDir = path.join(ROOT, 'assets', 'demo-pack');
    const manifestPath = path.join(demoDir, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    assert.equal(manifest.format, 'agy-stickers/1');
    assert.equal(manifest.license, 'CC0-1.0');
    assert.equal(manifest.stickers.length, 16);

    let gifCount = 0;
    let totalBytes = 0;
    const cats = new Set();

    for (const item of manifest.stickers) {
      assert.ok(item.name && item.name_en, `Missing bilingual name for ${item.file}`);
      assert.ok(DEFAULT_CATEGORIES.includes(item.category), `Invalid category: ${item.category}`);
      assert.ok(!/\b(?:gif|动图)\b/i.test(item.keywords), `Format noise in zh keywords: ${item.file}`);
      assert.ok(!/\b(?:gif|动图)\b/i.test(item.keywords_en), `Format noise in en keywords: ${item.file}`);
      cats.add(item.category);

      const fp = path.join(demoDir, item.file);
      assert.ok(fs.existsSync(fp), `Missing asset: ${item.file}`);
      const buf = fs.readFileSync(fp);
      totalBytes += buf.length;
      const detected = detectImageFormat(buf);
      const ext = path.extname(item.file).slice(1).toLowerCase();
      assert.equal(detected, 'gif', `Expected GIF magic for ${item.file}`);
      assert.equal(ext, 'gif', `Expected .gif extension for ${item.file}`);

      const meta = inspectImage(buf, { includeFingerprint: true });
      assert.ok(meta.width >= 128 && meta.height >= 128, `Unexpected small dimensions for ${item.file}`);
      assert.equal(meta.animated, true, `Expected true multi-frame animated GIF: ${item.file}`);
      gifCount++;
    }

    assert.equal(gifCount, 16);
    assert.equal(cats.size, DEFAULT_CATEGORIES.length, 'Should cover all 10 canonical categories');
    assert.ok(totalBytes < 1024 * 1024, `Starter pack too large: ${totalBytes} bytes`);

    // End-to-end load via ui_load_demo_pack (idempotent on second call)
    const dir = makeTempDir('agy-v140-demo-');
    try {
      const { handleMessage } = createMcpHandler({ dataDir: dir, pluginRoot: ROOT, seedStarter: false });
      const r1 = callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'en' }, 1);
      assert.equal(r1.structuredContent.added, 16);
      const store = new StickerStore(dir);
      assert.equal(store.listAll().length, 16);
      assert.ok(store.listAll().some((s) => s.name === 'Ice Cube Boba Slacking'));

      const r2 = callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'zh' }, 2);
      assert.equal(r2.structuredContent.added, 0);
      assert.equal(r2.structuredContent.duplicates, 16);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('persists prefs.bubbleSize across store, MCP ui_save_prefs, and desktop overlays', async () => {
    assert.equal(normalizeBubbleSize('small'), 'small');
    assert.equal(normalizeBubbleSize('LARGE'), 'large');
    assert.equal(normalizeBubbleSize('invalid'), 'medium');
    assert.equal(normalizeBubbleSize(undefined), 'medium');

    const dir = makeTempDir('agy-v140-prefs-');
    try {
      const { handleMessage } = createMcpHandler({ dataDir: dir, pluginRoot: ROOT, seedStarter: false });
      const store = new StickerStore(dir);
      assert.equal(store.getPrefs().bubbleSize, 'medium');

      const res = callMcpTool(handleMessage, 'ui_save_prefs', { bubbleSize: 'small' }, 1);
      assert.equal(res.structuredContent.prefs.bubbleSize, 'small');
      assert.equal(store.getPrefs({ fresh: true }).bubbleSize, 'small');

      store.savePrefs({ bubbleSize: 'bogus' });
      assert.equal(store.getPrefs({ fresh: true }).bubbleSize, 'medium');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }

    const ipcScript = buildPreloadOverlaySnippet();
    const cdpScript = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:12345', token: 'tok', instanceId: 'inst' });
    for (const script of [ipcScript, cdpScript]) {
      assert.match(script, /BUBBLE_SIZE_PRESETS/);
      assert.match(script, /applyBubbleSize/);
      assert.match(script, /--agy-stk-ai/);
      assert.match(script, /--agy-stk-solo/);
      assert.match(script, /--agy-stk-row/);
      assert.match(script, /--agy-stk-inline/);
    }
  });

  it('recovers valid orphan media files into untagged queue without touching invalid junk unless --repair', async () => {
    const dir = makeTempDir('agy-v140-recover-');
    try {
      const store = new StickerStore(dir);
      const keepBuf = makeTinyPng(10, 20, 30);
      store.addSticker({ name: 'existing_one', buffer: keepBuf, annotated: true, pendingTag: false });

      // Drop 2 valid unindexed orphans (one canonical hash name, one arbitrary filename), 1 duplicate copy, and 1 junk txt
      const orphan1 = makeTinyPng(200, 50, 50);
      const orphan2 = makeTinyPng(50, 200, 50);
      const h1 = crypto.createHash('sha256').update(orphan1).digest('hex');
      fs.writeFileSync(path.join(store.mediaDir, `${h1}.png`), orphan1);
      fs.writeFileSync(path.join(store.mediaDir, 'lost_photo.png'), orphan2);
      fs.writeFileSync(path.join(store.mediaDir, 'dup_copy.png'), keepBuf);
      fs.writeFileSync(path.join(store.mediaDir, 'corrupt.png'), Buffer.from('not-an-image'));

      // Default read-only doctor sees 4 orphans and changes nothing
      const ro = store.doctor();
      assert.equal(ro.healthy, false);
      assert.equal(ro.issues.orphanMedia.length, 4);

      // Recover-only restores the 2 unique valid images, skips dup & corrupt
      const rec = store.doctor({ recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(rec.repaired, true);
      assert.equal(rec.repairedCounts.recoveredOrphanMedia, 2);
      assert.equal(rec.repairedCounts.skippedInvalidOrphans, 1);
      assert.equal(rec.recoveredStickers.length, 2);
      assert.equal(store.listAll({ fresh: true }).length, 3);
      assert.equal(fs.existsSync(path.join(store.mediaDir, 'lost_photo.png')), false, 'Non-canonical name should be canonicalized');
      const recovered = store.listAll({ fresh: true }).filter((s) => s.name.startsWith('recovered_'));
      assert.equal(recovered.length, 2);
      assert.ok(recovered.every((s) => s.annotated === false && s.pendingTag === true && s.width === 4 && s.height === 4));

      // Combined repair+recover cleans remaining dup + junk into orphan_media.bak.* and reaches healthy: true
      const fin = store.doctor({ repair: true, recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(fin.healthy, true);
      assert.equal(fin.repairedCounts.removedOrphanMedia, 2);
      assert.ok(fin.orphanBackupDir && fs.existsSync(fin.orphanBackupDir));
      assert.equal(store.listAll({ fresh: true }).length, 3);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('rebuilds missing or corrupted library.json from media/ on explicit --recover while keeping backup', async () => {
    const dir = makeTempDir('agy-v140-rebuild-');
    try {
      const store = new StickerStore(dir);
      const b1 = makeTinyPng(12, 34, 56);
      const b2 = makeTinyPng(78, 90, 12);
      const h1 = crypto.createHash('sha256').update(b1).digest('hex');
      const h2 = crypto.createHash('sha256').update(b2).digest('hex');
      fs.writeFileSync(path.join(store.mediaDir, `${h1}.png`), b1);
      fs.writeFileSync(path.join(store.mediaDir, `${h2}.png`), b2);
      fs.writeFileSync(store.indexPath, '{BROKEN_JSON!!!', 'utf8');

      // repair WITHOUT recover must still refuse to wipe anything
      const safe = store.doctor({ repair: true });
      assert.equal(safe.healthy, false);
      assert.equal(safe.issues.corruptedIndex, true);
      assert.equal(fs.existsSync(path.join(store.mediaDir, `${h1}.png`)), true);

      // recover via MCP tool ui_recover_orphans backs up corrupt index and restores both stickers
      const { handleMessage } = createMcpHandler({ dataDir: dir, pluginRoot: ROOT, seedStarter: false });
      const mcpRes = callMcpTool(handleMessage, 'ui_recover_orphans', {}, 1);
      assert.equal(mcpRes.structuredContent.recovered, 2);
      assert.equal(mcpRes.structuredContent.rebuiltIndex, true);
      assert.equal(mcpRes.structuredContent.healthy, true);
      assert.equal(store.listAll({ fresh: true }).length, 2);

      // Verify corrupt library.json backup was preserved
      const backups = fs.readdirSync(dir).filter((f) => f.startsWith('library.json.bak.'));
      assert.ok(backups.length >= 1, 'Corrupted library.json must be backed up before rebuild');

      // Also verify CLI `doctor --recover` works when library.json is completely deleted
      fs.unlinkSync(store.indexPath);
      const cliPath = path.join(ROOT, 'dist', 'cli.mjs');
      const cliRes = spawnSync(process.execPath, [cliPath, 'doctor', '--recover', '--data-dir', dir], { encoding: 'utf8' });
      assert.equal(cliRes.status, 0, cliRes.stderr || cliRes.stdout);
      const parsed = JSON.parse(cliRes.stdout);
      assert.equal(parsed.healthy, true);
      assert.equal(parsed.repairedCounts.recoveredOrphanMedia, 2);
      assert.equal(parsed.repairedCounts.rebuiltIndexFromMedia, 1);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('exposes valid npm bin, strict files whitelist, and clean Studio HTML wiring', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    assert.match(String(pkg.bin?.['agy-stickers'] || ''), /^(?:\.\/)?dist\/cli\.mjs$/);
    assert.equal(pkg.main, undefined, 'package.json must not point main at a nonexistent file');
    assert.ok(Array.isArray(pkg.files) && pkg.files.includes('dist') && pkg.files.includes('assets'));
    for (const forbidden of ['GEMINI.md', 'PROJECT_STATE.md', 'specs', 'test', 'src', 'release', 'mcp_config.json']) {
      assert.ok(!pkg.files.includes(forbidden), `Forbidden entry in package.json files: ${forbidden}`);
    }

    const cliHead = fs.readFileSync(path.join(ROOT, 'dist', 'cli.mjs'), 'utf8').slice(0, 32);
    assert.ok(cliHead.startsWith('#!/usr/bin/env node'), 'dist/cli.mjs must start with Node shebang for npx');

    const studioHtml = fs.readFileSync(path.join(ROOT, 'dist', 'studio.html'), 'utf8');
    assert.ok(studioHtml.includes('bubbleSizePicker'), 'studio.html must include bubbleSizePicker');
    assert.ok(studioHtml.includes('btnMenuRecoverOrphans'), 'studio.html must include btnMenuRecoverOrphans');
    assert.ok(studioHtml.includes('starterBanner'), 'studio.html must include starterBanner');
    assert.ok(studioHtml.includes('btnStarterRemove'), 'studio.html must include btnStarterRemove');
    assert.ok(studioHtml.includes('btnMenuRemoveDemo'), 'studio.html must include btnMenuRemoveDemo');
  });

  it('pre-installs all 16 bilingual animated GIFs on fresh empty install and removes ONLY starters on 1-click ui_remove_demo_pack', () => {
    const dir = makeTempDir('agy-v140-preinstall-');
    try {
      // Fresh MCP startup auto-seeds 16 animated bilingual GIFs without opening Studio
      const { handleMessage } = createMcpHandler({ dataDir: dir, pluginRoot: ROOT, seedStarter: true });
      const listRes = callMcpTool(handleMessage, 'ui_list', {}, 1).structuredContent;
      assert.equal(listRes.stickers.length, 16);
      assert.equal(listRes.stats.animated, 16);
      assert.equal(listRes.stats.pendingTag, 0);
      assert.equal(listRes.stats.starterCount, 16);
      assert.equal(listRes.stickers.every((s) => s.isStarter && s.animated && !s.pendingTag), true);

      // Both Chinese AND English queries match immediately regardless of install locale
      const store = new StickerStore(dir);
      const all = store.listAll({ fresh: true });
      assert.ok(searchStickers(all, { query: '摸鱼' }).stickers.length >= 1, 'Chinese query should match pre-installed ice cube');
      assert.ok(searchStickers(all, { query: 'slacking' }).stickers.length >= 1, 'English query should match pre-installed ice cube');
      assert.ok(searchStickers(all, { query: 'lgtm' }).stickers.length >= 1, 'English LGTM should match pre-installed ice cube');
      assert.ok(searchStickers(all, { query: '暗中观察' }).stickers.length >= 1, 'Chinese peek query should match pre-installed ice cube');
      assert.equal(mergeBilingualKeywords('稳了 ok', 'ok solid 稳了'), '稳了 ok solid');

      // Add a personal user sticker + record usage on a starter sticker
      const userPng = makeTinyPng(12, 200, 99);
      const addedUser = store.addSticker({ name: '我的私藏猫猫', category: '开心大笑', keywords: '猫猫 哈哈', buffer: userPng, annotated: true });
      assert.equal(addedUser.added, true);
      assert.equal(store.listAll({ fresh: true }).length, 17, 'Adding user meme must keep the 16 animated starters');
      const firstStarter = all[0];
      updateUsageState(dir, (u) => {
        u.items[firstStarter.id] = { fSent: 1, fExp: 1, fEcho: 0, lastTau: 1, lastTs: Date.now(), muteUntilMs: 0, lastSentTau: 1, lastSentTs: Date.now(), aiSent: 1, userSent: 0 };
      });
      const starterMediaFile = store.mediaPathFor(firstStarter);
      assert.equal(fs.existsSync(starterMediaFile), true);

      // 1-click ui_remove_demo_pack deletes ONLY the 16 built-in starters, cleans media/usage/fingerprints, keeps user meme
      const rmRes = callMcpTool(handleMessage, 'ui_remove_demo_pack', {}, 2).structuredContent;
      assert.equal(rmRes.removedCount, 16);
      assert.equal(rmRes.stats.total, 1);
      assert.equal(rmRes.stats.starterCount, 0);
      const remaining = store.listAll({ fresh: true });
      assert.equal(remaining.length, 1);
      assert.equal(remaining[0].name, '我的私藏猫猫');
      assert.equal(fs.existsSync(starterMediaFile), false, 'Removed starter GIF file must be deleted from media/');
      assert.equal(Object.hasOwn(readUsageState(dir).items, firstStarter.id), false, 'Removed starter ID must be pruned from usage-state.json');

      // Calling ui_remove_demo_pack again is safe and removes 0
      const rmAgain = callMcpTool(handleMessage, 'ui_remove_demo_pack', {}, 3).structuredContent;
      assert.equal(rmAgain.removedCount, 0);
      assert.equal(store.listAll({ fresh: true }).length, 1);

      // Reloading demo pack later brings all 16 back with isStarter: true & bilingual keywords
      const reloadRes = callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'en' }, 4).structuredContent;
      assert.equal(reloadRes.added, 16);
      assert.equal(reloadRes.stats.starterCount, 16);
      const reloadedList = store.listAll({ fresh: true });
      const boba = reloadedList.find((s) => s.name === 'Ice Cube Boba Slacking');
      assert.ok(boba && boba.isStarter && /摸鱼/.test(boba.keywords) && /slacking/i.test(boba.keywords));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('hardens doctor --recover against duplicate canonical eviction, corrupted canonical clobbering, truncated headers, and hot-reload CSS', () => {
    const dir = makeTempDir('agy-v140-audit-');
    try {
      const store = new StickerStore(dir);
      const validImg = makeTinyPng(42, 160, 220);
      const validHash = crypto.createHash('sha256').update(validImg).digest('hex');

      // Audit #1: lexicographically earlier duplicate ("00_copy.png") alongside canonical "<hash>.png"
      // Under repair+recover, canonical file MUST remain live in media/ and ONLY the duplicate copy gets quarantined.
      fs.writeFileSync(path.join(store.mediaDir, '00_copy.png'), validImg);
      fs.writeFileSync(path.join(store.mediaDir, `${validHash}.png`), validImg);

      // Audit #2: corrupted non-empty file occupying canonical "<hash2>.png" alongside valid "backup_good.png"
      const validImg2 = makeTinyPng(220, 90, 40);
      const validHash2 = crypto.createHash('sha256').update(validImg2).digest('hex');
      fs.writeFileSync(path.join(store.mediaDir, `${validHash2}.png`), Buffer.from('CORRUPT_OCCUPIER_BYTES'));
      fs.writeFileSync(path.join(store.mediaDir, 'z_backup_good.png'), validImg2);

      // Audit #3: truncated PNG with valid 8-byte PNG header must be rejected before disk mutation
      const fakePng = Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        Buffer.from('truncated-garbage-payload'),
      ]);
      fs.writeFileSync(path.join(store.mediaDir, 'truncated_header.png'), fakePng);

      const res = store.doctor({
        repair: true,
        recover: true,
        inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }),
      });

      assert.equal(res.healthy, true, `Expected healthy after repair+recover: ${JSON.stringify(res.issues)}`);
      assert.equal(res.repairedCounts.recoveredOrphanMedia, 2);
      assert.equal(store.listAll({ fresh: true }).length, 2);
      // Both canonical files MUST exist and match their exact valid SHA-256 bytes!
      const p1 = path.join(store.mediaDir, `${validHash}.png`);
      const p2 = path.join(store.mediaDir, `${validHash2}.png`);
      assert.equal(fs.existsSync(p1), true, 'Canonical file for validImg must never be moved to orphan backup');
      assert.equal(fs.existsSync(p2), true, 'Canonical file for validImg2 must be overwritten with valid bytes');
      assert.equal(crypto.createHash('sha256').update(fs.readFileSync(p1)).digest('hex'), validHash);
      assert.equal(crypto.createHash('sha256').update(fs.readFileSync(p2)).digest('hex'), validHash2);
      // Truncated PNG must NEVER enter library.json
      assert.equal(store.listAll({ fresh: true }).some((s) => s.width === 0 || s.height === 0), false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }

    // Audit #5: Sidecar hot-reload updates existing #agy-stickers-scoped-css & cleanup removes it
    const cdpScript = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:12345', token: 'tok', instanceId: 'inst' });
    assert.match(cdpScript, /if \(!existed\) document\.head\.appendChild\(style\)/);
    assert.match(cdpScript, /getElementById\('agy-stickers-scoped-css'\)\?\.remove\?\.\(\)/);
    assert.match(cdpScript, /removeProperty\('--agy-stk-ai'\)/);
    assert.match(cdpScript, /mySeq !== refreshSeq/);
    assert.match(cdpScript, /hasAppliedBubbleSize/);
  });

  it('5-way audit regressions: protects personal copies of starter bytes, prevents swapped-hash overwrite, heals renamed media in place, rejects header-only WebP, and keeps Studio open on corrupt index', () => {
    const demoDir = path.join(ROOT, 'assets', 'demo-pack');
    const bobaBuf = fs.readFileSync(path.join(demoDir, 'ice_boba.gif'));
    const cheerBuf = fs.readFileSync(path.join(demoDir, 'ice_cheer.gif'));
    const bobaHash = crypto.createHash('sha256').update(bobaBuf).digest('hex');
    const cheerHash = crypto.createHash('sha256').update(cheerBuf).digest('hex');

    // 1. P0 #1: Personal meme with identical bytes to a bundled ice-cube GIF must NEVER be deleted by 1-click remove
    const dir1 = makeTempDir('agy-v140-own-');
    try {
      const { handleMessage, store } = createMcpHandler({ dataDir: dir1, pluginRoot: ROOT, seedStarter: false });
      store.addSticker({
        name: '我的私藏奶茶',
        category: '敷衍摸鱼',
        keywords: '奶茶 私藏',
        buffer: bobaBuf,
        annotated: true,
        pendingTag: false,
      });
      store.togglePin('我的私藏奶茶');
      const loadRes = callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'zh' }, 1).structuredContent;
      assert.equal(loadRes.added, 15);
      assert.equal(loadRes.duplicates, 1);
      const listRes = callMcpTool(handleMessage, 'ui_list', {}, 2).structuredContent;
      assert.equal(store.stats().starterCount, 15, 'store.stats().starterCount must match isStarter provenance');
      assert.equal(listRes.stats.starterCount, 15, 'ui_list starterCount must agree with store.stats()');

      const rmRes = callMcpTool(handleMessage, 'ui_remove_demo_pack', {}, 3).structuredContent;
      assert.equal(rmRes.removedCount, 15);
      assert.equal(store.listAll({ fresh: true }).length, 1);
      assert.equal(store.listAll({ fresh: true })[0].name, '我的私藏奶茶');
      assert.equal(store.hasLiveMedia(store.listAll({ fresh: true })[0]), true);
    } finally {
      fs.rmSync(dir1, { recursive: true, force: true });
    }

    // 2. P0 #2: Swapped hash filenames under doctor --recover must recover BOTH images losslessly without overwrite
    const dir2 = makeTempDir('agy-v140-swap-');
    try {
      const store = new StickerStore(dir2);
      fs.writeFileSync(path.join(store.mediaDir, `${bobaHash}.gif`), cheerBuf);
      fs.writeFileSync(path.join(store.mediaDir, `${cheerHash}.gif`), bobaBuf);
      const rec = store.doctor({ recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(rec.healthy, true);
      assert.equal(rec.repairedCounts.recoveredOrphanMedia, 2);
      assert.equal(store.listAll({ fresh: true }).length, 2);
      assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(store.mediaDir, `${bobaHash}.gif`))).digest('hex'), bobaHash);
      assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(store.mediaDir, `${cheerHash}.gif`))).digest('hex'), cheerHash);
    } finally {
      fs.rmSync(dir2, { recursive: true, force: true });
    }

    // 3. P1: Renamed original media heals broken record in place (preserving tags) + --repair --recover prunes stale fps/usage
    const dir3 = makeTempDir('agy-v140-heal-');
    try {
      const store = new StickerStore(dir3);
      const added = store.addSticker({ name: '珍藏奶茶', category: '敷衍摸鱼', keywords: '定制标签', buffer: bobaBuf, annotated: true });
      const origPath = store.mediaPathFor(added.sticker);
      fs.renameSync(origPath, path.join(store.mediaDir, 'moved_boba.gif'));

      const healRes = store.doctor({ repair: true, recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(healRes.healthy, true);
      const all = store.listAll({ fresh: true });
      assert.equal(all.length, 1, 'Healing renamed media must not create duplicate or lose record');
      assert.equal(all[0].name, '珍藏奶茶');
      assert.equal(all[0].keywords, '定制标签');
      assert.equal(all[0].annotated, true);

      // Corrupt library.json alongside stale fingerprint & stale usage -> repair+recover must prune both and reach healthy:true
      store.writeFingerprints({ ...store.readFingerprints(), ['0'.repeat(64)]: { dhash: 'dead' } });
      updateUsageState(dir3, (u) => {
        u.items.stk_stale_ghost = { fSent: 1, fExp: 1, fEcho: 0, lastTau: 1, lastTs: Date.now(), muteUntilMs: 0, lastSentTau: 1, lastSentTs: Date.now(), aiSent: 1, userSent: 0 };
      });
      fs.writeFileSync(store.indexPath, '{BROKEN_JSON', 'utf8');

      // Corrupted index must NOT crash tools/list, resources/list, open_studio, or ui_list!
      const { handleMessage } = createMcpHandler({ dataDir: dir3, pluginRoot: ROOT, seedStarter: false });
      const toolsResp = handleMessage({ jsonrpc: '2.0', id: 10, method: 'tools/list' });
      assert.equal(toolsResp.error, undefined);
      assert.equal(toolsResp.result.tools.length, 32);
      const resResp = handleMessage({ jsonrpc: '2.0', id: 11, method: 'resources/list' });
      assert.equal(resResp.error, undefined);
      const openResp = callMcpTool(handleMessage, 'open_studio', {}, 12);
      assert.ok(openResp.structuredContent.indexError);
      const uiListResp = callMcpTool(handleMessage, 'ui_list', {}, 13);
      assert.ok(uiListResp.structuredContent.indexError);

      const rebuildRes = store.doctor({ repair: true, recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(rebuildRes.healthy, true, `Expected healthy after rebuild+repair: ${JSON.stringify(rebuildRes.issues)}`);
      assert.equal(Object.hasOwn(store.readFingerprints(), '0'.repeat(64)), false);
      assert.equal(Object.hasOwn(readUsageState(dir3).items, 'stk_stale_ghost'), false);
    } finally {
      fs.rmSync(dir3, { recursive: true, force: true });
    }

    // 4. P1: Header-only 30-byte WebP (RIFF+WEBP+VP8X with no VP8/VP8L/ANMF chunk) must be rejected
    const fakeWebp = Buffer.alloc(30);
    fakeWebp.write('RIFF', 0, 'ascii');
    fakeWebp.writeUInt32LE(22, 4);
    fakeWebp.write('WEBP', 8, 'ascii');
    fakeWebp.write('VP8X', 12, 'ascii');
    fakeWebp.writeUInt32LE(10, 16);
    assert.throws(() => decodeImageRGBA(fakeWebp), /missing image payload/i);
    const metaFakeWebp = inspectImage(fakeWebp);
    assert.equal(metaFakeWebp.width, 0);
    assert.equal(metaFakeWebp.height, 0);
    const dir4 = makeTempDir('agy-v140-webp-');
    try {
      const store4 = new StickerStore(dir4);
      fs.writeFileSync(path.join(store4.mediaDir, 'header_only.webp'), fakeWebp);
      const rec4 = store4.doctor({ recover: true, inspectBuffer: (b) => inspectImage(b, { includeFingerprint: true }) });
      assert.equal(rec4.repairedCounts.recoveredOrphanMedia, 0);
      assert.equal(rec4.repairedCounts.skippedInvalidOrphans, 1);
      assert.equal(store4.listAll({ fresh: true }).length, 0);
    } finally {
      fs.rmSync(dir4, { recursive: true, force: true });
    }

    // 5. P2: Zero-dependency npm package (all 5 bundled libs live in devDependencies)
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    assert.equal(pkg.dependencies, undefined, 'Published npm package should have zero runtime dependencies (dist/ is self-contained)');
  });

  it('5-way audit Hook regressions: single animated starter stays live, monotonic #E<N> across __EMPTY__, and remove->reload resyncs palette', () => {
    const dir = makeTempDir('agy-v140-hook-reg-');
    const prevData = process.env.AGY_STICKERS_DATA;
    const prevLang = process.env.AGY_STICKERS_LANG;
    process.env.AGY_STICKERS_DATA = dir;
    process.env.AGY_STICKERS_LANG = 'zh';
    try {
      // Turn 1: 16 starters -> emits #E1
      const t1 = runHookPayload({ hookEventName: 'SessionStart', conversationId: 'conv-reg' });
      const msg1 = t1.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.match(msg1, /#E1/);

      // Remove all 16 -> Turn 2 transitions to __EMPTY__
      const store = new StickerStore(dir);
      assert.equal(store.removeStarterPack(ROOT).removedCount, 16);
      const t2 = runHookPayload({ hookEventName: 'PreInvocation', invocationNum: 0, conversationId: 'conv-reg', lastUserInput: '哈哈' });
      assert.match(t2.injectSteps?.[0]?.systemMessage?.systemMessage || '', /暂无已打标表情/);

      // User adds & tags a meme -> Turn 3 MUST emit #E2 (monotonic, never duplicate #E1!)
      store.addSticker({ name: '我的猫', category: '开心大笑', keywords: '哈哈 开心', buffer: makeTinyPng(20, 200, 90), annotated: true });
      const t3 = runHookPayload({ hookEventName: 'PreInvocation', invocationNum: 0, conversationId: 'conv-reg', lastUserInput: '今天不错' });
      const msg3 = t3.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.match(msg3, /#E2/, `Expected monotonic #E2 after __EMPTY__, got: ${msg3}`);

      // Remove -> reload exact same starters in a fresh conversation: activePalette emptied must force full palette rebuild
      const conv2 = 'conv-reload';
      const { handleMessage } = createMcpHandler({ dataDir: dir, pluginRoot: ROOT, seedStarter: false });
      callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'zh' }, 1);
      const c2t1 = runHookPayload({ hookEventName: 'SessionStart', conversationId: conv2 });
      assert.match(c2t1.injectSteps?.[0]?.systemMessage?.systemMessage || '', /#E1/);
      store.removeStarterPack(ROOT);
      callMcpTool(handleMessage, 'ui_load_demo_pack', { lang: 'zh' }, 2);
      const c2t2 = runHookPayload({ hookEventName: 'PreInvocation', invocationNum: 0, conversationId: conv2, lastUserInput: '摸鱼去咯' });
      assert.match(c2t2.injectSteps?.[0]?.systemMessage?.systemMessage || '', /瞬发表情板 #E2/);

      // Keeping ONLY 1 animated ice cube must NOT trigger legacy auto-prune placeholder wording
      const starters = store.listAll({ fresh: true }).filter((s) => s.isStarter);
      store.deleteStickersBatch({ ids: [store.getByName('我的猫').id, ...starters.slice(1).map((s) => s.id)] });
      assert.equal(store.listAll({ fresh: true }).length, 1);
      const singleAnim = runHookPayload({ hookEventName: 'SessionStart', conversationId: 'conv-single-anim' });
      const singleMsg = singleAnim.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.doesNotMatch(singleMsg, /默认引导占位示例/);
      assert.match(singleMsg, /瞬发表情板 #E1/);
    } finally {
      if (prevData === undefined) delete process.env.AGY_STICKERS_DATA;
      else process.env.AGY_STICKERS_DATA = prevData;
      if (prevLang === undefined) delete process.env.AGY_STICKERS_LANG;
      else process.env.AGY_STICKERS_LANG = prevLang;
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
