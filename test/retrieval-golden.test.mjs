import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { fieldContains, searchStickers } from '../src/core/search.mjs';
import { buildCorePalette } from '../src/hook/pre-invocation.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GOLDEN = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'retrieval-golden.json'), 'utf8'));

test('fieldContains enforces strict boundaries on short ASCII terms and word-start boundaries on longer ASCII terms', () => {
  assert.equal(fieldContains('daily wait coding', 'ai'), false);
  assert.equal(fieldContains('ai robot cyber', 'ai'), true);
  assert.equal(fieldContains('look peek', 'ok'), false);
  assert.equal(fieldContains('ok lgtm', 'ok'), true);
  assert.equal(fieldContains('know nope normal', 'no'), false);
  assert.equal(fieldContains('no gtfo', 'no'), true);
  assert.equal(fieldContains('laughing lol', 'laugh'), true);
  assert.equal(fieldContains('shocked omg', 'shock'), true);
  assert.equal(fieldContains('wherever', 'here'), false);
  assert.equal(fieldContains('什么情况呀', '情况'), true);

  // Stage-2 bigram fallback must NEVER leak ASCII terms across word boundaries (even with trailing punctuation!)
  const boundaryCorpus = [
    { id: 'b1', name: 'wherever_card', category: '日常反应', keywords: 'wherever daily look', animated: false },
    { id: 'b2', name: '摸鱼图', category: '敷衍摸鱼', keywords: '摸鱼 下班', animated: false },
    { id: 'b3', name: 'ok_card', category: '点赞收到', keywords: 'ok lgtm', animated: false },
  ];
  assert.equal(searchStickers(boundaryCorpus, { query: 'here', limit: 5 }).stickers.length, 0);
  assert.equal(searchStickers(boundaryCorpus, { query: 'ok 瞎猜', limit: 5 }).stickers.map((s) => s.id).includes('b1'), false);
  assert.deepEqual(searchStickers(boundaryCorpus, { query: 'ok!', limit: 5 }).stickers.map((s) => s.id), ['b3']);
  assert.equal(searchStickers(boundaryCorpus, { query: 'ai?', limit: 5 }).stickers.length, 0);
  const mixedRes = searchStickers(boundaryCorpus, { query: 'ai 摸鱼', limit: 5 });
  assert.deepEqual(mixedRes.stickers.map((s) => s.id), ['b2']);
});

test('Bilingual 40-case retrieval golden benchmark achieves >= 95% accuracy with zero forbidden false positives', () => {
  const { corpus, cases } = GOLDEN;
  let passed = 0;
  const failures = [];

  for (const c of cases) {
    const res = searchStickers(corpus, { query: c.query, category: c.category || '', limit: 10 });
    const ids = res.stickers.map((s) => s.id);
    let ok = true;
    const reasons = [];

    if (c.expectTop1 && ids[0] !== c.expectTop1) {
      ok = false;
      reasons.push(`expected top1=${c.expectTop1}, got=${ids[0] || 'none'} (top3=${ids.slice(0, 3).join(',')})`);
    }
    if (c.expectTop3) {
      const top3 = ids.slice(0, 3);
      if (!c.expectTop3.some((want) => top3.includes(want))) {
        ok = false;
        reasons.push(`expected any of [${c.expectTop3.join(',')}] in top3, got=[${top3.join(',')}]`);
      }
    }
    if (c.forbid) {
      const leaked = c.forbid.filter((bad) => ids.includes(bad));
      if (leaked.length > 0) {
        ok = false;
        reasons.push(`forbidden IDs leaked: [${leaked.join(',')}]`);
      }
    }

    if (ok) passed++;
    else failures.push(`${c.name}: ${reasons.join('; ')}`);
  }

  assert.equal(failures.length, 0, `Golden retrieval failures (${passed}/${cases.length}):\n${failures.join('\n')}`);
});

test('L3 exposure decay demotes recently shown stickers and Hook palette rotates fresh moods across refreshes', () => {
  const pair = [
    { id: 'a1', name: '摸鱼猫A', category: '敷衍摸鱼', keywords: '摸鱼 下班 打工', hash: 'a'.repeat(64), ext: 'gif', animated: true, useCount: 3 },
    { id: 'a2', name: '摸鱼猫B', category: '敷衍摸鱼', keywords: '摸鱼 下班 打工', hash: 'b'.repeat(64), ext: 'gif', animated: true, useCount: 0 },
  ];

  // Baseline: a1 wins because useCount=3 > 0
  const baseline = searchStickers(pair, { query: '摸鱼', limit: 2 });
  assert.equal(baseline.stickers[0].id, 'a1');

  // With a1 marked recent, fresh cold sticker a2 rotates to #1
  const rotated = searchStickers(pair, { query: '摸鱼', limit: 2, recentIds: ['a1'] });
  assert.equal(rotated.stickers[0].id, 'a2');

  // Hook buildCorePalette rotation across 30 stickers
  const bigLib = Array.from({ length: 30 }, (_, i) => ({
    id: `m${i}`,
    name: `图${i}`,
    category: ['疑惑思考', '点赞收到', '开心大笑', '无语吐槽', '敷衍摸鱼', '日常反应'][i % 6],
    keywords: '测试',
    hash: String(i).padStart(64, '0'),
    ext: 'png',
    pinned: i < 2,
    annotated: i < 4,
    animated: i % 2 === 0,
    useCount: 10 - (i % 5),
  }));

  const first = buildCorePalette(bigLib, 12);
  const firstIds = first.map((s) => s.id);
  const second = buildCorePalette(bigLib, 12, { recentIds: firstIds });
  const secondIds = second.map((s) => s.id);

  // Pinned anchors stay present, while non-pinned slots rotate in fresh stickers
  assert.ok(secondIds.includes('m0') && secondIds.includes('m1'), 'Pinned favorites should remain anchored');
  const freshCount = secondIds.filter((id) => !firstIds.includes(id)).length;
  assert.ok(freshCount >= 6, `Expected >= 6 rotated fresh stickers, got ${freshCount}`);
});

