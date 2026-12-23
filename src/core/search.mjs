import { categoryLabel, normalizeCategoryKey } from './i18n.mjs';
import { computeStickerFatigue, isEligibleForAi, normalizeAiPolicy, normalizeCooldownLevel } from './usage.mjs';

const INDEX_CACHE = new WeakMap();
const PURE_ASCII_RE = /^[a-z0-9]+$/;
const NON_ASCII_RE = /[^\x00-\x7f]/;
const EDGE_PUNCT_CLASS = '(?:[^a-z0-9\\u0080-\\uffff]|[\\u2010-\\u2027\\u2030-\\u205e\\u3000-\\u303f\\uff01-\\uff0f\\uff1a-\\uff20\\uff3b-\\uff40\\uff5b-\\uff65])';
const EDGE_PUNCT_RE = new RegExp(`^${EDGE_PUNCT_CLASS}+|${EDGE_PUNCT_CLASS}+$`, 'g');

function isAsciiAlnumCode(code) {
  return (code >= 48 && code <= 57) || (code >= 97 && code <= 122);
}

/**
 * Matches `term` inside lowercase `text` with ASCII word-boundary protection:
 * - Short pure-ASCII terms (len <= 3, e.g. `ai`, `ok`, `no`, `gg`) require full word boundaries
 *   so `ai` never false-matches `daily`/`wait` and `ok` never matches `look`/`joke`.
 * - Longer pure-ASCII terms (len >= 4, e.g. `laugh`, `shock`) require word-start boundary
 *   so prefix forms (`laughing`, `shocked`) match while mid-word substrings are ignored.
 * - CJK / mixed terms use standard substring matching.
 */
function fieldContainsPrepared(text, term, isPureAscii, requireRightBoundary) {
  if (!text || !term) return false;
  if (!isPureAscii) return text.includes(term);
  const len = term.length;
  let from = 0;
  while (from <= text.length - len) {
    const idx = text.indexOf(term, from);
    if (idx < 0) return false;
    const beforeOk = idx === 0 || !isAsciiAlnumCode(text.charCodeAt(idx - 1));
    const afterOk = !requireRightBoundary || idx + len >= text.length || !isAsciiAlnumCode(text.charCodeAt(idx + len));
    if (beforeOk && afterOk) return true;
    from = idx + 1;
  }
  return false;
}

export function fieldContains(text, term) {
  if (!text || !term) return false;
  const isPureAscii = PURE_ASCII_RE.test(term);
  return fieldContainsPrepared(text, term, isPureAscii, isPureAscii && term.length <= 3);
}

function extractBigrams(str) {
  const clean = str.replace(/\s+/g, '');
  const out = [];
  if (clean.length < 2) return out;
  const seen = new Set();
  for (let i = 0; i < clean.length - 1; i++) {
    const bg = clean.slice(i, i + 2);
    if (!seen.has(bg)) {
      seen.add(bg);
      out.push(bg);
    }
  }
  return out;
}

function extractAsciiWords(str) {
  const out = [];
  const seen = new Set();
  let start = -1;
  for (let i = 0; i <= str.length; i++) {
    const isAlnum = i < str.length && isAsciiAlnumCode(str.charCodeAt(i));
    if (isAlnum) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = str.slice(start, i);
      if (!seen.has(w)) {
        seen.add(w);
        out.push(w);
      }
      start = -1;
    }
  }
  return out;
}

function splitTokens(str) {
  return String(str || '')
    .toLowerCase()
    .split(/[\s,，、/+|:：]+/)
    .map((t) => t.trim().replace(EDGE_PUNCT_RE, ''))
    .filter(Boolean);
}

