/**
 * Inline type-to-suggest sticker matching engine (shared by tests, Hook intent expansion & desktop overlay).
 * Supports explicit `:query` colon autocomplete and natural conversational Chinese/English triggers,
 * full `lore` subtext matching, multi-word English phrases with ASCII word-boundary protection,
 * multi-branch polysemous slang recall, anti-code-spam filtering, and annotation/pinned priority boosts.
 */

export const COLLOQUIAL_SYNONYMS = [
  { match: /(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i, expand: ['问号', '疑惑', '懵圈', '不解', '质疑', 'confused', 'huh', 'question', 'why', 'wtf'] },
  { match: /(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|doubt|really\?|sure\?|side[- ]?eye|skeptical)/i, expand: ['怀疑', '质疑', '审视', '不信', '斜眼', '问号', 'doubt', 'sus', 'skeptical', 'side-eye'] },
  { match: /(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|hilarious|funny)/i, expand: ['绷不住', '大笑', '笑死', '开心', '笑哭', '搞笑', 'laugh', 'lol', 'lmao', 'haha', 'funny'] },
  { match: /(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|(?<!\bnot\s+)\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|ship it|sounds good|all good|approved|fixed|works)/i, expand: ['点赞', '收到', '好的', 'OK', '同意', '稳了', 'approved', 'ok', 'nice', 'lgtm', 'thumbs', 'good'] },
  { match: /(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|yyds|\bgoat\b|awesome|amazing|based|fire|cracked|let (?:him|her|them) cook|peak|cinema)/i, expand: ['膜拜', '点赞', '厉害', '佩服', '夸赞', '给力', '大厨', 'cook', 'awesome', 'goat', 'fire', 'nice', 'respect'] },
  { match: /(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|speechless|shocked|\bomg\b|no way|insane|unbelievable)/i, expand: ['无语', '震惊', '离谱', '呆住', '凝视', '吐槽', 'bruh', 'shocked', 'speechless', 'omg', 'sarcastic', 'no way'] },
  { match: /(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|thank you|\bthx\b|\bty\b|\btysm\b|appreciate)/i, expand: ['感谢', '谢谢', '抱拳', '礼貌', 'thanks', 'thx', 'grateful'] },
  { match: /(拜拜|再见|溜了|走了|晚安|睡了|困了|下班|\bbye\b|\bcya\b|good ?night|\bgn\b|see ya|sleepy)/i, expand: ['挥手', '再见', '拜拜', '晚安', '睡觉', 'bye', 'wave', 'goodbye', 'sleep'] },
  { match: /(早安|早上好|你好|哈喽|贴贴|抱抱|摸摸|可爱|萌死|\bhi\b|\bhello\b|\bhey\b|good morning|\bgm\b|cute|adorable|hug)/i, expand: ['早安', '你好', '挥手', '可爱', '卖萌', '贴贴', '抱抱', 'hi', 'hello', 'morning', 'cute', 'hug', 'wave'] },
  { match: /(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|crying|panic|cooked|tired|exhausted|this is fine|help me|pls)/i, expand: ['委屈', '崩溃', '无力', '哭', '心碎', '完蛋', 'sad', 'cry', 'panic', 'cooked', 'this is fine', 'help', 'sweat'] },
  { match: /(红温|急了|急急|生气|气死|愤怒|炸毛|血压|\bmad\b|angry|rage|tilted|furious|salty|malding)/i, expand: ['红温', '生气', '愤怒', '急了', '破防', '炸毛', 'angry', 'mad', 'rage', 'tilted', 'salty'] },
  { match: /(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|hype|let'?s go|lessgo|\blfg\b|cheers|congrats|congratulations|party|celebrate|\byay\b)/i, expand: ['加油', '燃起来', '庆祝', '开心', '恭喜', '跳舞', 'party', 'hype', 'cheers', 'congrats', 'celebrate'] },
  { match: /(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|smirk|troll|cheeky|evil|he+he+|popcorn)/i, expand: ['坏笑', '搓手', '期待', '得意', '调侃', '吃瓜', 'smirk', 'teasing', 'troll', 'cheeky', 'popcorn'] },
  { match: /(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|slacking|procrastinat|burnout|overtime|lazy)/i, expand: ['摸鱼', '摆烂', '躺平', '打工', '上班', '加班', '无力', 'lazy', 'tired', 'slacking'] },
  { match: /(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i, expand: ['看书', '学习', '认真', '努力', 'study', 'work', 'focus', 'coding'] },
  {
    match: /(哈基米|hajimi|hakimi)/i,
    expand: ['哈基米', '蜂蜜', '赛马娘', '曼波', '猫', '耄耋', 'gemini', '老吴', '坏猫'],
    branches: [
      ['蜂蜜', '蜜糖', 'honey'],
      ['赛马娘', '曼波', '东海帝王', 'uma', 'mambo'],
      ['耄耋', '坏猫', '哈气', '猫猫', '小猫', '猫', 'cat', 'kitty'],
      ['gemini', '双子座'],
      ['老吴'],
    ],
  },
];

export function matchInlineSuggestionsCore(rawText, stickers, rules, limit = 5) {
  if (!Array.isArray(stickers) || stickers.length === 0) return null;
  const text = String(rawText || '').replace(/\u200B/g, '');
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Guard: never trigger Mode 1 or Mode 2 when cursor is inside an unclosed fenced or inline backtick code span.
  // Kept 100% self-contained inside matchInlineSuggestionsCore because overlay.mjs serializes it via .toString().
  if (text.includes('`')) {
    const n = text.length;
    let i = 0;
    let inFence = 0;
    let inlineTickLen = 0;
    while (i < n) {
      const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
      if (!inlineTickLen && atLineStart) {
        let sp = i;
        while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
        if (sp < n && text.charCodeAt(sp) === 96) {
          let ticks = 0;
          while (sp + ticks < n && text.charCodeAt(sp + ticks) === 96) ticks++;
          if (ticks >= 3) {
            const nl = text.indexOf('\n', sp + ticks);
            const lineEnd = nl === -1 ? n : nl;
            if (!inFence) {
              inFence = ticks;
              i = nl === -1 ? n : nl + 1;
              continue;
            }
            let tail = sp + ticks;
            while (tail < lineEnd && (text.charCodeAt(tail) === 32 || text.charCodeAt(tail) === 9 || text.charCodeAt(tail) === 13)) tail++;
            if (ticks >= inFence && tail === lineEnd) {
              inFence = 0;
              i = nl === -1 ? n : nl + 1;
              continue;
            }
          }
        }
      }
      if (inFence) {
        const nl = text.indexOf('\n', i);
        i = nl === -1 ? n : nl + 1;
        continue;
      }
      if (text.charCodeAt(i) === 96) {
        let ticks = 0;
        while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
        if (!inlineTickLen) inlineTickLen = ticks;
        else if (ticks === inlineTickLen) inlineTickLen = 0;
        i += ticks;
        continue;
      }
      i++;
    }
    if (inFence || inlineTickLen) return null;
  }

  // Mode 1: Explicit `:query` colon autocomplete at the end of composer text
  const colonMatch = text.match(/:([^:\s\r\n`]{1,18})$/);
  if (colonMatch) {
    const colonIdx = text.length - colonMatch[0].length;
    const prevChar = colonIdx > 0 ? text[colonIdx - 1] : '';
    const lineStart = text.lastIndexOf('\n', colonIdx - 1) + 1;
    const linePrefix = text.slice(lineStart, colonIdx);
    // Whitelist boundary before `:`: start of input, whitespace, or non-ASCII (e.g. CJK) — blocks URLs, IPv6 [::1]:8080, JSON {"a":1}, TS f():type, paths, timestamps
    const validPrevBoundary = colonIdx === 0 || /\s/.test(prevChar) || prevChar.charCodeAt(0) > 0x7f;
    // Query must start with a cue-like alphanumeric/underscore/non-ASCII char (blocks :=, :), :/, :\)
    const validQueryStart = /^[A-Za-z0-9_\u0080-\uFFFF]/.test(colonMatch[1]);
    // Do not hijack the closing `:` of an already-completed `:cue:` followed immediately by non-ASCII text (e.g. `hello :cue:为什么`)
    const isClosingColonOfCue =
      colonIdx > 0 &&
      !/\s/.test(prevChar) &&
      /:[^:\s\r\n][^:\r\n]{0,31}$/.test(linePrefix.replace(/:[^:\r\n]{1,32}:/g, ''));

    if (validPrevBoundary && validQueryStart && !isClosingColonOfCue) {
      const q = colonMatch[1].toLowerCase();
      const scored = [];
      for (let i = 0; i < stickers.length; i++) {
        const s = stickers[i];
        const nameL = s._nameL ?? (s.name || '').toLowerCase();
        const kwL = s._kwL ?? (s.keywords || '').toLowerCase();
        const loreL = s._loreL ?? (s.lore || '').toLowerCase();
        const catL = s._catL ?? (s.category || '').toLowerCase();
        let score = 0;
        if (nameL === q) score += 160;
        else if (nameL.startsWith(q)) score += 95;
        else if (nameL.includes(q)) score += 65;
        if (kwL.includes(q)) score += 32;
        if (loreL && loreL.includes(q)) score += 26;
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
  }

  // Anti-code-spam & multi-line guard for natural-language mode: never interrupt code, URLs, paths, or multi-line editing
  if (
    trimmed.length < 2 ||
    trimmed.length > 48 ||
    /[\r\n]/.test(trimmed) ||
    /```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(
      trimmed,
    )
  ) {
    return null;
  }
  if (/:[^:\r\n]{1,32}:\s*$/.test(trimmed)) return null;

  // Self-contained ASCII word-boundary & space/hyphen phrase matcher (zero external closure deps)
  const isAsciiAlnum = (c) => (c >= 48 && c <= 57) || (c >= 97 && c <= 122);
  const isPureAscii = (t) => {
    for (let i = 0; i < t.length; i++) {
      if (t.charCodeAt(i) > 0x7f) return false;
    }
    return t.length > 0;
  };
  const containsAscii = (hay, needle) => {
    const len = needle.length;
    if (!hay || !len || len > hay.length) return false;
    const needLeft = isAsciiAlnum(needle.charCodeAt(0));
    const lastCh = needle.charCodeAt(len - 1);
    let needRight = false;
    if (isAsciiAlnum(lastCh)) {
      if (!needle.includes(' ') && !needle.includes('-')) {
        needRight = len <= 3;
      } else {
        let lastWordLen = 0;
        for (let i = len - 1; i >= 0 && isAsciiAlnum(needle.charCodeAt(i)); i--) lastWordLen++;
        needRight = lastWordLen <= 3;
      }
    }
    let from = 0;
    while (from <= hay.length - len) {
      const idx = hay.indexOf(needle, from);
      if (idx < 0) return false;
      const beforeOk = !needLeft || idx === 0 || !isAsciiAlnum(hay.charCodeAt(idx - 1));
      const afterOk = !needRight || idx + len >= hay.length || !isAsciiAlnum(hay.charCodeAt(idx + len));
      if (beforeOk && afterOk) return true;
      from = idx + 1;
    }
    return false;
  };
  const containsTerm = (hay, term) => {
    if (!hay || !term) return false;
    if (!isPureAscii(term)) return hay.includes(term);
    if (containsAscii(hay, term)) return true;
    if (term.includes(' ')) return containsAscii(hay, term.replace(/ /g, '-'));
    if (term.includes('-')) return containsAscii(hay, term.replace(/-/g, ' '));
    return false;
  };

  const EN_STOP = new Set([
    'the', 'be', 'to', 'of', 'and', 'in', 'that', 'have', 'it', 'for', 'not', 'on', 'with',
    'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say',
    'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
    'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make',
    'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take', 'into', 'your', 'some',
    'could', 'them', 'see', 'other', 'than', 'then', 'now', 'only', 'come', 'its', 'over',
    'also', 'back', 'after', 'use', 'two', 'how', 'our', 'way', 'even', 'new', 'want',
    'any', 'these', 'give', 'day', 'most', 'us', 'is', 'are', 'was', 'were', 'been', 'am',
    'has', 'had', 'did', 'does', 'very', 'too', 'here', 'wait', 'look', 'more', 'much',
    'file', 'code', 'line', 'test', 'data', 'func', 'true', 'false', 'null', 'void',
  ]);
  const CJK_STOP = new Set([
    '一个', '这个', '那个', '就是', '不是', '一下', '有点', '然后', '但是', '因为', '所以',
    '如果', '虽然', '还是', '已经', '觉得', '感觉', '知道', '我们', '你们', '他们', '自己',
    '非常', '比较', '一直', '应该', '可能', '需要', '时候', '地方', '东西', '事情', '问题',
    '不过', '或者', '而且', '其实', '本来', '只是', '这么', '那么', '这样', '那样', '怎么',
    '什么', '没有', '帮我', '看看', '修改', '代码', '文件', '报错', '运行', '测试', '检查',
  ]);

  // Strip already-completed `:cue:` tokens before clause parsing so `hello :cue:为什么` evaluates `为什么` cleanly
  const textForPhrase = trimmed.replace(/:[^:\r\n]{1,32}:/g, ' ').trim();
  if (!textForPhrase) return null;

  // Split ONLY on sentence/clause punctuation (preserve spaces so English phrases like "no way" / "let him cook" stay intact!)
  const clauses = textForPhrase.split(/[\r\n，,。.!！;；、]+/).map((c) => c.trim()).filter(Boolean);
  const rawClause = clauses[clauses.length - 1] || textForPhrase;
  const cleanClause = rawClause.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g, '');
  const clauseL = cleanClause.toLowerCase();
  const wsTokens = clauseL.split(/\s+/).filter(Boolean);

  // Build tiered query candidates:
  // 1) directPhrases: full clause (<=24 chars), trailing 2-3 word EN phrases, meaningful last word, modal-stripped CJK, embedded ASCII tokens
  const directPhrases = new Set();
  const addDirect = (p) => {
    const t = String(p || '').trim();
    if (t.length < 2 || t.length > 24) return;
    if (!t.includes(' ') && (EN_STOP.has(t) || CJK_STOP.has(t))) return;
    directPhrases.add(t);
  };

  if (clauseL.length >= 2 && clauseL.length <= 24) {
    addDirect(clauseL);
  }
  if (wsTokens.length >= 2) {
    if (wsTokens.length >= 3) addDirect(wsTokens.slice(-3).join(' '));
    addDirect(wsTokens.slice(-2).join(' '));
    const prevW = wsTokens[wsTokens.length - 2];
    const lastW = wsTokens[wsTokens.length - 1];
    const isNegated = /^(?:not|no|never|don't|dont|isn't|isnt|aren't|arent|ain't|aint)$/.test(prevW);
    if (lastW.length >= 2 && !isNegated) addDirect(lastW);
  }

  const lastSeg = wsTokens[wsTokens.length - 1] || clauseL;
  let strippedCjk = lastSeg;
  while (strippedCjk.length > 2 && /[了啊呀呢吧吗嘛哦啦呗哒]$/.test(strippedCjk)) {
    strippedCjk = strippedCjk.slice(0, -1);
  }
  if (strippedCjk !== lastSeg && strippedCjk.length >= 2 && strippedCjk.length <= 24) {
    addDirect(strippedCjk);
  }

  // Extract embedded ASCII runs inside CJK-mixed tails (e.g. `用gemini写` -> `gemini`, `很ok` -> `ok`)
  if (/[^\x00-\x7f]/.test(lastSeg)) {
    const asciiRuns = lastSeg.match(/[a-z0-9]{2,}/g);
    if (asciiRuns) {
      for (let i = 0; i < asciiRuns.length; i++) {
        if (!EN_STOP.has(asciiRuns[i])) addDirect(asciiRuns[i]);
      }
    }
  }

  // 2) CJK trailing suffix terms (cursor-adjacent 2-3 chars) & interior window n-grams (last 7 chars)
  const cjkEndTerms = new Set();
  const cjkInteriorTerms = new Set();
  if (/[\u4e00-\u9fa5]/.test(strippedCjk)) {
    const cjkWin = strippedCjk.slice(-7);
    const len = cjkWin.length;
    if (len >= 3) {
      const end3 = cjkWin.slice(-3);
      if (/^[\u4e00-\u9fa5]{3}$/.test(end3) && !directPhrases.has(end3)) cjkEndTerms.add(end3);
    }
    if (len >= 2) {
      const end2 = cjkWin.slice(-2);
      if (/^[\u4e00-\u9fa5]{2}$/.test(end2) && !CJK_STOP.has(end2) && !directPhrases.has(end2)) cjkEndTerms.add(end2);
    }
    for (let i = 0; i <= len - 3; i++) {
      const tg = cjkWin.slice(i, i + 3);
      if (/^[\u4e00-\u9fa5]{3}$/.test(tg) && !directPhrases.has(tg) && !cjkEndTerms.has(tg)) cjkInteriorTerms.add(tg);
    }
    for (let i = 0; i <= len - 2; i++) {
      const bg = cjkWin.slice(i, i + 2);
      if (/^[\u4e00-\u9fa5]{2}$/.test(bg) && !CJK_STOP.has(bg) && !directPhrases.has(bg) && !cjkEndTerms.has(bg)) {
        cjkInteriorTerms.add(bg);
      }
    }
  }

  // 3) Colloquial synonym & multi-branch polysemous slang expansion
  const recentWindow = textForPhrase.slice(-24);
  const synonymTerms = new Set();
  const activeBranches = [];
  const safeRules = Array.isArray(rules) ? rules : [];
  for (let r = 0; r < safeRules.length; r++) {
    const rule = safeRules[r];
    if (rule.match.test(rawClause) || rule.match.test(recentWindow)) {
      for (let k = 0; k < rule.expand.length; k++) {
        const exp = String(rule.expand[k] || '').toLowerCase();
        if (exp.length >= 2 || (exp.length === 1 && exp.charCodeAt(0) > 0x7f)) {
          synonymTerms.add(exp);
        }
      }
      if (Array.isArray(rule.branches) && rule.branches.length > 1) {
        for (let b = 0; b < rule.branches.length; b++) {
          const br = rule.branches[b];
          if (Array.isArray(br) && br.length > 0) {
            const normBr = [];
            for (let j = 0; j < br.length; j++) {
              const bt = String(br[j] || '').toLowerCase();
              if (bt.length >= 2 || (bt.length === 1 && bt.charCodeAt(0) > 0x7f)) normBr.push(bt);
            }
            if (normBr.length > 0) activeBranches.push(normBr);
          }
        }
      }
    }
  }

  const directArr = Array.from(directPhrases);
  const endArr = Array.from(cjkEndTerms);
  const interiorArr = Array.from(cjkInteriorTerms);
  const synArr = Array.from(synonymTerms);
  if (directArr.length === 0 && endArr.length === 0 && interiorArr.length === 0 && synArr.length === 0) return null;

  const scored = [];
  const minThreshold = 24;
  for (let i = 0; i < stickers.length; i++) {
    const s = stickers[i];
    const nameL = s._nameL ?? (s.name || '').toLowerCase();
    const kwL = s._kwL ?? (s.keywords || '').toLowerCase();
    const loreL = s._loreL ?? (s.lore || '').toLowerCase();
    const catL = s._catL ?? (s.category || '').toLowerCase();

    // Direct phrase hits (take strongest per field so multi-word phrases cleanly outrank short fragments)
    let directName = 0;
    let directKw = 0;
    let directLore = 0;
    let directCat = 0;
    for (let t = 0; t < directArr.length; t++) {
      const p = directArr[t];
      const isMulti = p.includes(' ');
      const isLong = p.length >= 3;
      if (nameL === p) {
        if (95 > directName) directName = 95;
      } else if (containsTerm(nameL, p)) {
        const w = isMulti ? 82 : isLong ? 68 : 58;
        if (w > directName) directName = w;
      }
      if (containsTerm(kwL, p)) {
        const w = isMulti ? 64 : isLong ? 50 : 42;
        if (w > directKw) directKw = w;
      }
      if (loreL && containsTerm(loreL, p)) {
        const w = isMulti ? 56 : isLong ? 42 : 36;
        if (w > directLore) directLore = w;
      }
      if (containsTerm(catL, p)) {
        if (24 > directCat) directCat = 24;
      }
    }
    const directHit = directName > 0 || directKw > 0 || directLore > 0;

    // Cursor-adjacent CJK suffix hits (e.g. "今天想摸鱼" -> "摸鱼", "感觉像老吴" -> "老吴")
    let endName = 0;
    let endKw = 0;
    let endLore = 0;
    for (let t = 0; t < endArr.length; t++) {
      const term = endArr[t];
      const is3 = term.length >= 3;
      if (containsTerm(nameL, term)) {
        const w = is3 ? 52 : 42;
        if (w > endName) endName = w;
      }
      if (containsTerm(kwL, term)) {
        const w = is3 ? 38 : 30;
        if (w > endKw) endKw = w;
      }
      if (loreL && containsTerm(loreL, term)) {
        const w = is3 ? 34 : 26;
        if (w > endLore) endLore = w;
      }
    }

    // Interior CJK n-grams (single accidental interior kw/lore bigram = 18/16 < 24 stays suppressed)
    let interiorScore = 0;
    for (let t = 0; t < interiorArr.length; t++) {
      const term = interiorArr[t];
      const is3 = term.length >= 3;
      if (containsTerm(nameL, term)) interiorScore += is3 ? 40 : 24;
      if (containsTerm(kwL, term)) interiorScore += is3 ? 30 : 18;
      if (loreL && containsTerm(loreL, term)) interiorScore += is3 ? 26 : 16;
    }
    if (interiorScore > 64) interiorScore = 64;

    // Synonym & multi-branch hits
    let synScore = 0;
    for (let t = 0; t < synArr.length; t++) {
      const term = synArr[t];
      if (directPhrases.has(term) && directHit) continue;
      if (containsTerm(nameL, term)) synScore += 28;
      if (containsTerm(kwL, term)) synScore += 24;
      if (loreL && containsTerm(loreL, term)) synScore += 24;
      if (containsTerm(catL, term)) synScore += 12;
    }
    if (synScore > 120) synScore = 120;

    let score = directName + directKw + directLore + directCat + endName + endKw + endLore + interiorScore + synScore;
    if (score >= minThreshold) {
      let hitBranches = null;
      if (activeBranches.length > 1) {
        hitBranches = [];
        for (let b = 0; b < activeBranches.length; b++) {
          const br = activeBranches[b];
          for (let j = 0; j < br.length; j++) {
            const bt = br[j];
            if (containsTerm(nameL, bt) || containsTerm(kwL, bt) || (loreL && containsTerm(loreL, bt))) {
              hitBranches.push(b);
              break;
            }
          }
        }
      }
      score += s._boost ?? ((s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0));
      scored.push({ score, sticker: s, directHit, hitBranches });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length === 0) return null;

  // Branch-aware diversified ranking when a polysemous multi-branch slang triggers (ensures every matched branch surfaces in top `limit`)
  let items;
  if (activeBranches.length > 1 && scored.length > 1) {
    const selected = [];
    const selectedSet = new Set();
    const coveredBranches = new Set();
    const take = (entry) => {
      selected.push(entry.sticker);
      selectedSet.add(entry.sticker);
      if (entry.hitBranches) {
        for (let j = 0; j < entry.hitBranches.length; j++) coveredBranches.add(entry.hitBranches[j]);
      }
    };

    if (scored[0].directHit) take(scored[0]);

    // Rank uncovered branches by their strongest candidate score so the most relevant branches appear first
    const branchBest = [];
    for (let b = 0; b < activeBranches.length; b++) {
      if (coveredBranches.has(b)) continue;
      for (let i = 0; i < scored.length; i++) {
        const entry = scored[i];
        if (selectedSet.has(entry.sticker)) continue;
        if (entry.hitBranches && entry.hitBranches.includes(b)) {
          branchBest.push({ b, entry });
          break;
        }
      }
    }
    branchBest.sort((a, b) => b.entry.score - a.entry.score);
    for (let i = 0; i < branchBest.length && selected.length < limit; i++) {
      const { b, entry } = branchBest[i];
      if (coveredBranches.has(b) || selectedSet.has(entry.sticker)) continue;
      take(entry);
    }

    for (let i = 0; i < scored.length && selected.length < limit; i++) {
      if (!selectedSet.has(scored[i].sticker)) take(scored[i]);
    }
    items = selected;
  } else {
    items = scored.slice(0, limit).map((x) => x.sticker);
  }

  // Human-readable trigger label (never chop English phrases mid-word)
  let trigger = cleanClause || rawClause;
  if (trigger.length > 18) {
    if (wsTokens.length >= 2) {
      const tail2 = wsTokens.slice(-2).join(' ');
      trigger = tail2.length <= 18 ? tail2 : wsTokens[wsTokens.length - 1].slice(0, 18);
    } else {
      trigger = trigger.slice(-12);
    }
  }

  return {
    mode: 'phrase',
    trigger,
    replaceLen: clauses.length === 1 && trimmed.length <= 16 ? trimmed.length : 0,
    items,
  };
}

export function matchInlineSuggestions(rawText, stickers, { limit = 5 } = {}) {
  return matchInlineSuggestionsCore(rawText, stickers, COLLOQUIAL_SYNONYMS, limit);
}
