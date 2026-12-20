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

test('matchInlineSuggestions unlocks direct keywords & lore hits without 40-score deadlock', () => {
  const loreFixture = [
    { id: 'l1', name: '墨镜凝视', category: '无语吐槽', keywords: '墨镜 审视', lore: '老吴直播反讽凝视', annotated: false, pinned: false, useCount: 0 },
    { id: 'l2', name: '打工人趴桌', category: '日常反应', keywords: '摸鱼 划水', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'l3', name: '抽象微笑', category: '无语吐槽', keywords: '微笑 阴阳', lore: '经典反讽微笑，仅接梗', annotated: true, pinned: false, useCount: 1 },
  ];

  // Mode 1 `:colon` autocomplete matches `lore`
  const rColonLore = matchInlineSuggestions(':反讽', loreFixture);
  assert.ok(rColonLore && rColonLore.mode === 'colon');
  assert.equal(rColonLore.items[0].name, '抽象微笑');
  assert.ok(rColonLore.items.some((s) => s.name === '墨镜凝视'));

  // Mode 2 natural phrase matches `lore` & `keywords` directly (both exact 2-char and sentence-end suffix with modal particle)
  assert.equal(matchInlineSuggestions('老吴', loreFixture)?.items[0].name, '墨镜凝视');
  assert.equal(matchInlineSuggestions('感觉像老吴', loreFixture)?.items[0].name, '墨镜凝视');
  assert.equal(matchInlineSuggestions('摸鱼', loreFixture)?.items[0].name, '打工人趴桌');
  assert.equal(matchInlineSuggestions('今天想摸鱼', loreFixture)?.items[0].name, '打工人趴桌');
  assert.equal(matchInlineSuggestions('我想摸鱼了', loreFixture)?.items[0].name, '打工人趴桌');

  // Stopwords & normal coding sentences stay silent
  assert.equal(matchInlineSuggestions('这个', loreFixture), null);
  assert.equal(matchInlineSuggestions('什么', loreFixture), null);
  assert.equal(matchInlineSuggestions('帮我检查一下这个文件有没有报错', loreFixture), null);
});

test('matchInlineSuggestions preserves multi-word English phrases, >10-char words, and strict ASCII word boundaries', () => {
  const phraseFixture = [
    { id: 'e1', name: 'Not Like Us', category: '无语吐槽', keywords: 'not like us roast', lore: 'diss classic', annotated: true, pinned: false, useCount: 1 },
    { id: 'e2', name: 'Chef Cook', category: '膜拜夸赞', keywords: 'let him cook chef', lore: '', annotated: true, pinned: false, useCount: 1 },
    { id: 'e3', name: 'Side Eye Dog', category: '疑惑思考', keywords: 'side-eye skeptical', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'e4', name: 'AI Bot', category: '日常反应', keywords: 'ai gemini', lore: 'smart assistant', annotated: false, pinned: false, useCount: 1 },
    { id: 'e5', name: 'OK Bear', category: '点赞收到', keywords: 'ok good approved', lore: '', annotated: true, pinned: true, useCount: 5 },
    { id: 'e6', name: 'Wave Cat', category: '可爱卖萌', keywords: 'hello morning wave cute', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'e7', name: 'Party Pop', category: '开心大笑', keywords: 'congratulations party celebrate', lore: 'antigravity launch', annotated: false, pinned: false, useCount: 1 },
    { id: 'e8', name: 'Sleepy Cat', category: '日常反应', keywords: 'sleep goodbye night cat', lore: '', annotated: false, pinned: false, useCount: 1 },
  ];

  // Multi-word English phrases NOT chopped on spaces
  assert.equal(matchInlineSuggestions('not like us', phraseFixture)?.items[0].name, 'Not Like Us');
  assert.equal(matchInlineSuggestions('bro let him cook', phraseFixture)?.items[0].name, 'Chef Cook');
  // Space <-> hyphen phrase equivalence
  assert.equal(matchInlineSuggestions('side eye', phraseFixture)?.items[0].name, 'Side Eye Dog');
  // >10-char English words NOT truncated by .slice(-10)
  assert.equal(matchInlineSuggestions('congratulations', phraseFixture)?.items[0].name, 'Party Pop');
  assert.equal(matchInlineSuggestions('antigravity', phraseFixture)?.items[0].name, 'Party Pop');
  // "good morning" / "good night" must NOT falsely trigger Approval ("good" -> OK Bear), and "not good" stays silent
  assert.equal(matchInlineSuggestions('good morning', phraseFixture)?.items[0].name, 'Wave Cat');
  assert.equal(matchInlineSuggestions('good night', phraseFixture)?.items[0].name, 'Sleepy Cat');
  assert.equal(matchInlineSuggestions('not good', phraseFixture), null);
  assert.equal(matchInlineSuggestions('all good', phraseFixture)?.items[0].name, 'OK Bear');
  // Mixed CJK+ASCII embedded tokens work cleanly
  assert.equal(matchInlineSuggestions('用gemini写', phraseFixture)?.items[0].name, 'AI Bot');
  assert.equal(matchInlineSuggestions('很ok', phraseFixture)?.items[0].name, 'OK Bear');

  // Strict ASCII word-boundary & code-statement guards prevent false positives
  assert.equal(matchInlineSuggestions('daily standup', phraseFixture), null);
  assert.equal(matchInlineSuggestions('look at this', phraseFixture), null);
  assert.equal(matchInlineSuggestions('I know the category', phraseFixture), null);
  assert.equal(matchInlineSuggestions('const cat = 1', phraseFixture), null);
  assert.equal(matchInlineSuggestions('let x = 42', phraseFixture), null);
  assert.equal(matchInlineSuggestions('a === b', phraseFixture), null);
});

