import { categoryLabel, normalizeCategoryKey } from './i18n.mjs';

const INDEX_CACHE = new WeakMap();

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

function getSearchIndex(stickers) {
  let idx = INDEX_CACHE.get(stickers);
  if (idx && idx.len === stickers.length) return idx;

  const n = stickers.length;
  const rows = new Array(n);
  const bigramPostings = new Map();
  const categories = {};
  let pendingCount = 0;

  for (let i = 0; i < n; i++) {
    const s = stickers[i];
    const nameL = (s.name || '').toLowerCase();
    const catKey = s.category || '日常反应';
    const catEn = categoryLabel(catKey, 'en').toLowerCase();
    const catL = `${catKey.toLowerCase()}${catEn && catEn !== catKey.toLowerCase() ? ` ${catEn}` : ''}`;
    const kwL = (s.keywords || '').toLowerCase();
    const combined = `${nameL} ${catL} ${kwL}`;
    const isPending = Boolean(s.pendingTag);
    if (isPending) pendingCount++;
    else categories[s.category] = (categories[s.category] || 0) + 1;

    rows[i] = {
      idx: i,
      sticker: s,
      nameL,
      catL,
      kwL,
      combined,
      isPending,
      boost: (s.annotated ? 15 : 0) + (s.pinned ? 12 : 0) + Math.min(8, s.useCount || 0),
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
  }

  // Pre-sorted default order for empty-query calls
  const defaultOrder = rows
    .filter((r) => !r.isPending)
    .sort((a, b) => {
      if (Boolean(b.sticker.pinned) !== Boolean(a.sticker.pinned)) return b.sticker.pinned ? 1 : -1;
      if (Boolean(b.sticker.annotated) !== Boolean(a.sticker.annotated)) return b.sticker.annotated ? 1 : -1;
      return (b.sticker.useCount || 0) - (a.sticker.useCount || 0);
    });

  idx = { len: n, rows, bigramPostings, categories, pendingCount, defaultOrder };
  INDEX_CACHE.set(stickers, idx);
  return idx;
}

function compactSticker(s, formatReply = null) {
  const out = {
    id: s.id,
    name: s.name,
    category: s.category,
    keywords: s.keywords,
    animated: Boolean(s.animated),
  };
  if (s.annotated) out.annotated = true;
  if (s.pinned) out.pinned = true;
  if (s.pendingTag) out.pendingTag = true;
  if (formatReply) out.reply = formatReply(s);
  return out;
}

export function searchStickers(
  stickers,
  { query = '', category = '', limit = 15, includePending = false, formatReply = null } = {},
) {
  const cap = Math.max(1, Math.min(30, Number(limit) || 15));
  const index = getSearchIndex(stickers);
  const rawCat = String(category || '').trim();
  const catFilter = rawCat ? normalizeCategoryKey(rawCat).toLowerCase() : '';
  const rawCatL = rawCat.toLowerCase();
  const matchesCat = (r) => !catFilter || r.catL.includes(catFilter) || r.catL.includes(rawCatL);
  const q = String(query || '').trim().toLowerCase();

  if (!q) {
    let pool = includePending ? index.rows : index.defaultOrder;
    if (catFilter) {
      pool = pool.filter(matchesCat);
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

  const terms = q
    .split(/[\s,，、/+|:：]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const qBigrams = extractBigrams(q);

  // Use inverted bigram index when every term is >= 2 chars for sub-0.05ms candidate narrowing!
  let candidateIndices = null;
  if (qBigrams.length > 0 && terms.every((t) => t.length >= 2)) {
    const seen = new Set();
    for (let i = 0; i < qBigrams.length; i++) {
      const list = index.bigramPostings.get(qBigrams[i]);
      if (!list) continue;
      for (let j = 0; j < list.length; j++) {
        seen.add(list[j]);
      }
    }
    candidateIndices = seen;
  }

  const scored = [];
  const evaluateRow = (r) => {
    if (!includePending && r.isPending) return;
    if (catFilter && !matchesCat(r)) return;

    let score = 0;
    if (q === r.nameL) score += 140;
    else if (r.nameL.includes(q)) score += 55;
    if (r.catL.includes(q)) score += 22;
    if (r.kwL.includes(q)) score += 30;

    for (let t = 0; t < terms.length; t++) {
      const term = terms[t];
      if (term === r.nameL) score += 70;
      else if (r.nameL.includes(term)) score += 20;
      if (r.catL.includes(term)) score += 12;
      if (r.kwL.includes(term)) score += 12;
    }

    if (score === 0 && qBigrams.length > 0) {
      let overlap = 0;
      for (let b = 0; b < qBigrams.length; b++) {
        if (r.combined.includes(qBigrams[b])) overlap++;
      }
      if (overlap > 0) score += overlap * 6;
    }

    if (score > 0) {
      scored.push({ score: score + r.boost, idx: r.idx, sticker: r.sticker });
    }
  };

  if (candidateIndices) {
    for (const idx of candidateIndices) {
      evaluateRow(index.rows[idx]);
    }
  } else {
    for (let i = 0; i < index.rows.length; i++) {
      evaluateRow(index.rows[i]);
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
