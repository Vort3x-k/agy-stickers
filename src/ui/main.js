import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps/app-with-deps';
import {
  LOCALE_PH,
  LOCALE_TEXT,
  LOCALE_TITLE,
  MOOD_COLORS,
  SVG_CHECK,
  SVG_PEN,
  SVG_SCISSORS,
  SVG_STAR_FILLED,
  SVG_STAR_OUTLINE,
} from './strings.js';
import {
  $,
  STUDIO_VERSION,
  activeLang,
  catDisplayName,
  copyTextFallback,
  el,
  own,
  setDrawerOpen,
  showToast,
  spawnConfetti,
  state,
  t,
} from './state.js';
import { createMediaLoader } from './media-loader.js';
import { createByokDrawer } from './byok-drawer.js';
import { createSplitModal } from './split-modal.js';
import { MEDIA_EXT_RE, createDropUploader, resolveDroppedFiles, snapshotDropSources } from './drop-upload.js';

const app = new App({ name: 'AGY Stickers Studio', version: STUDIO_VERSION }, {});
let diceSeq = 0;
let diceTimer = null;
let ctxDeleteTimer = null;
const deletingIds = new Set();
const manualVisitedIds = new Set();
let drawerBusy = false;
let bulkDeleteBusy = false;
let libraryMutationBusy = false;
let prefSeq = 0;
const pendingPrefKeys = new Map();
let prefWriteChain = Promise.resolve();
let suppressCtxScrollCloseUntil = 0;
let suppressNextClickUntil = 0;
let ctxAnchorCoords = { x: 8, y: 8 };
let ctxBulkAnchorId = null;
let ctxBulkLastCount = 0;

async function callTool(name, args = {}, opts) {
  const res = await app.callServerTool({ name, arguments: args }, opts);
  if (res?.isError) throw new Error(res.content?.[0]?.text || 'Failed');
  return res?.structuredContent;
}

const mediaLoader = createMediaLoader(callTool);

function closeMenus() {
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
  closeContextCard();
}

let refreshInFlight = null;
let refreshQueued = false;
let queuedRefreshWaiters = [];
let lastSyncSig = '';
let pendingSyncTimer = null;

function schedulePendingLiveSync() {
  clearTimeout(pendingSyncTimer);
  pendingSyncTimer = null;
  if (!(state.stats.pendingTag > 0)) return;
  pendingSyncTimer = setTimeout(async () => {
    if (!document.hidden && !state.apiRunning && $('drawer').classList.contains('hidden') && !splitModal.isOpen()) {
      try { await refreshLibrary({ silent: true }); } catch {}
    }
    if (state.stats.pendingTag > 0) schedulePendingLiveSync();
  }, 3500);
}

async function executeRefreshOnce({ silent = false } = {}) {
  const sc = await callTool('ui_list');
  if (!sc) return false;
  const nextSig = `${sc.updatedAt || ''}|${(sc.stickers || []).length}|${sc.stats?.pendingTag || 0}|${sc.stats?.annotated || 0}|${sc.stats?.starterCount || 0}|${sc.prefs?.lang || ''}|${sc.prefs?.surface || ''}|${sc.prefs?.density || ''}|${sc.prefs?.bubbleSize || ''}|${sc.prefs?.sortBy || ''}|${sc.prefs?.aiCooldownLevel || ''}|${sc.usageSummary?.coolingCount || 0}|${sc.usageSummary?.mutedCount || 0}|${sc.usageSummary?.globalTau || 0}|${sc.usageSummary?.coolingSig || ''}|${sc.indexError || ''}`;
  if (silent && nextSig === lastSyncSig) return false;
  lastSyncSig = nextSig;
  state.stickers = sc.stickers || [];
  state.stats = sc.stats || state.stats;
  if (sc.usageSummary) state.usageSummary = { ...state.usageSummary, ...sc.usageSummary };
  state.categories = sc.categories || [];
  if (sc.systemLang) state.systemLang = sc.systemLang;
  if (Array.isArray(sc.categoryMap)) {
    for (const c of sc.categoryMap) if (c?.key && c?.en) state.categoryLabels[c.key] = c.en;
  }
  if (sc.byokEnv) state.byokEnv = { ...state.byokEnv, ...sc.byokEnv };
  if (sc.prefs) {
    const mergedPrefs = { ...state.prefs, ...sc.prefs };
    for (const k of pendingPrefKeys.keys()) {
      if (own(state.prefs, k) !== undefined) mergedPrefs[k] = state.prefs[k];
    }
    state.prefs = mergedPrefs;
    applyPrefsToDom();
  }
  if (
    state.stats.total === 0 ||
    (state.tab === 'pending' && !(state.stats.pendingTag > 0)) ||
    (state.tab === 'gif' && !(state.stats.animated > 0)) ||
    (state.tab === 'pinned' && !(state.stats.pinned > 0)) ||
    (state.tab === 'annotated' && !(state.stats.annotated > 0))
  ) {
    state.tab = 'all';
  }
  renderAll();
  if (sc.indexError && !silent) showToast(t().toastIndexWarning, 4500);
  schedulePendingLiveSync();
  return true;
}

function refreshLibrary({ silent = false } = {}) {
  if (refreshInFlight) {
    if (silent) return refreshInFlight.catch(() => false);
    refreshQueued = true;
    return new Promise((resolve, reject) => {
      queuedRefreshWaiters.push({ resolve, reject });
    });
  }

  const runLoop = async (firstSilent) => {
    let curSilent = firstSilent;
    let curWaiters = [];
    let firstResult = false;
    let firstError = null;
    let isFirst = true;

    try {
      while (true) {
        let res = false;
        let err = null;
        try {
          res = await executeRefreshOnce({ silent: curSilent });
        } catch (e) {
          err = e;
        }
        if (isFirst) {
          firstResult = res;
          firstError = err;
          isFirst = false;
        } else {
          for (const w of curWaiters) {
            if (err) w.reject(err);
            else w.resolve(res);
          }
        }
        if (refreshQueued) {
          refreshQueued = false;
          curSilent = false;
          curWaiters = queuedRefreshWaiters;
          queuedRefreshWaiters = [];
          continue;
        }
        break;
      }
    } finally {
      refreshInFlight = null;
      if (queuedRefreshWaiters.length > 0) {
        const leftover = queuedRefreshWaiters;
        queuedRefreshWaiters = [];
        for (const w of leftover) w.resolve(false);
      }
    }
    if (firstError) throw firstError;
    return firstResult;
  };

  refreshInFlight = runLoop(silent);
  return refreshInFlight;
}

const byokDrawer = createByokDrawer({ callTool, refreshLibrary, closeMenus });
let dropUploader = null;
const splitModal = createSplitModal({
  callTool,
  refreshLibrary,
  uploadSingleOriginal: (file, dataUrl) => dropUploader.uploadSingleOriginal(file, dataUrl),
});
dropUploader = createDropUploader({
  callTool,
  refreshLibrary,
  onSheetsDetected: (items) => splitModal.openUploadQueue(items),
});

function clearAutoTagCopyState() {
  clearTimeout(state.autoTagPulseTimer);
  state.autoTagPulseTimer = null;
  const autoBtn = $('btnAutoTag');
  if (autoBtn) autoBtn.classList.remove('is-copied');
  const guide = $('autoTagGuide');
  if (guide) guide.classList.add('hidden');
}

