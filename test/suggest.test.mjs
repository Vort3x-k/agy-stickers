import test from 'node:test';
import assert from 'node:assert/strict';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestions, matchInlineSuggestionsCore } from '../src/core/suggest.mjs';

const FIXTURE = [
  { id: '1', name: '红色问号闪烁', category: '疑惑思考', keywords: '红色 问号 闪烁 疑惑 震惊 啥意思 质疑 懵', animated: true, annotated: false, pinned: false, useCount: 1 },
  { id: '2', name: '旋转红问号', category: '疑惑思考', keywords: '红色 旋转 问号 动图 疑惑 懵圈 什么情况 质问', animated: true, annotated: true, pinned: true, useCount: 4 },
  { id: '3', name: '黄脸扶额绷不住', category: '无语吐槽', keywords: '黄脸 扶额 捂眼 绷不住 笑嘻了 无奈 破防 憋笑', animated: false, annotated: true, pinned: false, useCount: 2 },
  { id: '4', name: '小熊点赞说好', category: '点赞收到', keywords: '好 竖大拇指 点赞 收到 同意 稳了 OK', animated: false, annotated: false, pinned: false, useCount: 3 },
  { id: '5', name: '小狗怀疑质疑', category: '疑惑思考', keywords: '小狗 怀疑 质疑 审视 不信 真的假的', animated: false, annotated: true, pinned: false, useCount: 2 },
];

test('matchInlineSuggestions triggers on natural Chinese phrases (为什么 / 绷不住了 / 真的假的 / 稳了)', () => {
  const r1 = matchInlineSuggestions('为什么', FIXTURE);
  assert.ok(r1);
  assert.equal(r1.mode, 'phrase');
  assert.equal(r1.items[0].name, '旋转红问号'); // annotated + pinned wins top spot!
  assert.ok(r1.items.some((s) => s.name === '红色问号闪烁'));

  const r2 = matchInlineSuggestions('我真绷不住了', FIXTURE);
  assert.ok(r2);
  assert.equal(r2.items[0].name, '黄脸扶额绷不住');

  const r3 = matchInlineSuggestions('真的假的', FIXTURE);
  assert.ok(r3);
  assert.equal(r3.items[0].name, '小狗怀疑质疑');

  const r4 = matchInlineSuggestions('稳了', FIXTURE);
  assert.ok(r4);
  assert.equal(r4.items[0].name, '小熊点赞说好');
});

test('matchInlineSuggestions handles explicit :colon autocomplete & stays silent on code/URLs', () => {
  const rc = matchInlineSuggestions('帮我看下 :小熊', FIXTURE);
  assert.ok(rc);
  assert.equal(rc.mode, 'colon');
  assert.equal(rc.replaceLen, 3);
  assert.equal(rc.items[0].name, '小熊点赞说好');

  // Anti-code-spam guard
  assert.equal(matchInlineSuggestions('const why = () => {', FIXTURE), null);
  assert.equal(matchInlineSuggestions('https://example.com/?why=1', FIXTURE), null);
  assert.equal(matchInlineSuggestions('C:\\Users\\demo\\为什么.txt', FIXTURE), null);
  assert.equal(matchInlineSuggestions('为什么 :旋转红问号:', FIXTURE), null);
  assert.equal(matchInlineSuggestions('为什么\n第二行还要编辑', FIXTURE), null);
});

