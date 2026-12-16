import test from 'node:test';
import assert from 'node:assert/strict';
import { matchInlineSuggestions } from '../src/core/suggest.mjs';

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
