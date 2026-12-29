import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import { StickerStore } from '../src/core/store.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { runHookPayload, formatCompactLine } from '../src/hook/pre-invocation.mjs';

function makePng(rgb) {
  const png = new PNG({ width: 32, height: 32 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = rgb[0];
    png.data[i + 1] = rgb[1];
    png.data[i + 2] = rgb[2];
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

test('Zero-tool-call Hook (SessionStart + PreInvocation) and 1-step pick_sticker / ui_media_batch', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hook-test-'));
  const artDir = path.join(dir, 'artifacts');
  const prevEnv = process.env.AGY_STICKERS_DATA;
  const prevLang = process.env.AGY_STICKERS_LANG;
  process.env.AGY_STICKERS_DATA = dir;
  process.env.AGY_STICKERS_LANG = 'zh';

  try {
    // 0. Brand-new fresh install auto-seeds 16 bilingual animated ice-cube GIFs ONCE and fires full instant palette on Turn 1
    const starterStart = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-starter',
      artifactDirectoryPath: artDir,
    });
    const starterMsg = starterStart.injectSteps?.[0]?.systemMessage?.systemMessage || '';
    assert.match(starterMsg, /瞬发表情板/);
    assert.match(starterMsg, /冰块/);
    assert.match(starterMsg, /!\[\]\(file:\/\/\/.+\.gif\)/);

    // One-click removing starter pack leaves library empty and NEVER resurrects it!
    const store = new StickerStore(dir);
    assert.equal(store.listAll().length, 16);
    const rmRes = store.removeStarterPack(path.resolve('.'));
    assert.equal(rmRes.removedCount, 16);
    assert.equal(store.listAll().length, 0);
    assert.equal(store.ensureStarterSeeded(path.resolve('.')), false);

    // After explicit delete with 0 stickers, hook emits quiet empty-library notice once then stays silent
    const emptyStart = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-empty',
      artifactDirectoryPath: artDir,
    });
    assert.match(emptyStart.injectSteps[0].systemMessage.systemMessage, /暂无已打标表情/);
    const emptyNext = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 0,
      conversationId: 'conv-empty',
      artifactDirectoryPath: artDir,
      lastUserInput: '你好',
    });
    assert.deepEqual(emptyNext, {});
    const items = [
      { name: '小熊点赞说好', category: '点赞收到', keywords: '好 点赞 稳了 没问题', buffer: makePng([240, 240, 240]), annotated: true },
      { name: '旋转红问号', category: '疑惑思考', keywords: '为什么 问号 啥意思 疑惑', buffer: makePng([220, 40, 40]), annotated: true },
      { name: '黄脸扶额绷不住', category: '无语吐槽', keywords: '绷不住 无奈 笑嘻了 离谱', buffer: makePng([245, 210, 50]), annotated: true },
      { name: '给力红气泡', category: '点赞收到', keywords: '给力 厉害 夸赞 牛逼', buffer: makePng([230, 60, 60]), annotated: false },
    ];
    const batch = store.addStickersBatch(items);
    assert.equal(batch.added.length, 4);

    // 1. SessionStart injects compact core palette with ready-to-paste ![](file:///...)
    const startRes = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-1',
      artifactDirectoryPath: artDir,
    });
    assert.equal(Array.isArray(startRes.injectSteps), true);
    const startMsg = startRes.injectSteps[0].systemMessage.systemMessage;
    assert.match(startMsg, /瞬发表情板/);
    assert.match(startMsg, /!\[\]\(file:\/\/\//);
    assert.match(startMsg, /小熊点赞说好/);

    // 2. Follow-up invocationNum > 0 returns empty {} immediately (0ms overhead on tool loops)
    const loopRes = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 2,
      conversationId: 'conv-1',
      artifactDirectoryPath: artDir,
      lastUserInput: ':给力红气泡:',
    });
    assert.deepEqual(loopRes, {});

    // 3. Neutral coding prompt after bootstrap returns {} (zero token bloat!)
    const neutralRes = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 0,
      conversationId: 'conv-1',
      artifactDirectoryPath: artDir,
      lastUserInput: '请把第 42 行的变量名改成 count 并重新运行测试脚本检查一下有没有报错',
    });
    assert.deepEqual(neutralRes, {});

    // 4. User sending :给力红气泡: gets decoded silently with 0 tool calls!
    const tokenRes = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 0,
      conversationId: 'conv-1',
      artifactDirectoryPath: artDir,
      lastUserInput: ':给力红气泡: 太稳了',
    });
    assert.equal(Array.isArray(tokenRes.injectSteps), true);
    const tokMsg = tokenRes.injectSteps[0].systemMessage.systemMessage;
    assert.match(tokMsg, /用户暗号 :给力红气泡:/);
    assert.match(tokMsg, /给力 厉害/);

    // 4.5 Repeated identical cues deduplicate into 1 line with ×N, while code-span cues are ignored
    const repeatRes = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 0,
      conversationId: 'conv-1',
      artifactDirectoryPath: artDir,
      lastUserInput: '`:旋转红问号:` ```\n:给力红气泡:\n``` :旋转红问号::旋转红问号::旋转红问号: 啥情况',
    });
    const repMsg = repeatRes.injectSteps[0].systemMessage.systemMessage;
    assert.equal((repMsg.match(/用户暗号 :旋转红问号:/g) || []).length, 1);
    assert.match(repMsg, /用户暗号 :旋转红问号: ×3/);
    assert.doesNotMatch(repMsg, /用户暗号 :给力红气泡:/);
    assert.ok(Buffer.byteLength(repMsg, 'utf8') < 49152);

    // 5. MCP 1-step pick_sticker + ui_media_batch
    const { invokeTool } = createMcpHandler({ dataDir: dir });
    const picked = invokeTool('pick_sticker', { query: '绷不住' });
    assert.equal(picked.structuredContent.stickers[0].name, '黄脸扶额绷不住');
    assert.match(picked.structuredContent.stickers[0].reply, /^!\[\]\(file:\/\/\//);

    const ids = batch.added.map((s) => s.id);
    const mediaBatch = invokeTool('ui_media_batch', { ids });
    assert.equal(Object.keys(mediaBatch.structuredContent.items).length, 4);
    assert.match(mediaBatch.structuredContent.items[ids[0]], /^data:image\/png;base64,/);
  } finally {
    if (prevEnv === undefined) delete process.env.AGY_STICKERS_DATA;
    else process.env.AGY_STICKERS_DATA = prevEnv;
    if (prevLang === undefined) delete process.env.AGY_STICKERS_LANG;
    else process.env.AGY_STICKERS_LANG = prevLang;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Zero-tool-call Hook adapts cleanly to English locale (starter seeding, palette, and cue decoding)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hook-en-'));
  const artDir = path.join(dir, 'artifacts');
  const prevEnv = process.env.AGY_STICKERS_DATA;
  const prevLang = process.env.AGY_STICKERS_LANG;
  process.env.AGY_STICKERS_DATA = dir;
  process.env.AGY_STICKERS_LANG = 'en';

  try {
    const starterStart = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-en-starter',
      artifactDirectoryPath: artDir,
    });
    const starterMsg = starterStart.injectSteps?.[0]?.systemMessage?.systemMessage || '';
    assert.match(starterMsg, /Instant Palette/);
    assert.match(starterMsg, /Ice Cube/);
    assert.match(starterMsg, /!\[\]\(file:\/\/\/.+\.gif\)/);

    const store = new StickerStore(dir);
    assert.equal(store.removeStarterPack(path.resolve('.')).removedCount, 16);
    store.addStickersBatch([
      { name: 'Confused Dog', category: 'Confused', keywords: 'why wtf huh skeptical dog', buffer: makePng([200, 120, 60]), annotated: true },
      { name: 'Ship It', category: 'Approved', keywords: 'ok lgtm nice approved thumbs', buffer: makePng([60, 200, 120]), annotated: true },
    ]);

    const startRes = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-en-1',
      artifactDirectoryPath: artDir,
    });
    const startMsg = startRes.injectSteps[0].systemMessage.systemMessage;
    assert.match(startMsg, /Instant Palette/);
    assert.match(startMsg, /Confused Dog\(Confused\//);

    const tokRes = runHookPayload({
      hookEventName: 'PreInvocation',
      invocationNum: 0,
      conversationId: 'conv-en-1',
      artifactDirectoryPath: artDir,
      lastUserInput: 'Note: check :Ship It: looks great',
    });
    const tokMsg = tokRes.injectSteps[0].systemMessage.systemMessage;
    assert.match(tokMsg, /Decoded User Cues/);
    assert.match(tokMsg, /User cue :Ship It: -> \[Approved\]/);
  } finally {
    if (prevEnv === undefined) delete process.env.AGY_STICKERS_DATA;
    else process.env.AGY_STICKERS_DATA = prevEnv;
    if (prevLang === undefined) delete process.env.AGY_STICKERS_LANG;
    else process.env.AGY_STICKERS_LANG = prevLang;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('formatCompactLine deduplicates keywords already present in name/category and keeps fallback keyword', () => {
  const mediaDir = path.join(os.tmpdir(), 'agy-hook-fmt');
  const lineZh = formatCompactLine(
    mediaDir,
    {
      name: '白狗问号疑惑',
      category: '疑惑思考',
      keywords: '白狗 问号 疑惑 歪头 什么情况 啊 懵圈',
      animated: true,
      hash: 'a'.repeat(64),
      ext: 'gif',
    },
    'zh',
  );
  // Redundant words covered by name/cat are filtered out, surfacing colloquial triggers instead
  assert.match(lineZh, /白狗问号疑惑\(GIF·疑惑思考\/歪头\/什么情况\/啊\):/);

  // Fallback keeps at least 1 keyword when every keyword overlaps name/category
  const lineFallback = formatCompactLine(
    mediaDir,
    {
      name: 'Confused Dog',
      category: '疑惑思考',
      keywords: 'confused dog',
      animated: false,
      hash: 'b'.repeat(64),
      ext: 'png',
    },
    'en',
  );
  assert.match(lineFallback, /Confused Dog\(Confused\/confused\):/);
});

test('Hook breaks inline backtick masking across CRLF/whitespace blank lines and rejects unsafe media fields', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hook-harden-'));
  const artDir = path.join(dir, 'artifacts');
  const prevEnv = process.env.AGY_STICKERS_DATA;
  const prevLang = process.env.AGY_STICKERS_LANG;
  process.env.AGY_STICKERS_DATA = dir;
  process.env.AGY_STICKERS_LANG = 'en';

  try {
    const store = new StickerStore(dir);
    store.addStickersBatch([
      { name: 'Ship It', category: 'Approved', keywords: 'ok lgtm ship', buffer: makePng([60, 200, 120]), annotated: true },
    ]);
    // Inject a tampered sticker entry with Markdown-injection ext directly into library.json
    const doc = store.readIndex({ fresh: true });
    doc.stickers.push({
      id: 'stk_evil_01',
      name: 'Evil Pic',
      category: 'Approved',
      keywords: 'evil special trigger',
      hash: 'e'.repeat(64),
      ext: 'png) [x](https://evil.example',
      animated: false,
      annotated: true,
      pendingTag: false,
      pinned: true,
      useCount: 99,
    });
    fs.writeFileSync(store.indexPath, JSON.stringify(doc, null, 2), 'utf8');

    const startRes = runHookPayload({
      hookEventName: 'SessionStart',
      conversationId: 'conv-harden',
      artifactDirectoryPath: artDir,
    });
    const startMsg = startRes.injectSteps?.[0]?.systemMessage?.systemMessage || '';
    assert.match(startMsg, /Ship It/);
    assert.ok(!startMsg.includes('evil'), 'Tampered ext must never be emitted in palette');

    for (const [idx, input] of [
      'a `b\r\n\r\n:Ship It: c` d',
      'a `b\n  \n:Ship It: c` d',
    ].entries()) {
      const res = runHookPayload({
        hookEventName: 'PreInvocation',
        invocationNum: 0,
        conversationId: 'conv-harden',
        artifactDirectoryPath: artDir,
        lastUserInput: `${input} evil special trigger`,
      });
      const msg = res.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.match(msg, /User cue :Ship It:/, `Unmatched backtick across blank line (${idx}) must not hide :Ship It:`);
      assert.ok(!msg.includes('evil'), 'Tampered ext must never be emitted in turn extras');
    }
  } finally {
    if (prevEnv === undefined) delete process.env.AGY_STICKERS_DATA;
    else process.env.AGY_STICKERS_DATA = prevEnv;
    if (prevLang === undefined) delete process.env.AGY_STICKERS_LANG;
    else process.env.AGY_STICKERS_LANG = prevLang;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