test('matchInlineSuggestions triggers on natural English chat slang (why / lmao / lgtm / bruh)', () => {
  const enFixture = [
    { id: 'e1', name: 'Confused Dog', category: '疑惑思考', keywords: 'confused why wtf huh question skeptical', animated: false, annotated: true, pinned: true, useCount: 3 },
    { id: 'e2', name: 'Wheezing Cat', category: '开心大笑', keywords: 'laugh lol lmao haha funny hilarious', animated: true, annotated: true, pinned: false, useCount: 2 },
    { id: 'e3', name: 'Thumbs Up Bear', category: '点赞收到', keywords: 'ok lgtm nice approved thumbs good', animated: false, annotated: false, pinned: false, useCount: 1 },
    { id: 'e4', name: 'Bruh Stare', category: '无语吐槽', keywords: 'bruh speechless sarcastic wtf shock', animated: false, annotated: true, pinned: false, useCount: 2 },
  ];

  const r1 = matchInlineSuggestions('wait why', enFixture);
  assert.ok(r1 && r1.items[0].name === 'Confused Dog');

  const r2 = matchInlineSuggestions('lmao', enFixture);
  assert.ok(r2 && r2.items[0].name === 'Wheezing Cat');

  const r3 = matchInlineSuggestions('lgtm', enFixture);
  assert.ok(r3 && r3.items[0].name === 'Thumbs Up Bear');

  const r4 = matchInlineSuggestions('bruh', enFixture);
  assert.ok(r4 && r4.items[0].name === 'Bruh Stare');

  // Completed multi-word English cue must NOT trigger phrase suggestions
  assert.equal(matchInlineSuggestions('why :Confused Dog:', enFixture), null);
});

test('matchInlineSuggestions blocks colon autocomplete in URLs, IPv6, JSON, TS, paths, timestamps, completed cues, and code spans while staying self-contained', () => {
  const portFixture = [
    { id: 'p1', name: '8080', category: '日常反应', keywords: '8080 port server', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'p2', name: 'cat', category: '可爱卖萌', keywords: 'cat red 30', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'p3', name: 'Confused Dog', category: '疑惑思考', keywords: 'why wtf huh confused', animated: false, annotated: true, pinned: true, useCount: 3 },
    { id: 'p4', name: '旋转红问号', category: '疑惑思考', keywords: '问号 疑惑 为什么', animated: true, annotated: true, pinned: true, useCount: 4 },
  ];

  // Must NOT trigger inside URLs, bare/wrapped IPv6, JSON, TypeScript, Windows paths, timestamps, operators, or unclosed backticks
  assert.equal(matchInlineSuggestions('http://localhost:8080', portFixture), null);
  assert.equal(matchInlineSuggestions('[::1]:8080', portFixture), null);
  assert.equal(matchInlineSuggestions('(http://[::1]:8080', portFixture), null);
  assert.equal(matchInlineSuggestions('https://example.com:8080', portFixture), null);
  assert.equal(matchInlineSuggestions('{"pet":cat', portFixture), null);
  assert.equal(matchInlineSuggestions('function f():cat', portFixture), null);
  assert.equal(matchInlineSuggestions('C:\\cat', portFixture), null);
  assert.equal(matchInlineSuggestions('12:30', portFixture), null);
  assert.equal(matchInlineSuggestions('color:cat', portFixture), null);
  assert.equal(matchInlineSuggestions('`:why', portFixture), null);
  assert.equal(matchInlineSuggestions('`:为什么', portFixture), null);
  assert.equal(matchInlineSuggestions('```\n:cat', portFixture), null);
  // Must NOT hijack the closing colon of an already-completed `:cue:` followed by CJK text
  const afterClosed = matchInlineSuggestions('hello :旋转红问号:为什么', portFixture);
  assert.notEqual(afterClosed?.mode, 'colon');

  // Legitimate colon autocomplete at start, after whitespace, after CJK, after a URL, or after double-backtick inline code MUST work
  assert.equal(matchInlineSuggestions(':8080', portFixture)?.mode, 'colon');
  assert.equal(matchInlineSuggestions('哈哈:cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('see http://localhost:8080 :cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('`code` :cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('``a ` b`` :cat', portFixture)?.items[0].name, 'cat');

  // Overlay embeds matchInlineSuggestionsCore via .toString() -> MUST execute standalone with zero external closures
  const standalone = new Function(`return (${matchInlineSuggestionsCore.toString()});`)();
  assert.equal(standalone('http://localhost:8080', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('[::1]:8080', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('`:why', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('``a ` b`` :cat', portFixture, COLLOQUIAL_SYNONYMS, 5)?.items[0].name, 'cat');
});