function syncTagModeUi() {
  const L = t();
  const pending = state.stats.pendingTag || 0;
  const isPrec = state.tagMode === 'precision';
  const banner = $('tagBanner');
  if (banner) banner.dataset.mode = isPrec ? 'precision' : 'fast';
  const grp = $('tagModeGroup');
  if (grp) {
    for (const b of grp.querySelectorAll('.tag-mode-btn')) {
      const active = b.dataset.tagMode === (isPrec ? 'precision' : 'fast');
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }
  const panel = $('tagPrecisionPanel');
  if (panel) panel.classList.toggle('hidden', !isPrec);
  const sub = $('tagBannerSub');
  if (sub) sub.textContent = isPrec ? L.tagBannerSubPrecision(pending) : L.tagBannerSubFast(pending);
  const autoBtn = $('btnAutoTag');
  if (autoBtn) {
    autoBtn.classList.toggle('is-precision', isPrec);
    if (!autoBtn.classList.contains('is-copied')) {
      autoBtn.textContent = isPrec ? L.btnAutoTagPrecision : L.btnAutoTagFast;
    }
  }
  const gTitle = $('autoTagGuideTitle');
  if (gTitle) gTitle.textContent = L.guideTitle(pending, state.tagMode);
  const gSub = $('autoTagGuideSub');
  if (gSub) gSub.textContent = isPrec ? L.guideSubPrecision : L.guideSubFast;
}

function applyStaticLocaleText() {
  const L = t();
  document.documentElement.lang = activeLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = L.brandTitle;

  for (const [id, key] of LOCALE_TEXT) $(id).textContent = L[key];
  for (const [id, key] of LOCALE_TITLE) $(id).title = L[key];
  for (const [id, key] of LOCALE_PH) $(id).placeholder = L[key];
  $('btnLangToggle').setAttribute('aria-label', L.langSwitchTitle);

  for (const b of $('surfacePicker').querySelectorAll('.menu-opt')) b.textContent = L.surfaces[b.dataset.surface] || b.dataset.surface;
  for (const b of $('densityPicker').querySelectorAll('.menu-opt')) b.textContent = L.densities[b.dataset.density] || b.dataset.density;
  for (const b of $('bubbleSizePicker').querySelectorAll('.menu-opt')) b.textContent = L.bubbleSizes[b.dataset.bubbleSize] || b.dataset.bubbleSize;
  for (const b of $('cooldownLevelPicker').querySelectorAll('.menu-opt')) b.textContent = L.cooldownLevels[b.dataset.cooldown] || b.dataset.cooldown;
  for (const b of $('aiPolicyGroup').querySelectorAll('.policy-btn')) b.textContent = L.aiPolicies[b.dataset.policy] || b.dataset.policy;
  const sortSel = $('sortSelect');
  if (sortSel) {
    sortSel.setAttribute('aria-label', L.sortLabel);
    sortSel.title = L.sortLabel;
    for (const opt of sortSel.options) {
      if (L.sortOptions?.[opt.value]) opt.textContent = L.sortOptions[opt.value];
    }
  }
  if (splitModal.isOpen()) splitModal.renderModal();
  if (state.ctxStickerId === '__bulk__') {
    if (state.selectedIds.size < 2) {
      closeContextCard();
    } else {
      renderBulkContextCardContent();
      clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
    }
  } else if (state.ctxStickerId) {
    const curCtx = state.stickers.find((x) => x.id === state.ctxStickerId);
    if (curCtx) {
      renderContextCardContent(curCtx);
      clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
    } else closeContextCard();
  }

  syncTagModeUi();
  $('btnApiRun').textContent = state.apiRunning
    ? L.btnApiRunning
    : state.apiTagMode === 'precision'
      ? L.btnApiRunPrecision
      : L.btnApiRun;
  if (state.editingId) syncDrawerCooldownDom(state.stickers.find((x) => x.id === state.editingId));
  byokDrawer.rebuildApiKeySourceOptions();
  byokDrawer.updateApiDrawerUi();
}

function applyPrefsToDom() {
  document.body.dataset.surface = state.prefs.surface || 'auto';
  document.body.dataset.density = state.prefs.density || 'cozy';
  const sortSel = $('sortSelect');
  if (sortSel) sortSel.value = state.prefs.sortBy || 'newest';
  for (const [groupId, attr, val] of [
    ['surfacePicker', 'surface', state.prefs.surface],
    ['densityPicker', 'density', state.prefs.density],
    ['bubbleSizePicker', 'bubbleSize', state.prefs.bubbleSize || 'medium'],
    ['cooldownLevelPicker', 'cooldown', state.prefs.aiCooldownLevel || 'balanced'],
  ]) {
    for (const b of $(groupId).querySelectorAll('button')) b.classList.toggle('active', b.dataset[attr] === val);
  }
  applyStaticLocaleText();
}

function persistPrefs(partial) {
  const entries = Object.entries(partial || {});
  if (entries.length === 0) return Promise.resolve();
  const myTokens = new Map();
  for (const [k, v] of entries) {
    const tok = ++prefSeq;
    pendingPrefKeys.set(k, tok);
    myTokens.set(k, tok);
    state.prefs = { ...state.prefs, [k]: v };
  }
  applyPrefsToDom();
  renderAll();

  prefWriteChain = prefWriteChain
    .catch(() => {})
    .then(async () => {
      try {
        const sc = await callTool('ui_save_prefs', partial);
        if (sc?.prefs) {
          const reconciled = { ...state.prefs };
          for (const [k, tok] of myTokens) {
            if (pendingPrefKeys.get(k) === tok) {
              pendingPrefKeys.delete(k);
              if (own(sc.prefs, k) !== undefined) reconciled[k] = sc.prefs[k];
            }
          }
          state.prefs = reconciled;
          applyPrefsToDom();
        } else {
          for (const [k, tok] of myTokens) if (pendingPrefKeys.get(k) === tok) pendingPrefKeys.delete(k);
        }
        if (partial.aiCooldownLevel) await refreshLibrary({ silent: true });
      } catch (err) {
        for (const [k, tok] of myTokens) if (pendingPrefKeys.get(k) === tok) pendingPrefKeys.delete(k);
        showToast(t().toastSaveFail(err?.message || 'save prefs failed'), 3000);
        try { await refreshLibrary({ silent: false }); } catch {}
      }
    });
  return prefWriteChain;
}

function filteredStickers() {
  const q = state.query.trim().toLowerCase();
  const sortBy = state.prefs.sortBy || 'newest';
  const indexMap = new Map();
  state.stickers.forEach((s, i) => indexMap.set(s.id, i));
  const cmpTimeDesc = (a, b) => {
    const ta = a.createdAt ? Date.parse(a.createdAt) || 0 : 0;
    const tb = b.createdAt ? Date.parse(b.createdAt) || 0 : 0;
    if (tb !== ta) return tb - ta;
    return (indexMap.get(b.id) || 0) - (indexMap.get(a.id) || 0);
  };
  return state.stickers
    .filter((s) => {
      if (state.tab === 'pinned' && !s.pinned) return false;
      if (state.tab === 'gif' && !s.animated) return false;
      if (state.tab === 'pending' && !s.pendingTag) return false;
      if (state.tab === 'annotated' && !s.annotated) return false;
      if (state.category && s.category !== state.category) return false;
      if (q) {
        const hay = `${s.name} ${s.category} ${own(state.categoryLabels, s.category) || ''} ${s.keywords} ${s.lore || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') return -cmpTimeDesc(a, b);
      if (sortBy === 'name') return String(a.name || '').localeCompare(String(b.name || ''), activeLang() === 'zh' ? 'zh-Hans-CN' : 'en');
      if (sortBy === 'pending') {
        if (Boolean(b.pendingTag) !== Boolean(a.pendingTag)) return b.pendingTag ? 1 : -1;
        return cmpTimeDesc(a, b);
      }
      if (sortBy === 'popular') {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        const uc = (b.useCount || 0) - (a.useCount || 0);
        return uc !== 0 ? uc : cmpTimeDesc(a, b);
      }
      // Default: 'newest' — freshly imported & split stickers ALWAYS surface at the top!
      return cmpTimeDesc(a, b);
    });
}

function formatMoodPct(cnt, total) {
  if (!(total > 0) || !(cnt > 0)) return '0%';
  if (cnt >= total) return '100%';
  const raw = (cnt / total) * 100;
  if (raw < 1) return '<1%';
  return `${Math.min(99, Math.round(raw))}%`;
}

function renderCategoryChips(L, st) {
  const catRow = $('catRow');
  catRow.innerHTML = '';

  const catEntries = st.categories || {};
  const catSum = Object.values(catEntries).reduce((sum, n) => sum + (Number(n) || 0), 0);
  const totalForMood = Math.max(Number(st.total) || 0, catSum);

  const orderedCats = Array.from(
    new Set([...state.categories, ...Object.keys(catEntries).filter(Boolean), ...(state.category ? [state.category] : [])]),
  );
  const rankIdx = new Map(orderedCats.map((c, i) => [c, i]));
  const visibleCats = orderedCats
    .map((cat) => ({ cat, cnt: Number(own(catEntries, cat)) || 0 }))
    .filter(({ cat, cnt }) => cnt > 0 || state.category === cat)
    .sort((a, b) => (b.cnt !== a.cnt ? b.cnt - a.cnt : (rankIdx.get(a.cat) || 0) - (rankIdx.get(b.cat) || 0)));

  const nonZeroCats = visibleCats.filter(({ cnt }) => cnt > 0);
  const topSummary = nonZeroCats
    .slice(0, 3)
    .map(({ cat, cnt }) => `${catDisplayName(cat)} ${formatMoodPct(cnt, totalForMood)}`)
    .join(activeLang() === 'zh' ? '、' : ', ');

  const allActive = state.category === '';
  const allBtn = el(
    'button',
    {
      type: 'button',
      className: `chip cat-chip-all${allActive ? ' active' : ''}${nonZeroCats.length > 0 ? ' has-stack' : ''}`,
      dataset: { cat: '' },
      'aria-pressed': String(allActive),
      title: L.allTagsTip(totalForMood, topSummary),
      onclick: () => {
        clearBulkConfirm();
        state.category = '';
        renderAll();
      },
    },
    el('span', { className: 'cat-label', textContent: L.allTags }),
  );
  if (totalForMood > 0 && nonZeroCats.length > 0) {
    const stackTrack = el('span', { className: 'cat-stack-track', 'aria-hidden': 'true' });
    for (const { cat, cnt } of nonZeroCats) {
      const seg = el('span', { className: 'cat-stack-seg' });
      seg.style.flex = String(cnt);
      seg.style.background = own(MOOD_COLORS, cat) || '#94a3b8';
      stackTrack.appendChild(seg);
    }
    allBtn.appendChild(stackTrack);
  }
  catRow.appendChild(allBtn);

  for (const { cat, cnt } of visibleCats) {
    const isActive = state.category === cat;
    const color = own(MOOD_COLORS, cat) || '#94a3b8';
    const barPct = totalForMood > 0 && cnt > 0 ? Math.min(100, Math.max(0, (cnt / totalForMood) * 100)) : 0;
    const pctText = formatMoodPct(cnt, totalForMood);
    const labelText = catDisplayName(cat);
    const tip = L.moodTip(labelText, cnt, pctText);
    const chipBtn = el(
      'button',
      {
        type: 'button',
        className: `chip cat-chip${isActive ? ' active' : ''}${cnt === 0 ? ' is-empty' : ''}`,
        dataset: { cat },
        'aria-pressed': String(isActive),
        'aria-label': tip,
        title: tip,
        onclick: () => {
          clearBulkConfirm();
          state.category = state.category === cat ? '' : cat;
          renderAll();
        },
      },
      el('span', { className: 'cat-dot', 'aria-hidden': 'true' }),
      el('span', { className: 'cat-label', textContent: labelText }),
      ' ',
      el('span', { className: 'cat-count', textContent: String(cnt) }),
      el('span', { className: 'cat-meter', 'aria-hidden': 'true' }, el('span', { className: 'cat-meter-fill' })),
    );
    chipBtn.style.setProperty('--cat-color', color);
    chipBtn.style.setProperty('--cat-pct', `${barPct.toFixed(2)}%`);
    catRow.appendChild(chipBtn);
  }
}

function renderPinnedShelf() {
  const shelf = $('pinnedShelf');
  const strip = $('pinnedStrip');
  const pinned = state.stickers.filter((s) => s.pinned);
  if (pinned.length === 0 || state.tab === 'pinned' || state.query.trim()) return void shelf.classList.add('hidden');
  shelf.classList.remove('hidden');
  strip.innerHTML = '';
  const L = t();
  for (const s of pinned.slice(0, 14)) {
    const img = el('img', { alt: s.name, draggable: false, dataset: { id: s.id } });
    const isSel = state.selectedIds.has(s.id);
    const btn = el(
      'button',
      {
        className: `pin-mini${isSel ? ' is-selected' : ''}`,
        dataset: { id: s.id },
        title: L.pinMiniTip(s.token),
        onclick: (e) => {
          const gridIdx = state.renderedItems.findIndex((x) => x.id === s.id);
          toggleCardSelection(s, gridIdx, e);
        },
        ondblclick: (e) => {
          e.stopPropagation();
          closeContextCard();
          state.manualQueueMode = false;
          openDrawer(s.id);
        },
        oncontextmenu: (e) => {
          e.preventDefault();
          e.stopPropagation();
          openContextCard(s, e.clientX, e.clientY);
        },
      },
      img,
      el('span', { textContent: s.name }),
    );
    strip.appendChild(btn);
    mediaLoader.enqueueMedia(s.id, img);
  }
}

function syncCategorySelectOptions() {
  const sel = $('editCat');
  const prev = sel.value;
  sel.innerHTML = '';
  for (const c of state.categories) sel.appendChild(el('option', { value: c, textContent: catDisplayName(c) }));
  if (prev) sel.value = prev;
}

function clearBulkConfirm() {
  state.bulkConfirm = '';
  clearTimeout(state.bulkConfirmTimer);
  state.bulkConfirmTimer = null;
}

function armBulkConfirm(kind) {
  clearBulkConfirm();
  state.bulkConfirm = kind;
  state.bulkConfirmTimer = setTimeout(() => {
    state.bulkConfirm = '';
    renderBulkBar(state.renderedItems);
  }, 5000);
}

function syncBulkBarPadding() {
  const wrap = $('gridWrap');
  const bar = $('bulkBar');
  if (!wrap || !bar) return;
  const visible = !bar.classList.contains('hidden');
  wrap.classList.toggle('has-bulk-bar', visible);
  if (!visible) {
    wrap.style.paddingBottom = '';
    return;
  }
  const applyHeight = () => {
    if (bar.classList.contains('hidden')) return;
    const h = bar.offsetHeight || bar.getBoundingClientRect?.().height || 0;
    wrap.style.paddingBottom = `${Math.max(116, Math.ceil(h) + 32)}px`;
  };
  applyHeight();
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(applyHeight);
}

function renderBulkBar(visibleItems = state.renderedItems) {
  const bar = $('bulkBar');
  const selCount = state.selectedIds.size;
  const shouldShow = (selCount > 0 || state.clearAllPrompt) && state.stickers.length > 0;
  if (!shouldShow) {
    bar.classList.add('hidden');
    syncBulkBarPadding();
    return;
  }

  const L = t();
  const visibleIds = visibleItems.map((s) => s.id);
  const allVisible = visibleIds.length > 0 && visibleIds.every((id) => state.selectedIds.has(id));

  $('bulkCount').textContent = L.bulkSelected(selCount, visibleIds.length);
  $('btnBulkSelectAll').textContent = allVisible ? L.btnBulkDeselectAll : L.btnBulkSelectAll;
  $('btnBulkSelectAll').disabled = visibleIds.length === 0;

  const bulkSplitBtn = $('btnBulkSplit');
  if (bulkSplitBtn) {
    let splittableSingle = null;
    if (selCount === 1) {
      const onlyId = state.selectedIds.values().next().value;
      const rec = state.stickers.find((s) => s.id === onlyId);
      if (rec && !rec.animated && rec.ext !== 'webp') splittableSingle = rec;
    }
    bulkSplitBtn.classList.toggle('hidden', !splittableSingle);
    bulkSplitBtn.textContent = L.btnBulkSplit;
    bulkSplitBtn.dataset.stickerId = splittableSingle ? splittableSingle.id : '';
  }

  const delBtn = $('btnBulkDelete');
  const armDel = state.bulkConfirm === 'selected' && selCount > 0;
  delBtn.classList.toggle('hidden', selCount === 0 && state.clearAllPrompt);
  delBtn.disabled = bulkDeleteBusy || selCount === 0;
  delBtn.classList.toggle('armed', armDel);
  delBtn.textContent = armDel ? L.btnBulkDeleteConfirm(selCount) : L.btnBulkDelete(selCount);

  const clrBtn = $('btnBulkClearAll');
  const armClr = state.bulkConfirm === 'clear';
  clrBtn.classList.toggle('hidden', !state.clearAllPrompt);
  clrBtn.disabled = bulkDeleteBusy || state.stickers.length === 0;
  clrBtn.classList.toggle('armed', armClr);
  clrBtn.textContent = armClr ? L.btnBulkClearAllConfirm(state.stickers.length) : L.btnBulkClearAll;

  $('btnBulkDone').textContent = L.btnBulkDone;
  bar.classList.remove('hidden');
  syncBulkBarPadding();
}

function syncSelectionDom(visibleItems = state.renderedItems) {
  const grid = $('grid');
  grid.classList.toggle('has-selection', state.selectedIds.size > 0);
  for (const card of grid.children) {
    const id = card.dataset?.id;
    if (!id) continue;
    const isSelected = state.selectedIds.has(id);
    if (card.classList.contains('is-selected') !== isSelected) {
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
      const chk = card.querySelector('.card-check');
      if (chk) chk.innerHTML = isSelected ? SVG_CHECK : '';
    }
  }
  for (const pinBtn of $('pinnedStrip').children) {
    const id = pinBtn.dataset?.id;
    if (id) pinBtn.classList.toggle('is-selected', state.selectedIds.has(id));
  }
  renderBulkBar(visibleItems);
}

function toggleCardSelection(s, idx, e) {
  if (Date.now() < suppressNextClickUntil) return;
  if (state.ctxStickerId) {
    closeContextCard();
    return;
  }
  clearBulkConfirm();
  state.clearAllPrompt = false;
  if (e?.shiftKey && state.lastSelectedId && idx >= 0) {
    const a = state.renderedItems.findIndex((x) => x.id === state.lastSelectedId);
    if (a >= 0) {
      const add = !state.selectedIds.has(s.id);
      for (let k = Math.min(a, idx); k <= Math.max(a, idx); k++) {
        if (add) state.selectedIds.add(state.renderedItems[k].id);
        else state.selectedIds.delete(state.renderedItems[k].id);
      }
    } else if (state.selectedIds.has(s.id)) {
      state.selectedIds.delete(s.id);
    } else {
      state.selectedIds.add(s.id);
    }
  } else if (state.selectedIds.has(s.id)) {
    state.selectedIds.delete(s.id);
  } else {
    state.selectedIds.add(s.id);
  }
  state.lastSelectedId = s.id;
  syncSelectionDom();
}

function clearSelection({ syncDom = true } = {}) {
  state.clearAllPrompt = false;
  state.selectedIds.clear();
  state.lastSelectedId = null;
  clearBulkConfirm();
  $('bulkBar').classList.add('hidden');
  syncBulkBarPadding();
  if (syncDom) syncSelectionDom();
}

function syncCtxHighlight() {
  const grid = $('grid');
  if (!grid) return;
  for (const card of grid.children) {
    card.classList.toggle('is-ctx-open', Boolean(state.ctxStickerId && card.dataset?.id === state.ctxStickerId));
  }
}

function closeContextCard() {
  const pop = $('ctxCard');
  if (pop) {
    pop.classList.add('hidden');
    pop.setAttribute('aria-hidden', 'true');
  }
  state.ctxStickerId = null;
  state.ctxDeleteArmed = false;
  ctxBulkAnchorId = null;
  ctxBulkLastCount = 0;
  clearTimeout(ctxDeleteTimer);
  ctxDeleteTimer = null;
  syncCtxHighlight();
}

function renderContextCardContent(s) {
  const pop = $('ctxCard');
  if (!pop || !s) return;
  const L = t();
  pop.innerHTML = '';

  const thumbImg = el('img', { alt: s.name, draggable: false });
  if (state.mediaCache.has(s.id)) thumbImg.src = state.mediaCache.get(s.id);
  else mediaLoader.enqueueMedia(s.id, thumbImg);

  const head = el(
    'div',
    { className: 'ctx-head' },
    el('div', { className: 'ctx-thumb' }, thumbImg),
    el(
      'div',
      { className: 'ctx-title-col' },
      el('div', { className: 'ctx-name-row' }, el('span', { className: 'ctx-name', textContent: s.name })),
      el('div', { className: 'ctx-token', textContent: s.token }),
    ),
    el('button', {
      className: 'ctx-close',
      type: 'button',
      textContent: '×',
      'aria-label': L.ctxCloseAria,
      onclick: (e) => {
        e.stopPropagation();
        closeContextCard();
      },
    }),
  );

  const catColor = own(MOOD_COLORS, s.category) || '#64748b';
  const catPill = el('span', { className: 'ctx-pill cat', textContent: catDisplayName(s.category || '日常反应') });
  catPill.style.background = catColor;

  const statusText = s.pendingTag ? L.statusPending : s.annotated ? L.statusAnnotated : L.statusAuto;
  const statusCls = s.pendingTag ? 'ctx-pill warn' : s.annotated ? 'ctx-pill ok' : 'ctx-pill';
  const fmtText = `${(s.ext || 'png').toUpperCase()}${s.animated ? ` · ${L.metaGif}` : ''}${s.width ? ` · ${s.width}×${s.height}` : ''}`;
  const policyKey = s.aiPolicy || 'normal';
  const policyCls =
    policyKey === 'boost' ? 'ctx-pill policy-boost' : policyKey === 'manual_only' ? 'ctx-pill policy-manual' : 'ctx-pill';
  const policyLabel = `${L.ctxAiLabel}: ${L.aiPolicies[policyKey] || policyKey}`;

  const badges = el(
    'div',
    { className: 'ctx-badges' },
    catPill,
    el('span', { className: statusCls, textContent: statusText }),
    el('span', { className: 'ctx-pill', textContent: fmtText }),
    el('span', { className: policyCls, textContent: policyLabel }),
  );
  if (s.cooldown && (s.cooldown.cooling || s.cooldown.muted)) {
    badges.appendChild(
      el('span', {
        className: 'ctx-pill warn',
        textContent: s.cooldown.muted ? L.cooldownMuted.replace(/\s*·\s*$/, '') : L.cooldownCooling.replace(/\s*·\s*$/, ''),
      }),
    );
  }

  const kws = String(s.keywords || '').trim().split(/[\s,，、/+|]+/).filter(Boolean);
  const kwWrap = el('div', { className: 'ctx-kw-list' });
  if (kws.length > 0) {
    for (const w of kws) kwWrap.appendChild(el('span', { className: 'ctx-kw-chip', textContent: w }));
  } else {
    kwWrap.appendChild(el('span', { className: 'ctx-kw-empty', textContent: L.ctxKwEmpty }));
  }
  const kwSec = el('div', { className: 'ctx-sec' }, el('div', { className: 'ctx-sec-lbl', textContent: L.ctxKwLabel }), kwWrap);

  const loreText = String(s.lore || '').trim();
  const loreSec = loreText
    ? el(
        'div',
        { className: 'ctx-sec' },
        el('div', { className: 'ctx-sec-lbl', textContent: L.ctxLoreLabel }),
        el('div', { className: 'ctx-lore-box', textContent: loreText }),
      )
    : null;

  const actions = el('div', { className: 'ctx-actions' });
  actions.appendChild(
    el('button', {
      className: 'ctx-act-btn primary',
      type: 'button',
      textContent: `✎ ${L.ctxBtnEdit}`,
      onclick: () => {
        closeContextCard();
        state.manualQueueMode = false;
        openDrawer(s.id);
      },
    }),
  );
  actions.appendChild(
    el('button', {
      className: 'ctx-act-btn',
      type: 'button',
      textContent: L.ctxBtnCopy,
      onclick: async () => {
        await copyTextFallback(s.token);
        closeContextCard();
        showToast(L.toastCopied(s.token));
      },
    }),
  );
  if (state.canMessage) {
    actions.appendChild(
      el('button', {
        className: 'ctx-act-btn',
        type: 'button',
        textContent: L.ctxBtnSend,
        onclick: async () => {
          closeContextCard();
          try {
            const res = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: s.token }] });
            if (!res?.isError) return void showToast(L.toastSent(s.token));
          } catch {}
          await copyTextFallback(s.token);
          showToast(L.toastCopied(s.token));
        },
      }),
    );
  }
  actions.appendChild(
    el('button', {
      className: 'ctx-act-btn',
      type: 'button',
      textContent: `${s.pinned ? '★' : '☆'} ${L.ctxBtnPin(s.pinned)}`,
      onclick: async () => {
        await togglePinSticker(s.id);
        const latest = state.stickers.find((x) => x.id === s.id);
        if (latest && state.ctxStickerId === s.id) {
          renderContextCardContent(latest);
          clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
        }
      },
    }),
  );
  if (!s.animated && s.ext !== 'webp') {
    actions.appendChild(
      el('button', {
        className: 'ctx-act-btn',
        type: 'button',
        textContent: `✂ ${L.ctxBtnSplit}`,
        onclick: () => {
          closeContextCard();
          splitModal.openForExistingSticker(s.id);
        },
      }),
    );
  }
  const isDeletingThis = deletingIds.has(s.id);
  const delBtn = el('button', {
    className: `ctx-act-btn danger${state.ctxDeleteArmed ? ' armed' : ''}`,
    type: 'button',
    dataset: { ctxAction: 'delete', stickerId: s.id },
    disabled: isDeletingThis,
    textContent: state.ctxDeleteArmed ? L.ctxBtnDeleteConfirm : L.ctxBtnDelete,
    onclick: async () => {
      if (deletingIds.has(s.id)) return;
      if (!state.ctxDeleteArmed) {
        const armedId = s.id;
        state.ctxDeleteArmed = true;
        delBtn.classList.add('armed');
        delBtn.textContent = L.ctxBtnDeleteConfirm;
        clearTimeout(ctxDeleteTimer);
        ctxDeleteTimer = setTimeout(() => {
          if (state.ctxStickerId !== armedId || deletingIds.has(armedId)) return;
          state.ctxDeleteArmed = false;
          const liveBtn = $('ctxCard')?.querySelector('[data-ctx-action="delete"]');
          if (liveBtn && liveBtn.dataset?.stickerId === armedId) {
            liveBtn.classList.remove('armed');
            liveBtn.textContent = t().ctxBtnDelete;
          }
        }, 5000);
        return;
      }
      deletingIds.add(s.id);
      clearTimeout(ctxDeleteTimer);
      ctxDeleteTimer = null;
      delBtn.disabled = true;
      try {
        await callTool('ui_delete', { id: s.id });
        state.mediaCache.delete(s.id);
        state.selectedIds.delete(s.id);
        if (state.ctxStickerId === s.id) closeContextCard();
        await refreshLibrary();
        showToast(L.toastDeleted);
      } catch (err) {
        const liveBtn = $('ctxCard')?.querySelector('[data-ctx-action="delete"]');
        if (liveBtn && liveBtn.dataset?.stickerId === s.id) liveBtn.disabled = false;
        showToast(L.toastDeleteFail(err.message), 3000);
      } finally {
        deletingIds.delete(s.id);
      }
    },
  });
  actions.appendChild(delBtn);

  pop.append(head, badges, kwSec, ...(loreSec ? [loreSec] : []), actions);
}

function clampContextCardPosition(clientX, clientY) {
  const pop = $('ctxCard');
  if (!pop) return;
  const w = pop.offsetWidth || 318;
  const h = pop.offsetHeight || 280;
  const pad = 8;
  const maxX = Math.max(pad, window.innerWidth - w - pad);
  const maxY = Math.max(pad, window.innerHeight - h - pad);
  const x = Math.min(Math.max(pad, (clientX || 0) + 6), maxX);
  const y = Math.min(Math.max(pad, (clientY || 0) + 6), maxY);
  pop.style.left = `${Math.round(x)}px`;
  pop.style.top = `${Math.round(y)}px`;
}

function openContextCard(s, clientX, clientY) {
  const latest = state.stickers.find((x) => x.id === s.id) || s;
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
  state.ctxStickerId = latest.id;
  state.ctxDeleteArmed = false;
  ctxBulkAnchorId = null;
  ctxBulkLastCount = 0;
  clearTimeout(ctxDeleteTimer);
  ctxDeleteTimer = null;
  ctxAnchorCoords = { x: clientX || 0, y: clientY || 0 };

  const pop = $('ctxCard');
  renderContextCardContent(latest);
  pop.style.left = '8px';
  pop.style.top = '8px';
  pop.classList.remove('hidden');
  pop.setAttribute('aria-hidden', 'false');

  clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
  syncCtxHighlight();
}

function renderBulkContextCardContent() {
  const pop = $('ctxCard');
  if (!pop) return;
  const L = t();
  const selCount = state.selectedIds.size;
  if (selCount < 2) {
    closeContextCard();
    return;
  }
  if (ctxBulkLastCount !== selCount) {
    ctxBulkLastCount = selCount;
    state.ctxDeleteArmed = false;
    clearTimeout(ctxDeleteTimer);
    ctxDeleteTimer = null;
  }
  const anchorSticker = ctxBulkAnchorId ? state.stickers.find((x) => x.id === ctxBulkAnchorId) || null : null;
  pop.innerHTML = '';

  const closeBtn = el('button', {
    className: 'ctx-close',
    type: 'button',
    'aria-label': L.ctxCloseAria,
    textContent: '×',
    onclick: () => closeContextCard(),
  });
  const head = el(
    'div',
    { className: 'ctx-head' },
    el(
      'div',
      { className: 'ctx-title-col' },
      el('div', { className: 'ctx-name-row' }, el('span', { className: 'ctx-name', textContent: L.ctxBulkTitle(selCount) })),
      el('div', { className: 'ctx-token', textContent: L.ctxBulkSub }),
    ),
    closeBtn,
  );

  const actions = el('div', { className: 'ctx-actions' });
  const delBtn = el('button', {
    className: `ctx-act-btn danger-solid${state.ctxDeleteArmed ? ' armed' : ''}`,
    type: 'button',
    dataset: { ctxAction: 'bulk-delete' },
    disabled: bulkDeleteBusy,
    textContent: state.ctxDeleteArmed ? L.btnBulkDeleteConfirm(selCount) : L.btnBulkDelete(selCount),
    onclick: async () => {
      if (bulkDeleteBusy) return;
      if (!state.ctxDeleteArmed) {
        state.ctxDeleteArmed = true;
        ctxBulkLastCount = state.selectedIds.size;
        delBtn.classList.add('armed');
        delBtn.textContent = t().btnBulkDeleteConfirm(state.selectedIds.size);
        clearTimeout(ctxDeleteTimer);
        ctxDeleteTimer = setTimeout(() => {
          if (state.ctxStickerId !== '__bulk__') return;
          state.ctxDeleteArmed = false;
          const liveBtn = $('ctxCard')?.querySelector('[data-ctx-action="bulk-delete"]');
          if (liveBtn) {
            liveBtn.classList.remove('armed');
            liveBtn.textContent = t().btnBulkDelete(state.selectedIds.size);
          }
        }, 5000);
        return;
      }
      state.bulkConfirm = 'selected';
      closeContextCard();
      await runBulkDelete(false);
    },
  });
  actions.appendChild(delBtn);

  actions.appendChild(
    el('button', {
      className: 'ctx-act-btn',
      type: 'button',
      textContent: L.btnBulkDone,
      onclick: () => {
        closeContextCard();
        clearSelection();
      },
    }),
  );
  if (anchorSticker) {
    actions.appendChild(
      el('button', {
        className: 'ctx-act-btn',
        type: 'button',
        textContent: L.ctxBulkInspectOne,
        onclick: () => openContextCard(anchorSticker, ctxAnchorCoords.x, ctxAnchorCoords.y),
      }),
    );
  }
  pop.append(head, actions);
}

function openBulkContextCard(anchorSticker, clientX, clientY) {
  const selCount = state.selectedIds.size;
  if (selCount < 2) return openContextCard(anchorSticker, clientX, clientY);
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
  state.ctxStickerId = '__bulk__';
  state.ctxDeleteArmed = false;
  clearTimeout(ctxDeleteTimer);
  ctxDeleteTimer = null;
  ctxAnchorCoords = { x: clientX || 0, y: clientY || 0 };
  ctxBulkAnchorId = anchorSticker?.id || null;
  ctxBulkLastCount = selCount;

  const pop = $('ctxCard');
  renderBulkContextCardContent();
  pop.style.left = '8px';
  pop.style.top = '8px';
  pop.classList.remove('hidden');
  pop.setAttribute('aria-hidden', 'false');
  clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
  syncCtxHighlight();
}

function renderAll() {
  mediaLoader.clearPending();
  const validIds = new Set(state.stickers.map((s) => s.id));
  let prunedSelected = false;
  for (const id of Array.from(state.selectedIds)) {
    if (!validIds.has(id)) {
      state.selectedIds.delete(id);
      prunedSelected = true;
    }
  }
  if (prunedSelected) clearBulkConfirm();
  if (state.stickers.length === 0 && (state.selectedIds.size > 0 || state.clearAllPrompt)) clearSelection({ syncDom: false });
  if (state.editingId && !validIds.has(state.editingId) && !drawerBusy) {
    closeDrawer({ force: true });
  }
  if (state.ctxStickerId === '__bulk__') {
    if (state.selectedIds.size < 2) {
      closeContextCard();
    } else {
      renderBulkContextCardContent();
      clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
    }
  } else if (state.ctxStickerId) {
    const liveCtx = state.stickers.find((x) => x.id === state.ctxStickerId);
    if (!liveCtx) {
      closeContextCard();
    } else {
      renderContextCardContent(liveCtx);
      clampContextCardPosition(ctxAnchorCoords.x, ctxAnchorCoords.y);
    }
  }

  const L = t();
  const st = state.stats;
  $('totalPill').textContent = String(st.total);
  $('statsLine').textContent = L.statsLine(st);

  renderPinnedShelf();

  const banner = $('tagBanner');
  if (st.pendingTag > 0) {
    $('tagBannerTitle').textContent = L.tagBannerTitle(st.pendingTag);
    syncTagModeUi();
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
    clearAutoTagCopyState();
    state.tagMode = 'fast';
    const hintInput = $('tagContextHint');
    if (hintInput) hintInput.value = '';
    syncTagModeUi();
  }

  const starterCount = Number(st.starterCount || 0);
  const starterBanner = $('starterBanner');
  if (starterBanner) {
    if (starterCount > 0 && !state.starterBannerDismissed) {
      $('starterBannerText').textContent = L.starterBannerText(starterCount);
      starterBanner.classList.remove('hidden');
    } else {
      starterBanner.classList.add('hidden');
    }
  }
  const menuRemoveDemo = $('btnMenuRemoveDemo');
  if (menuRemoveDemo) menuRemoveDemo.classList.toggle('is-muted', starterCount === 0);

  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    const tab = btn.dataset.tab;
    btn.classList.toggle('active', tab === state.tab);
    btn.textContent = tab === 'pending' ? L.tabs.pending(st.pendingTag) : tab === 'pinned' ? L.tabs.pinned(st.pinned) : (L.tabs[tab] || tab);
  }

  renderCategoryChips(L, st);

  syncCategorySelectOptions();

  const items = filteredStickers();
  state.renderedItems = items;
  renderBulkBar(items);
  const grid = $('grid');
  grid.classList.toggle('has-selection', state.selectedIds.size > 0);

  if (state.stickers.length === 0) {
    $('emptyState').classList.remove('hidden');
    grid.innerHTML = '';
    return;
  }
  $('emptyState').classList.add('hidden');
  grid.innerHTML = '';

  if (items.length === 0) {
    const tip = el('div', { textContent: L.noMatch });
    tip.style.cssText = 'grid-column:1/-1;text-align:center;padding:38px 16px;color:var(--s-sub);';
    grid.appendChild(tip);
    return;
  }

  const frag = document.createDocumentFragment();
  items.forEach((s, idx) => {
    const isSelected = state.selectedIds.has(s.id);
    const isCtxOpen = state.ctxStickerId === s.id;
    const img = el('img', { alt: s.name, draggable: false, dataset: { id: s.id } });
    const chk = el('span', { className: 'card-check', innerHTML: isSelected ? SVG_CHECK : '' });
    const pinBtn = el('button', {
      className: `card-mini-btn${s.pinned ? ' pinned' : ''}`,
      title: L.cardPinTip(s.pinned),
      innerHTML: s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE,
      onclick: async (e) => {
        e.stopPropagation();
        await togglePinSticker(s.id);
      },
    });
    const editBtn = el('button', {
      className: 'card-mini-btn edit-only',
      title: L.cardEditTip,
      innerHTML: SVG_PEN,
      onclick: (e) => {
        e.stopPropagation();
        closeContextCard();
        state.manualQueueMode = false;
        openDrawer(s.id);
      },
    });
    const splitBtn =
      !s.animated && s.ext !== 'webp'
        ? el('button', {
            className: 'card-mini-btn edit-only',
            title: L.cardSplitTip,
            innerHTML: SVG_SCISSORS,
            onclick: (e) => {
              e.stopPropagation();
              closeContextCard();
              splitModal.openForExistingSticker(s.id);
            },
          })
        : null;

    const card = el(
      'div',
      {
        className: `card${s.pinned ? ' is-pinned' : ''}${isSelected ? ' is-selected' : ''}${isCtxOpen ? ' is-ctx-open' : ''}`,
        dataset: { id: s.id },
        tabIndex: 0,
        role: 'button',
        'aria-pressed': String(isSelected),
        title: `${s.name} · ${L.cardHoverHint}`,
      },
      chk,
      s.pendingTag
        ? el('span', { className: 'badge-dot pending', title: L.cardPendingTip })
        : s.annotated
          ? el('span', { className: 'badge-dot annotated', title: L.cardAnnotatedTip })
          : null,
      el('div', { className: 'card-thumb' }, img, s.animated ? el('span', { className: 'badge-gif', textContent: 'GIF' }) : null),
      el('div', { className: 'card-name', textContent: s.name }),
      el('div', { className: 'card-tools' }, splitBtn, pinBtn, editBtn),
    );
    card.style.setProperty('--tilt', `${idx % 2 === 0 ? -1.1 : 1.1}deg`);
    card.onclick = (e) => toggleCardSelection(s, idx, e);
    card.ondblclick = (e) => {
      e.stopPropagation();
      closeContextCard();
      state.manualQueueMode = false;
      openDrawer(s.id);
    };
    card.oncontextmenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.selectedIds.size >= 2 && state.selectedIds.has(s.id)) {
        openBulkContextCard(s, e.clientX, e.clientY);
      } else {
        openContextCard(s, e.clientX, e.clientY);
      }
    };
    card.onkeydown = (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCardSelection(s, idx, e);
      } else if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
        e.preventDefault();
        const r = card.getBoundingClientRect();
        openContextCard(s, r.left + r.width / 2, r.top + r.height / 2);
      }
    };
    frag.appendChild(card);
    if (state.mediaCache.has(s.id)) img.src = state.mediaCache.get(s.id);
    else mediaLoader.observeImg(img);
  });
  grid.appendChild(frag);
}

async function togglePinSticker(id) {
  try {
    const sc = await callTool('ui_toggle_pin', { id });
    await refreshLibrary();
    showToast(t().toastPinned(sc?.sticker?.pinned));
  } catch {}
}

async function sendOrCopyPrompt(prompt, { onSent, onCopied }) {
  if (state.canMessage) {
    try {
      const res = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: prompt }] });
      if (!res?.isError) return void onSent();
    } catch {}
  }
  await copyTextFallback(prompt);
  onCopied();
}

function rollRandomSticker() {
  const pool = state.renderedItems;
  if (pool.length === 0) return void showToast(t().toastNoRandom);
  const mySeq = ++diceSeq;
  clearTimeout(diceTimer);
  diceTimer = null;
  for (const prevHit of $('grid').querySelectorAll('.card.dice-hit')) prevHit.classList.remove('dice-hit');
  closeContextCard();
  const cards = Array.from($('grid').querySelectorAll('.card'));
  let step = 0;
  const totalSteps = Math.min(7, pool.length + 2);
  let lastCard = null;
  const tick = () => {
    if (mySeq !== diceSeq) return;
    lastCard?.classList.remove('dice-hit');
    const livePool = state.renderedItems;
    if (livePool.length === 0) return;
    const pick = livePool[Math.floor(Math.random() * livePool.length)];
    const card = cards.find((c) => c.dataset.id === pick.id && c.isConnected);
    if (card) {
      card.classList.add('dice-hit');
      lastCard = card;
    }
    if (++step < totalSteps) {
      diceTimer = setTimeout(tick, 65 + step * 18);
      return;
    }
    const confirmed = state.stickers.find((x) => x.id === pick.id);
    if (!confirmed) return;
    suppressCtxScrollCloseUntil = Date.now() + 350;
    card?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    requestAnimationFrame(() => {
      if (mySeq !== diceSeq) return;
      const liveLatest = state.stickers.find((x) => x.id === confirmed.id);
      if (!liveLatest) return;
      const rect = card?.isConnected ? card.getBoundingClientRect() : null;
      if (rect) {
        spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
        openContextCard(liveLatest, rect.left + rect.width / 2, rect.bottom);
      } else {
        openContextCard(liveLatest, 24, 90);
      }
      setTimeout(() => card?.classList.remove('dice-hit'), 900);
    });
  };
  tick();
}

function syncDrawerPolicyDom(policy) {
  state.editingPolicy = policy || 'normal';
  for (const b of $('aiPolicyGroup').querySelectorAll('.policy-btn')) {
    b.classList.toggle('active', b.dataset.policy === state.editingPolicy);
  }
}

function syncDrawerCooldownDom(s) {
  const wrap = $('drawerCooldownWrap');
  const cd = s?.cooldown;
  if (cd && (cd.cooling || cd.muted)) {
    const L = t();
    $('drawerCooldownText').textContent = cd.muted ? L.cooldownMuted : L.cooldownCooling;
    wrap.classList.remove('hidden');
  } else {
    wrap.classList.add('hidden');
  }
}

function setDrawerBusy(flag) {
  drawerBusy = Boolean(flag);
  for (const id of ['btnSave', 'btnSaveNext', 'btnDelete', 'btnDrawerPin', 'btnDrawerSplit']) {
    const btn = $(id);
    if (btn) btn.disabled = drawerBusy;
  }
}

function openDrawer(id) {
  const s = state.stickers.find((item) => item.id === id);
  if (!s) return;
  const L = t();
  state.editingId = id;
  state.editingOrigPolicy = s.aiPolicy || 'normal';
  setDrawerBusy(false);
  syncCategorySelectOptions();
  const catVal = s.category || '日常反应';
  const catSel = $('editCat');
  if (!Array.from(catSel.options).some((o) => o.value === catVal)) {
    catSel.appendChild(el('option', { value: catVal, textContent: catDisplayName(catVal) }));
  }
  $('editName').value = s.name;
  catSel.value = catVal;
  $('editKeywords').value = s.keywords || '';
  $('editLore').value = s.lore || '';
  syncDrawerPolicyDom(s.aiPolicy || 'normal');
  syncDrawerCooldownDom(s);

  const pendingLeft = state.stickers.filter((x) => x.pendingTag).length;
  $('txtDrawerTitle').textContent = state.manualQueueMode && pendingLeft > 0 ? L.drawerManualTitle(pendingLeft) : L.drawerTitle;

  const pinBtn = $('btnDrawerPin');
  pinBtn.classList.toggle('active', Boolean(s.pinned));
  pinBtn.innerHTML = s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;

  const stEl = $('drawerStatus');
  stEl.textContent = s.pendingTag ? L.statusPending : s.annotated ? L.statusAnnotated : L.statusAuto;
  stEl.className = s.pendingTag ? 'status-pill warn' : s.annotated ? 'status-pill ok' : 'status-pill';
  $('drawerMeta').textContent = `${s.ext.toUpperCase()}${s.animated ? ` · ${L.metaGif}` : ''}${s.width ? ` · ${s.width}×${s.height}` : ''}`;
  $('btnDrawerSplit').classList.toggle('hidden', Boolean(s.animated) || s.ext === 'webp');

  const img = $('drawerImg');
  img.removeAttribute('src');
  mediaLoader.enqueueMedia(s.id, img);
  setDrawerOpen('drawer', true);
}

function closeDrawer({ force = false } = {}) {
  if (drawerBusy && !force) return;
  state.editingId = null;
  state.editingOrigPolicy = 'normal';
  state.manualQueueMode = false;
  manualVisitedIds.clear();
  setDrawerOpen('drawer', false);
}

async function saveDrawer(goNext = false) {
  if (!state.editingId || drawerBusy) return;
  const L = t();
  const curId = state.editingId;
  const cur = state.stickers.find((s) => s.id === curId);
  const curIdx = state.renderedItems.findIndex((s) => s.id === curId);
  const fallbackNext = curIdx >= 0 && curIdx + 1 < state.renderedItems.length ? state.renderedItems[curIdx + 1] : null;
  const nextName = $('editName').value.trim();
  const nextCat = $('editCat').value;
  const nextKw = $('editKeywords').value.trim();
  const nextLore = $('editLore').value.trim();
  const nextPolicy = state.editingPolicy || 'normal';
  const origPolicy = state.editingOrigPolicy || 'normal';
  const metaChanged =
    !cur ||
    nextName !== cur.name ||
    nextCat !== (cur.category || '日常反应') ||
    nextKw !== (cur.keywords || '') ||
    nextLore !== (cur.lore || '');
  const policyChanged = nextPolicy !== origPolicy;
  setDrawerBusy(true);
  try {
    if (metaChanged || policyChanged) {
      const payload =
        policyChanged && !metaChanged
          ? { id: curId, ai_policy: nextPolicy }
          : {
              id: curId,
              new_name: nextName,
              category: nextCat,
              keywords: nextKw,
              lore: nextLore,
              ...(policyChanged ? { ai_policy: nextPolicy } : {}),
            };
      await callTool('ui_update', payload);
      showToast(L.toastSaved);
      await refreshLibrary();
    }
    setDrawerBusy(false);
    if (goNext) {
      if (state.manualQueueMode) {
        manualVisitedIds.add(curId);
        const nextPending = state.stickers.find((s) => s.pendingTag && s.id !== curId && !manualVisitedIds.has(s.id));
        if (nextPending) return openDrawer(nextPending.id);
        const anyPendingLeft = state.stickers.some((s) => s.pendingTag);
        closeDrawer({ force: true });
        if (!anyPendingLeft) showToast(L.toastManualEmpty);
        return;
      }
      if (fallbackNext) return openDrawer(fallbackNext.id);
    }
    closeDrawer({ force: true });
  } catch (err) {
    showToast(L.toastSaveFail(err.message), 3200);
  } finally {
    setDrawerBusy(false);
  }
}

function setLibraryMutationBusy(flag) {
  libraryMutationBusy = Boolean(flag);
  for (const id of ['btnStarterRemove', 'btnMenuRemoveDemo', 'btnMenuDemo', 'btnLoadDemo', 'btnMenuRecoverOrphans']) {
    const btn = $(id);
    if (btn) btn.disabled = libraryMutationBusy;
  }
}

async function loadDemoPack() {
  if (libraryMutationBusy || bulkDeleteBusy) return;
  setLibraryMutationBusy(true);
  const L = t();
  try {
    const sc = await callTool('ui_load_demo_pack', { lang: activeLang() });
    const added = Number(sc?.added || 0);
    const dups = Number(sc?.duplicates || 0);
    const errs = Array.isArray(sc?.errors) ? sc.errors : [];
    if (added > 0) {
      state.starterBannerDismissed = false;
      try { localStorage.removeItem('agy-stickers-starter-banner-hidden'); } catch {}
    }
    await refreshLibrary();
    if (added === 0 && errs.length > 0) {
      showToast(L.toastDemoErr(errs[0]), 3600);
    } else if (added === 0 && dups > 0) {
      showToast(L.toastDemoAlreadyLoaded(dups), 2600);
    } else {
      showToast(L.toastDemoOk(added));
    }
  } catch (err) {
    showToast(L.toastDemoErr(err.message), 3200);
  } finally {
    setLibraryMutationBusy(false);
  }
}

async function removeDemoPack() {
  if (libraryMutationBusy || bulkDeleteBusy) return;
  const L = t();
  setLibraryMutationBusy(true);
  try {
    const sc = await callTool('ui_remove_demo_pack', {});
    const deletedSet = new Set(sc?.deletedIds || []);
    let shrankSelection = false;
    for (const id of deletedSet) {
      state.mediaCache.delete(id);
      if (state.selectedIds.delete(id)) shrankSelection = true;
    }
    if (shrankSelection) clearBulkConfirm();
    if (state.ctxStickerId && deletedSet.has(state.ctxStickerId)) closeContextCard();
    if (state.editingId && deletedSet.has(state.editingId) && !drawerBusy) closeDrawer({ force: true });
    const remainingTotal = Number(sc?.stats?.total ?? 0);
    if (remainingTotal === 0) {
      clearSelection({ syncDom: false });
      state.tab = 'all';
    } else {
      if (state.selectedIds.size === 0 && !state.clearAllPrompt) clearSelection({ syncDom: false });
      if (
        (state.tab === 'gif' && !(sc?.stats?.animated > 0)) ||
        (state.tab === 'pinned' && !(sc?.stats?.pinned > 0)) ||
        (state.tab === 'pending' && !(sc?.stats?.pendingTag > 0)) ||
        (state.tab === 'annotated' && !(sc?.stats?.annotated > 0))
      ) {
        state.tab = 'all';
      }
    }
    const count = Number(sc?.removedCount || 0);
    if (state.category && !own(sc?.stats?.categories, state.category)) state.category = '';
    await refreshLibrary();
    showToast(count > 0 ? L.toastRemovedDemo(count) : L.toastNoDemoToRemove, 3200);
  } catch (err) {
    showToast(L.toastRemoveDemoFail(err.message), 3200);
  } finally {
    setLibraryMutationBusy(false);
  }
}

async function recoverOrphanImages() {
  if (libraryMutationBusy || bulkDeleteBusy) return;
  setLibraryMutationBusy(true);
  try {
    const sc = await callTool('ui_recover_orphans', {});
    await refreshLibrary();
    showToast(t().toastRecoverResult(sc?.recovered || 0, sc?.skipped || 0, sc?.healthy, Boolean(sc?.rebuiltIndex)), 3600);
  } catch (err) {
    showToast(err.message, 3200);
  } finally {
    setLibraryMutationBusy(false);
  }
}

async function runBulkDelete(clearAll) {
  if (bulkDeleteBusy || libraryMutationBusy) return;
  const ids = Array.from(state.selectedIds);
  if (!clearAll && ids.length === 0) return;
  if (clearAll && state.stickers.length === 0) return;
  const kind = clearAll ? 'clear' : 'selected';
  if (state.bulkConfirm !== kind) {
    armBulkConfirm(kind);
    return renderBulkBar(state.renderedItems);
  }
  clearBulkConfirm();
  bulkDeleteBusy = true;
  setLibraryMutationBusy(true);
  const delBtn = $('btnBulkDelete');
  const clrBtn = $('btnBulkClearAll');
  if (delBtn) delBtn.disabled = true;
  if (clrBtn) clrBtn.disabled = true;
  const L = t();
  try {
    const sc = await callTool('ui_delete_batch', clearAll ? { clearAll: true } : { ids });
    if (clearAll) {
      state.mediaCache.clear();
      state.category = '';
      state.tab = 'all';
      if (state.editingId && !drawerBusy) closeDrawer({ force: true });
      clearSelection({ syncDom: false });
    } else {
      const deletedSet = new Set(sc?.deletedIds || ids);
      for (const id of deletedSet) {
        state.mediaCache.delete(id);
        state.selectedIds.delete(id);
      }
      if (state.editingId && deletedSet.has(state.editingId) && !drawerBusy) closeDrawer({ force: true });
      if (state.selectedIds.size === 0) clearSelection({ syncDom: false });
    }
    const count = sc?.deletedCount ?? (clearAll ? state.stickers.length : ids.length);
    await refreshLibrary();
    showToast(clearAll ? L.toastClearedAll(count) : L.toastBulkDeleted(count), clearAll ? 3200 : 2600);
  } catch (err) {
    showToast(L.toastDeleteFail(err.message), 3200);
  } finally {
    bulkDeleteBusy = false;
    setLibraryMutationBusy(false);
    renderBulkBar(state.renderedItems);
  }
}

function bindEvents() {
  $('btnLangToggle').onclick = () => persistPrefs({ lang: activeLang() === 'zh' ? 'en' : 'zh' });
  $('searchInput').addEventListener('input', (e) => {
    clearBulkConfirm();
    state.query = e.target.value;
    renderAll();
  });
  $('sortSelect')?.addEventListener('change', (e) => {
    clearBulkConfirm();
    persistPrefs({ sortBy: e.target.value });
  });
  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    btn.onclick = () => {
      clearBulkConfirm();
      state.tab = btn.dataset.tab;
      renderAll();
    };
  }
  for (const rowId of ['tabRow', 'catRow']) {
    $(rowId)?.addEventListener(
      'wheel',
      (e) => {
        const row = e.currentTarget;
        if (!row || row.scrollWidth <= row.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
          row.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false },
    );
  }
  for (const [groupId, prefKey, attr] of [
    ['surfacePicker', 'surface', 'surface'],
    ['densityPicker', 'density', 'density'],
    ['bubbleSizePicker', 'bubbleSize', 'bubbleSize'],
    ['cooldownLevelPicker', 'aiCooldownLevel', 'cooldown'],
  ]) {
    for (const b of $(groupId).querySelectorAll('button')) b.onclick = () => persistPrefs({ [prefKey]: b.dataset[attr] });
  }
  for (const b of $('aiPolicyGroup').querySelectorAll('.policy-btn')) {
    b.onclick = () => syncDrawerPolicyDom(b.dataset.policy);
  }
  $('btnResetCooldown').onclick = async () => {
    const targetId = state.editingId;
    if (!targetId) return;
    try {
      await callTool('ui_cooldown_reset', { id: targetId });
      await refreshLibrary();
      if (state.editingId) {
        syncDrawerCooldownDom(state.stickers.find((x) => x.id === state.editingId));
      }
      showToast(t().toastResetOneCooldown, 2000);
    } catch (err) {
      showToast(t().toastSaveFail(err.message), 2800);
    }
  };
  $('btnResetAllCooldowns').onclick = async () => {
    try {
      await callTool('ui_cooldown_reset', { clearAll: true });
      await refreshLibrary();
      if (state.editingId) {
        syncDrawerCooldownDom(state.stickers.find((x) => x.id === state.editingId));
      }
      closeMenus();
      showToast(t().toastResetAllCooldowns, 2200);
    } catch (err) {
      showToast(t().toastSaveFail(err.message), 2800);
    }
  };

  $('btnRefresh').onclick = async () => {
    await refreshLibrary({ silent: false });
    showToast(t().toastSynced, 1800);
  };
  $('btnRandom').onclick = rollRandomSticker;

  for (const [btnId, popId] of [['btnThemeMenu', 'themePopover'], ['btnPackMenu', 'packPopover']]) {
    $(btnId).onclick = (e) => {
      e.stopPropagation();
      const wasHidden = $(popId).classList.contains('hidden');
      closeMenus();
      if (wasHidden) $(popId).classList.remove('hidden');
    };
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.menu-popover, #btnThemeMenu, #btnPackMenu')) {
      $('themePopover').classList.add('hidden');
      $('packPopover').classList.add('hidden');
    }
    if (state.ctxStickerId && !e.target.closest?.('#ctxCard')) closeContextCard();
  });
  $('gridWrap').addEventListener('scroll', () => {
    if (state.ctxStickerId && Date.now() > suppressCtxScrollCloseUntil) closeContextCard();
  });
  window.addEventListener('resize', () => {
    if (state.ctxStickerId) closeContextCard();
    syncBulkBarPadding();
  });

  $('btnAddFiles').onclick = $('btnEmptyAdd').onclick = () => $('fileInput').click();
  $('btnQuickSplit').onclick = () => { closeMenus(); $('splitInput').click(); };
  $('btnEmptyFolder').onclick = () => $('folderInput').click();
  $('btnImportFolder').onclick = () => { closeMenus(); $('folderInput').click(); };
  $('btnImportZip').onclick = () => { closeMenus(); $('zipInput').click(); };
  $('btnMenuSplitSheet').onclick = () => { closeMenus(); $('splitInput').click(); };
  $('btnBulkSplit').onclick = () => {
    const id = $('btnBulkSplit')?.dataset?.stickerId;
    if (!id) return;
    clearSelection();
    splitModal.openForExistingSticker(id);
  };
  $('btnDrawerSplit').onclick = () => {
    if (state.editingId && !drawerBusy) splitModal.openForExistingSticker(state.editingId);
  };
  $('fileInput').onchange = $('folderInput').onchange = (e) => {
    const snapshot = Array.from(e.target.files || []);
    e.target.value = '';
    if (snapshot.length > 0) dropUploader.uploadImageFiles(snapshot);
  };
  $('zipInput').onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) dropUploader.uploadZipFile(file);
  };
  $('splitInput').onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) splitModal.openForLocalFile(file);
  };
  splitModal.bindSplitEvents();

  $('btnOpenByok').onclick = $('btnOpenByokMenu').onclick = byokDrawer.openApiDrawer;
  $('btnApiClose').onclick = $('apiDrawerBackdrop').onclick = byokDrawer.closeApiDrawer;
  for (const b of $('apiProtocolRow').querySelectorAll('.chip')) {
    b.onclick = () => byokDrawer.selectApiProtocol(b.dataset.protocol, { resetBase: true });
  }
  for (const b of $('apiModeRow').querySelectorAll('.chip')) {
    b.onclick = () => byokDrawer.setApiTagMode(b.dataset.apiMode);
  }
  $('apiKeySource').addEventListener('change', (e) => byokDrawer.onApiKeySourceChange(e.target.value));
  $('apiBaseUrl').addEventListener('input', byokDrawer.onApiBaseUrlInput);
  $('apiKeyInput').addEventListener('input', byokDrawer.onApiKeyInput);
  $('btnFetchModels').onclick = () => byokDrawer.fetchAvailableVisionModels({ silent: false });
  $('btnApiRun').onclick = byokDrawer.runExternalApiTagging;
  $('btnApiStop').onclick = byokDrawer.abortActiveApiTagging;
  $('btnApiAskAgent').onclick = () => {
    const L = t();
    const hint = ($('apiContextHint')?.value || '').trim();
    const mode = state.apiTagMode || 'fast';
    byokDrawer.closeApiDrawer();
    sendOrCopyPrompt(L.askAgentPrompt(state.stats.pendingTag || 1, hint, mode), {
      onSent: () => showToast(L.toastAskAgentSent, 3600),
      onCopied: () => showToast(L.toastAskAgentCopied, 4200),
    });
  };
  $('btnCopyCli').onclick = async () => {
    await copyTextFallback(byokDrawer.buildByokCliSnippet());
    showToast(t().apiCliCopied, 3000);
  };

  $('btnManualQueue').onclick = () => {
    const firstPending = state.stickers.find((s) => s.pendingTag);
    if (!firstPending) return void showToast(t().toastManualEmpty);
    state.tab = 'pending';
    state.category = '';
    state.query = '';
    $('searchInput').value = '';
    state.manualQueueMode = true;
    manualVisitedIds.clear();
    renderAll();
    openDrawer(firstPending.id);
  };

  $('btnExportZip').onclick = async () => {
    closeMenus();
    const L = t();
    try {
      const sc = await callTool('ui_export_zip');
      await copyTextFallback(sc?.path || '');
      showToast(L.toastExportOk(sc?.count || 0, sc?.path), 4000);
    } catch (err) {
      showToast(L.toastExportFail(err.message), 3200);
    }
  };
  $('btnLoadDemo').onclick = loadDemoPack;
  $('btnMenuDemo').onclick = () => { closeMenus(); loadDemoPack(); };
  $('btnMenuRemoveDemo').onclick = () => { closeMenus(); removeDemoPack(); };
  $('btnStarterRemove').onclick = () => removeDemoPack();
  $('btnStarterDismiss').onclick = () => {
    state.starterBannerDismissed = true;
    try { localStorage.setItem('agy-stickers-starter-banner-hidden', '1'); } catch {}
    $('starterBanner')?.classList.add('hidden');
  };
  $('btnMenuRecoverOrphans').onclick = () => { closeMenus(); recoverOrphanImages(); };

  $('btnClearAllMenu').onclick = () => {
    closeMenus();
    if (state.stickers.length === 0) return void showToast(t().toastEmptyAlready, 2200);
    state.clearAllPrompt = true;
    armBulkConfirm('clear');
    syncSelectionDom();
  };
  $('btnBulkSelectAll').onclick = () => {
    clearBulkConfirm();
    const visible = state.renderedItems;
    const allSelected = visible.length > 0 && visible.every((s) => state.selectedIds.has(s.id));
    for (const s of visible) {
      if (allSelected) state.selectedIds.delete(s.id);
      else state.selectedIds.add(s.id);
    }
    syncSelectionDom(visible);
  };
  $('btnBulkDelete').onclick = () => runBulkDelete(false);
  $('btnBulkClearAll').onclick = () => runBulkDelete(true);
  $('btnBulkDone').onclick = () => clearSelection();

  // Desktop-style Left-Mouse Drag Box (Marquee) Selection + Click-Empty-Space Deselect
  (() => {
    const wrap = $('gridWrap');
    const box = $('marqueeBox');
    if (!wrap || !box) return;
    let mDrag = null;
    let autoScrollRaf = 0;

    const anyModalOpen = () =>
      !$('drawer').classList.contains('hidden') ||
      !$('apiDrawer').classList.contains('hidden') ||
      splitModal.isOpen();

    // Prevent native HTML5 image/element drag inside Studio so dragging from the middle of a sticker
    // NEVER drags the image away or triggers the external file-drop overlay!
    document.addEventListener('dragstart', (e) => {
      if (!e.target?.closest?.('input, textarea')) e.preventDefault();
    });

    const getWrapViewport = (wRect) => {
      const viewW = wrap.clientWidth > 0 ? wrap.clientWidth : Math.max(0, wRect.width || 0);
      const viewH = wrap.clientHeight > 0 ? wrap.clientHeight : Math.max(0, wRect.height || 0);
      return {
        visL: wRect.left,
        visR: wRect.left + viewW,
        visT: wRect.top,
        visB: wRect.top + viewH,
        viewW,
        viewH,
      };
    };

    const updateMarquee = () => {
      if (!mDrag || !mDrag.active) return;
      const wRect = wrap.getBoundingClientRect();
      const { visL, visR, visT, visB } = getWrapViewport(wRect);
      mDrag.minScrollLeft = Math.min(mDrag.minScrollLeft, wrap.scrollLeft);
      mDrag.maxScrollLeft = Math.max(mDrag.maxScrollLeft, wrap.scrollLeft);
      mDrag.minScrollTop = Math.min(mDrag.minScrollTop, wrap.scrollTop);
      mDrag.maxScrollTop = Math.max(mDrag.maxScrollTop, wrap.scrollTop);
      const clampedCurX = Math.max(visL, Math.min(visR, mDrag.lastClientX));
      const clampedCurY = Math.max(visT, Math.min(visB, mDrag.lastClientY));
      const curX = Math.max(0, Math.min(wrap.scrollWidth, clampedCurX - visL + wrap.scrollLeft));
      const curY = Math.max(0, Math.min(wrap.scrollHeight, clampedCurY - visT + wrap.scrollTop));
      const left = Math.min(mDrag.startX, curX);
      const top = Math.min(mDrag.startY, curY);
      const width = Math.abs(curX - mDrag.startX);
      const height = Math.abs(curY - mDrag.startY);
      box.style.left = `${left}px`;
      box.style.top = `${top}px`;
      box.style.width = `${width}px`;
      box.style.height = `${height}px`;

      const selL = visL + left - wrap.scrollLeft;
      const selR = selL + width;
      const selT = visT + top - wrap.scrollTop;
      const selB = selT + height;

      const effVisL = visL - (wrap.scrollLeft - mDrag.minScrollLeft);
      const effVisR = visR + (mDrag.maxScrollLeft - wrap.scrollLeft);
      const effVisT = visT - (wrap.scrollTop - mDrag.minScrollTop);
      const effVisB = visB + (mDrag.maxScrollTop - wrap.scrollTop);

      const nextSet = new Set(mDrag.baseSelected);
      if (mDrag.enteredWrap) {
        for (const card of $('grid').children) {
          const id = card.dataset?.id;
          if (!id) continue;
          const r = card.getBoundingClientRect();
          const cL = Math.max(r.left, effVisL);
          const cR = Math.min(r.right, effVisR);
          const cT = Math.max(r.top, effVisT);
          const cB = Math.min(r.bottom, effVisB);
          if (cR <= cL || cB <= cT) continue;
          const hitX = selR > selL ? cR > selL && cL < selR : cR >= selL && cL <= selR;
          const hitY = selB > selT ? cB > selT && cT < selB : cB >= selT && cT <= selB;
          if (hitX && hitY) {
            nextSet.add(id);
          }
        }
      }
      state.selectedIds = nextSet;
      state.clearAllPrompt = false;
      clearBulkConfirm();
      syncSelectionDom();
    };

    const tickAutoScroll = () => {
      autoScrollRaf = 0;
      if (!mDrag || !mDrag.active) return;
      const wRect = wrap.getBoundingClientRect();
      const { visT, visB } = getWrapViewport(wRect);
      const edge = 36;
      let delta = 0;
      if (mDrag.lastClientY < visT + edge) {
        if (mDrag.enteredWrap) {
          delta = -Math.ceil(((visT + edge - mDrag.lastClientY) / edge) * 14);
        }
      } else if (mDrag.lastClientY > visB - edge) {
        delta = Math.ceil(((mDrag.lastClientY - (visB - edge)) / edge) * 14);
      }
      if (delta !== 0) {
        const prev = wrap.scrollTop;
        wrap.scrollTop = prev + delta;
        if (wrap.scrollTop !== prev) updateMarquee();
        autoScrollRaf = requestAnimationFrame(tickAutoScroll);
      }
    };

    const onMove = (e) => {
      if (!mDrag) return;
      mDrag.lastClientX = e.clientX;
      mDrag.lastClientY = e.clientY;
      if (!mDrag.enteredWrap) {
        const wRect = wrap.getBoundingClientRect();
        if (e.clientY >= wRect.top) mDrag.enteredWrap = true;
      }
      if (!mDrag.active) {
        if (Math.hypot(e.clientX - mDrag.startClientX, e.clientY - mDrag.startClientY) < 6) return;
        mDrag.active = true;
        closeMenus();
        document.body.classList.add('is-marquee-dragging');
        box.classList.remove('hidden');
      }
      e.preventDefault();
      updateMarquee();
      if (!autoScrollRaf) autoScrollRaf = requestAnimationFrame(tickAutoScroll);
    };

    const stopMarquee = () => {
      if (!mDrag) return;
      const finished = mDrag;
      mDrag = null;
      if (autoScrollRaf) {
        cancelAnimationFrame(autoScrollRaf);
        autoScrollRaf = 0;
      }
      box.classList.add('hidden');
      document.body.classList.remove('is-marquee-dragging');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', stopMarquee);
      window.removeEventListener('blur', stopMarquee);
      if (finished.active) {
        suppressNextClickUntil = Date.now() + 220;
      } else if (finished.startedOnEmptySpace && !finished.additive) {
        // Plain click on empty canvas next to cards clears current selection (like desktop Finder/Explorer)
        if (state.ctxStickerId) closeContextCard();
        else if (state.selectedIds.size > 0 || state.clearAllPrompt) clearSelection();
      }
    };

    // Allow starting marquee anywhere inside #gridWrap (even right on top of a sticker card!)
    // OR from blank whitespace in .filters / .toolbar above the first row of stickers!
    document.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || anyModalOpen()) return;
      if (!$('themePopover').classList.contains('hidden') || !$('packPopover').classList.contains('hidden')) return;
      if (
        e.target.closest?.(
          'button, input, select, textarea, a, label, .menu-popover, .topbar, .tag-banner, .starter-banner, .pinned-shelf, .empty-state, #ctxCard, #bulkBar',
        )
      ) {
        return;
      }
      const inWrap = Boolean(e.target.closest?.('#gridWrap'));
      const inTopBlank = !inWrap && Boolean(e.target.closest?.('.filters, .toolbar'));
      if (!inWrap && !inTopBlank) return;
      if (state.renderedItems.length === 0) return;

      const wRect = wrap.getBoundingClientRect();
      const { visL, visR, visT, visB } = getWrapViewport(wRect);
      // Ignore native vertical scrollbar strip on the right edge of #gridWrap
      if (inWrap && e.clientX >= visR) return;

      // Prevent browser text-selection highlight & native image drag while keeping click/dblclick 100% intact
      e.preventDefault();
      window.getSelection?.()?.removeAllRanges?.();
      const ae = document.activeElement;
      if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) ae.blur?.();

      const additive = e.ctrlKey || e.metaKey || e.shiftKey;
      const clampedStartX = Math.max(visL, Math.min(visR, e.clientX));
      const clampedStartY = Math.max(visT, Math.min(visB, e.clientY));
      const startX = Math.max(0, Math.min(wrap.scrollWidth, clampedStartX - visL + wrap.scrollLeft));
      const startY = Math.max(0, Math.min(wrap.scrollHeight, clampedStartY - visT + wrap.scrollTop));
      mDrag = {
        active: false,
        additive,
        enteredWrap: inWrap,
        startedOnEmptySpace: !e.target.closest?.('.card'),
        startClientX: e.clientX,
        startClientY: e.clientY,
        lastClientX: e.clientX,
        lastClientY: e.clientY,
        startX,
        startY,
        minScrollLeft: wrap.scrollLeft,
        maxScrollLeft: wrap.scrollLeft,
        minScrollTop: wrap.scrollTop,
        maxScrollTop: wrap.scrollTop,
        baseSelected: additive ? new Set(state.selectedIds) : new Set(),
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', stopMarquee);
      window.addEventListener('blur', stopMarquee);
    });
  })();

  for (const b of $('tagModeGroup').querySelectorAll('.tag-mode-btn')) {
    b.onclick = () => {
      const next = b.dataset.tagMode === 'precision' ? 'precision' : 'fast';
      if (state.tagMode !== next) clearAutoTagCopyState();
      state.tagMode = next;
      syncTagModeUi();
      if (state.tagMode === 'precision') $('tagContextHint')?.focus();
    };
  }
  $('tagContextHint')?.addEventListener('input', () => {
    clearAutoTagCopyState();
    syncTagModeUi();
  });

  function pulseAutoTagButton(label) {
    const btn = $('btnAutoTag');
    btn.textContent = label;
    btn.classList.add('is-copied');
    clearTimeout(state.autoTagPulseTimer);
    state.autoTagPulseTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      syncTagModeUi();
    }, 3600);
  }

  function buildCurrentAutoTagPrompt() {
    const L = t();
    const pendingCount = state.stats.pendingTag || 1;
    const mode = state.tagMode === 'precision' ? 'precision' : 'fast';
    const hint = mode === 'precision' ? ($('tagContextHint')?.value || '').trim() : '';
    return { prompt: L.autoTagPrompt(pendingCount, hint, mode), pendingCount, mode };
  }

  $('btnAutoTag').onclick = () => {
    const L = t();
    const { prompt, pendingCount, mode } = buildCurrentAutoTagPrompt();
    sendOrCopyPrompt(prompt, {
      onSent: () => {
        pulseAutoTagButton(L.btnAutoTagSent);
        showToast(L.toastAutoTagSent);
      },
      onCopied: () => {
        pulseAutoTagButton(L.btnAutoTagCopied);
        let guided = Boolean(state.prefs.autoTagGuided);
        if (!guided) try { guided = localStorage.getItem('agy-stickers-autotag-guided') === '1'; } catch {}
        if (!guided) {
          $('autoTagGuideTitle').textContent = L.guideTitle(pendingCount, mode);
          $('autoTagGuideSub').textContent = mode === 'precision' ? L.guideSubPrecision : L.guideSubFast;
          $('autoTagGuide').classList.remove('hidden');
        } else {
          showToast(L.toastAutoTagCopied, 3600);
        }
      },
    });
  };
  $('btnAutoTagRecopy').onclick = async () => {
    const L = t();
    const { prompt } = buildCurrentAutoTagPrompt();
    await copyTextFallback(prompt);
    pulseAutoTagButton(L.btnAutoTagCopied);
    showToast(L.toastAutoTagCopied, 2600);
  };
  $('btnAutoTagGotIt').onclick = () => {
    state.prefs.autoTagGuided = true;
    try { localStorage.setItem('agy-stickers-autotag-guided', '1'); } catch {}
    $('autoTagGuide').classList.add('hidden');
    persistPrefs({ autoTagGuided: true });
  };

  $('btnDrawerClose').onclick = $('drawerBackdrop').onclick = () => closeDrawer();
  $('btnDrawerPin').onclick = async () => {
    if (!state.editingId || drawerBusy) return;
    await togglePinSticker(state.editingId);
    const cur = state.stickers.find((x) => x.id === state.editingId);
    if (cur) {
      const pinBtn = $('btnDrawerPin');
      pinBtn.classList.toggle('active', Boolean(cur.pinned));
      pinBtn.innerHTML = cur.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;
    }
  };
  $('btnClearKw').onclick = () => {
    $('editKeywords').value = '';
    $('editKeywords').focus();
  };
  $('btnSave').onclick = () => saveDrawer(false);
  $('btnSaveNext').onclick = () => saveDrawer(true);
  $('btnDelete').onclick = async () => {
    if (!state.editingId || drawerBusy) return;
    const id = state.editingId;
    setDrawerBusy(true);
    try {
      await callTool('ui_delete', { id });
      state.mediaCache.delete(id);
      state.selectedIds.delete(id);
      setDrawerBusy(false);
      closeDrawer({ force: true });
      await refreshLibrary();
      showToast(t().toastDeleted);
    } catch (err) {
      showToast(t().toastDeleteFail(err.message), 3000);
    } finally {
      setDrawerBusy(false);
    }
  };

  window.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      (!$('themePopover').classList.contains('hidden') || !$('packPopover').classList.contains('hidden'))
    ) {
      closeMenus();
      return;
    }
    if (state.ctxStickerId && e.key === 'Escape') return closeContextCard();
    if (splitModal.isOpen()) return void (e.key === 'Escape' && $('btnSplitClose').click());
    if (!$('apiDrawer').classList.contains('hidden')) return void (e.key === 'Escape' && byokDrawer.closeApiDrawer());
    if (!$('drawer').classList.contains('hidden')) {
      if (e.key === 'Escape') closeDrawer();
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        saveDrawer(true);
      }
      return;
    }
    if ((state.selectedIds.size > 0 || state.clearAllPrompt) && e.key === 'Escape') {
      clearSelection();
      return;
    }
    if (
      state.selectedIds.size > 0 &&
      e.key === 'Delete' &&
      !e.repeat &&
      !e.isComposing &&
      e.keyCode !== 229 &&
      !bulkDeleteBusy &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      $('themePopover').classList.contains('hidden') &&
      $('packPopover').classList.contains('hidden') &&
      (!state.ctxStickerId || state.ctxStickerId === '__bulk__') &&
      !e.target?.isContentEditable &&
      !e.target?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]')
    ) {
      e.preventDefault();
      if (state.ctxStickerId === '__bulk__') closeContextCard();
      runBulkDelete(false);
    }
  });

  const isExternalFileDrag = (e) => {
    const types = e?.dataTransfer?.types;
    return Boolean(types && Array.from(types).includes('Files'));
  };

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    dragDepth++;
    $('dropOverlay').classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => {
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  });
  window.addEventListener('dragleave', (e) => {
    if (dragDepth <= 0) return;
    if (!isExternalFileDrag(e)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) $('dropOverlay').classList.add('hidden');
  });
  window.addEventListener('drop', async (e) => {
    const isFiles = isExternalFileDrag(e);
    dragDepth = 0;
    $('dropOverlay').classList.add('hidden');
    if (!isFiles) return;
    e.preventDefault();
    const snapshot = snapshotDropSources(e.dataTransfer);
    const L = t();
    if (snapshot.hasDir || snapshot.dropItems.some((it) => it.handlePromise)) showToast(L.toastScanningDrop, 10000);
    const files = await resolveDroppedFiles(snapshot);
    await dropUploader.uploadTransferBatch(files, {
      onEmpty: () => showToast(L.toastNoDropImages, 3200),
    });
  });

  const isOverlayShown = (id) => {
    const node = $(id);
    return Boolean(node && !node.classList.contains('hidden'));
  };
  const isEditableEl = (node) => {
    const target = node?.nodeType === 3 ? node.parentElement : node;
    if (!target) return false;
    const tag = String(target.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (target.isContentEditable) return true;
    return Boolean(target.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
  };
  const isDefiniteMediaOrZip = (file) => {
    const name = String(file?.name || '').trim();
    const mime = String(file?.type || '').trim().toLowerCase();
    return (
      /\.zip$/i.test(name) ||
      mime === 'application/zip' ||
      mime === 'application/x-zip-compressed' ||
      MEDIA_EXT_RE.test(name) ||
      mime.startsWith('image/')
    );
  };
  const collectClipboardFiles = (cd) => {
    if (!cd) return [];
    const fromItems = [];
    for (const it of Array.from(cd.items || [])) {
      if (!it || it.kind !== 'file' || typeof it.getAsFile !== 'function') continue;
      try {
        const f = it.getAsFile();
        if (f && f.size > 0) fromItems.push(f);
      } catch {}
    }
    if (fromItems.length > 0) return fromItems;
    return Array.from(cd.files || []).filter((f) => f && f.size > 0);
  };

  window.addEventListener('paste', (e) => {
    if (
      isOverlayShown('drawer') ||
      isOverlayShown('apiDrawer') ||
      splitModal.isOpen() ||
      isOverlayShown('themePopover') ||
      isOverlayShown('packPopover')
    ) {
      return;
    }
    if (isEditableEl(e?.target) || isEditableEl(document.activeElement)) return;
    const files = collectClipboardFiles(e?.clipboardData);
    if (files.length === 0) return;
    // Cancel default synchronously for definite image/ZIP pastes so Chromium respects preventDefault
    if (files.some(isDefiniteMediaOrZip)) e.preventDefault?.();
    dropUploader.uploadTransferBatch(files, {
      onMatched: () => {
        if (!e.defaultPrevented) e.preventDefault?.();
      },
    });
  });
}

function applyThemeFromContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
}

app.onhostcontextchanged = applyThemeFromContext;
app.ontoolresult = () => { refreshLibrary({ silent: true }).catch(() => {}); };

let lastFocusRefresh = 0;
const syncStudioOnResume = () => {
  if (document.hidden || Date.now() - lastFocusRefresh < 1200) return;
  lastFocusRefresh = Date.now();
  refreshLibrary({ silent: true }).catch(() => {});
};
window.addEventListener('focus', syncStudioOnResume);
document.addEventListener('visibilitychange', syncStudioOnResume);

bindEvents();
applyPrefsToDom();

await app.connect();
applyThemeFromContext(app.getHostContext());

const caps = app.getHostCapabilities() || {};
state.canMessage = Boolean(caps.message);
state.canUpdateContext = Boolean(caps.updateModelContext);
applyPrefsToDom();

try {
  await refreshLibrary();
} catch (err) {
  showToast(err?.message || t().toastIndexWarning, 4500);
}