function getSearchIndex(stickers) {
  let idx = INDEX_CACHE.get(stickers);
  if (idx && idx.len === stickers.length) return idx;

  const n = stickers.length;
  const rows = new Array(n);
  const bigramPostings = new Map();
  const asciiWordPostings = new Map();
  const termDf = new Map();
  const categories = Object.create(null);
  let pendingCount = 0;
  let taggedCount = 0;
  let eligibleCount = 0;

  for (let i = 0; i < n; i++) {
    const s = stickers[i];
    const nameL = (s.name || '').toLowerCase();
    const catKey = s.category || '日常反应';
    const catEn = categoryLabel(catKey, 'en').toLowerCase();
    const catL = `${catKey.toLowerCase()}${catEn && catEn !== catKey.toLowerCase() ? ` ${catEn}` : ''}`;
    const kwL = (s.keywords || '').toLowerCase();
    const loreL = (s.lore || '').toLowerCase();
    const combined = loreL ? `${nameL} ${catL} ${kwL} ${loreL}` : `${nameL} ${catL} ${kwL}`;
    const isPending = Boolean(s.pendingTag);
    const policy = normalizeAiPolicy(s.aiPolicy);
    if (isEligibleForAi(s)) eligibleCount++;
    if (isPending) {
      pendingCount++;
    } else {
      taggedCount++;
      const safeCat =
        !s.category || s.category === '__proto__' || s.category === 'constructor' || s.category === 'prototype'
          ? '日常反应'
          : s.category;
      categories[safeCat] = (categories[safeCat] || 0) + 1;
      const docTerms = new Set(splitTokens(loreL ? `${kwL} ${loreL}` : kwL));
      for (const dt of docTerms) termDf.set(dt, (termDf.get(dt) || 0) + 1);
    }

    rows[i] = {
      idx: i,
      sticker: s,
      nameL,
      catL,
      kwL,
      loreL,
      combined,
      isPending,
      boost: (s.annotated ? 15 : 0) + (s.pinned && policy !== 'dampen' ? 12 : 0) + Math.min(8, s.useCount || 0),
    };

    const bgs = extractBigrams(combined);
    for (let j = 0; j < bgs.length; j++) {
      const bg = bgs[j];
      let arr = bigramPostings.get(bg);
      if (!arr) {
        arr = [];
        bigramPostings.set(bg, arr);
      }
      arr.push(i);
    }

    const asciiWords = extractAsciiWords(combined);
    for (let j = 0; j < asciiWords.length; j++) {
      const w = asciiWords[j];
      let arr = asciiWordPostings.get(w);
      if (!arr) {
        arr = [];
        asciiWordPostings.set(w, arr);
      }
      arr.push(i);
    }
  }

  // Pre-sorted default order for empty-query calls
  const defaultOrder = rows
    .filter((r) => !r.isPending)
    .sort((a, b) => {
      if (Boolean(b.sticker.pinned) !== Boolean(a.sticker.pinned)) return b.sticker.pinned ? 1 : -1;
      if (Boolean(b.sticker.annotated) !== Boolean(a.sticker.annotated)) return b.sticker.annotated ? 1 : -1;
      return (b.sticker.useCount || 0) - (a.sticker.useCount || 0);
    });

  idx = { len: n, taggedCount, eligibleCount, termDf, rows, bigramPostings, asciiWordPostings, categories, pendingCount, defaultOrder };
  INDEX_CACHE.set(stickers, idx);
  return idx;
}

/**
 * L1 Soft-IDF template-word attenuation:
 * Down-weights overly generic keywords (>35% corpus frequency) so distinctive terms rank first.
 */
function keywordIdfFactor(index, term) {
  if (index.taggedCount < 8) return 1;
  const df = index.termDf.get(term) || 0;
  if (df === 0) return 1;
  const ratio = df / index.taggedCount;
  if (ratio > 0.35) return Math.max(0.3, 1 - (ratio - 0.35) * 1.4);
  if (ratio <= 0.15) return 1.15;
  return 1;
}

function compactSticker(s, formatReply = null) {
  const out = {
    id: s.id,
    name: s.name,
    category: s.category,
    keywords: s.keywords,
    animated: Boolean(s.animated),
  };
  if (s.lore) out.lore = s.lore;
  if (s.annotated) out.annotated = true;
  if (s.pinned) out.pinned = true;
  if (s.pendingTag) out.pendingTag = true;
  const policy = normalizeAiPolicy(s.aiPolicy);
  if (policy !== 'normal') out.aiPolicy = policy;
  if (formatReply) out.reply = formatReply(s);
  return out;
}

