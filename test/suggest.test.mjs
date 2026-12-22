import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestions, matchInlineSuggestionsCore } from '../src/core/suggest.mjs';
import { searchStickers } from '../src/core/search.mjs';
import { StickerStore, sanitizeCustomAliases } from '../src/core/store.mjs';
import { runHookPayload } from '../src/hook/pre-invocation.mjs';

function makePng(rgb) {
  const png = new PNG({ width: 16, height: 16 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = rgb[0];
    png.data[i + 1] = rgb[1];
    png.data[i + 2] = rgb[2];
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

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
  const afterClosed = matchInlineSuggestions('hello :旋转红问号:为什么', portFixture);
  assert.notEqual(afterClosed?.mode, 'colon');

  assert.equal(matchInlineSuggestions(':8080', portFixture)?.mode, 'colon');
  assert.equal(matchInlineSuggestions('哈哈:cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('see http://localhost:8080 :cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('`code` :cat', portFixture)?.items[0].name, 'cat');
  assert.equal(matchInlineSuggestions('``a ` b`` :cat', portFixture)?.items[0].name, 'cat');

  const standalone = new Function(`return (${matchInlineSuggestionsCore.toString()});`)();
  assert.equal(standalone('http://localhost:8080', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('[::1]:8080', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('`:why', portFixture, COLLOQUIAL_SYNONYMS, 5), null);
  assert.equal(standalone('``a ` b`` :cat', portFixture, COLLOQUIAL_SYNONYMS, 5)?.items[0].name, 'cat');
});

test('matchInlineSuggestions unlocks direct keywords & lore hits without 40-score deadlock', () => {
  const loreFixture = [
    { id: 'l1', name: '墨镜凝视', category: '无语吐槽', keywords: '墨镜 审视', lore: '反讽凝视名场面', annotated: false, pinned: false, useCount: 0 },
    { id: 'l2', name: '打工人趴桌', category: '日常反应', keywords: '摸鱼 划水', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'l3', name: '抽象微笑', category: '无语吐槽', keywords: '微笑 阴阳', lore: '经典反讽微笑，仅接梗', annotated: true, pinned: false, useCount: 1 },
  ];

  // Mode 1 `:colon` autocomplete matches `lore`
  const rColonLore = matchInlineSuggestions(':反讽', loreFixture);
  assert.ok(rColonLore && rColonLore.mode === 'colon');
  assert.equal(rColonLore.items[0].name, '抽象微笑');
  assert.ok(rColonLore.items.some((s) => s.name === '墨镜凝视'));

  // Mode 2 natural phrase matches `lore` & `keywords` directly (exact & sentence-end with modal particle)
  assert.equal(matchInlineSuggestions('反讽', loreFixture)?.items[0].name, '抽象微笑');
  assert.equal(matchInlineSuggestions('名场面', loreFixture)?.items[0].name, '墨镜凝视');
  assert.equal(matchInlineSuggestions('这是名场面', loreFixture)?.items[0].name, '墨镜凝视');
  assert.equal(matchInlineSuggestions('摸鱼', loreFixture)?.items[0].name, '打工人趴桌');
  assert.equal(matchInlineSuggestions('今天想摸鱼', loreFixture)?.items[0].name, '打工人趴桌');
  assert.equal(matchInlineSuggestions('我想摸鱼了', loreFixture)?.items[0].name, '打工人趴桌');

  // Stopwords & normal coding sentences stay silent
  assert.equal(matchInlineSuggestions('这个', loreFixture), null);
  assert.equal(matchInlineSuggestions('什么', loreFixture), null);
  assert.equal(matchInlineSuggestions('帮我检查一下这个文件有没有报错', loreFixture), null);
  assert.equal(matchInlineSuggestions('把这个文件改成异步的', loreFixture), null);
});

test('matchInlineSuggestions splits greeting/cute/farewell/sleepy cleanly and blocks office/instrumental false triggers', () => {
  const splitFixture = [
    { id: 's1', name: '早安挥手白猫', category: '日常反应', keywords: '早安 你好 打招呼 hello morning', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's2', name: '粉兔伸手抱抱', category: '可爱卖萌', keywords: '抱抱 贴贴 可爱 卖萌 cute hug', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's3', name: '企鹅挥手再见', category: '日常反应', keywords: '拜拜 再见 挥手 溜了 bye goodbye', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's4', name: '小猫钻被窝睡觉', category: '敷衍摸鱼', keywords: '晚安 睡觉 躺平 困 累 无力 sleep tired', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's5', name: '抱拳感谢手势', category: '点赞收到', keywords: '谢谢 感谢 抱拳 thanks', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's6', name: '小人崩溃躺平', category: '委屈崩溃', keywords: '崩溃 无力 救命 躺平 笑哭 cooked panic', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 's7', name: '大字拒绝NO', category: '无语吐槽', keywords: '拒绝 不行 NO reject', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 's8', name: '暗中观察看看', category: '调侃阴阳', keywords: '观察 看看 盯着看 working coding study focus', lore: '', annotated: true, pinned: true, useCount: 8 },
  ];

  // Cleanly split intents: zero cross-bleed!
  const rGreet = matchInlineSuggestions('早安', splitFixture);
  assert.equal(rGreet?.items[0].name, '早安挥手白猫');
  assert.ok(!rGreet.items.some((s) => s.name === '企鹅挥手再见' || s.name === '小猫钻被窝睡觉'));

  const rCute = matchInlineSuggestions('贴贴', splitFixture);
  assert.equal(rCute?.items[0].name, '粉兔伸手抱抱');
  assert.ok(!rCute.items.some((s) => s.name === '企鹅挥手再见'));

  const rBye = matchInlineSuggestions('拜拜', splitFixture);
  assert.equal(rBye?.items[0].name, '企鹅挥手再见');
  assert.ok(!rBye.items.some((s) => s.name === '小猫钻被窝睡觉'));

  const rNight = matchInlineSuggestions('晚安', splitFixture);
  assert.equal(rNight?.items[0].name, '小猫钻被窝睡觉');
  assert.ok(!rNight.items.some((s) => s.name === '企鹅挥手再见'));

  // High-frequency tiredness / thanks / overwhelmed idiom (NOT literal refusal "NO")
  assert.equal(matchInlineSuggestions('好累啊', splitFixture)?.items[0].name, '小猫钻被窝睡觉');
  assert.equal(matchInlineSuggestions('困死了', splitFixture)?.items[0].name, '小猫钻被窝睡觉');
  assert.equal(matchInlineSuggestions('谢了', splitFixture)?.items[0].name, '抱拳感谢手势');
  const rCant = matchInlineSuggestions('我不行了', splitFixture);
  assert.equal(rCant?.items[0].name, '小人崩溃躺平');
  assert.ok(!rCant.items.some((s) => s.name === '大字拒绝NO'));

  // Office / work / instrumental phrases MUST stay silent (NULL)
  assert.equal(matchInlineSuggestions('I am working on the project', splitFixture), null);
  assert.equal(matchInlineSuggestions('focus on the task', splitFixture), null);
  assert.equal(matchInlineSuggestions('coding this feature', splitFixture), null);
  assert.equal(matchInlineSuggestions('浏览量怎么样了，我看看', splitFixture), null);
  assert.equal(matchInlineSuggestions('看下', splitFixture), null);
  assert.equal(matchInlineSuggestions('看一眼', splitFixture), null);
  assert.equal(matchInlineSuggestions('进度怎么样了', splitFixture), null);
});

test('matchInlineSuggestions enforces unified bilingual pre-negation & comfort pragmatics (never flips polarity)', () => {
  const emoFixture = [
    { id: 'm1', name: '开心大笑黄豆', category: '开心大笑', keywords: '开心 大笑 好笑 搞笑 laugh funny lol', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'm2', name: '暴怒红温小狗', category: '无语吐槽', keywords: '生气 愤怒 红温 气死 angry mad rage', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'm3', name: '委屈流泪小猫', category: '委屈崩溃', keywords: '委屈 难过 伤心 哭 心碎 sad cry', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'm4', name: '贴贴抱抱小熊', category: '可爱卖萌', keywords: '抱抱 摸摸 贴贴 安慰 乖巧 hug pat comfort', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'm5', name: '点赞稳了OK', category: '点赞收到', keywords: '点赞 好的 稳了 ok nice good approved', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'm6', name: '红问号啥意思', category: '疑惑思考', keywords: '问号 啥意思 疑惑 为什么 why wtf', lore: '', annotated: true, pinned: true, useCount: 8 },
  ];

  // 1) Explicit Comfort / Empathy (NO mechanical double-negation to Laugh or Angry!)
  for (const q of ['不要不开心', '别不开心', '不要生气', '别生气', '别难过', '别哭', '摸摸头', "don't cry", "it's okay"]) {
    const r = matchInlineSuggestions(q, emoFixture);
    assert.ok(r, `expected comfort match for "${q}"`);
    assert.equal(r.items[0].name, '贴贴抱抱小熊', `expected comfort sticker first for "${q}", got ${r.items.map((s) => s.name)}`);
    assert.ok(!r.items.some((s) => s.name === '开心大笑黄豆' || s.name === '暴怒红温小狗'), `must never show laugh/angry for "${q}"`);
  }
  // If library has NO comfort stickers at all, "不要生气" stays quietly null instead of popping angry!
  const noComfortFixture = emoFixture.filter((s) => s.id !== 'm4' && s.id !== 'm3');
  assert.equal(matchInlineSuggestions('不要生气', noComfortFixture), null);
  assert.equal(matchInlineSuggestions('不要不开心', noComfortFixture), null);

  // 2) Explicit Unhappy ("不开心") -> Sad ONLY, never Laugh!
  const rUnhappy = matchInlineSuggestions('不开心', emoFixture);
  assert.ok(rUnhappy);
  assert.equal(rUnhappy.items[0].name, '委屈流泪小猫');
  assert.ok(!rUnhappy.items.some((s) => s.name === '开心大笑黄豆'));
  // Double-negated "不是不开心" -> NULL (no mechanical double-negation!)
  assert.equal(matchInlineSuggestions('不是不开心', emoFixture), null);

  // 3) Ambiguous or negated ZH / EN evaluations -> strictly NULL
  for (const q of [
    '不好笑',
    '不是不好笑',
    '没啥意思',
    '我不是这个意思',
    '不好意思',
    '不生气',
    'not nice',
    'not ok',
    'not okay',
    'not funny',
    'not good',
    'not bad',
    "isn't nice",
    "don't laugh",
    'never funny',
  ]) {
    assert.equal(matchInlineSuggestions(q, emoFixture), null, `negated evaluation "${q}" must stay null`);
  }
});

test('matchInlineSuggestions preserves multi-word English phrases, >10-char words, and strict ASCII word boundaries', () => {
  const phraseFixture = [
    { id: 'e1', name: 'Not Like Us', category: '无语吐槽', keywords: 'not like us roast', lore: 'diss classic', annotated: true, pinned: false, useCount: 1 },
    { id: 'e2', name: 'Chef Cook', category: '膜拜夸赞', keywords: 'let him cook chef', lore: '', annotated: true, pinned: false, useCount: 1 },
    { id: 'e3', name: 'Side Eye Dog', category: '疑惑思考', keywords: 'side-eye skeptical', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'e4', name: 'AI Bot', category: '日常反应', keywords: 'ai assistant', lore: 'smart helper', annotated: false, pinned: false, useCount: 1 },
    { id: 'e5', name: 'OK Bear', category: '点赞收到', keywords: 'ok good approved', lore: '', annotated: true, pinned: true, useCount: 5 },
    { id: 'e6', name: 'Wave Cat', category: '日常反应', keywords: 'hello morning hi', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'e7', name: 'Party Pop', category: '开心大笑', keywords: 'congratulations party celebrate', lore: 'antigravity launch', annotated: false, pinned: false, useCount: 1 },
    { id: 'e8', name: 'Sleepy Cat', category: '敷衍摸鱼', keywords: 'sleep goodnight tired', lore: '', annotated: false, pinned: false, useCount: 1 },
  ];

  assert.equal(matchInlineSuggestions('not like us', phraseFixture)?.items[0].name, 'Not Like Us');
  assert.equal(matchInlineSuggestions('bro let him cook', phraseFixture)?.items[0].name, 'Chef Cook');
  assert.equal(matchInlineSuggestions('side eye', phraseFixture)?.items[0].name, 'Side Eye Dog');
  assert.equal(matchInlineSuggestions('congratulations', phraseFixture)?.items[0].name, 'Party Pop');
  assert.equal(matchInlineSuggestions('antigravity', phraseFixture)?.items[0].name, 'Party Pop');
  assert.equal(matchInlineSuggestions('good morning', phraseFixture)?.items[0].name, 'Wave Cat');
  assert.equal(matchInlineSuggestions('good night', phraseFixture)?.items[0].name, 'Sleepy Cat');
  assert.equal(matchInlineSuggestions('all good', phraseFixture)?.items[0].name, 'OK Bear');
  assert.equal(matchInlineSuggestions('很ok', phraseFixture)?.items[0].name, 'OK Bear');

  assert.equal(matchInlineSuggestions('daily standup', phraseFixture), null);
  assert.equal(matchInlineSuggestions('look at this', phraseFixture), null);
  assert.equal(matchInlineSuggestions('I know the category', phraseFixture), null);
  assert.equal(matchInlineSuggestions('const cat = 1', phraseFixture), null);
  assert.equal(matchInlineSuggestions('let x = 42', phraseFixture), null);
  assert.equal(matchInlineSuggestions('a === b', phraseFixture), null);
});

test('matchInlineSuggestions supports generic 2-char Chinese AA reduplication fallback without hardcoded animal lists', () => {
  const animalFixture = [
    { id: 'a1', name: '白猫凝视', category: '无语吐槽', keywords: '白猫 凝视', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a2', name: '橘猫大笑', category: '开心大笑', keywords: '橘猫 大笑', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a3', name: '小狗问号', category: '疑惑思考', keywords: '小狗 问号', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a4', name: '白熊看书', category: '日常反应', keywords: '白熊 认真', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a5', name: '黄鸭无语', category: '无语吐槽', keywords: '黄鸭 黑线', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a6', name: '女生加油冲鸭', category: '开心大笑', keywords: '加油 冲', lore: '', annotated: true, pinned: false, useCount: 2 },
    { id: 'a7', name: '绿青蛙思考', category: '疑惑思考', keywords: '青蛙 发呆', lore: '', annotated: false, pinned: false, useCount: 1 },
    { id: 'a8', name: '小人看书试说', category: '日常反应', keywords: '看 试 说', lore: '', annotated: true, pinned: true, useCount: 5 },
  ];

  // Fallback recalls subject-matching stickers when full AA word misses
  assert.ok(matchInlineSuggestions('猫猫', animalFixture)?.items.some((s) => s.name === '白猫凝视'));
  assert.equal(matchInlineSuggestions('狗狗', animalFixture)?.items[0].name, '小狗问号');
  assert.equal(matchInlineSuggestions('熊熊', animalFixture)?.items[0].name, '白熊看书');
  assert.equal(matchInlineSuggestions('蛙蛙', animalFixture)?.items[0].name, '绿青蛙思考');
  // Subject near start of name ("黄鸭无语") gets priority boost over trailing particle ("...冲鸭")
  assert.ok(matchInlineSuggestions('鸭鸭', animalFixture)?.items.some((s) => s.name === '黄鸭无语'));

  // Common verb/adverb AA reduplications MUST stay excluded (NULL)
  for (const stopAA of ['看看', '试试', '说说', '聊聊', '想想', '等等', '刚刚', '好好', '慢慢', '快快']) {
    assert.equal(matchInlineSuggestions(stopAA, animalFixture), null, `stop AA "${stopAA}" must not trigger fallback`);
  }
});

test('matchInlineSuggestions diversifies results across category + lore sources and supports extensible prefs.customAliases', () => {
  // 1) Built-in generic category + lore diversity prevents 5 pinned same-category items from monopolizing slots
  const diverseFixture = [
    { id: 'd1', name: '猫一无语', category: '无语吐槽', keywords: '无语', lore: '', annotated: true, pinned: true, useCount: 10 },
    { id: 'd2', name: '猫二无语', category: '无语吐槽', keywords: '无语', lore: '', annotated: true, pinned: true, useCount: 9 },
    { id: 'd3', name: '猫三无语', category: '无语吐槽', keywords: '无语', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'd4', name: '猫四无语', category: '无语吐槽', keywords: '无语', lore: '', annotated: true, pinned: true, useCount: 7 },
    { id: 'd5', name: '猫五无语', category: '无语吐槽', keywords: '无语', lore: '', annotated: true, pinned: true, useCount: 6 },
    { id: 'd6', name: '猫六疑惑', category: '疑惑思考', keywords: '疑惑', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'd7', name: '猫七大笑', category: '开心大笑', keywords: '大笑', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'd8', name: '猫八典故', category: '无语吐槽', keywords: '凝视', lore: '经典冷幽默梗', annotated: false, pinned: false, useCount: 0 },
  ];
  const rDiv = matchInlineSuggestions('猫猫', diverseFixture, { limit: 5 });
  assert.equal(rDiv?.items.length, 5);
  assert.equal(rDiv.items[0].name, '猫一无语'); // top pinned still wins #1
  assert.ok(rDiv.items.some((s) => s.name === '猫六疑惑'), 'must diversify into 疑惑思考');
  assert.ok(rDiv.items.some((s) => s.name === '猫七大笑'), 'must diversify into 开心大笑');
  assert.ok(rDiv.items.some((s) => s.name === '猫八典故'), 'must diversify into distinct lore source');

  // 2) Public repo has ZERO hardcoded synthetic alias; local prefs.customAliases enables 5-branch balanced round-robin!
  const syntheticPolyFixture = [
    { id: 'c1', name: 'Feline One', category: '无语吐槽', keywords: 'feline cat', lore: '', annotated: true, pinned: true, useCount: 10 },
    { id: 'c2', name: 'Feline Two', category: '无语吐槽', keywords: 'feline cat', lore: '', annotated: true, pinned: true, useCount: 9 },
    { id: 'c3', name: 'Feline Three', category: '日常反应', keywords: 'feline cat', lore: '', annotated: true, pinned: true, useCount: 8 },
    { id: 'c4', name: 'Feline Four', category: '可爱卖萌', keywords: 'feline cat', lore: '', annotated: true, pinned: true, useCount: 7 },
    { id: 'c5', name: 'Feline Five', category: '无语吐槽', keywords: 'feline cat', lore: '', annotated: true, pinned: true, useCount: 6 },
    { id: 'b0', name: 'Nectar Jar', category: '可爱卖萌', keywords: 'nectar syrup', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b1', name: 'Sprint Racer', category: '开心大笑', keywords: 'racer sprint', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b3', name: 'Prism Spark', category: '疑惑思考', keywords: 'prism spark', lore: '', annotated: false, pinned: false, useCount: 0 },
    { id: 'b4', name: 'Silent Gaze', category: '无语吐槽', keywords: 'gaze', lore: 'lantern beacon classic', annotated: false, pinned: false, useCount: 0 },
  ];

  // Without customAliases, synthetic trigger returns null (zero hardcoded dictionary)
  assert.equal(matchInlineSuggestions('alpha_slang', syntheticPolyFixture), null);

  const customAliases = sanitizeCustomAliases({
    'alpha_slang|alpha_alt': [
      ['nectar', 'syrup'],
      ['racer', 'sprint'],
      ['feline', 'cat'],
      ['prism', 'spark'],
      ['lantern', 'beacon'],
    ],
    flat_tag: ['prism', 'nectar'],
  });

  const rPoly = matchInlineSuggestions('alpha_slang', syntheticPolyFixture, { limit: 5, customAliases });
  assert.equal(rPoly?.items.length, 5);
  const polyNames = rPoly.items.map((s) => s.name);
  assert.ok(polyNames.includes('Nectar Jar'), `expected branch 0 in ${polyNames}`);
  assert.ok(polyNames.includes('Sprint Racer'), `expected branch 1 in ${polyNames}`);
  assert.ok(polyNames.includes('Feline One'), `expected branch 2 in ${polyNames}`);
  assert.ok(polyNames.includes('Prism Spark'), `expected branch 3 in ${polyNames}`);
  assert.ok(polyNames.includes('Silent Gaze'), `expected branch 4 lore in ${polyNames}`);

  // Pipe-separated alt trigger & 1D flat alias also work
  assert.equal(matchInlineSuggestions('alpha_alt', syntheticPolyFixture, { limit: 5, customAliases })?.items.length, 5);
  assert.ok(matchInlineSuggestions('flat_tag', syntheticPolyFixture, { limit: 5, customAliases })?.items.some((s) => s.name === 'Prism Spark'));

  // Standalone .toString() execution covers customAliases, negation guard, AA fallback, and diversity with ZERO external closures
  const standalone = new Function(`return (${matchInlineSuggestionsCore.toString()});`)();
  const rs = standalone('alpha_slang', syntheticPolyFixture, COLLOQUIAL_SYNONYMS, 5, customAliases);
  assert.equal(rs?.items.length, 5);
  assert.ok(rs.items.some((s) => s.name === 'Silent Gaze'));
  assert.equal(standalone('not nice', FIXTURE, COLLOQUIAL_SYNONYMS, 5, customAliases), null);

  // Store persistence + Hook integration for prefs.customAliases (default {})
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-custom-alias-'));
  const prevEnv = process.env.AGY_STICKERS_DATA;
  process.env.AGY_STICKERS_DATA = dir;
  try {
    const store = new StickerStore(dir);
    assert.deepEqual(store.getPrefs().customAliases, {});
    store.savePrefs({ customAliases });
    // Saving unrelated pref preserves customAliases
    store.savePrefs({ lang: 'en' });
    assert.deepEqual(store.getPrefs().customAliases.flat_tag, ['prism', 'nectar']);
    assert.equal(store.getPrefs().customAliases['alpha_slang|alpha_alt'].length, 5);

    const fillerItems = Array.from({ length: 24 }, (_, i) => ({
      name: `Filler_${i + 1}`,
      category: '日常反应',
      keywords: `neutral_${i + 1}`,
      lore: '',
      buffer: makePng([(i * 11) % 250, (i * 23) % 250, (i * 37) % 250]),
      annotated: true,
      pinned: true,
      useCount: 10,
    }));
    store.addStickersBatch([
      ...fillerItems,
      { name: 'Beacon Owl', category: '日常反应', keywords: 'beacon owl', lore: '', buffer: makePng([10, 120, 220]), annotated: false },
      { name: 'Spark Gem', category: '日常反应', keywords: 'spark prism', lore: '', buffer: makePng([220, 120, 10]), annotated: false },
    ]);
    // Prime session (fills 18-slot palette with pinned fillers), then verify Hook expands customAliases & blocks negated evals
    runHookPayload(
      { hookEventName: 'SessionStart', conversationId: 'conv-alias', artifactDirectoryPath: path.join(dir, 'art') },
      { seed: 7 },
    );
    const turnNeg = runHookPayload(
      {
        hookEventName: 'PreInvocation',
        invocationNum: 0,
        conversationId: 'conv-alias',
        artifactDirectoryPath: path.join(dir, 'art'),
        lastUserInput: 'not nice',
      },
      { seed: 7 },
    );
    assert.deepEqual(turnNeg, {}, 'Negated short English evaluation must not inject extra hook context');
    const turnAlias = runHookPayload(
      {
        hookEventName: 'PreInvocation',
        invocationNum: 0,
        conversationId: 'conv-alias',
        artifactDirectoryPath: path.join(dir, 'art'),
        lastUserInput: 'alpha_slang',
      },
      { seed: 7 },
    );
    const aliasMsg = turnAlias.injectSteps?.[0]?.systemMessage?.systemMessage || '';
    assert.match(aliasMsg, /Beacon Owl|Spark Gem/, 'Hook PreInvocation must expand prefs.customAliases into turn extras');
  } finally {
    if (prevEnv === undefined) delete process.env.AGY_STICKERS_DATA;
    else process.env.AGY_STICKERS_DATA = prevEnv;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('COLLOQUIAL_SYNONYMS enforces English word boundaries, tightens bare 可以, blocks multi-word negation, and searchStickers expands customAliases', () => {
  const pool = [
    ...FIXTURE,
    { id: 'cute1', name: '可爱猫猫', category: '可爱卖萌', keywords: '可爱 卖萌 贴贴 cute', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'rage1', name: '红温生气', category: '无语吐槽', keywords: '红温 生气 rage angry', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'troll1', name: '坏笑吃瓜', category: '调侃阴阳', keywords: '坏笑 吃瓜 troll smirk', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'ok1', name: '点赞收到', category: '点赞收到', keywords: '点赞 收到 可以 ok approved', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'peak1', name: '太强膜拜', category: '开心大笑', keywords: '膜拜 厉害 peak fire based', animated: false, annotated: true, pinned: false, useCount: 1 },
    { id: 'laugh1', name: '开心大笑', category: '开心大笑', keywords: '好笑 大笑 funny laugh', animated: false, annotated: true, pinned: false, useCount: 1 },
  ];
  const quietCases = [
    'execute the test',
    'check test coverage',
    'clear local storage',
    'use AbortController',
    'in this workspace',
    'modern frameworks',
    'unapproved request',
    'disapproved change',
    'prefixed key',
    'deploy to firebase',
    'zero-based index',
    '这个函数可以删掉吗',
    'not at all funny',
    '没觉得好笑',
    '不觉得可爱',
  ];
  for (const phrase of quietCases) {
    assert.equal(matchInlineSuggestions(phrase, pool), null, `Expected NO false meme suggestion for "${phrase}"`);
  }
  assert.ok(matchInlineSuggestions('so cute', pool)?.items?.length > 0);
  assert.ok(matchInlineSuggestions('pure rage', pool)?.items?.length > 0);
  assert.ok(matchInlineSuggestions('可以的', pool)?.items?.length > 0);

  const searchRes = searchStickers(pool, {
    query: 'my_inside_cue',
    prefs: { customAliases: { my_inside_cue: ['可爱猫猫', '开心大笑'] } },
  });
  assert.ok(searchRes.stickers.some((s) => s.id === 'cute1'), 'searchStickers must expand prefs.customAliases');
});
