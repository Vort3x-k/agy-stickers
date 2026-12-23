/**
 * Inline type-to-suggest sticker matching engine (shared by tests, Hook intent expansion & desktop overlay).
 * Supports explicit `:query` colon autocomplete and natural conversational Chinese/English triggers,
 * full `lore` subtext matching, unified bilingual pre-negation & comfort guards, generic 2-char Chinese `AA`
 * reduplication fallback, multi-word English phrases with ASCII word-boundary protection, category+lore
 * diversity re-ranking, and optional local user-defined `prefs.customAliases` (1D or multi-branch 2D).
 * Public repository ships ZERO hardcoded specific IPs, streamers, or niche meme dictionaries.
 */

export const COLLOQUIAL_SYNONYMS = [
  // Explicit unambiguous pragmatic rules (checked first with `allowNegated: true, exclusive: true`; never mechanically double-negated)
  {
    allowNegated: true,
    exclusive: true,
    match: /(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,
    expand: ['抱抱', '摸摸', '贴贴', '委屈', '可怜', '乖巧', '安慰', 'hug', 'pat', 'comfort', 'cute'],
  },
  {
    allowNegated: true,
    exclusive: true,
    match: /(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,
    expand: ['委屈', '难过', '伤心', '心碎', '哭', '可怜', '沮丧', 'sad', 'cry', 'upset'],
  },
  {
    allowNegated: true,
    exclusive: true,
    match: /(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,
    expand: ['崩溃', '无力', '救命', '躺平', '破防', '绷不住', '笑哭', 'cooked', 'panic', 'help'],
  },

  // General conversational emotions & reactions (strictly separated intents, zero office/coding auto-triggers)
  { match: /(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i, expand: ['问号', '疑惑', '懵圈', '不解', '质疑', 'confused', 'huh', 'question', 'why', 'wtf'] },
  { match: /(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i, expand: ['怀疑', '质疑', '审视', '不信', '斜眼', '问号', 'doubt', 'sus', 'skeptical', 'side-eye'] },
  { match: /(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i, expand: ['绷不住', '大笑', '笑死', '开心', '笑哭', '搞笑', 'laugh', 'lol', 'lmao', 'haha', 'funny'] },
  { match: /(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i, expand: ['点赞', '收到', '好的', 'OK', '同意', '稳了', 'approved', 'ok', 'nice', 'lgtm', 'thumbs', 'good'] },
  { match: /(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i, expand: ['膜拜', '点赞', '厉害', '佩服', '夸赞', '给力', '大厨', 'cook', 'awesome', 'goat', 'fire', 'nice', 'respect'] },
  { match: /(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i, expand: ['无语', '震惊', '离谱', '呆住', '凝视', '吐槽', 'bruh', 'shocked', 'speechless', 'omg', 'sarcastic', 'no way'] },
  { match: /(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i, expand: ['感谢', '谢谢', '抱拳', '礼貌', 'thanks', 'thx', 'grateful'] },

  // Cleanly split: Greeting / Cute-Affection / Farewell / Sleepy-Tired (zero cross-bleed)
  { match: /(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i, expand: ['早安', '早上好', '你好', '哈喽', '打招呼', '招手', 'hi', 'hello', 'morning'] },
  { match: /(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i, expand: ['可爱', '卖萌', '贴贴', '抱抱', '摸摸', '乖巧', '萌', '比心', 'cute', 'adorable', 'hug'] },
  { match: /(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i, expand: ['拜拜', '再见', '挥手', '溜了', '告辞', 'bye', 'wave', 'goodbye'] },
  { match: /(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i, expand: ['晚安', '睡觉', '躺平', '困', '累', '疲惫', '无力', 'sleep', 'sleepy', 'tired', 'goodnight'] },

  { match: /(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i, expand: ['委屈', '难过', '崩溃', '无力', '哭', '心碎', '完蛋', 'sad', 'cry', 'panic', 'cooked', 'this is fine', 'help', 'sweat'] },
  { match: /(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i, expand: ['红温', '生气', '愤怒', '急了', '破防', '炸毛', 'angry', 'mad', 'rage', 'tilted', 'salty'] },
  { match: /(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i, expand: ['加油', '燃起来', '庆祝', '开心', '恭喜', '跳舞', 'party', 'hype', 'cheers', 'congrats', 'celebrate'] },
  { match: /(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i, expand: ['坏笑', '搓手', '期待', '得意', '调侃', '吃瓜', 'smirk', 'teasing', 'troll', 'cheeky', 'popcorn'] },
  { match: /(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i, expand: ['摸鱼', '摆烂', '躺平', '打工', '上班', '加班', '无力', 'lazy', 'tired', 'slacking'] },
];

export function matchInlineSuggestionsCore(rawText, stickers, rules, limit = 5, customAliases = null) {
  if (!Array.isArray(stickers) || stickers.length === 0) return null;
  const text = String(rawText || '').replace(/\u200B/g, '');
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Guard: never trigger Mode 1 or Mode 2 when cursor is inside an unclosed fenced or inline backtick code span.
  // Aligned with transcript.mjs CommonMark rules (backtick info-string check, ~~~ fences, unclosed fence to EOF, blank-line break).
  // Kept 100% self-contained inside matchInlineSuggestionsCore because overlay.mjs serializes it via .toString().
  let strippedCodeText = text;
  if (text.includes('`') || text.includes('~')) {
    const n = text.length;
    let i = 0;
    let cleanOut = '';
    while (i < n) {
      const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
      if (atLineStart) {
        let sp = i;
        while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
        const ch = sp < n ? text.charCodeAt(sp) : -1;
        if (ch === 96 || ch === 126) {
          let ticks = 0;
          while (sp + ticks < n && text.charCodeAt(sp + ticks) === ch) ticks++;
          if (ticks >= 3) {
            const lineEnd = text.indexOf('\n', sp + ticks);
            let validFenceOpen = true;
            if (ch === 96) {
              const infoEnd = lineEnd === -1 ? n : lineEnd;
              for (let k = sp + ticks; k < infoEnd; k++) {
                if (text.charCodeAt(k) === 96) {
                  validFenceOpen = false;
                  break;
                }
              }
            }
            if (validFenceOpen) {
              let pos = lineEnd === -1 ? n : lineEnd + 1;
              let closed = -1;
              while (pos < n) {
                const nextNl = text.indexOf('\n', pos);
                const endLine = nextNl === -1 ? n : nextNl;
                let cs = pos;
                while (cs < endLine && cs - pos < 3 && text.charCodeAt(cs) === 32) cs++;
                let ct = 0;
                while (cs + ct < endLine && text.charCodeAt(cs + ct) === ch) ct++;
                let tail = cs + ct;
                while (tail < endLine && (text.charCodeAt(tail) === 32 || text.charCodeAt(tail) === 9 || text.charCodeAt(tail) === 13)) tail++;
                if (ct >= ticks && tail === endLine) {
                  closed = nextNl === -1 ? n : nextNl + 1;
                  break;
                }
                pos = nextNl === -1 ? n : nextNl + 1;
              }
              if (closed === -1) return null;
              cleanOut += ' ';
              i = closed;
              continue;
            }
          }
        }
      }
      if (text.charCodeAt(i) === 96) {
        let ticks = 0;
        while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
        let j = i + ticks;
        let found = -1;
        let brokeOnBlankLine = false;
        while (j < n) {
          if (text.charCodeAt(j) === 10) {
            let k = j + 1;
            while (k < n && (text.charCodeAt(k) === 32 || text.charCodeAt(k) === 9 || text.charCodeAt(k) === 13)) k++;
            if (k < n && text.charCodeAt(k) === 10) {
              brokeOnBlankLine = true;
              break;
            }
          }
          if (text.charCodeAt(j) === 96) {
            let ct = 0;
            while (j + ct < n && text.charCodeAt(j + ct) === 96) ct++;
            if (ct === ticks) {
              found = j + ct;
              break;
            }
            j += ct;
            continue;
          }
          j++;
        }
        if (found !== -1) {
          cleanOut += ' ';
          i = found;
          continue;
        }
        if (!brokeOnBlankLine) return null;
        cleanOut += text.slice(i, i + ticks);
        i += ticks;
        continue;
      }
      cleanOut += text[i++];
    }
    strippedCodeText = cleanOut;
  }

  // Self-contained known sticker name lookup & backtrack colon scanner (zero external closure deps!)
  // Only genuine `:knownName:` tokens (preceded by valid cue boundary) are treated as completed sticker cues
  // so timestamps (`12:30 哈哈 1:00`, `现在12:30了:开心`) and plain colon prefixes (`注: 笑死:`) stay intact.
  const knownNames = new Set();
  for (let i = 0; i < stickers.length; i++) {
    const nm = stickers[i]?._nameL ?? String(stickers[i]?.name || '').toLowerCase();
    if (nm) knownNames.add(nm);
  }
  const isValidColonPrev = (str, idx) => {
    if (idx <= 0) return true;
    const ch = str[idx - 1];
    return /\s/.test(ch) || ch.charCodeAt(0) > 0x7f;
  };
  const stripKnownCues = (src, rep) => {
    if (!src || src.indexOf(':') === -1 || knownNames.size === 0) return src;
    const len = src.length;
    let out = '';
    let pos = 0;
    while (pos < len) {
      if (src.charCodeAt(pos) !== 58) {
        const nextColon = src.indexOf(':', pos);
        if (nextColon === -1) {
          out += src.slice(pos);
          break;
        }
        out += src.slice(pos, nextColon);
        pos = nextColon;
        continue;
      }
      let closePos = -1;
      const maxEnd = Math.min(len, pos + 66);
      for (let k = pos + 1; k < maxEnd; k++) {
        const code = src.charCodeAt(k);
        if (code === 10 || code === 13) break;
        if (code === 58) {
          closePos = k;
          break;
        }
      }
      if (closePos > pos + 1 && isValidColonPrev(src, pos)) {
        const inner = src.slice(pos + 1, closePos);
        if (Array.from(inner).length <= 32 && knownNames.has(inner.toLowerCase())) {
          out += rep;
          pos = closePos + 1;
          continue;
        }
      }
      if (closePos > pos) {
        out += src.slice(pos, closePos);
        pos = closePos;
        continue;
      }
      out += ':';
      pos++;
    }
    return out;
  };

  // Mode 1: Explicit `:query` colon autocomplete at the end of composer text
  const colonMatch = text.match(/:([^:\s\r\n`]{1,36})$/);
  if (colonMatch && Array.from(colonMatch[1]).length <= 18) {
    const colonIdx = text.length - colonMatch[0].length;
    const prevChar = colonIdx > 0 ? text[colonIdx - 1] : '';
    const lineStart = text.lastIndexOf('\n', colonIdx - 1) + 1;
    const linePrefix = text.slice(lineStart, colonIdx);
    // Whitelist boundary before `:`: start of input, whitespace, or non-ASCII (e.g. CJK) — blocks URLs, IPv6 [::1]:8080, JSON {"a":1}, TS f():type, paths, timestamps
    const validPrevBoundary = isValidColonPrev(text, colonIdx);
    // Query must start with a cue-like alphanumeric/underscore/non-ASCII char (blocks :=, :), :/, :\)
    const validQueryStart = /^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(colonMatch[1]);
    // Do not hijack the closing `:` of an already-completed `:knownCue:` followed immediately by non-ASCII text (e.g. `hello :knownCue:为什么`)
    const strippedPrefix = stripKnownCues(linePrefix, '');
    let hasValidOpenCue = false;
    const lastOpenIdx = strippedPrefix.lastIndexOf(':');
    if (lastOpenIdx >= 0 && isValidColonPrev(strippedPrefix, lastOpenIdx)) {
      const openInner = strippedPrefix.slice(lastOpenIdx + 1);
      if (
        openInner.length > 0 &&
        openInner.length <= 64 &&
        !/^\s/.test(openInner) &&
        Array.from(openInner).length <= 32 &&
        knownNames.has(openInner.toLowerCase())
      ) {
        hasValidOpenCue = true;
      }
    }
    const isClosingColonOfCue = colonIdx > 0 && !/\s/.test(prevChar) && hasValidOpenCue;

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
  const phraseTrimmed = strippedCodeText.trim();
  if (
    /[\r\n]/.test(trimmed) ||
    phraseTrimmed.length < 2 ||
    phraseTrimmed.length > 48 ||
    /```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(
      phraseTrimmed,
    )
  ) {
    return null;
  }
  const rTrimmed = phraseTrimmed.replace(/\s+$/, '');
  if (rTrimmed.endsWith(':') && knownNames.size > 0) {
    const prevColon = rTrimmed.lastIndexOf(':', rTrimmed.length - 2);
    if (prevColon >= 0 && rTrimmed.length - 2 - prevColon <= 64 && isValidColonPrev(rTrimmed, prevColon)) {
      const cand = rTrimmed.slice(prevColon + 1, -1);
      if (cand && !/[\r\n]/.test(cand) && Array.from(cand).length <= 32 && knownNames.has(cand.toLowerCase())) {
        return null;
      }
    }
  }

  // Self-contained ASCII word-boundary & space/hyphen phrase matcher (zero external closure deps)
  const isAsciiWordCh = (c) => (c >= 48 && c <= 57) || (c >= 97 && c <= 122) || c === 95;
  const isAsciiAliasBoundCh = (c) => isAsciiWordCh(c) || c === 45;
  const isPureAscii = (t) => {
    for (let i = 0; i < t.length; i++) {
      if (t.charCodeAt(i) > 0x7f) return false;
    }
    return t.length > 0;
  };
  const findAsciiIdx = (hay, needle, forceExactRight = false) => {
    const len = needle.length;
    if (!hay || !len || len > hay.length) return -1;
    const needLeft = isAsciiWordCh(needle.charCodeAt(0));
    const lastCh = needle.charCodeAt(len - 1);
    let needRight = false;
    if (isAsciiWordCh(lastCh)) {
      if (forceExactRight) {
        needRight = true;
      } else if (!needle.includes(' ') && !needle.includes('-')) {
        needRight = len <= 3;
      } else {
        let lastWordLen = 0;
        for (let i = len - 1; i >= 0 && isAsciiWordCh(needle.charCodeAt(i)); i--) lastWordLen++;
        needRight = lastWordLen <= 3;
      }
    }
    let from = 0;
    while (from <= hay.length - len) {
      const idx = hay.indexOf(needle, from);
      if (idx < 0) return -1;
      const beforeOk = !needLeft || idx === 0 || !isAsciiWordCh(hay.charCodeAt(idx - 1));
      const afterOk = !needRight || idx + len >= hay.length || !isAsciiWordCh(hay.charCodeAt(idx + len));
      if (beforeOk && afterOk) return idx;
      from = idx + 1;
    }
    return -1;
  };
  const containsTerm = (hay, term) => {
    if (!hay || !term) return false;
    if (!isPureAscii(term)) return hay.includes(term);
    if (findAsciiIdx(hay, term) >= 0) return true;
    if (term.includes(' ')) return findAsciiIdx(hay, term.replace(/ /g, '-')) >= 0;
    if (term.includes('-')) return findAsciiIdx(hay, term.replace(/-/g, ' ')) >= 0;
    return false;
  };

  // Unified bilingual pre-negation guard: "prefer quiet over flipped polarity; never mechanically double-negate"
  const ZH_NEG_RE = /(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/;
  const EN_NEG_RE = /\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i;
  const EN_NEG_WORD_RE = /^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/;
  const isMatchNegated = (str, idx) => {
    if (idx <= 0) return false;
    const before = str.slice(Math.max(0, idx - 40), idx);
    if (!before) return false;
    return EN_NEG_RE.test(before) || ZH_NEG_RE.test(before);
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
    'work', 'working', 'coding', 'study', 'studying', 'focus', 'project', 'async', 'sync',
  ]);
  const CJK_STOP = new Set([
    '一个', '这个', '那个', '就是', '不是', '一下', '有点', '然后', '但是', '因为', '所以',
    '如果', '虽然', '还是', '已经', '觉得', '感觉', '知道', '我们', '你们', '他们', '自己',
    '非常', '比较', '一直', '应该', '可能', '需要', '时候', '地方', '东西', '事情', '问题',
    '不过', '或者', '而且', '其实', '本来', '只是', '这么', '那么', '这样', '那样', '怎么',
    '什么', '没有', '意思', '不好', '帮我', '看看', '看下', '一眼', '咋样', '试试', '说说',
    '聊聊', '想想', '等等', '刚刚', '好好', '慢慢', '快快', '修改', '改成', '代码', '文件',
    '报错', '运行', '测试', '检查', '异步', '同步', '函数', '变量', '接口', '重构', '配置',
    '脚本', '调试', '部署', '提交', '分支', '合并', '打包', '构建',
  ]);
  const AA_STOP = new Set([
    '看看', '试试', '说说', '聊聊', '想想', '等等', '刚刚', '好好', '慢慢', '快快',
    '哈哈', '呵呵', '嘻嘻', '嘿嘿', '呜呜', '嘤嘤', '啧啧', '嘟嘟', '哇哇', '啦啦',
    '贴贴', '抱抱', '摸摸', '亲亲', '拜拜', '谢谢', '求求', '急急', '冲冲', '稳稳',
    '天天', '年年', '时时', '处处', '人人', '个个', '件件', '次次', '步步', '事事',
    '轻轻', '悄悄', '偷偷', '多多', '少少', '早早', '晚晚', '大大', '小小', '高高',
    '走走', '转转', '玩玩', '听听', '读读', '写写', '问问', '找找', '查查', '测测',
    '改改', '调调', '跑跑', '点点', '按按', '扫扫', '刷刷', '逛逛', '歇歇', '坐坐',
    '明明', '偏偏', '往往', '常常', '渐渐', '微微', '略略', '仅仅', '统统', '通通',
    '样样', '种种', '幕幕', '句句', '字字', '行行', '条条', '层层', '阵阵', '片片',
    '妈妈', '爸爸', '哥哥', '姐姐', '弟弟', '妹妹', '爷爷', '奶奶', '叔叔', '阿姨',
  ]);

  // Strip already-completed `:knownCue:` tokens before clause parsing so `hello :knownCue:为什么` evaluates `为什么` cleanly
  const textForPhrase = stripKnownCues(phraseTrimmed, ' ').trim();
  if (!textForPhrase) return null;

  // Split ONLY on sentence/clause punctuation (preserve spaces so English phrases like "no way" / "let him cook" stay intact!)
  const clauses = textForPhrase.split(/[\r\n，,。.!！;；、]+/).map((c) => c.trim()).filter(Boolean);
  const rawClause = clauses[clauses.length - 1] || textForPhrase;
  const cleanClause = rawClause.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g, '');
  const clauseL = cleanClause.toLowerCase();
  if (!clauseL) return null;

  // Block instrumental / utility action clauses (never pop up stickers when checking status or editing code/files)
  if (
    /^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(clauseL) ||
    /(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(clauseL) ||
    /^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(clauseL) ||
    /(?:不好意思|我不是这个意思|不是这个意思)$/.test(clauseL)
  ) {
    return null;
  }

  const wsTokens = clauseL.split(/\s+/).filter(Boolean);
  const lastSeg = wsTokens[wsTokens.length - 1] || clauseL;
  let strippedCjk = lastSeg;
  while (strippedCjk.length > 2 && /[了啊呀呢吧吗嘛哦啦呗哒]$/.test(strippedCjk)) {
    strippedCjk = strippedCjk.slice(0, -1);
  }

  // 1) Colloquial synonym & explicit pragmatic rules (evaluate ONLY on active `rawClause` — zero cross-clause bleed!)
  const synonymTerms = new Set();
  const activeBranches = [];
  const safeRules = Array.isArray(rules) ? rules : [];
  let exclusiveMatched = false;

  // Pass 1a: Explicit unambiguous pragmatic rules (Comfort / Unhappy / Overwhelmed idiom)
  for (let r = 0; r < safeRules.length; r++) {
    const rule = safeRules[r];
    if (!rule || !rule.exclusive || !rule.match) continue;
    const m = rule.match.exec(rawClause);
    if (m) {
      exclusiveMatched = true;
      for (let k = 0; k < rule.expand.length; k++) {
        const exp = String(rule.expand[k] || '').toLowerCase();
        if (exp.length >= 2 || (exp.length === 1 && exp.charCodeAt(0) > 0x7f)) synonymTerms.add(exp);
      }
      break;
    }
  }

  // Pass 1b: General colloquial rules (with unified bilingual pre-negation guard!)
  if (!exclusiveMatched) {
    for (let r = 0; r < safeRules.length; r++) {
      const rule = safeRules[r];
      if (!rule || rule.exclusive || !rule.match) continue;
      const m = rule.match.exec(rawClause);
      if (!m) continue;
      if (!rule.allowNegated && isMatchNegated(rawClause, m.index)) continue;
      for (let k = 0; k < rule.expand.length; k++) {
        const exp = String(rule.expand[k] || '').toLowerCase();
        if (exp.length >= 2 || (exp.length === 1 && exp.charCodeAt(0) > 0x7f)) synonymTerms.add(exp);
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

  // Pass 1c: Local user-defined `prefs.customAliases` (1D flat array or 2D multi-branch array; zero hardcoded defaults)
  if (!exclusiveMatched && customAliases && typeof customAliases === 'object' && !Array.isArray(customAliases)) {
    const entries = Object.entries(customAliases);
    const maxEntries = Math.min(entries.length, 64);
    for (let e = 0; e < maxEntries; e++) {
      const rawKey = String(entries[e][0] || '').trim();
      const rawVal = entries[e][1];
      if (!rawKey || !Array.isArray(rawVal) || rawVal.length === 0) continue;
      const triggers = rawKey.split('|').map((t) => t.trim().toLowerCase()).filter(Boolean);
      let aliasHit = false;
      for (let ti = 0; ti < triggers.length; ti++) {
        const trig = triggers[ti];
        if (!trig) continue;
        let idx = -1;
        if (isPureAscii(trig)) {
          const tLen = trig.length;
          let from = 0;
          while (from <= clauseL.length - tLen) {
            const pos = clauseL.indexOf(trig, from);
            if (pos < 0) break;
            const beforeOk = pos === 0 || !isAsciiAliasBoundCh(clauseL.charCodeAt(pos - 1));
            const afterOk = pos + tLen >= clauseL.length || !isAsciiAliasBoundCh(clauseL.charCodeAt(pos + tLen));
            if (beforeOk && afterOk) {
              idx = pos;
              break;
            }
            from = pos + 1;
          }
        } else {
          idx = clauseL.indexOf(trig);
        }
        if (idx >= 0 && !isMatchNegated(clauseL, idx)) {
          aliasHit = true;
          break;
        }
      }
      if (!aliasHit) continue;
      const isMultiBranch = rawVal.some((v) => Array.isArray(v));
      if (isMultiBranch) {
        const maxBr = Math.min(rawVal.length, 8);
        for (let b = 0; b < maxBr; b++) {
          const br = rawVal[b];
          if (!Array.isArray(br)) continue;
          const normBr = [];
          const maxTerms = Math.min(br.length, 12);
          for (let j = 0; j < maxTerms; j++) {
            const bt = String(br[j] || '').trim().toLowerCase();
            if (bt.length >= 2 || (bt.length === 1 && bt.charCodeAt(0) > 0x7f)) {
              normBr.push(bt);
              synonymTerms.add(bt);
            }
          }
          if (normBr.length > 0) activeBranches.push(normBr);
        }
      } else {
        const maxTerms = Math.min(rawVal.length, 24);
        for (let j = 0; j < maxTerms; j++) {
          const bt = String(rawVal[j] || '').trim().toLowerCase();
          if (bt.length >= 2 || (bt.length === 1 && bt.charCodeAt(0) > 0x7f)) synonymTerms.add(bt);
        }
      }
    }
  }

  // Guard ambiguous negated evaluations when NO explicit Comfort/Unhappy/Idiom/Alias rule matched
  if (
    !exclusiveMatched &&
    synonymTerms.size === 0 &&
    (/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(
      clauseL,
    ) ||
      /(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(
        strippedCjk,
      ))
  ) {
    return null;
  }

  // Suppress bare affirmative `可以` extraction in permission questions (`可以吗`/`可以？`/`这样可以吗`) or auxiliary `可以+verb` (`可以导出`)
  const isKeyiQuestion = /(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(rawClause);
  const suppressBareKeyi = isKeyiQuestion || !/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(cleanClause);
  const isBlockedKeyiTerm = (term) =>
    (suppressBareKeyi && term === '可以') ||
    (isKeyiQuestion && /^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(term));

  // 2) Build tiered direct phrases & CJK cursor-end / interior candidates (strictly honoring pre-negation guard!)
  const directPhrases = new Set();
  const addDirect = (p) => {
    const t = String(p || '').trim();
    if (t.length < 2 || t.length > 24) return;
    if (isBlockedKeyiTerm(t)) return;
    if (!t.includes(' ') && (EN_STOP.has(t) || CJK_STOP.has(t))) return;
    directPhrases.add(t);
  };

  if (exclusiveMatched) {
    // Only allow verbatim full-clause match (e.g. a sticker literally named "不开心小猫"); NEVER extract inner negated words like "开心" or "生气"
    if (clauseL.length >= 2 && clauseL.length <= 24) addDirect(clauseL);
  } else {
    if (clauseL.length >= 2 && clauseL.length <= 24) {
      addDirect(clauseL);
    }
    if (wsTokens.length >= 2) {
      const tokStarts = [];
      let scanPos = 0;
      for (let i = 0; i < wsTokens.length; i++) {
        const foundPos = clauseL.indexOf(wsTokens[i], scanPos);
        const startPos = foundPos >= 0 ? foundPos : scanPos;
        tokStarts.push(startPos);
        scanPos = startPos + wsTokens[i].length;
      }
      let enNegPos = -1;
      for (let i = Math.max(0, wsTokens.length - 5); i < wsTokens.length; i++) {
        if (EN_NEG_WORD_RE.test(wsTokens[i])) enNegPos = i;
      }
      if (wsTokens.length >= 3) {
        const s3Idx = tokStarts[wsTokens.length - 3];
        if (!isMatchNegated(clauseL, s3Idx)) {
          addDirect(wsTokens.slice(-3).join(' '));
        }
      }
      const s2Idx = tokStarts[wsTokens.length - 2];
      if (enNegPos !== wsTokens.length - 3 && !isMatchNegated(clauseL, s2Idx)) {
        addDirect(wsTokens.slice(-2).join(' '));
      }
      const lastW = wsTokens[wsTokens.length - 1];
      const lastWIdx = tokStarts[wsTokens.length - 1];
      if (lastW.length >= 2 && enNegPos < 0 && !isMatchNegated(clauseL, lastWIdx)) addDirect(lastW);
    }

    if (strippedCjk !== lastSeg && strippedCjk.length >= 2 && strippedCjk.length <= 24) {
      const stripIdx = clauseL.lastIndexOf(strippedCjk);
      if (stripIdx < 0 || !isMatchNegated(clauseL, stripIdx)) {
        addDirect(strippedCjk);
      }
    }

    // Extract embedded ASCII runs inside CJK-mixed tails (e.g. `用gemini写` -> `gemini`, `很ok` -> `ok`) when not negated
    if (/[^\x00-\x7f]/.test(lastSeg)) {
      const asciiRe = /[a-z0-9_]{2,}/g;
      let am;
      while ((am = asciiRe.exec(lastSeg)) !== null) {
        if (!EN_STOP.has(am[0]) && !isMatchNegated(lastSeg, am.index)) addDirect(am[0]);
      }
    }
  }

  // CJK trailing suffix terms (cursor-adjacent 2-3 chars) & interior window n-grams (last 7 chars) — all pre-negation checked!
  const cjkEndTerms = new Set();
  const cjkInteriorTerms = new Set();
  if (!exclusiveMatched && /[\u4e00-\u9fa5]/.test(strippedCjk)) {
    const winStart = Math.max(0, strippedCjk.length - 7);
    const cjkWin = strippedCjk.slice(winStart);
    const len = cjkWin.length;
    if (len >= 3) {
      const end3 = cjkWin.slice(-3);
      const absIdx = winStart + len - 3;
      if (
        /^[\u4e00-\u9fa5]{3}$/.test(end3) &&
        !isBlockedKeyiTerm(end3) &&
        !directPhrases.has(end3) &&
        !isMatchNegated(strippedCjk, absIdx)
      ) {
        cjkEndTerms.add(end3);
      }
    }
    if (len >= 2) {
      const end2 = cjkWin.slice(-2);
      const absIdx = winStart + len - 2;
      if (
        /^[\u4e00-\u9fa5]{2}$/.test(end2) &&
        !CJK_STOP.has(end2) &&
        !isBlockedKeyiTerm(end2) &&
        !directPhrases.has(end2) &&
        !isMatchNegated(strippedCjk, absIdx)
      ) {
        cjkEndTerms.add(end2);
      }
    }
    for (let i = 0; i <= len - 3; i++) {
      const tg = cjkWin.slice(i, i + 3);
      if (
        /^[\u4e00-\u9fa5]{3}$/.test(tg) &&
        !isBlockedKeyiTerm(tg) &&
        !directPhrases.has(tg) &&
        !cjkEndTerms.has(tg) &&
        !isMatchNegated(strippedCjk, winStart + i)
      ) {
        cjkInteriorTerms.add(tg);
      }
    }
    for (let i = 0; i <= len - 2; i++) {
      const bg = cjkWin.slice(i, i + 2);
      if (
        /^[\u4e00-\u9fa5]{2}$/.test(bg) &&
        !CJK_STOP.has(bg) &&
        !isBlockedKeyiTerm(bg) &&
        !directPhrases.has(bg) &&
        !cjkEndTerms.has(bg) &&
        !isMatchNegated(strippedCjk, winStart + i)
      ) {
        cjkInteriorTerms.add(bg);
      }
    }
  }

  // Detect generic 2-char Chinese `AA` reduplication candidate (zero hardcoded animal dictionary; fallback-only if full word misses!)
  let aaFallbackChar = '';
  if (!exclusiveMatched && synonymTerms.size === 0 && strippedCjk.length >= 2 && strippedCjk.length <= 6) {
    const tail2 = strippedCjk.slice(-2);
    const tail2Start = strippedCjk.length - 2;
    if (
      /^([\u4e00-\u9fa5])\1$/.test(tail2) &&
      !AA_STOP.has(tail2) &&
      !isMatchNegated(strippedCjk, tail2Start)
    ) {
      aaFallbackChar = tail2[0];
    }
  }

  const directArr = Array.from(directPhrases);
  const endArr = Array.from(cjkEndTerms);
  const interiorArr = Array.from(cjkInteriorTerms);
  const synArr = Array.from(synonymTerms);
  if (
    directArr.length === 0 &&
    endArr.length === 0 &&
    interiorArr.length === 0 &&
    synArr.length === 0 &&
    !aaFallbackChar
  ) {
    return null;
  }

  const scored = [];
  const minThreshold = 24;
  for (let i = 0; i < stickers.length; i++) {
    const s = stickers[i];
    if (s.pendingTag) continue;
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
        if (18 > directCat) directCat = 18;
      }
    }
    const directHit = directName > 0 || directKw > 0 || directLore > 0;

    // Cursor-adjacent CJK suffix hits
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

    // Synonym & custom-alias hits
    let synScore = 0;
    for (let t = 0; t < synArr.length; t++) {
      const term = synArr[t];
      if (directPhrases.has(term) && directHit) continue;
      if (containsTerm(nameL, term)) synScore += 28;
      if (containsTerm(kwL, term)) synScore += 24;
      if (loreL && containsTerm(loreL, term)) synScore += 24;
      if (containsTerm(catL, term) && !(directCat > 0 && directPhrases.has(term))) synScore += 12;
    }
    if (synScore > 120) synScore = 120;

    const matchScore = directName + directKw + directLore + directCat + endName + endKw + endLore + interiorScore + synScore;
    if (matchScore >= minThreshold) {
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
      const boost = s._boost ?? ((s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0));
      const catKey = s.category || '日常反应';
      const bucket = loreL ? 'L:' + catKey + ':' + loreL.slice(0, 8) : 'C:' + catKey;
      scored.push({ score: matchScore + boost, matchScore, sticker: s, directHit, hitBranches, bucket });
    }
  }

  // Generic 2-char Chinese `AA` reduplication single-char `name` fallback ONLY when the full word matched zero stickers
  if (scored.length === 0 && aaFallbackChar) {
    for (let i = 0; i < stickers.length; i++) {
      const s = stickers[i];
      if (s.pendingTag) continue;
      const nameL = s._nameL ?? (s.name || '').toLowerCase();
      const idx = nameL.indexOf(aaFallbackChar);
      if (idx < 0) continue;
      // Prefer subject occurrences near start of sticker name (e.g. "黄鸭黑线无语" over trailing "...冲鸭")
      const matchScore = idx <= 2 ? 36 : 26;
      const boost = s._boost ?? ((s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0));
      const loreL = s._loreL ?? (s.lore || '').toLowerCase();
      const catKey = s.category || '日常反应';
      const bucket = loreL ? 'L:' + catKey + ':' + loreL.slice(0, 8) : 'C:' + catKey;
      scored.push({ score: matchScore + boost, matchScore, sticker: s, directHit: false, hitBranches: null, bucket });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length === 0) return null;

  // Diversified selection:
  // A) Multi-branch customAlias / polysemous rules -> balanced round-robin across branches
  // B) General queries -> category + lore-source diversity so 5 pinned same-category stickers never monopolize all slots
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
  } else if (scored.length > 2 && limit > 2) {
    const selected = [scored[0].sticker];
    const selectedSet = new Set([scored[0].sticker]);
    const seenBuckets = new Set([scored[0].bucket]);
    const minDiverseMatch = Math.max(minThreshold, scored[0].matchScore * 0.5);

    for (let i = 1; i < scored.length && selected.length < limit; i++) {
      const entry = scored[i];
      if (entry.matchScore < minDiverseMatch) continue;
      if (seenBuckets.has(entry.bucket)) continue;
      selected.push(entry.sticker);
      selectedSet.add(entry.sticker);
      seenBuckets.add(entry.bucket);
    }

    for (let i = 1; i < scored.length && selected.length < limit; i++) {
      const entry = scored[i];
      if (!selectedSet.has(entry.sticker)) {
        selected.push(entry.sticker);
        selectedSet.add(entry.sticker);
      }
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

export function matchInlineSuggestions(rawText, stickers, { limit = 5, customAliases = null } = {}) {
  return matchInlineSuggestionsCore(rawText, stickers, COLLOQUIAL_SYNONYMS, limit, customAliases);
}