test('matchInlineSuggestions fans out polysemous slang across all semantic branches (哈基米) and stays standalone', () => {
  // 6 heavily-pinned cats + 4 other distinct branches, with ZERO stickers literally mentioning "哈基米"
  const polyFixture = [
    { id: 'c1', name: '耄耋哈气', category: '无语吐槽', keywords: '耄耋 坏猫 哈气 猫', lore: '', annotated: true, pinned: true, useCount: 10 },
    { id: 'c2', name: '坏猫瞪眼', category: '无语吐槽', keywords: '坏猫 猫猫', lore: '', annotated: true, pinned: true, useCount: 9 },
    { id: 'c3', name: '橘猫呆滞', category: '日常反应', keywords: '橘猫 猫', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'c4', name: '白猫圆眼', category: '可爱卖萌', keywords: '小猫 猫', lore: '', annotated: true, pinned: true, useCount: 7 },
    { id: 'c5', name: '黑猫无语', category: '无语吐槽', keywords: '黑猫 猫', lore: '', annotated: true, pinned: true, useCount: 6 },
    { id: 'c6', name: '三花猫猫', category: '可爱卖萌', keywords: '猫猫 cat', lore: '', annotated: true, pinned: true, useCount: 5 },
    { id: 'b0', name: '蜂蜜罐', category: '可爱卖萌', keywords: '蜂蜜 甜 honey', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b1', name: '赛马娘曼波', category: '开心大笑', keywords: '赛马娘 曼波 mambo', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b3', name: 'Gemini思考', category: '疑惑思考', keywords: 'gemini ai', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b4', name: '墨镜凝视', category: '无语吐槽', keywords: '凝视', lore: '老吴直播名场面', annotated: false, pinned: false, useCount: 0 },
  ];

  const r = matchInlineSuggestions('哈基米', polyFixture, { limit: 5 });
  assert.ok(r && r.mode === 'phrase');
  const names = r.items.map((s) => s.name);
  assert.equal(names.length, 5);
  assert.ok(names.includes('蜂蜜罐'), `expected honey branch in ${names}`);
  assert.ok(names.includes('赛马娘曼波'), `expected Uma/Mambo branch in ${names}`);
  assert.ok(names.some((n) => n === '耄耋哈气' || n === '坏猫瞪眼'), `expected top cat branch in ${names}`);
  assert.ok(names.includes('Gemini思考'), `expected Gemini branch in ${names}`);
  assert.ok(names.includes('墨镜凝视'), `expected 老吴 lore branch in ${names}`);

  // Modal particle & romanization variants also trigger all 5 branches
  const r2 = matchInlineSuggestions('哈基米啊', polyFixture, { limit: 5 });
  assert.equal(r2?.items.length, 5);
  assert.ok(r2.items.some((s) => s.name === 'Gemini思考'));
  const r3 = matchInlineSuggestions('hajimi', polyFixture, { limit: 5 });
  assert.equal(r3?.items.length, 5);
  assert.ok(r3.items.some((s) => s.name === '蜂蜜罐'));

  // Cat-only library gracefully fills all 5 slots with cats
  const catsOnly = polyFixture.slice(0, 6);
  const rCats = matchInlineSuggestions('哈基米', catsOnly, { limit: 5 });
  assert.equal(rCats?.items.length, 5);
  assert.ok(rCats.items.every((s) => catsOnly.includes(s)));

  // Standalone .toString() execution covers lore + multi-branch + ASCII word boundaries with zero closures
  const standalone = new Function(`return (${matchInlineSuggestionsCore.toString()});`)();
  const rs = standalone('哈基米', polyFixture, COLLOQUIAL_SYNONYMS, 5);
  assert.equal(rs?.items.length, 5);
  assert.ok(rs.items.some((s) => s.name === '墨镜凝视'));
  assert.equal(standalone('daily standup', polyFixture, COLLOQUIAL_SYNONYMS, 5), null);
});