test('Search performance remains sub-millisecond (< 0.5ms avg) across a 1,000-sticker library', () => {
  const big = Array.from({ length: 1000 }, (_, i) => ({
    id: `stk_${i}`,
    name: `sticker_${i}_${i % 10 === 0 ? '猫' : '狗'}`,
    category: ['疑惑思考', '点赞收到', '开心大笑', '无语吐槽', '敷衍摸鱼', '日常反应'][i % 6],
    keywords: `表情 搞笑 meme_${i} ${i % 17 === 0 ? '摸鱼 slacking' : '日常 daily'} ${i === 777 ? 'ai cyber special' : ''}`,
    animated: i % 3 === 0,
    useCount: i % 5,
  }));

  const queries = ['摸鱼', 'ai', 'slacking', '疑惑', 'cyber', '猫', 'sticker_777'];
  // Warm WeakMap index + V8 JIT before timing so shared CI VM cold-tier compilation does not flake
  for (let i = 0; i < 35; i++) {
    searchStickers(big, { query: queries[i % queries.length], limit: 15 });
  }

  const runs = 70;
  const batchAvgs = [];
  for (let b = 0; b < 5; b++) {
    const t0 = performance.now();
    for (let i = 0; i < runs; i++) {
      searchStickers(big, { query: queries[i % queries.length], limit: 15 });
    }
    batchAvgs.push((performance.now() - t0) / runs);
  }
  batchAvgs.sort((a, b) => a - b);
  const medianAvgMs = batchAvgs[2];
  assert.ok(
    medianAvgMs < 0.5,
    `Expected fast indexed search (< 0.5ms median avg on 1000 stickers), got ${medianAvgMs.toFixed(3)}ms (batches: ${batchAvgs.map((v) => v.toFixed(3)).join(', ')})`,
  );

  const exactAi = searchStickers(big, { query: 'ai', limit: 10 });
  assert.equal(exactAi.stickers.length, 1);
  assert.equal(exactAi.stickers[0].id, 'stk_777');
});

test('Search strips full-width edge punctuation and restricts Stage 2 bigrams to non-ASCII pairs', () => {
  const miniCorpus = [
    { id: 'a', name: 'AI表情', category: '震惊离谱', keywords: 'ai 机器人', hash: 'a'.repeat(64), ext: 'png', pendingTag: false },
    { id: 'b', name: '敲键盘', category: '日常反应', keywords: 'daily wait coding', hash: 'b'.repeat(64), ext: 'png', pendingTag: false },
    { id: 'c', name: '偷看', category: '日常反应', keywords: 'look peek', hash: 'c'.repeat(64), ext: 'png', pendingTag: false },
    { id: 'd', name: '举牌', category: '点赞收到', keywords: 'ok 收到', hash: 'd'.repeat(64), ext: 'png', pendingTag: false },
  ];

  for (const q of ['ok！', 'ok。']) {
    const ids = searchStickers(miniCorpus, { query: q, limit: 10 }).stickers.map((s) => s.id);
    assert.ok(ids.includes('d'), `Query "${q}" should match "ok" sticker d`);
    assert.ok(!ids.includes('c'), `Query "${q}" must NOT match "look" sticker c`);
  }

  const aiIds = searchStickers(miniCorpus, { query: 'ai？', limit: 10 }).stickers.map((s) => s.id);
  assert.ok(aiIds.includes('a'), 'Query "ai？" should match "ai" sticker a');
  assert.ok(!aiIds.includes('b'), 'Query "ai？" must NOT match "daily" sticker b');

  const mixedIds = searchStickers(miniCorpus, { query: '表情ai', limit: 10 }).stickers.map((s) => s.id);
  assert.ok(mixedIds.includes('a'), 'Mixed query "表情ai" should still match "AI表情" sticker a');
  assert.ok(!mixedIds.includes('b'), 'Mixed query "表情ai" must NOT leak ASCII bigram "ai" into "daily" sticker b');
});