export function searchStickers(
  stickers,
  {
    query = '',
    category = '',
    limit = 15,
    includePending = false,
    formatReply = null,
    recentIds = null,
    usageState = null,
    excludeIds = null,
    excludeManualOnly = false,
    convId = '',
    prefs = null,
    nowMs = Date.now(),
  } = {},
) {
  const cap = Math.max(1, Math.min(30, Number(limit) || 15));
  const index = getSearchIndex(stickers);
  const rawCat = String(category || '').trim();
  const catFilter = rawCat ? normalizeCategoryKey(rawCat).toLowerCase() : '';
  const rawCatL = rawCat.toLowerCase();
  const matchesCat = (r) => !catFilter || r.catL.includes(catFilter) || r.catL.includes(rawCatL);
  const q = String(query || '').trim().toLowerCase();
  const recentSet =
    recentIds instanceof Set
      ? recentIds
      : Array.isArray(recentIds) && recentIds.length > 0
        ? new Set(recentIds)
        : null;
  const excludeSet =
    excludeIds instanceof Set
      ? excludeIds
      : Array.isArray(excludeIds) && excludeIds.length > 0
        ? new Set(excludeIds)
        : null;
  const hasUsage = Boolean(usageState && typeof usageState === 'object' && !Array.isArray(usageState));
  const poolSize = Math.max(1, index.eligibleCount);
  const cooldownLevel = hasUsage ? normalizeCooldownLevel(prefs?.aiCooldownLevel) : 'balanced';
  const convSentList =
    hasUsage && convId && usageState.sessions && Object.hasOwn(usageState.sessions, convId)
      ? usageState.sessions[convId]?.aiSentInConv
      : null;
  const convSentSet = Array.isArray(convSentList) && convSentList.length > 0 ? new Set(convSentList) : null;

  const isExcludedRow = (r) => {
    if (excludeManualOnly && normalizeAiPolicy(r.sticker.aiPolicy) === 'manual_only') return true;
    if (excludeSet && excludeSet.has(r.sticker.id)) return true;
    return false;
  };

  const applyUsageWeight = (r, baseScore) => {
    const fatigue = computeStickerFatigue(r.sticker.id, usageState, {
      poolSize,
      cooldownLevel,
      convSentSet,
      nowMs,
    });
    let mult = Math.exp(-0.40 * fatigue);
    const policy = normalizeAiPolicy(r.sticker.aiPolicy);
    if (policy === 'boost') mult *= 1.12;
    else if (policy === 'dampen') mult *= 0.65;
    return baseScore * mult;
  };

  if (!q) {
    let pool = includePending ? index.rows : index.defaultOrder;
    if (catFilter || excludeManualOnly || excludeSet) {
      pool = pool.filter((r) => (!catFilter || matchesCat(r)) && !isExcludedRow(r));
    }
    if (hasUsage) {
      pool = [...pool].sort((a, b) => {
        const sa = applyUsageWeight(a, 100 + a.boost);
        const sb = applyUsageWeight(b, 100 + b.boost);
        return sb !== sa ? sb - sa : a.idx - b.idx;
      });
    }
    const top = pool.slice(0, cap).map((r) => compactSticker(r.sticker, formatReply));
    return {
      total: pool.length,
      pending_tag: index.pendingCount,
      returned: top.length,
      categories: { ...index.categories },
      stickers: top,
    };
  }

  const rawTerms = splitTokens(q);
  const terms = [...rawTerms];
  // Expand optional user-defined local prefs.customAliases so pick_sticker/search_stickers match inline suggest & Hook
  const customAliases = prefs?.customAliases;
  if (customAliases && typeof customAliases === 'object' && !Array.isArray(customAliases)) {
    const aliasSeen = new Set(terms);
    for (const [rawKey, rawVal] of Object.entries(customAliases).slice(0, 64)) {
      if (!rawKey || !Array.isArray(rawVal) || rawVal.length === 0) continue;
      const triggers = String(rawKey).split('|').map((t) => t.trim().toLowerCase()).filter(Boolean);
      let hit = false;
      for (const trig of triggers) {
        if (/^[\x00-\x7f]+$/.test(trig)) {
          const esc = trig.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if (new RegExp(`(?<![a-z0-9_-])${esc}(?![a-z0-9_-])`, 'i').test(q)) {
            hit = true;
            break;
          }
        } else if (q.includes(trig)) {
          hit = true;
          break;
        }
      }
      if (!hit) continue;
      const appendTerm = (v) => {
        const clean = String(v || '').trim().toLowerCase();
        if (!clean) return;
        const candidates = [clean, ...splitTokens(clean)];
        for (const tok of candidates) {
          if (tok && !aliasSeen.has(tok) && terms.length < rawTerms.length + 12) {
            aliasSeen.add(tok);
            terms.push(tok);
          }
        }
      };
      if (rawVal.some((v) => Array.isArray(v))) {
        const branches = rawVal.filter((b) => Array.isArray(b) && b.length > 0).slice(0, 8);
        const maxDepth = Math.max(0, ...branches.map((b) => b.length));
        for (let d = 0; d < maxDepth; d++) {
          for (const br of branches) {
            if (d < br.length) appendTerm(br[d]);
          }
        }
      } else {
        for (const t of rawVal.slice(0, 12)) appendTerm(t);
      }
    }
  }
  const normQ = terms.length === 1 ? terms[0] : q;
  const qIsPureAscii = PURE_ASCII_RE.test(normQ);
  const qRequireRight = qIsPureAscii && normQ.length <= 3;
  const qIdf = keywordIdfFactor(index, normQ);
  const preparedTerms = terms.map((term) => {
    const isPureAscii = PURE_ASCII_RE.test(term);
    return {
      term,
      isPureAscii,
      requireRight: isPureAscii && term.length <= 3,
      idf: keywordIdfFactor(index, term),
    };
  });
  const singleSameTerm = preparedTerms.length === 1 && preparedTerms[0].term === normQ;
  const isSingleShortAscii = singleSameTerm && qRequireRight;
  // Soft bigram fallback is restricted strictly to non-ASCII (CJK/mixed) terms
  // so ASCII words with punctuation (`ok!`, `ai?`, `here`) NEVER bypass word-boundary guards.
  const fuzzyTerms = preparedTerms.filter((pt) => NON_ASCII_RE.test(pt.term) && pt.term.length >= 2);
  const allowBigramFallback = fuzzyTerms.length > 0;

  // Stage 1: Narrow exact/boundary candidates via rarest posting list per term (O(min_df) instead of O(union_df))
  let exactCandidates = null; // Array | Set | null (null = scan all rows)
  if (isSingleShortAscii) {
    exactCandidates = index.asciiWordPostings.get(normQ) || [];
  } else if (preparedTerms.length > 0 && preparedTerms.every((pt) => pt.term.length >= 2)) {
    const lists = [];
    for (let t = 0; t < preparedTerms.length; t++) {
      const pt = preparedTerms[t];
      if (pt.requireRight) {
        const list = index.asciiWordPostings.get(pt.term);
        if (list && list.length > 0) lists.push(list);
        continue;
      }
      const tBigrams = extractBigrams(pt.term);
      let rarest = null;
      for (let b = 0; b < tBigrams.length; b++) {
        const list = index.bigramPostings.get(tBigrams[b]);
        if (!list || list.length === 0) {
          rarest = null;
          break;
        }
        if (!rarest || list.length < rarest.length) rarest = list;
      }
      if (rarest) lists.push(rarest);
    }
    if (lists.length === 0) {
      exactCandidates = [];
    } else if (lists.length === 1) {
      exactCandidates = lists[0];
    } else {
      const merged = new Set();
      for (let i = 0; i < lists.length; i++) {
        const list = lists[i];
        for (let j = 0; j < list.length; j++) merged.add(list[j]);
      }
      exactCandidates = merged;
    }
  }

  const scored = [];
  const pushScored = (r, score) => {
    let total = score + r.boost;
    if (hasUsage) {
      total = applyUsageWeight(r, total);
    } else if (recentSet) {
      if (recentSet.has(r.sticker.id)) total *= 0.45;
      else if ((r.sticker.useCount || 0) === 0) total *= 1.08;
    }
    scored.push({ score: total, idx: r.idx, sticker: r.sticker });
  };

  const evaluateExactRow = (r) => {
    if (!includePending && r.isPending) return;
    if (catFilter && !matchesCat(r)) return;
    if (isExcludedRow(r)) return;

    let score = 0;
    if (singleSameTerm) {
      if (normQ === r.nameL) score += 210;
      else if (fieldContainsPrepared(r.nameL, normQ, qIsPureAscii, qRequireRight)) score += 75;
      if (fieldContainsPrepared(r.catL, normQ, qIsPureAscii, qRequireRight)) score += 34;
      if (fieldContainsPrepared(r.kwL, normQ, qIsPureAscii, qRequireRight)) score += 42 * qIdf;
      if (r.loreL && fieldContainsPrepared(r.loreL, normQ, qIsPureAscii, qRequireRight)) score += 36 * qIdf;
    } else {
      if (normQ === r.nameL) score += 140;
      else if (fieldContainsPrepared(r.nameL, normQ, qIsPureAscii, qRequireRight)) score += 55;
      if (fieldContainsPrepared(r.catL, normQ, qIsPureAscii, qRequireRight)) score += 22;
      if (fieldContainsPrepared(r.kwL, normQ, qIsPureAscii, qRequireRight)) score += 30 * qIdf;
      if (r.loreL && fieldContainsPrepared(r.loreL, normQ, qIsPureAscii, qRequireRight)) score += 24 * qIdf;

      for (let t = 0; t < preparedTerms.length; t++) {
        const pt = preparedTerms[t];
        if (pt.term === r.nameL) score += 70;
        else if (fieldContainsPrepared(r.nameL, pt.term, pt.isPureAscii, pt.requireRight)) score += 20;
        if (fieldContainsPrepared(r.catL, pt.term, pt.isPureAscii, pt.requireRight)) score += 12;
        if (fieldContainsPrepared(r.kwL, pt.term, pt.isPureAscii, pt.requireRight)) score += 12 * pt.idf;
        if (r.loreL && fieldContainsPrepared(r.loreL, pt.term, pt.isPureAscii, pt.requireRight)) score += 14 * pt.idf;
      }
    }

    if (score > 0) pushScored(r, score);
  };

  if (exactCandidates === null) {
    for (let i = 0; i < index.rows.length; i++) evaluateExactRow(index.rows[i]);
  } else if (Array.isArray(exactCandidates)) {
    for (let i = 0; i < exactCandidates.length; i++) evaluateExactRow(index.rows[exactCandidates[i]]);
  } else {
    for (const idx of exactCandidates) evaluateExactRow(index.rows[idx]);
  }

  // Stage 2: Lazy bigram soft fallback strictly on non-ASCII (CJK/mixed) terms only
  if (scored.length === 0 && allowBigramFallback) {
    const fallbackBigrams = [];
    const seenBg = new Set();
    for (let t = 0; t < fuzzyTerms.length; t++) {
      const bgs = extractBigrams(fuzzyTerms[t].term).filter((bg) => NON_ASCII_RE.test(bg));
      for (let b = 0; b < bgs.length; b++) {
        if (!seenBg.has(bgs[b])) {
          seenBg.add(bgs[b]);
          fallbackBigrams.push(bgs[b]);
        }
      }
    }
    if (fallbackBigrams.length > 0) {
      const overlapCounts = new Map();
      for (let b = 0; b < fallbackBigrams.length; b++) {
        const list = index.bigramPostings.get(fallbackBigrams[b]);
        if (!list) continue;
        for (let j = 0; j < list.length; j++) {
          const rowIdx = list[j];
          overlapCounts.set(rowIdx, (overlapCounts.get(rowIdx) || 0) + 1);
        }
      }
      for (const [rowIdx, overlap] of overlapCounts) {
        const r = index.rows[rowIdx];
        if (!includePending && r.isPending) continue;
        if (catFilter && !matchesCat(r)) continue;
        if (isExcludedRow(r)) continue;
        pushScored(r, overlap * 6);
      }
    }
  }

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx));
  const top = scored.slice(0, cap).map((entry) => compactSticker(entry.sticker, formatReply));
  return {
    total_matched: scored.length,
    returned: top.length,
    stickers: top,
  };
}
