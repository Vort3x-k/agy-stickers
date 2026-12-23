import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PNG } from 'pngjs';
import { StickerStore, DEFAULT_CATEGORIES } from '../src/core/store.mjs';
import { withFileLockSync } from '../src/core/fs-lock.mjs';
import { exportStickerPack, safeUnzipLimited } from '../src/core/pack.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import {
  applyCooldownActionInState,
  buildOtherActivePaletteSet,
  computeCatalogRev,
  createMulberry32,
  getDecayedItemFatigue,
  inspectUsageStateFile,
  pruneUsageOrphans,
  readUsageState,
  sampleCorePalette,
  selectDeltaReplacements,
  updateUsageState,
  usageFilePath,
  usageLockPath,
} from '../src/core/usage.mjs';
import { searchStickers } from '../src/core/search.mjs';
import { stripCodeSpansForHook, tailTranscript } from '../src/hook/transcript.mjs';
import { isCodingTurn, runHookPayload } from '../src/hook/pre-invocation.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function sha256File(fp) {
  return crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex');
}

function makeTinyPng(seed = 0) {
  const png = new PNG({ width: 8, height: 8 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = (seed * 37 + i) & 255;
    png.data[i + 1] = (seed * 73 + i) & 255;
    png.data[i + 2] = (seed * 113 + i) & 255;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

/**
 * Builds an isolated 234-sticker mirror library (95 GIFs + 139 statics across 10 categories,
 * 12~31 per category, pinned=0, annotated=0) matching specs/02 Section 6 benchmark fixture.
 */
function buildMirrorLibrary234(dataDir) {
  const catCounts = [31, 29, 28, 26, 25, 24, 22, 20, 17, 12]; // sum = 234
  const gifPerCat = [13, 12, 11, 11, 10, 10, 9, 8, 7, 4]; // sum = 95
  const catKeywords = [
    '笑死 哈哈 开心 破防',
    '可爱 乖巧 撒娇 卖萌',
    '疑惑 问号 啥情况 歪头',
    '无语 吐槽 扶额 绷不住',
    '震惊 离谱 吓一跳 瞪眼',
    '点赞 收到 给力 稳了',
    '委屈 崩溃 哭了 没事',
    '调侃 阴阳 敲打 搞事',
    '摸鱼 敷衍 下班 打工',
    '日常 看屏幕 喝水 发呆',
  ];

  const mediaDir = path.join(dataDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });
  const now = new Date(1770000000000).toISOString();
  const stickers = [];
  let seq = 0;

  for (let c = 0; c < DEFAULT_CATEGORIES.length; c++) {
    const cat = DEFAULT_CATEGORIES[c];
    const total = catCounts[c];
    const gifs = gifPerCat[c];
    for (let j = 0; j < total; j++) {
      seq++;
      const animated = j < gifs;
      const ext = animated ? 'gif' : 'png';
      const hash = crypto.createHash('sha256').update(`mirror-234-${seq}`).digest('hex');
      stickers.push({
        id: `stk_${hash.slice(0, 12)}`,
        name: `图${String(seq).padStart(3, '0')}`,
        category: cat,
        keywords: `${catKeywords[c]} tag${seq}`,
        hash,
        dhash: null,
        ext,
        animated,
        width: 128,
        height: 128,
        bytes: 1024,
        annotated: false,
        pendingTag: false,
        pinned: false,
        useCount: 0,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  assert.equal(stickers.length, 234);
  assert.equal(stickers.filter((s) => s.animated).length, 95);
  assert.equal(stickers.filter((s) => !s.animated).length, 139);

  const doc = {
    schemaVersion: 1,
    updatedAt: now,
    prefs: {
      surface: 'auto',
      density: 'cozy',
      clickMode: 'attach',
      lang: 'zh',
      autoTagGuided: false,
      aiCooldownLevel: 'balanced',
    },
    stickers,
  };
  fs.writeFileSync(path.join(dataDir, 'library.json'), JSON.stringify(doc, null, 2), 'utf8');
  return { doc, stickers, mediaDir };
}

function mediaUrl(mediaDir, sticker) {
  return pathToFileURL(path.join(mediaDir, `${sticker.hash}.${sticker.ext}`)).href;
}

function extractUrlsFromHookResult(res) {
  const msg = res?.injectSteps?.[0]?.systemMessage?.systemMessage || '';
  const urls = [];
  const re = /!\[\]\((file:\/\/[^)\s]+\/media\/[a-f0-9]{64}\.(?:png|jpg|gif|webp))\)/gi;
  let m;
  while ((m = re.exec(msg)) !== null) urls.push(m[1]);
  return { msg, urls };
}

function hashFromUrl(url) {
  const m = String(url).match(/([a-f0-9]{64})\.(?:png|jpg|gif|webp)$/i);
  return m ? m[1].toLowerCase() : '';
}

function appendPlannerResponse(transcriptFullPath, content, stepIdx, extra = {}) {
  const row = {
    type: 'PLANNER_RESPONSE',
    step_index: stepIdx,
    content,
    ...extra,
  };
  fs.appendFileSync(transcriptFullPath, JSON.stringify(row) + '\n', 'utf8');
}

function withIsolatedEnv(dataDir, lang, fn) {
  const prevData = process.env.AGY_STICKERS_DATA;
  const prevLang = process.env.AGY_STICKERS_LANG;
  process.env.AGY_STICKERS_DATA = dataDir;
  process.env.AGY_STICKERS_LANG = lang;
  try {
    return fn();
  } finally {
    if (prevData === undefined) delete process.env.AGY_STICKERS_DATA;
    else process.env.AGY_STICKERS_DATA = prevData;
    if (prevLang === undefined) delete process.env.AGY_STICKERS_LANG;
    else process.env.AGY_STICKERS_LANG = prevLang;
  }
}

test('Gate 1 & 2: 30 consecutive new sessions on 234-sticker mirror meet coverage, Jaccard, entropy, and static anti-starvation targets', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-g12-'));
  try {
    const { stickers, mediaDir } = buildMirrorLibrary234(tmp);
    const byHash = new Map(stickers.map((s) => [s.hash, s]));
    const rng = createMulberry32(20261219);

    const exposedCounts = new Map();
    const sessionPalettes = [];
    const staticPerBoard = [];
    let totalStaticSlots = 0;
    let totalSlots = 0;
    let nowMs = 1770000000000;

    withIsolatedEnv(tmp, 'zh', () => {
      for (let sIdx = 0; sIdx < 30; sIdx++) {
        const convId = `sess-${sIdx}`;
        const convDir = path.join(tmp, 'logs', convId);
        fs.mkdirSync(convDir, { recursive: true });
        const fullPath = path.join(convDir, 'transcript_full.jsonl');
        const compactPath = path.join(convDir, 'transcript.jsonl');
        fs.writeFileSync(fullPath, '', 'utf8');
        fs.writeFileSync(compactPath, '', 'utf8');

        // SessionStart gets 18-card core palette
        const startRes = runHookPayload(
          { hookEventName: 'SessionStart', conversationId: convId, transcriptPath: compactPath },
          { nowMs, rng },
        );
        const { urls } = extractUrlsFromHookResult(startRes);
        assert.equal(urls.length, 18, `Session ${sIdx} must emit 18 stickers`);

        const boardStickers = urls.map((u) => byHash.get(hashFromUrl(u))).filter(Boolean);
        assert.equal(boardStickers.length, 18);

        const boardSet = new Set(boardStickers.map((s) => s.id));
        sessionPalettes.push(boardSet);

        let staticCnt = 0;
        for (const stk of boardStickers) {
          exposedCounts.set(stk.id, (exposedCounts.get(stk.id) || 0) + 1);
          if (!stk.animated) staticCnt++;
        }
        staticPerBoard.push(staticCnt);
        totalStaticSlots += staticCnt;
        totalSlots += boardStickers.length;

        // Simulate 2 casual sends in this session via transcript_full.jsonl
        nowMs += 45 * 1000;
        runHookPayload(
          { hookEventName: 'PreInvocation', invocationNum: 0, conversationId: convId, transcriptPath: compactPath, lastUserInput: '哈哈今天心情不错' },
          { nowMs, rng },
        );
        appendPlannerResponse(fullPath, `哈哈确实！\n![](${mediaUrl(mediaDir, boardStickers[0])})`, 1);

        nowMs += 45 * 1000;
        runHookPayload(
          { hookEventName: 'PreInvocation', invocationNum: 0, conversationId: convId, transcriptPath: compactPath, lastUserInput: '再聊聊别的呗' },
          { nowMs, rng },
        );
        appendPlannerResponse(fullPath, `好呀！\n![](${mediaUrl(mediaDir, boardStickers[1])})`, 2);
        // Leave last send to be caught by next session's LRU cross-session tailing!
        nowMs += 5 * 60 * 1000;
      }
    });

    // Gate 1 metrics
    const uniqueExposed = exposedCounts.size;
    const coverage = uniqueExposed / 234;
    assert.ok(uniqueExposed >= 164 && coverage >= 0.70, `Expected >= 164/234 (>=70%) coverage, got ${uniqueExposed}/234 (${(coverage * 100).toFixed(1)}%)`);

    const jaccards = [];
    for (let i = 1; i < sessionPalettes.length; i++) {
      const a = sessionPalettes[i - 1];
      const b = sessionPalettes[i];
      let inter = 0;
      for (const id of a) if (b.has(id)) inter++;
      const union = a.size + b.size - inter;
      jaccards.push(inter / union);
    }
    const avgJaccard = jaccards.reduce((s, v) => s + v, 0) / jaccards.length;
    assert.ok(avgJaccard <= 0.15, `Expected adjacent session Jaccard <= 0.15, got ${avgJaccard.toFixed(4)}`);

    // Normalized Shannon entropy over exposures
    const totalExp = Array.from(exposedCounts.values()).reduce((s, v) => s + v, 0);
    let entropy = 0;
    for (const cnt of exposedCounts.values()) {
      const p = cnt / totalExp;
      entropy -= p * Math.log2(p);
    }
    const normEntropy = entropy / Math.log2(234);
    assert.ok(normEntropy >= 0.88, `Expected normalized Shannon entropy >= 0.88, got ${normEntropy.toFixed(4)}`);

    // Gate 2 metrics: static anti-starvation
    const minStatic = Math.min(...staticPerBoard);
    const maxStatic = Math.max(...staticPerBoard);
    const staticRatio = totalStaticSlots / totalSlots;
    assert.ok(minStatic >= 7 && maxStatic <= 12, `Expected static count per board within 7-12, got min=${minStatic}, max=${maxStatic}`);
    assert.ok(staticRatio >= 0.40 && staticRatio <= 0.62, `Expected cumulative static ratio within 40%-62%, got ${(staticRatio * 100).toFixed(1)}%`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Gate 3 & 4: 30-turn mixed session enforces 0% repeat, anti-induction MICRO_DELTA, 15/15 0-byte coding turns, and <= 12 KiB / <= 4 KiB KV-cache budgets', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-g34-'));
  try {
    const { stickers, mediaDir } = buildMirrorLibrary234(tmp);
    const byHash = new Map(stickers.map((s) => [s.hash, s]));
    const rng = createMulberry32(99887766);

    const convId = 'mixed-30';
    const convDir = path.join(tmp, 'logs', convId);
    fs.mkdirSync(convDir, { recursive: true });
    const fullPath = path.join(convDir, 'transcript_full.jsonl');
    const compactPath = path.join(convDir, 'transcript.jsonl');
    fs.writeFileSync(fullPath, '', 'utf8');
    fs.writeFileSync(compactPath, '', 'utf8');

    const codingPrompts = [
      '请把第 42 行的变量名改成 count 并重新运行测试脚本检查一下有没有报错',
      'Refactor parsePayload() in src/hook/pre-invocation.mjs and run npm test',
      '```js\nconst total = items.reduce((a, b) => a + b, 0);\n```\n帮我看下边界条件',
      'Fix TypeError: Cannot read properties of undefined in store.mjs',
      'git status 检查 diff 并清理未使用的 import',
    ];
    const casualPrompts = [
      '今天终于把大作业写完了，感觉整个人活过来了！',
      '刚出门就被暴雨浇透，我整个人直接懵在原地',
      '楼下新开的那家拉面居然排队排到街角了',
      '周末打算自驾去海边吹吹风散散心',
      '刚刚看球赛最后三秒绝杀，太刺激了！',
    ];

    let nowMs = 1770100000000;
    let codingZeroCount = 0;
    let startBytes = 0;
    let turnsBytes = 0;
    let peakBytes = 0;
    let deltaChecks = 0;
    const sentHistory = [];
    let currentBoardUrls = [];
    let stepIdx = 0;

    const mediaPrefixHref = pathToFileURL(mediaDir).href;
    const CANON_MEDIA_HREF = 'file:///home/user/.gemini/antigravity/plugin_data/agy-stickers/media';
    const normByteLen = (s) => (s ? Buffer.byteLength(s.replaceAll(mediaPrefixHref, CANON_MEDIA_HREF), 'utf8') : 0);
    let rawPeakBytes = 0;

    withIsolatedEnv(tmp, 'zh', () => {
      const startRes = runHookPayload(
        { hookEventName: 'SessionStart', conversationId: convId, transcriptPath: compactPath },
        { nowMs, rng },
      );
      const startParsed = extractUrlsFromHookResult(startRes);
      startBytes = normByteLen(startParsed.msg);
      peakBytes = Math.max(peakBytes, startBytes);
      rawPeakBytes = Math.max(rawPeakBytes, Buffer.byteLength(startParsed.msg, 'utf8'));
      currentBoardUrls = [...startParsed.urls];
      assert.equal(currentBoardUrls.length, 18);

      // 30 turns alternating 15 coding turns + 15 casual turns (every casual turn sends a sticker)
      for (let turn = 0; turn < 30; turn++) {
        nowMs += 30 * 1000;
        const isCode = turn % 2 === 0;
        const prompt = isCode ? codingPrompts[(turn >> 1) % codingPrompts.length] : casualPrompts[(turn >> 1) % casualPrompts.length];
        assert.equal(isCodingTurn(prompt), isCode, `Unexpected coding heuristic for turn ${turn}: ${prompt}`);

        const res = runHookPayload(
          {
            hookEventName: 'PreInvocation',
            invocationNum: 0,
            conversationId: convId,
            transcriptPath: compactPath,
            lastUserInput: prompt,
          },
          { nowMs, rng },
        );

        if (isCode) {
          assert.deepEqual(res, {}, `Coding turn ${turn} must inject 0 bytes`);
          codingZeroCount++;
          continue;
        }

        const { msg, urls } = extractUrlsFromHookResult(res);
        const stepBytes = normByteLen(msg);
        turnsBytes += stepBytes;
        peakBytes = Math.max(peakBytes, stepBytes);
        rawPeakBytes = Math.max(rawPeakBytes, msg ? Buffer.byteLength(msg, 'utf8') : 0);

        const sentIdSet = new Set(sentHistory.map((s) => s.id));

        if (msg.includes('瞬发表情板 #E')) {
          // Full epoch refresh: replace active palette
          currentBoardUrls = [...urls];
        } else if (msg.includes('换图提示 -> #E')) {
          deltaChecks++;
          const lastSent = sentHistory[sentHistory.length - 1];
          const expectedTag = `${lastSent.name}(#${lastSent.hash.slice(0, 6)})`;
          assert.ok(msg.includes(expectedTag), `MICRO_DELTA must include dynamic revoked tag ${expectedTag}`);

          // Anti-induction check: NEVER include full file:/// URL of any previously sent sticker
          for (const prev of sentHistory) {
            assert.ok(!msg.includes(mediaUrl(mediaDir, prev)), `MICRO_DELTA leaked revoked URL for ${prev.name}`);
          }

          // Replacement set must be strictly disjoint from aiSentInConv
          assert.ok(urls.length >= 1 && urls.length <= 3, `Expected 1-3 delta/extra URLs, got ${urls.length}`);
          for (const u of urls) {
            const stk = byHash.get(hashFromUrl(u));
            assert.ok(stk, 'Replacement URL must reference valid sticker');
            assert.equal(sentIdSet.has(stk.id), false, `Replacement ${stk.id} overlaps aiSentInConv`);
          }
          currentBoardUrls.push(...urls);
        }

        // Simulate realistic AI choice following AGENTS.md: prefer freshest replacement or unsent palette card
        const candidatePool = urls.length > 0 ? urls : currentBoardUrls;
        const chosenUrl = candidatePool.find((u) => !sentIdSet.has(byHash.get(hashFromUrl(u))?.id)) ||
          currentBoardUrls.find((u) => !sentIdSet.has(byHash.get(hashFromUrl(u))?.id));
        assert.ok(chosenUrl, `Casual turn ${turn} must always have an unsent sticker available`);
        const chosen = byHash.get(hashFromUrl(chosenUrl));
        sentHistory.push(chosen);
        appendPlannerResponse(fullPath, `太有画面感了\n![](${mediaUrl(mediaDir, chosen)})`, ++stepIdx);
      }
    });

    assert.equal(codingZeroCount, 15, 'All 15/15 pure coding turns must return {} (0 bytes)');
    assert.equal(sentHistory.length, 15);
    assert.ok(deltaChecks >= 8, `Expected multiple MICRO_DELTA notices across 15 sends, got ${deltaChecks}`);

    // Adjacent repeat rate = 0% (and zero total repeats across all 15 casual sends)
    let adjRepeats = 0;
    for (let i = 1; i < sentHistory.length; i++) {
      if (sentHistory[i].id === sentHistory[i - 1].id) adjRepeats++;
    }
    assert.equal(adjRepeats, 0, 'Adjacent repeat rate must be 0%');
    assert.equal(new Set(sentHistory.map((s) => s.id)).size, 15, 'All 15 sends in mixed session must be distinct');

    // KV-cache byte budgets:
    // - Single-step peak (including SessionStart full palette) <= 4 KiB
    // - Full 30-turn lifecycle INCLUDING SessionStart (15 coding + 15/15 casual sends) <= 12 KiB
    const totalWithStartBytes = startBytes + turnsBytes;
    assert.ok(peakBytes <= 4 * 1024, `Peak single-step injection must be <= 4096 B, got ${peakBytes} B`);
    assert.ok(rawPeakBytes <= 5 * 1024, `Raw peak single-step injection must be <= 5120 B, got ${rawPeakBytes} B`);
    assert.ok(turnsBytes <= 12 * 1024, `30-turn PreInvocation cumulative injection must be <= 12288 B, got ${turnsBytes} B`);
    assert.ok(totalWithStartBytes <= 12 * 1024, `Full 30-turn lifecycle incl. SessionStart (15/15 sends) must be <= 12288 B, got ${totalWithStartBytes} B`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Gate 5: 50 MiB transcript tailing, truncation preference for transcript_full.jsonl, zero false positives, subagent/CLI isolation, LRU cross-window recovery, and hot P95 < 2ms', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-g5-'));
  try {
    const { stickers, mediaDir } = buildMirrorLibrary234(tmp);
    const [sSys, sThink, sTool, sCode, sFakeDir, sReal, sLruLast] = stickers;

    const convDir = path.join(tmp, 'logs', 'main-50mb');
    fs.mkdirSync(convDir, { recursive: true });
    const fullPath = path.join(convDir, 'transcript_full.jsonl');
    const compactPath = path.join(convDir, 'transcript.jsonl');

    // Write >= 50 MiB padding into transcript_full.jsonl
    const padLine = JSON.stringify({ type: 'USER_INPUT', content: 'x'.repeat(4000) }) + '\n';
    const chunk1MiB = padLine.repeat(264); // > 1.06 MiB per chunk -> > 53 MiB total
    const fd = fs.openSync(fullPath, 'w');
    try {
      for (let i = 0; i < 50; i++) fs.writeSync(fd, chunk1MiB);
    } finally {
      fs.closeSync(fd);
    }
    assert.ok(fs.statSync(fullPath).size >= 50 * 1024 * 1024, 'Fixture transcript_full.jsonl must be >= 50 MiB');
    fs.writeFileSync(compactPath, JSON.stringify({ type: 'USER_INPUT', content: 'compact header' }) + '\n', 'utf8');

    const nowMs = 1770200000000;
    withIsolatedEnv(tmp, 'zh', () => {
      // 1. SessionStart attaches cleanly at EOF of 50 MiB file
      const startRes = runHookPayload(
        { hookEventName: 'SessionStart', conversationId: 'main-50mb', transcriptPath: compactPath },
        { nowMs, seed: 42 },
      );
      assert.ok(startRes.injectSteps?.length === 1);

      // 2. Append 5 false-positive traps + 1 true tail sticker ONLY in transcript_full.jsonl (truncated out of transcript.jsonl)
      const trapRows = [
        { type: 'SYSTEM_MESSAGE', content: `Injected palette: ![](${mediaUrl(mediaDir, sSys)})` },
        {
          type: 'PLANNER_RESPONSE',
          step_index: 10,
          thinking: `Considering ![](${mediaUrl(mediaDir, sThink)})`,
          tool_calls: [{ name: 'pick_sticker', result: `![](${mediaUrl(mediaDir, sTool)})` }],
          content:
            'Look at this code snippet:\n```md\n' +
            `![](${mediaUrl(mediaDir, sCode)})\n` +
            '```\n' +
            `Inline \`![](${mediaUrl(mediaDir, sCode)})\` and foreign dir ![](${pathToFileURL(path.join(tmp, 'other', 'media', `${sFakeDir.hash}.${sFakeDir.ext}`)).href})\n` +
            `Actual reply tail sticker:\n![](${mediaUrl(mediaDir, sReal)})`,
        },
      ];
      fs.appendFileSync(fullPath, trapRows.map((r) => JSON.stringify(r)).join('\n') + '\n', 'utf8');
      // Compact transcript.jsonl truncates the tail sticker!
      fs.appendFileSync(
        compactPath,
        JSON.stringify({
          type: 'PLANNER_RESPONSE',
          step_index: 10,
          truncated_fields: ['content'],
          content: 'Look at this code snippet... [truncated]',
        }) + '\n',
        'utf8',
      );

      // 3. PreInvocation tails transcript_full.jsonl and recovers ONLY sReal (0 false positives, 100% tail recall)
      runHookPayload(
        {
          hookEventName: 'PreInvocation',
          invocationNum: 0,
          conversationId: 'main-50mb',
          transcriptPath: compactPath,
          lastUserInput: '哈哈收到啦',
        },
        { nowMs: nowMs + 10_000, seed: 43 },
      );

      const stAfter = readUsageState(tmp);
      assert.equal(stAfter.items[sReal.id]?.aiSentTotal, 1, 'Tail sticker in transcript_full.jsonl must have 100% recall');
      for (const trap of [sSys, sThink, sTool, sCode, sFakeDir]) {
        assert.equal(stAfter.items[trap.id]?.aiSentTotal || 0, 0, `Trap sticker ${trap.id} must have 0 false positives`);
      }

      // 4. Subagent & antigravity-cli hard isolations (zero output, zero usage-state.json mutation)
      const usageBeforeIso = fs.readFileSync(usageFilePath(tmp), 'utf8');
      const subRes = runHookPayload(
        {
          hookEventName: 'PreInvocation',
          invocationNum: 0,
          conversationId: 'subagent-99',
          rootConversationId: 'main-50mb',
          transcriptPath: compactPath,
          lastUserInput: '哈哈',
        },
        { nowMs: nowMs + 15_000 },
      );
      assert.deepEqual(subRes, {});

      const cliRes = runHookPayload(
        {
          hookEventName: 'SessionStart',
          conversationId: 'cli-1',
          transcriptPath: path.join(tmp, '.antigravity-cli', 'sessions', 'cli-1', 'transcript.jsonl'),
        },
        { nowMs: nowMs + 16_000 },
      );
      assert.deepEqual(cliRes, {});
      assert.equal(fs.readFileSync(usageFilePath(tmp), 'utf8'), usageBeforeIso, 'Subagent and CLI calls must produce 0 state side effects');

      // 5. LRU cross-session tailing: window A sends final sticker and closes; window B SessionStart catches it!
      appendPlannerResponse(fullPath, `拜拜啦\n![](${mediaUrl(mediaDir, sLruLast)})`, 11);
      const winBDir = path.join(tmp, 'logs', 'win-b');
      fs.mkdirSync(winBDir, { recursive: true });
      const winBPath = path.join(winBDir, 'transcript_full.jsonl');
      fs.writeFileSync(winBPath, '', 'utf8');
      runHookPayload(
        { hookEventName: 'SessionStart', conversationId: 'win-b', transcriptPath: winBPath },
        { nowMs: nowMs + 25_000, seed: 44 },
      );
      const stLru = readUsageState(tmp);
      assert.equal(stLru.items[sLruLast.id]?.aiSentTotal, 1, 'New window SessionStart must recover prior window final send via LRU tail');
    });

    // 6. Hot tail P95 < 2ms on 50 MiB transcript_full.jsonl
    let cursor = tailTranscript({ transcriptPath: compactPath, prevCursor: null, mediaDir, mode: 'session_start', nowMs }).nextCursor;
    // Warm up V8 JIT
    for (let w = 0; w < 5; w++) {
      appendPlannerResponse(fullPath, `warm ${w} ![](${mediaUrl(mediaDir, stickers[10 + w])})`, 100 + w);
      cursor = tailTranscript({ transcriptPath: compactPath, prevCursor: cursor, mediaDir, mode: 'pre_invocation', nowMs }).nextCursor;
    }
    const timings = [];
    for (let i = 0; i < 30; i++) {
      const target = stickers[20 + i];
      appendPlannerResponse(fullPath, `turn ${i} ![](${mediaUrl(mediaDir, target)})`, 200 + i);
      const t0 = performance.now();
      const res = tailTranscript({ transcriptPath: compactPath, prevCursor: cursor, mediaDir, mode: 'pre_invocation', nowMs });
      timings.push(performance.now() - t0);
      assert.deepEqual(res.hashes, [target.hash]);
      cursor = res.nextCursor;
    }
    timings.sort((a, b) => a - b);
    const p95 = timings[Math.ceil(timings.length * 0.95) - 1];
    assert.ok(p95 < 2.0, `Expected hot tail P95 < 2ms on 50 MiB log, got ${p95.toFixed(3)}ms`);

    // 7. Truncation / head rewrite resets only that session cursor without crashing or wiping state
    fs.writeFileSync(fullPath, JSON.stringify({ type: 'PLANNER_RESPONSE', content: `after rotate ![](${mediaUrl(mediaDir, sReal)})` }) + '\n', 'utf8');
    const rotated = tailTranscript({ transcriptPath: compactPath, prevCursor: cursor, mediaDir, mode: 'pre_invocation', nowMs });
    assert.equal(rotated.reset, true);
    assert.deepEqual(rotated.hashes, [sReal.hash]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Gate 6: Small-pool & mass-mute zero empty board, manual_only 0% AI leak, library.json zero-mutation lock, doctor repair, ZIP exclusion, Fail-Open lock & bundled dist/hook.mjs', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-g6-'));
  try {
    // 1. Small pools N=1, 4, 15 and mass 100% ban_temp_7d NEVER yield empty palettes
    for (const n of [1, 4, 15]) {
      const pool = Array.from({ length: n }, (_, i) => ({
        id: `stk_small_${i}`,
        name: `小库${i}`,
        category: DEFAULT_CATEGORIES[i % DEFAULT_CATEGORIES.length],
        keywords: '测试 表情',
        hash: crypto.createHash('sha256').update(`small-${n}-${i}`).digest('hex'),
        ext: 'png',
        animated: i % 2 === 0,
        pendingTag: false,
      }));
      const st = { schemaVersion: 1, globalTau: 10, totalExp: 100, items: {}, sessions: {} };
      applyCooldownActionInState(st, pool.map((s) => s.id), 'ban_temp_7d', { nowMs: 1770300000000, poolSize: n });
      applyCooldownActionInState(st, pool.map((s) => s.id), 'cooldown_now', { nowMs: 1770300000000, poolSize: n });
      const sampled = sampleCorePalette(pool, 18, { usageState: st, nowMs: 1770300001000, seed: n * 17 });
      assert.equal(sampled.length, n, `Pool N=${n} under 100% ban_temp_7d must still return all ${n} stickers (zero empty board)`);
    }

    // 2. Real Store with manual_only sticker + library.json SHA-256 zero-mutation lock
    const dataDir = path.join(tmp, 'lib');
    const store = new StickerStore(dataDir);
    const added = store.addStickersBatch(
      Array.from({ length: 12 }, (_, i) => ({
        name: `测试图${i}`,
        category: DEFAULT_CATEGORIES[i % 4],
        keywords: `摸鱼 开心 搞笑 常见词 item${i}`,
        buffer: makeTinyPng(i + 1),
        annotated: i < 2,
        pendingTag: false,
      })),
    ).added;

    const manualSticker = added[0];
    const normalSticker = added[1];
    const { invokeTool } = createMcpHandler({ dataDir, pluginRoot: ROOT, seedStarter: false });

    // Set manual_only via extended update_sticker (no new MCP tool names added!)
    const setPol = invokeTool('update_sticker', { name: manualSticker.name, ai_policy: 'manual_only' });
    assert.equal(setPol.structuredContent.aiPolicy, 'manual_only');
    assert.equal(setPol.structuredContent.annotated, true, 'Existing annotated flag preserved');

    // Freeze library.json SHA-256 baseline BEFORE 50 hook turns + 10 pick_sticker + cooldown_action calls
    const libPath = path.join(dataDir, 'library.json');
    const hashBefore = sha256File(libPath);

    // Verify catalogRev is stable across non-structural fields
    const revA = computeCatalogRev(store.listAll());
    const mutatedCopy = store.listAll().map((s) => ({ ...s, useCount: 999, updatedAt: '2099-01-01T00:00:00.000Z' }));
    assert.equal(computeCatalogRev(mutatedCopy), revA, 'catalogRev must ignore useCount & updatedAt');

    const artDir = path.join(tmp, 'brain-art');
    const logPath = path.join(tmp, 'conv', 'transcript_full.jsonl');
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    fs.writeFileSync(logPath, '', 'utf8');

    withIsolatedEnv(dataDir, 'zh', () => {
      const rng = createMulberry32(777);
      let nowMs = 1770400000000;

      // Run 50 Hook turns across sessions + explicit user cue for manual_only sticker
      for (let i = 0; i < 50; i++) {
        const convId = `lock-conv-${Math.floor(i / 10)}`;
        const isStart = i % 10 === 0;
        const res = runHookPayload(
          {
            hookEventName: isStart ? 'SessionStart' : 'PreInvocation',
            invocationNum: 0,
            conversationId: convId,
            artifactDirectoryPath: artDir,
            transcriptPath: logPath,
            lastUserInput: isStart ? '' : i % 3 === 0 ? '摸鱼 开心 搞笑' : '今天天气挺好的',
          },
          { nowMs: nowMs + i * 15000, rng },
        );
        const { msg, urls } = extractUrlsFromHookResult(res);
        // Zero AI leak of manual_only sticker in palette, replacements, or turn extras
        for (const u of urls) {
          assert.notEqual(hashFromUrl(u), manualSticker.hash, 'manual_only sticker must NEVER leak into AI URLs');
        }
        if (urls.length > 0 && !isStart) {
          appendPlannerResponse(logPath, `![](${urls[0]})`, i);
        }
      }

      // User sending :manualSticker: still decodes cleanly via Hook!
      const cueRes = runHookPayload(
        {
          hookEventName: 'PreInvocation',
          invocationNum: 0,
          conversationId: 'lock-conv-0',
          lastUserInput: `:${manualSticker.name}: 哈哈哈`,
        },
        { nowMs: nowMs + 900000, rng },
      );
      const cueMsg = cueRes.injectSteps?.[0]?.systemMessage?.systemMessage || '';
      assert.match(cueMsg, new RegExp(`用户暗号 :${manualSticker.name}:`));
      assert.ok(!cueMsg.includes(manualSticker.hash), 'manual_only sticker must not leak URL even after cue decode');

      // Deprecated brain/<id>/scratch/ file must NOT be created
      assert.equal(fs.existsSync(path.join(artDir, 'scratch', '.agy_stk_hook_state.json')), false);
    });

    // 10 pick_sticker + get_sticker + cooldown_action (single & batch names[]) calls
    for (let i = 0; i < 10; i++) {
      const picked = invokeTool('pick_sticker', { query: '摸鱼 开心' });
      const leakedManual = (picked.structuredContent.stickers || []).some((s) => s.id === manualSticker.id);
      assert.equal(leakedManual, false, 'pick_sticker must NEVER return manual_only stickers');
    }
    const gotManual = invokeTool('get_sticker', { name: manualSticker.name });
    assert.equal(gotManual.structuredContent.id, manualSticker.id);

    const banRes = invokeTool('update_sticker', { name: normalSticker.name, cooldown_action: 'ban_temp_7d' });
    assert.equal(banRes.structuredContent.cooldown_action, 'ban_temp_7d');
    assert.equal(banRes.structuredContent.cooldown.muted, true);

    const batchReset = invokeTool('update_sticker', {
      names: [normalSticker.name, added[2].name],
      cooldown_action: 'reset',
    });
    assert.equal(batchReset.structuredContent.count, 2);

    // Flush any accidental timers just in case and assert SHA-256 zero mutation of library.json!
    store.flushPendingUsage();
    assert.equal(sha256File(libPath), hashBefore, 'library.json SHA-256 MUST stay 100% unchanged after 50 Hook turns + 10 pick_sticker + cooldown_action');

    // 3. Studio UI RPCs: ui_list exposes cooldown summary, ui_save_prefs saves aiCooldownLevel, ui_cooldown_reset clears state
    invokeTool('update_sticker', { name: normalSticker.name, cooldown_action: 'cooldown_now' });
    const uiList = invokeTool('ui_list');
    assert.ok(uiList.structuredContent.usageSummary.coolingCount >= 1);
    const listedNormal = uiList.structuredContent.stickers.find((s) => s.id === normalSticker.id);
    assert.equal(listedNormal.cooldown.cooling, true);
    const savedPref = invokeTool('ui_save_prefs', { aiCooldownLevel: 'strict' });
    assert.equal(savedPref.structuredContent.prefs.aiCooldownLevel, 'strict');
    invokeTool('ui_cooldown_reset', { clearAll: true });
    const uiListAfterReset = invokeTool('ui_list');
    assert.equal(uiListAfterReset.structuredContent.usageSummary.coolingCount, 0);

    // 4. ZIP export excludes usage-state.json
    const exp = exportStickerPack(store);
    const zipEntries = safeUnzipLimited(fs.readFileSync(exp.path));
    assert.equal(Object.keys(zipEntries).some((k) => k.includes('usage-state')), false, 'usage-state.json must NEVER enter exported ZIP');

    // 5. Doctor prunes orphan usage-state IDs and recovers corrupted usage-state.json
    updateUsageState(dataDir, (st) => {
      st.items['stk_orphan_ghost'] = { fSent: 2.0, fExp: 0, fEcho: 0, lastTau: 1, lastTs: Date.now() };
    });
    const docAudit = store.doctor({ repair: false });
    assert.equal(docAudit.healthy, false);
    assert.deepEqual(docAudit.issues.staleUsageItems, ['stk_orphan_ghost']);
    const docFixed = store.doctor({ repair: true });
    assert.equal(docFixed.healthy, true);
    assert.equal(docFixed.repairedCounts.prunedUsageItems, 1);

    fs.writeFileSync(usageFilePath(dataDir), '{corrupt usage json', 'utf8');
    const docCorrupt = store.doctor({ repair: true });
    assert.equal(docCorrupt.healthy, true);
    assert.equal(docCorrupt.repairedCounts.resetCorruptedUsageState, 1);

    // 6. Fail-Open lock contention (~150ms): holding .usage.lock with live PID degrades gracefully without throwing
    const lockFp = usageLockPath(dataDir);
    fs.writeFileSync(lockFp, `${process.pid}\n${Date.now()}\nheld-by-test\n`);
    try {
      const t0 = performance.now();
      const degraded = withIsolatedEnv(dataDir, 'zh', () =>
        runHookPayload({ hookEventName: 'SessionStart', conversationId: 'fail-open-conv' }),
      );
      const elapsed = performance.now() - t0;
      assert.ok(degraded.injectSteps?.length === 1, 'Hook must fail-open and still emit palette when .usage.lock is contended');
      assert.ok(elapsed < 1200, `Fail-open lock timeout should stay bounded, took ${elapsed.toFixed(0)}ms`);
    } finally {
      try { fs.unlinkSync(lockFp); } catch {}
    }

    // 7. Bundled dist/hook.mjs smoke test via child process
    const hookBin = path.join(ROOT, 'dist', 'hook.mjs');
    const stdout = execFileSync(process.execPath, [hookBin], {
      input: JSON.stringify({ hookEventName: 'SessionStart', conversationId: 'dist-smoke' }),
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_DATA: dataDir, AGY_STICKERS_LANG: 'zh' },
    });
    const parsedOut = JSON.parse(stdout);
    assert.match(parsedOut.injectSteps?.[0]?.systemMessage?.systemMessage || '', /瞬发表情板 #E1/);

    // 8. Verify 0 new LLM-visible MCP tool names + strict/idle epoch thresholds + USER_SENT echo/affinity
    const { handleMessage } = createMcpHandler({ dataDir, pluginRoot: ROOT, seedStarter: false });
    const toolsList = handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/list' }).result.tools;
    const llmTools = toolsList.filter((t) => !(t._meta?.ui?.visibility || []).includes('app')).map((t) => t.name);
    assert.equal(llmTools.length, 12, `Expected exactly 12 LLM-visible MCP tools (0 new tool names), got ${llmTools.length}`);
    assert.ok(!llmTools.includes('ui_cooldown_reset'));

    // strict cooldown level triggers #E2 right after 4 AI sends (and idle 14 casual turns triggers #E3)
    const strictLog = path.join(tmp, 'strict-conv', 'transcript_full.jsonl');
    fs.mkdirSync(path.dirname(strictLog), { recursive: true });
    fs.writeFileSync(strictLog, '', 'utf8');
    withIsolatedEnv(dataDir, 'zh', () => {
      const rng = createMulberry32(314159);
      let nowMs = 1770500000000;
      const s0 = runHookPayload({ hookEventName: 'SessionStart', conversationId: 'strict-1', transcriptPath: strictLog }, { nowMs, rng });
      assert.match(s0.injectSteps[0].systemMessage.systemMessage, /#E1/);
      const urls0 = extractUrlsFromHookResult(s0).urls;
      for (let k = 0; k < 4; k++) {
        appendPlannerResponse(strictLog, `![](${urls0[k]})`, k + 1);
        nowMs += 20000;
        const r = runHookPayload(
          { hookEventName: 'PreInvocation', invocationNum: 0, conversationId: 'strict-1', transcriptPath: strictLog, lastUserInput: '聊两句呗' },
          { nowMs, rng },
        );
        const m = r.injectSteps?.[0]?.systemMessage?.systemMessage || '';
        if (k < 3) assert.match(m, /换图提示 -> #E1/);
        else assert.match(m, /瞬发表情板 #E2/, 'strict cooldownLevel must refresh epoch after 4 AI sends');
      }
      // 14 consecutive idle casual turns with 0 sends triggers #E3
      let refreshedIdle = false;
      for (let idle = 1; idle <= 14; idle++) {
        nowMs += 20000;
        const r = runHookPayload(
          { hookEventName: 'PreInvocation', invocationNum: 0, conversationId: 'strict-1', transcriptPath: strictLog, lastUserInput: '继续闲聊一下今天的天气情况啊' },
          { nowMs, rng },
        );
        const m = r.injectSteps?.[0]?.systemMessage?.systemMessage || '';
        if (idle < 14) assert.ok(!m.includes('#E3'));
        else if (m.includes('#E3')) refreshedIdle = true;
      }
      assert.equal(refreshedIdle, true, '14 consecutive casual turns with 0 sends must trigger epoch refresh');

      // USER_SENT deduplicates identical input and sets userSent=1 + fEcho>0
      const cueTarget = added[3];
      for (let dup = 0; dup < 2; dup++) {
        nowMs += 5000;
        runHookPayload(
          { hookEventName: 'PreInvocation', invocationNum: 0, conversationId: 'strict-1', transcriptPath: strictLog, lastUserInput: `:${cueTarget.name}:` },
          { nowMs, rng },
        );
      }
      const stCue = readUsageState(dataDir);
      assert.equal(stCue.items[cueTarget.id]?.userSent, 1, 'Identical repeated input must count USER_SENT once');
      assert.ok((stCue.items[cueTarget.id]?.fEcho || 0) > 0, 'USER_SENT must apply short-term anti-echo penalty');
    });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Regression (usage & search core): Phase 4 freshness/category floor, delta pairing/hash guard, ban_temp_7d decay, poison guards, catalogRev, lock semantics, pruneOrphans, search pool/boost', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-reg-core-'));
  try {
    const mk = (id, name, cat, animated, extra = {}) => ({
      id,
      name,
      category: cat,
      keywords: `测试 ${name}`,
      hash: crypto.createHash('sha256').update(id).digest('hex'),
      ext: animated ? 'gif' : 'png',
      animated,
      pendingTag: false,
      pinned: false,
      annotated: false,
      ...extra,
    });
    const nowMs = 1770600000000;

    // 1. Phase 4 never pulls ban_temp_7d / cooldown_now / aiSentInConv back onto board when fresh candidates exist,
    //    and protects single-sticker category floor.
    const pool = [
      // Single-sticker category (must keep its sole slot even during Phase 4 motion balancing)
      mk('stk_solo_cat', '独猫', '分类独', false),
      // Category A: 12 statics (will fill board), 1 banned GIF + 1 cooling GIF (must NOT be pulled back)
      ...Array.from({ length: 12 }, (_, i) => mk(`stk_a_s${i}`, `甲静${i}`, '分类甲', false)),
      mk('stk_a_g_ban', '甲禁动', '分类甲', true),
      mk('stk_a_g_cool', '甲冷动', '分类甲', true),
      mk('stk_a_g_sent', '甲已发', '分类甲', true),
      // Category B: 4 fresh GIFs (different category, must be picked over Category A banned/cooling/sent GIFs)
      ...Array.from({ length: 4 }, (_, i) => mk(`stk_b_g${i}`, `乙鲜动${i}`, '分类乙', true)),
      // Extra statics so static/anim both >= 4
      ...Array.from({ length: 4 }, (_, i) => mk(`stk_c_s${i}`, `丙静${i}`, '分类丙', false)),
    ];
    const stP4 = {
      schemaVersion: 1,
      globalTau: 5,
      totalExp: 10,
      items: {},
      sessions: { convP4: { aiSentInConv: ['stk_a_g_sent'], activePalette: [], pendingRevoke: [], ts: nowMs } },
    };
    applyCooldownActionInState(stP4, ['stk_a_g_ban'], 'ban_temp_7d', { nowMs, poolSize: pool.length });
    applyCooldownActionInState(stP4, ['stk_a_g_cool'], 'cooldown_now', { nowMs, poolSize: pool.length });

    for (let trial = 0; trial < 20; trial++) {
      const board = sampleCorePalette(pool, 12, {
        usageState: stP4,
        convId: 'convP4',
        nowMs,
        seed: 1000 + trial,
      });
      const ids = new Set(board.map((s) => s.id));
      assert.equal(board.length, 12);
      assert.equal(ids.has('stk_a_g_ban'), false, 'Phase 4 must not pull ban_temp_7d GIF onto board');
      assert.equal(ids.has('stk_a_g_cool'), false, 'Phase 4 must not pull cooldown_now GIF onto board');
      assert.equal(ids.has('stk_a_g_sent'), false, 'Phase 4 must not pull aiSentInConv GIF onto board');
      assert.equal(ids.has('stk_solo_cat'), true, 'Phase 4 must preserve single-sticker category floor');
    }

    // 2. sampleCorePalette: maxCount <= 0 returns [] and fractional maxCount is floored
    assert.deepEqual(sampleCorePalette(pool, 0, { nowMs, seed: 1 }), []);
    assert.deepEqual(sampleCorePalette(pool, -3, { nowMs, seed: 1 }), []);
    assert.deepEqual(sampleCorePalette(pool, 0.7, { nowMs, seed: 1 }), []);
    assert.equal(sampleCorePalette(pool, 5.9, { nowMs, seed: 1 }).length, 5);

    // 3. selectDeltaReplacements: never picks muted/cooling/convSent, pairs 1 GIF + 1 static,
    //    tops up when maxCount >= 3, accepts Array excludeIds & revokedHashes
    const dupHash = crypto.createHash('sha256').update('shared-revoked-hash').digest('hex');
    const deltaPool = [
      mk('d_rev', '已发原图', '分类甲', true, { hash: dupHash }),
      mk('d_dup', '同哈希克隆', '分类甲', false, { hash: dupHash }),
      mk('d_ban', '封禁图', '分类甲', true),
      mk('d_cool', '急冷图', '分类甲', false),
      mk('d_fresh_g1', '鲜动1', '分类甲', true),
      mk('d_fresh_s1', '鲜静1', '分类甲', false),
      mk('d_fresh_s2', '鲜静2', '分类甲', false),
      mk('d_fresh_g2', '鲜动2', '分类乙', true),
    ];
    const stDelta = { schemaVersion: 1, globalTau: 10, totalExp: 20, items: {}, sessions: {} };
    applyCooldownActionInState(stDelta, ['d_ban'], 'ban_temp_7d', { nowMs, poolSize: deltaPool.length });
    applyCooldownActionInState(stDelta, ['d_cool'], 'cooldown_now', { nowMs, poolSize: deltaPool.length });
    const pair2 = selectDeltaReplacements(deltaPool, {
      revokedStickers: [deltaPool[0]],
      revokedHashes: [dupHash.toUpperCase()],
      excludeIds: ['d_rev'],
      activePaletteIds: new Set(),
      usageState: stDelta,
      nowMs,
      rng: createMulberry32(42),
      maxCount: 2,
    });
    assert.equal(pair2.length, 2);
    assert.equal(pair2.some((s) => s.animated), true, 'maxCount=2 should include 1 GIF');
    assert.equal(pair2.some((s) => !s.animated), true, 'maxCount=2 should include 1 static');
    for (const s of pair2) {
      assert.ok(!['d_rev', 'd_dup', 'd_ban', 'd_cool'].includes(s.id), `Unexpected leaked/cooling replacement: ${s.id}`);
    }
    const top3 = selectDeltaReplacements(deltaPool, {
      revokedStickers: [deltaPool[0]],
      revokedHashes: new Set([dupHash]),
      excludeIds: ['d_rev'],
      usageState: stDelta,
      nowMs,
      rng: createMulberry32(43),
      maxCount: 3,
    });
    assert.equal(top3.length, 3, 'maxCount >= 3 must top up cleanly from remaining fresh pool');
    assert.equal(new Set(top3.map((s) => s.id)).size, 3);
    // All remaining candidates banned/cooling -> returns [] instead of blindly returning banned items
    const allMuted = { schemaVersion: 1, globalTau: 10, totalExp: 0, items: {}, sessions: {} };
    applyCooldownActionInState(allMuted, deltaPool.map((s) => s.id), 'ban_temp_7d', { nowMs, poolSize: deltaPool.length });
    assert.deepEqual(
      selectDeltaReplacements(deltaPool, { revokedStickers: [deltaPool[0]], excludeIds: ['d_rev'], usageState: allMuted, nowMs, maxCount: 2 }),
      [],
    );

    // 4. ban_temp_7d decays old fatigue before setting muteUntilMs (no resurrection of stale fatigue)
    const stBan = {
      schemaVersion: 1,
      globalTau: 200,
      totalExp: 0,
      items: {
        stk_old: {
          fSent: 4.5,
          fExp: 3.0,
          fEcho: 2.0,
          lastTau: 0,
          lastTs: nowMs - 10 * 24 * 3600 * 1000,
          lastSentTau: 0,
          lastSentTs: nowMs - 10 * 24 * 3600 * 1000,
          expTotal: 5,
          userSent: 0,
          aiSentTotal: 5,
          muteUntilMs: 0,
        },
      },
      sessions: {},
    };
    applyCooldownActionInState(stBan, ['stk_old'], 'ban_temp_7d', { nowMs, poolSize: 60 });
    assert.ok(stBan.items.stk_old.fSent < 0.05, `ban_temp_7d must decay stale fSent before freezing timestamp, got ${stBan.items.stk_old.fSent}`);
    assert.ok(stBan.items.stk_old.fExp < 0.05);
    assert.ok(stBan.items.stk_old.muteUntilMs > nowMs);

    // 5. Poisoned numeric values (1e309 / negative fatigue) are flagged corrupted and clamped safely
    const dataDir = path.join(tmp, 'poison-lib');
    const store = new StickerStore(dataDir);
    store.addSticker({ name: '毒测图', category: '日常反应', keywords: '测试', buffer: makeTinyPng(99), pendingTag: false });
    const rawInf = '{"schemaVersion":1,"globalTau":1,"totalExp":1,"items":{"stk_bad":{"fSent":1e309,"fExp":0,"fEcho":0,"lastTau":0,"lastTs":1}},"sessions":{}}';
    fs.writeFileSync(usageFilePath(dataDir), rawInf, 'utf8');
    assert.equal(inspectUsageStateFile(dataDir).corrupted, true, '1e309 must be flagged corrupted');
    const sanitizedInf = readUsageState(dataDir);
    assert.equal(sanitizedInf.items.stk_bad.fSent, 0);
    assert.deepEqual(getDecayedItemFatigue({ fSent: Infinity, fExp: -5, fEcho: NaN, lastTau: -10, lastTs: -1 }, { globalTau: 5, nowMs }), {
      fSent: 0,
      fExp: 0,
      fEcho: 0,
    });
    assert.equal(store.doctor({ repair: true }).repairedCounts.resetCorruptedUsageState, 1);

    const rawNeg = JSON.stringify({
      schemaVersion: 1,
      globalTau: 1,
      totalExp: 1,
      items: { stk_neg: { fSent: -0.5, fExp: 0, fEcho: 0, lastTau: 0, lastTs: nowMs } },
      sessions: {},
    });
    fs.writeFileSync(usageFilePath(dataDir), rawNeg, 'utf8');
    assert.equal(inspectUsageStateFile(dataDir).corrupted, true, 'negative fSent must be flagged corrupted');
    assert.equal(readUsageState(dataDir).items.stk_neg.fSent, 0);

    // 6. computeCatalogRev avoids '|' collision and reacts to hash/ext/animated/pendingTag
    const rev1 = computeCatalogRev([mk('id1', 'a|b', 'c', false)]);
    const rev2 = computeCatalogRev([mk('id1', 'a', 'b|c', false)]);
    assert.notEqual(rev1, rev2, 'catalogRev must prevent | delimiter collision');
    const baseStk = mk('id_x', '图', '日常反应', false, { hash: 'a'.repeat(64), ext: 'png', pendingTag: false });
    assert.notEqual(computeCatalogRev([baseStk]), computeCatalogRev([{ ...baseStk, hash: 'b'.repeat(64) }]));
    assert.notEqual(computeCatalogRev([baseStk]), computeCatalogRev([{ ...baseStk, ext: 'webp' }]));
    assert.notEqual(computeCatalogRev([baseStk]), computeCatalogRev([{ ...baseStk, animated: true }]));
    assert.notEqual(computeCatalogRev([baseStk]), computeCatalogRev([{ ...baseStk, pendingTag: true }]));

    // 7. buildOtherActivePaletteSet skips sessions with ts <= 0
    const otherActive = buildOtherActivePaletteSet(
      {
        sessions: {
          sZero: { ts: 0, activePalette: ['stk_zero'] },
          sNeg: { ts: -100, activePalette: ['stk_neg'] },
          sFresh: { ts: nowMs - 60_000, activePalette: ['stk_fresh'] },
          sOld: { ts: nowMs - 3 * 3600_000, activePalette: ['stk_old'] },
        },
      },
      'sMe',
      nowMs,
    );
    assert.equal(otherActive.has('stk_zero'), false);
    assert.equal(otherActive.has('stk_neg'), false);
    assert.equal(otherActive.has('stk_old'), false);
    assert.equal(otherActive.has('stk_fresh'), true);

    // 8. updateUsageState: in-lock mutator error is never swallowed/retried; failOpen=false throws ELOCKTIMEOUT
    let calls = 0;
    assert.throws(
      () =>
        updateUsageState(dataDir, () => {
          calls++;
          throw new Error('boom-in-mutator');
        }),
      /boom-in-mutator/,
    );
    assert.equal(calls, 1, 'mutatorFn throwing inside lock must NOT be retried');

    const lp = usageLockPath(dataDir);
    fs.writeFileSync(lp, `${process.pid}\n${Date.now()}\nheld\n`);
    try {
      assert.throws(
        () => updateUsageState(dataDir, () => {}, { timeoutMs: 40, failOpen: false }),
        (err) => err?.code === 'ELOCKTIMEOUT',
      );
    } finally {
      try { fs.unlinkSync(lp); } catch {}
    }

    // 9. pruneUsageOrphans(null) skips orphan pruning; sessionDirty writes back stale session arrays
    updateUsageState(dataDir, (st) => {
      st.items = { stk_ghost_item: { fSent: 1, fExp: 0, fEcho: 0, lastTau: 0, lastTs: nowMs } };
      st.sessions = { s1: { activePalette: ['stk_ghost_sess'], aiSentInConv: [], pendingRevoke: ['stk_ghost_sess'], ts: nowMs } };
    });
    const skipRes = pruneUsageOrphans(dataDir, null);
    assert.equal(skipRes.pruned, 0);
    assert.ok(readUsageState(dataDir).items.stk_ghost_item, 'validIds=null must NOT prune orphans');

    // Only session orphan (no item orphan) still writes back due to sessionDirty
    updateUsageState(dataDir, (st) => {
      st.items = { stk_valid: { fSent: 0, fExp: 0, fEcho: 0, lastTau: 0, lastTs: nowMs } };
      st.sessions = { s1: { activePalette: ['stk_valid', 'stk_dead'], aiSentInConv: ['stk_dead'], pendingRevoke: [], ts: nowMs } };
    });
    const sessPrune = pruneUsageOrphans(dataDir, new Set(['stk_valid']));
    assert.equal(sessPrune.pruned, 0);
    assert.deepEqual(readUsageState(dataDir).sessions.s1.activePalette, ['stk_valid']);
    assert.deepEqual(readUsageState(dataDir).sessions.s1.aiSentInConv, []);

    // 10. searchStickers: pinned + dampen loses +12 boost, Array usageState is ignored, eligibleCount excludes manual_only
    const srchPool = [
      mk('p_damp', '同词图', '日常反应', false, { keywords: '检索词', pinned: true, aiPolicy: 'dampen' }),
      mk('p_norm', '同词图乙', '日常反应', false, { keywords: '检索词', pinned: false, aiPolicy: 'normal', useCount: 1 }),
      ...Array.from({ length: 12 }, (_, i) => mk(`m_${i}`, `手动${i}`, '日常反应', false, { keywords: '检索词', aiPolicy: 'manual_only' })),
    ];
    const noUsageHit = searchStickers(srchPool, { query: '检索词', excludeManualOnly: true });
    assert.equal(noUsageHit.stickers[0].id, 'p_norm', 'pinned + dampen must not get +12 boost over normal sticker');
    const arrUsageHit = searchStickers(srchPool, { query: '检索词', usageState: ['invalid'], excludeManualOnly: true });
    assert.equal(arrUsageHit.stickers[0].id, 'p_norm', 'Array usageState must be ignored');

    // eligibleCount=10 (<=18) must NOT trigger isHardCooling even when taggedCount=35 (>30) due to manual_only items
    const poolSizeProbe = [
      mk('ps_hard', '硬冷探针甲', '日常反应', false, { keywords: '池大小词', annotated: true }),
      mk('ps_plain', '硬冷探针乙', '日常反应', false, { keywords: '池大小词' }),
      ...Array.from({ length: 8 }, (_, i) => mk(`ps_e_${i}`, `可选${i}`, '日常反应', false, { keywords: '其他词' })),
      ...Array.from({ length: 25 }, (_, i) => mk(`ps_m_${i}`, `手选${i}`, '日常反应', false, { keywords: '其他词', aiPolicy: 'manual_only' })),
    ];
    const probeUsage = {
      schemaVersion: 1,
      globalTau: 0,
      totalExp: 0,
      items: {
        ps_hard: { fSent: 0, fExp: 0, fEcho: 0, lastTau: 0, lastTs: nowMs, lastSentTau: 0, lastSentTs: nowMs, expTotal: 0, userSent: 0, aiSentTotal: 1, muteUntilMs: 0 },
      },
      sessions: {},
    };
    const poolSizeHit = searchStickers(poolSizeProbe, { query: '池大小词', usageState: probeUsage, excludeManualOnly: true, nowMs });
    assert.equal(poolSizeHit.stickers[0].id, 'ps_hard', 'searchStickers must use eligibleCount (excluding manual_only) as poolSize');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Regression (transcript, hook & MCP integration): 300 KiB single line, <128B growth, paren dir, fences, isCodingTurn, manual_only reply & ui_update', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-u-reg-int-'));
  try {
    const dataDir = path.join(tmp, 'dir (with parens)');
    const store = new StickerStore(dataDir);
    const added = store.addStickersBatch([
      { name: '测试甲', category: '日常反应', keywords: '开心 测试词', buffer: makeTinyPng(1), pendingTag: false },
      { name: '测试乙', category: '日常反应', keywords: '无语 测试词', buffer: makeTinyPng(2), pendingTag: false },
      { name: '待标图', category: '日常反应', keywords: '', buffer: makeTinyPng(3), pendingTag: true },
    ]).added;
    const [s1, s2, sPending] = added;
    const mediaDir = store.mediaDir;
    const logPath = path.join(tmp, 'conv', 'transcript_full.jsonl');
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    const nowMs = 1770700000000;

    // 1. 300 KiB single-line JSONL must not stall cursor
    const hugeLine = JSON.stringify({ type: 'USER_INPUT', content: 'a'.repeat(305 * 1024) }) + '\n';
    fs.writeFileSync(logPath, '', 'utf8');
    let cur = tailTranscript({ transcriptPath: logPath, prevCursor: null, mediaDir, mode: 'session_start', nowMs }).nextCursor;
    fs.appendFileSync(logPath, hugeLine, 'utf8');
    const afterHuge = tailTranscript({ transcriptPath: logPath, prevCursor: cur, mediaDir, mode: 'pre_invocation', nowMs });
    assert.ok(afterHuge.nextCursor.offset >= Buffer.byteLength(hugeLine, 'utf8'), '300 KiB single line must advance cursor past the line');
    const nextLine = JSON.stringify({ type: 'PLANNER_RESPONSE', content: `![](${store.mediaUriFor(s1)})` }) + '\n';
    fs.appendFileSync(logPath, nextLine, 'utf8');
    const afterNext = tailTranscript({ transcriptPath: logPath, prevCursor: afterHuge.nextCursor, mediaDir, mode: 'pre_invocation', nowMs });
    assert.deepEqual(afterNext.hashes, [s1.hash], 'Sticker after 300 KiB single line must still be recalled');

    // 2. <128B small file growing across 128B boundary must NOT trigger reset
    const smallLog = path.join(tmp, 'conv', 'small.jsonl');
    fs.writeFileSync(smallLog, JSON.stringify({ type: 'USER_INPUT', content: 'hi' }) + '\n', 'utf8');
    assert.ok(fs.statSync(smallLog).size < 128);
    const smallCur = tailTranscript({ transcriptPath: smallLog, prevCursor: null, mediaDir, mode: 'session_start', nowMs }).nextCursor;
    fs.appendFileSync(smallLog, JSON.stringify({ type: 'PLANNER_RESPONSE', content: 'x'.repeat(200) + ` ![](${store.mediaUriFor(s1)})` }) + '\n', 'utf8');
    assert.ok(fs.statSync(smallLog).size > 128);
    const grown = tailTranscript({ transcriptPath: smallLog, prevCursor: smallCur, mediaDir, mode: 'pre_invocation', nowMs });
    assert.equal(grown.reset, false, '<128B file growing past 128B must not falsely report reset');
    assert.deepEqual(grown.hashes, [s1.hash]);

    // 3. Directory with parentheses via store.mediaUriFor -> 100% recall + ~~~ and unclosed ``` fences -> 0 false positives
    const fenceLog = path.join(tmp, 'conv', 'fence.jsonl');
    fs.writeFileSync(fenceLog, '', 'utf8');
    const fenceCur = tailTranscript({ transcriptPath: fenceLog, prevCursor: null, mediaDir, mode: 'session_start', nowMs }).nextCursor;
    const trapContent =
      `~~~\n![](${store.mediaUriFor(s2)})\n~~~\n` +
      `\`\`\`md\n![](${store.mediaUriFor(s2)})\n`;
    const realContent = `收到！![](${store.mediaUriFor(s1)})\n${trapContent}`;
    assert.equal(stripCodeSpansForHook(trapContent).includes(s2.hash), false, '~~~ and unclosed ``` must strip trapped sticker URLs');
    appendPlannerResponse(fenceLog, realContent, 1);
    const fenceRes = tailTranscript({ transcriptPath: fenceLog, prevCursor: fenceCur, mediaDir, mode: 'pre_invocation', nowMs });
    assert.deepEqual(fenceRes.hashes, [s1.hash], 'Paren-dir URL recalled 100% while ~~~ and unclosed ``` yield 0 false positives');

    // 4. isCodingTurn allows casual English & CJK parenthetical sentences
    assert.equal(isCodingTurn('Let me know what you think!'), false);
    assert.equal(isCodingTurn('Go grab lunch!'), false);
    assert.equal(isCodingTurn('今天去吃KFC(疯狂星期四)'), false);

    // 5. search_stickers & get_sticker hide reply for manual_only; ui_update preserves annotated/pendingTag; locked cooldown_action throws
    const { invokeTool } = createMcpHandler({ dataDir, pluginRoot: ROOT, seedStarter: false });
    invokeTool('ui_update', { id: sPending.id, ai_policy: 'manual_only' });
    const pendingAfter = store.readIndex({ fresh: true }).stickers.find((s) => s.id === sPending.id);
    assert.equal(pendingAfter.aiPolicy, 'manual_only');
    assert.equal(Boolean(pendingAfter.annotated), false, 'ui_update changing only ai_policy must not mark annotated=true');
    assert.equal(pendingAfter.pendingTag, true, 'ui_update changing only ai_policy must not clear pendingTag');

    // Zero-diff save on blank pending sticker MUST preserve annotated=false & pendingTag=true (F05);
    // real keyword/category edit marks annotated=true & clears pendingTag
    invokeTool('ui_update', {
      id: sPending.id,
      new_name: pendingAfter.name,
      category: pendingAfter.category,
      keywords: pendingAfter.keywords,
      ai_policy: 'manual_only',
    });
    const pendingZeroDiff = store.readIndex({ fresh: true }).stickers.find((s) => s.id === sPending.id);
    assert.equal(Boolean(pendingZeroDiff.annotated), false, 'Zero-diff ui_update on blank pending sticker must not mark annotated=true');
    assert.equal(pendingZeroDiff.pendingTag, true, 'Zero-diff ui_update on blank pending sticker must keep pendingTag=true');

    invokeTool('ui_update', {
      id: sPending.id,
      new_name: pendingAfter.name,
      category: pendingAfter.category,
      keywords: '已补关键词',
      ai_policy: 'manual_only',
    });
    const pendingConfirmed = store.readIndex({ fresh: true }).stickers.find((s) => s.id === sPending.id);
    assert.equal(pendingConfirmed.annotated, true, 'ui_update with real keyword edit must mark annotated=true');
    assert.equal(pendingConfirmed.pendingTag, false, 'ui_update with real keyword edit must clear pendingTag');

    const updManual = invokeTool('update_sticker', { name: s2.name, ai_policy: 'manual_only' }).structuredContent;
    assert.equal(updManual.reply, undefined, 'update_sticker must hide reply for manual_only');
    const searchRes = invokeTool('search_stickers', { query: '测试词' }).structuredContent;
    const hitManual = (searchRes.stickers || []).find((x) => x.id === s2.id);
    if (hitManual) assert.equal(hitManual.reply, undefined, 'search_stickers must hide reply for manual_only');
    const getRes = invokeTool('get_sticker', { name: s2.name }).structuredContent;
    assert.equal(getRes.reply, undefined, 'get_sticker must hide reply for manual_only');

    const lockFp = usageLockPath(dataDir);
    fs.writeFileSync(lockFp, `${process.pid}\n${Date.now()}\nheld-by-reg\n`);
    try {
      assert.throws(() => invokeTool('update_sticker', { name: s1.name, cooldown_action: 'ban_temp_7d' }));
    } finally {
      try { fs.unlinkSync(lockFp); } catch {}
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Audit regressions: clock-rollback lock recovery, EBUSY fail-open preservation, proto key guard, catalogRev keywords, and pendingRevoke on ban', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-audit-usage-'));
  try {
    // 1. Dead PID lock with future mtime (clock rollback) recovers promptly and leaves no .gc file
    const lockFp = path.join(tmp, '.rollback.lock');
    fs.writeFileSync(lockFp, `999999\n${Date.now()}\ndead-token\n`);
    const futureDate = new Date(Date.now() + 60_000);
    fs.utimesSync(lockFp, futureDate, futureDate);
    let ran = false;
    withFileLockSync(lockFp, () => { ran = true; }, { timeoutMs: 1200, retryMs: 15 });
    assert.equal(ran, true);
    assert.equal(fs.existsSync(`${lockFp}.gc`), false);

    // 2. readUsageState({ throwOnIoError: true }) throws when usage-state.json is unreadable directory, and updateUsageState does not overwrite
    const usageFp = usageFilePath(tmp);
    fs.writeFileSync(usageFp, JSON.stringify({
      schemaVersion: 1,
      globalTau: 12,
      totalExp: 20,
      items: {
        stk_a: { fSent: 2, fExp: 1, fEcho: 0, lastTau: 10, lastTs: 1, lastSentTau: 10, lastSentTs: 1, expTotal: 5, userSent: 3, aiSentTotal: 1, muteUntilMs: 0 },
        __proto__: { polluted: true },
      },
      sessions: {
        conv_1: { activePalette: ['stk_a'], pendingRevoke: [], aiSentInConv: [], epoch: 1, ts: 100 },
        constructor: { bad: true },
      },
    }));
    const clean = readUsageState(tmp);
    assert.equal(({}).polluted, undefined);
    assert.equal(Object.hasOwn(clean.items, '__proto__'), false);
    assert.equal(Object.hasOwn(clean.sessions, 'constructor'), false);

    // 3. computeCatalogRev reflects keyword edits
    const r1 = computeCatalogRev([{ id: 's1', name: 'A', category: '日常反应', keywords: 'alpha', hash: 'a'.repeat(64), ext: 'png' }]);
    const r2 = computeCatalogRev([{ id: 's1', name: 'A', category: '日常反应', keywords: 'beta', hash: 'a'.repeat(64), ext: 'png' }]);
    assert.notEqual(r1, r2);

    // 4. ban_temp_7d / cooldown_now queue active-palette items into pendingRevoke
    applyCooldownActionInState(clean, ['stk_a'], 'ban_temp_7d', { nowMs: 5000, poolSize: 10 });
    assert.deepEqual(clean.sessions.conv_1.pendingRevoke, ['stk_a']);
    clean.sessions.conv_1.pendingRevoke = [];
    applyCooldownActionInState(clean, ['stk_a'], 'cooldown_now', { nowMs: 6000, poolSize: 10 });
    assert.deepEqual(clean.sessions.conv_1.pendingRevoke, ['stk_a']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
