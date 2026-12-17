/**
 * Inline type-to-suggest sticker matching engine (shared by tests & desktop overlay).
 * Supports both explicit `:query` colon autocomplete and natural conversational Chinese/English triggers,
 * with built-in anti-code-spam filtering and annotation/pinned priority boosts.
 */

export const COLLOQUIAL_SYNONYMS = [
  { match: /(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i, expand: ['问号', '疑惑', '懵圈', '不解', '质疑', 'confused', 'huh', 'question', 'why', 'wtf'] },
  { match: /(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i, expand: ['怀疑', '质疑', '审视', '不信', '问号', 'doubt', 'sus', 'skeptical', 'side-eye'] },
  { match: /(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i, expand: ['绷不住', '大笑', '笑死', '开心', '笑哭', '搞笑', 'laugh', 'lol', 'lmao', 'haha', 'funny'] },
  { match: /(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i, expand: ['点赞', '收到', '好的', 'OK', '同意', '稳了', 'approved', 'ok', 'nice', 'lgtm', 'thumbs', 'good'] },
  { match: /(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i, expand: ['膜拜', '点赞', '厉害', '佩服', '夸赞', '给力', 'awesome', 'goat', 'fire', 'nice', 'respect'] },
  { match: /(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i, expand: ['无语', '震惊', '离谱', '呆住', '凝视', '吐槽', 'bruh', 'shocked', 'speechless', 'omg', 'sarcastic'] },
  { match: /(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i, expand: ['感谢', '谢谢', '抱拳', '礼貌', 'thanks', 'thx', 'grateful'] },
  { match: /(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i, expand: ['挥手', '再见', '拜拜', 'bye', 'wave', 'goodbye'] },
  { match: /(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i, expand: ['委屈', '崩溃', '无力', '哭', '心碎', 'sad', 'cry', 'panic', 'cooked', 'help', 'sweat'] },
  { match: /(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i, expand: ['加油', '燃起来', '庆祝', '开心', '恭喜', '跳舞', 'party', 'hype', 'cheers', 'congrats', 'celebrate'] },
  { match: /(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i, expand: ['坏笑', '搓手', '期待', '得意', '调侃', 'smirk', 'teasing', 'troll', 'cheeky'] },
  { match: /(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i, expand: ['看书', '学习', '认真', '努力', 'study', 'work', 'focus', 'coding'] },
];

export function matchInlineSuggestionsCore(rawText, stickers, rules, limit = 5) {
  if (!Array.isArray(stickers) || stickers.length === 0) return null;
  const text = String(rawText || '').replace(/\u200B/g, '');
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Mode 1: Explicit `:query` colon autocomplete at the end of composer text
  const colonMatch = text.match(/:([^:\s\r\n]{1,18})$/);
  if (colonMatch) {
    const q = colonMatch[1].toLowerCase();
    const scored = [];
    for (let i = 0; i < stickers.length; i++) {
      const s = stickers[i];
      const nameL = s._nameL ?? (s.name || '').toLowerCase();
      const kwL = s._kwL ?? (s.keywords || '').toLowerCase();
      const catL = s._catL ?? (s.category || '').toLowerCase();
      let score = 0;
      if (nameL === q) score += 160;
      else if (nameL.startsWith(q)) score += 95;
      else if (nameL.includes(q)) score += 65;
      if (kwL.includes(q)) score += 32;
      if (catL.includes(q)) score += 20;
      if (score > 0) {
        score += s._boost ?? ((s.annotated ? 16 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0));
        scored.push({ score, sticker: s });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    if (scored.length === 0) return null;
    return {
      mode: 'colon',
      trigger: colonMatch[0],
      replaceLen: colonMatch[0].length,
      items: scored.slice(0, limit).map((x) => x.sticker),
    };
  }

  // Anti-code-spam & multi-line guard for natural-language mode: never interrupt code, URLs, paths, or multi-line editing
  if (
    trimmed.length < 2 ||
    trimmed.length > 48 ||
    /[\r\n]/.test(trimmed) ||
    /```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(trimmed)
  ) {
    return null;
  }
  if (/:[^:\r\n]{1,32}:\s*$/.test(trimmed)) return null;

  const parts = trimmed.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean);
  const tail = (parts[parts.length - 1] || trimmed).slice(-10);
  const tailL = tail.toLowerCase();

  const expandedTerms = new Set();
  if (tailL.length >= 2) expandedTerms.add(tailL);
  const cleanTail = tailL.replace(/[?!？！]+/g, '');
  if (cleanTail.length >= 2 && cleanTail.length <= 6) expandedTerms.add(cleanTail);
  for (let i = 0; i <= cleanTail.length - 2; i++) {
    const bg = cleanTail.slice(i, i + 2);
    if (/[\u4e00-\u9fa5]{2}/.test(bg)) expandedTerms.add(bg);
  }

  let matchedSynonym = false;
  for (let r = 0; r < rules.length; r++) {
    const rule = rules[r];
    if (rule.match.test(tail) || rule.match.test(trimmed.slice(-14))) {
      matchedSynonym = true;
      for (let k = 0; k < rule.expand.length; k++) expandedTerms.add(rule.expand[k].toLowerCase());
    }
  }

  const scored = [];
  const minThreshold = matchedSynonym ? 28 : 40;
  const expandedArr = Array.from(expandedTerms);
  for (let i = 0; i < stickers.length; i++) {
    const s = stickers[i];
    const nameL = s._nameL ?? (s.name || '').toLowerCase();
    const kwL = s._kwL ?? (s.keywords || '').toLowerCase();
    const catL = s._catL ?? (s.category || '').toLowerCase();
    let score = 0;

    if (cleanTail.length >= 2 && nameL.includes(cleanTail)) score += 65;
    if (cleanTail.length >= 2 && kwL.includes(cleanTail)) score += 45;

    for (let t = 0; t < expandedArr.length; t++) {
      const term = expandedArr[t];
      if (term.length < 2) continue;
      if (nameL.includes(term)) score += 26;
      if (kwL.includes(term)) score += 18;
      if (catL.includes(term)) score += 10;
    }

    if (score >= minThreshold) {
      score += s._boost ?? ((s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0));
      scored.push({ score, sticker: s });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length === 0) return null;

  return {
    mode: 'phrase',
    trigger: tail,
    replaceLen: trimmed.length <= 8 ? trimmed.length : 0,
    items: scored.slice(0, limit).map((x) => x.sticker),
  };
}

export function matchInlineSuggestions(rawText, stickers, { limit = 5 } = {}) {
  return matchInlineSuggestionsCore(rawText, stickers, COLLOQUIAL_SYNONYMS, limit);
}
