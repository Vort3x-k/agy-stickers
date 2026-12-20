import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps/app-with-deps';
import {
  LOCALE_PH,
  LOCALE_TEXT,
  LOCALE_TITLE,
  MOOD_COLORS,
  SVG_CHECK,
  SVG_PEN,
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

async function callTool(name, args = {}, opts) {
  const res = await app.callServerTool({ name, arguments: args }, opts);
  if (res?.isError) throw new Error(res.content?.[0]?.text || 'Failed');
  return res?.structuredContent;
}

const mediaLoader = createMediaLoader(callTool);

function closeMenus() {
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
}

let refreshInFlight = false;
let refreshQueued = false;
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

async function refreshLibrary({ silent = false } = {}) {
  if (refreshInFlight) {
    if (!silent) refreshQueued = true;
    return false;
  }
  refreshInFlight = true;
  try {
    const sc = await callTool('ui_list');
    if (!sc) return false;
    const nextSig = `${sc.updatedAt || ''}|${(sc.stickers || []).length}|${sc.stats?.pendingTag || 0}|${sc.stats?.annotated || 0}|${sc.prefs?.lang || ''}|${sc.prefs?.aiCooldownLevel || ''}|${sc.usageSummary?.coolingCount || 0}|${sc.usageSummary?.mutedCount || 0}|${sc.usageSummary?.globalTau || 0}|${sc.usageSummary?.coolingSig || ''}`;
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
      state.prefs = { ...state.prefs, ...sc.prefs };
      if (!state.canUpdateContext && state.prefs.clickMode === 'attach') {
        state.prefs.clickMode = state.canMessage ? 'send' : 'copy';
      }
      applyPrefsToDom();
    }
    if (state.tab === 'pending' && !(state.stats.pendingTag > 0)) state.tab = 'all';
    renderAll();
    schedulePendingLiveSync();
    return true;
  } finally {
    refreshInFlight = false;
    if (refreshQueued) {
      refreshQueued = false;
      refreshLibrary({ silent: false }).catch(() => {});
    }
  }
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

  for (const b of $('surfacePicker').querySelectorAll('.menu-opt')) b.textContent = L.surfaces[b.dataset.surface] || b.dataset.surface;
  for (const b of $('densityPicker').querySelectorAll('.menu-opt')) b.textContent = L.densities[b.dataset.density] || b.dataset.density;
  for (const b of $('cooldownLevelPicker').querySelectorAll('.menu-opt')) b.textContent = L.cooldownLevels[b.dataset.cooldown] || b.dataset.cooldown;
  for (const b of $('aiPolicyGroup').querySelectorAll('.policy-btn')) b.textContent = L.aiPolicies[b.dataset.policy] || b.dataset.policy;
  for (const b of $('clickModeGroup').querySelectorAll('.seg-btn')) b.textContent = L.clickModes[b.dataset.mode] || b.dataset.mode;
  if (splitModal.isOpen()) splitModal.renderModal();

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
  for (const [groupId, attr, val] of [
    ['surfacePicker', 'surface', state.prefs.surface],
    ['densityPicker', 'density', state.prefs.density],
    ['cooldownLevelPicker', 'cooldown', state.prefs.aiCooldownLevel || 'balanced'],
    ['clickModeGroup', 'mode', state.prefs.clickMode],
  ]) {
    for (const b of $(groupId).querySelectorAll('button')) b.classList.toggle('active', b.dataset[attr] === val);
  }
  applyStaticLocaleText();
}

async function persistPrefs(partial) {
  state.prefs = { ...state.prefs, ...partial };
  applyPrefsToDom();
  renderAll();
  try {
    await callTool('ui_save_prefs', partial);
    if (partial.aiCooldownLevel) await refreshLibrary({ silent: true });
  } catch {}
}

function filteredStickers() {
  const q = state.query.trim().toLowerCase();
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
    .sort((a, b) => (Boolean(b.pinned) !== Boolean(a.pinned) ? (b.pinned ? 1 : -1) : (b.useCount || 0) - (a.useCount || 0)));
}

function renderMoodBar() {
  const bar = $('moodBar');
  const st = state.stats;
  if (!st.total) return void bar.classList.add('hidden');
  bar.classList.remove('hidden');
  bar.innerHTML = '';
  const L = t();
  for (const [cat, cnt] of Object.entries(st.categories || {}).sort((a, b) => b[1] - a[1])) {
    if (!cnt) continue;
    const seg = el('div', {
      className: 'mood-seg',
      title: L.moodTip(catDisplayName(cat), cnt),
      onclick: () => {
        state.category = state.category === cat ? '' : cat;
        renderAll();
      },
    });
    seg.style.flex = String(cnt);
    seg.style.background = own(MOOD_COLORS, cat) || '#94a3b8';
    bar.appendChild(seg);
  }
}

function renderPinnedShelf() {
  const shelf = $('pinnedShelf');
  const strip = $('pinnedStrip');
  const pinned = state.stickers.filter((s) => s.pinned);
  if (state.selectMode || pinned.length === 0 || state.tab === 'pinned' || state.query.trim()) return void shelf.classList.add('hidden');
  shelf.classList.remove('hidden');
  strip.innerHTML = '';
  const L = t();
  for (const s of pinned.slice(0, 14)) {
    const img = el('img', { alt: s.name, dataset: { id: s.id } });
    strip.appendChild(
      el('button', { className: 'pin-mini', title: L.pinMiniTip(s.token), onclick: (e) => onStickerClick(s, e) }, img, el('span', { textContent: s.name })),
    );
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

function renderBulkBar(visibleItems = state.renderedItems) {
  const bar = $('bulkBar');
  $('btnSelectMode').classList.toggle('active', state.selectMode);
  if (!state.selectMode || state.stickers.length === 0) return void bar.classList.add('hidden');

  const L = t();
  const visibleIds = visibleItems.map((s) => s.id);
  const selCount = state.selectedIds.size;
  const allVisible = visibleIds.length > 0 && visibleIds.every((id) => state.selectedIds.has(id));

  $('bulkCount').textContent = L.bulkSelected(selCount, visibleIds.length);
  $('btnBulkSelectAll').textContent = allVisible ? L.btnBulkDeselectAll : L.btnBulkSelectAll;
  $('btnBulkSelectAll').disabled = visibleIds.length === 0;

  const delBtn = $('btnBulkDelete');
  const armDel = state.bulkConfirm === 'selected' && selCount > 0;
  delBtn.disabled = selCount === 0;
  delBtn.classList.toggle('armed', armDel);
  delBtn.textContent = armDel ? L.btnBulkDeleteConfirm(selCount) : L.btnBulkDelete(selCount);

  const clrBtn = $('btnBulkClearAll');
  const armClr = state.bulkConfirm === 'clear';
  clrBtn.disabled = state.stickers.length === 0;
  clrBtn.classList.toggle('armed', armClr);
  clrBtn.textContent = armClr ? L.btnBulkClearAllConfirm(state.stickers.length) : L.btnBulkClearAll;

  $('btnBulkDone').textContent = L.btnBulkDone;
  bar.classList.remove('hidden');
}

function syncSelectionDom(visibleItems = state.renderedItems) {
  const grid = $('grid');
  grid.classList.toggle('select-mode', state.selectMode);
  for (const card of grid.children) {
    const id = card.dataset?.id;
    if (!id) continue;
    const isSelected = state.selectMode && state.selectedIds.has(id);
    if (card.classList.contains('is-selected') !== isSelected) {
      card.classList.toggle('is-selected', isSelected);
      const chk = card.querySelector('.card-check');
      if (chk) chk.innerHTML = isSelected ? SVG_CHECK : '';
    }
  }
  renderPinnedShelf();
  renderBulkBar(visibleItems);
}

function exitSelectMode({ syncDom = true } = {}) {
  state.selectMode = false;
  state.selectedIds.clear();
  state.lastSelectedId = null;
  clearBulkConfirm();
  $('btnSelectMode').classList.remove('active');
  $('bulkBar').classList.add('hidden');
  if (syncDom) syncSelectionDom();
}

function renderAll() {
  mediaLoader.clearPending();
  const validIds = new Set(state.stickers.map((s) => s.id));
  for (const id of Array.from(state.selectedIds)) if (!validIds.has(id)) state.selectedIds.delete(id);
  if (state.stickers.length === 0 && state.selectMode) exitSelectMode({ syncDom: false });

  const L = t();
  const st = state.stats;
  $('totalPill').textContent = String(st.total);
  $('statsLine').textContent = L.statsLine(st);

  renderMoodBar();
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

  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    const tab = btn.dataset.tab;
    btn.classList.toggle('active', tab === state.tab);
    btn.textContent = tab === 'pending' ? L.tabs.pending(st.pendingTag) : tab === 'pinned' ? L.tabs.pinned(st.pinned) : (L.tabs[tab] || tab);
  }

  const catRow = $('catRow');
  catRow.innerHTML = '';
  catRow.appendChild(
    el('button', {
      className: `chip${state.category === '' ? ' active' : ''}`,
      textContent: L.allTags,
      onclick: () => {
        state.category = '';
        renderAll();
      },
    }),
  );
  for (const cat of state.categories) {
    const cnt = st.categories?.[cat] || 0;
    if (cnt === 0 && state.category !== cat) continue;
    catRow.appendChild(
      el('button', {
        className: `chip${state.category === cat ? ' active' : ''}`,
        textContent: `${catDisplayName(cat)} · ${cnt}`,
        onclick: () => {
          state.category = state.category === cat ? '' : cat;
          renderAll();
        },
      }),
    );
  }

  syncCategorySelectOptions();

  const items = filteredStickers();
  state.renderedItems = items;
  renderBulkBar(items);
  const grid = $('grid');
  grid.classList.toggle('select-mode', state.selectMode);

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
    const isSelected = state.selectMode && state.selectedIds.has(s.id);
    const img = el('img', { alt: s.name, dataset: { id: s.id } });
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
        state.manualQueueMode = false;
        openDrawer(s.id);
      },
    });

    const card = el(
      'div',
      {
        className: `card${s.pinned ? ' is-pinned' : ''}${isSelected ? ' is-selected' : ''}`,
        dataset: { id: s.id },
        title: `${s.token}\n${s.keywords || L.cardPendingTip}${s.lore ? `\n${s.lore}` : ''}`,
      },
      chk,
      s.animated ? el('span', { className: 'badge-gif', textContent: 'GIF' }) : null,
      s.pendingTag
        ? el('span', { className: 'badge-dot pending', title: L.cardPendingTip })
        : s.annotated
          ? el('span', { className: 'badge-dot annotated', title: L.cardAnnotatedTip })
          : null,
      el('div', { className: 'card-thumb' }, img),
      el('div', { className: 'card-name', textContent: s.name }),
      el('div', { className: 'card-tools' }, pinBtn, editBtn),
    );
    card.style.setProperty('--tilt', `${idx % 2 === 0 ? -1.1 : 1.1}deg`);
    card.onclick = (e) => {
      if (state.selectMode) {
        clearBulkConfirm();
        if (e.shiftKey && state.lastSelectedId) {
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
        return;
      }
      card.classList.add('stamped');
      setTimeout(() => card.classList.remove('stamped'), 140);
      onStickerClick(s, e);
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

async function onStickerClick(s, evt) {
  if (evt && typeof evt.clientX === 'number' && evt.clientX > 0) spawnConfetti(evt.clientX, evt.clientY);
  const L = t();
  const mode = state.prefs.clickMode;

  if (mode === 'send' && state.canMessage) {
    try {
      const res = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: s.token }] });
      if (!res?.isError) return void showToast(L.toastSent(s.token));
    } catch {}
  }

  if (mode === 'attach' && state.canUpdateContext) {
    try {
      const catLabel = catDisplayName(s.category);
      await app.updateModelContext({
        content: [
          {
            type: 'text',
            text:
              activeLang() === 'zh'
                ? `用户附带了个人表情 ${s.token}（分类：${catLabel}；含义：${s.keywords || s.name}）`
                : `User attached personal sticker ${s.token} (category: ${catLabel}; meaning: ${s.keywords || s.name})`,
            _meta: { 'com.google.antigravity/ui': { label: s.name } },
          },
        ],
      });
      await copyTextFallback(s.token);
      return void showToast(L.toastAttached(s.name));
    } catch {}
  }

  await copyTextFallback(s.token);
  showToast(L.toastCopied(s.token));
}

function rollRandomSticker() {
  const pool = state.renderedItems;
  if (pool.length === 0) return void showToast(t().toastNoRandom);
  const cards = Array.from($('grid').querySelectorAll('.card'));
  let step = 0;
  const totalSteps = Math.min(7, pool.length + 2);
  let lastCard = null;
  const tick = () => {
    lastCard?.classList.remove('dice-hit');
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const card = cards.find((c) => c.dataset.id === pick.id);
    if (card) {
      card.classList.add('dice-hit');
      lastCard = card;
    }
    if (++step < totalSteps) return void setTimeout(tick, 65 + step * 18);
    const rect = card?.getBoundingClientRect();
    if (rect) spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onStickerClick(pick);
    setTimeout(() => card?.classList.remove('dice-hit'), 900);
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

function openDrawer(id) {
  const s = state.stickers.find((item) => item.id === id);
  if (!s) return;
  const L = t();
  state.editingId = id;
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

function closeDrawer() {
  state.editingId = null;
  state.manualQueueMode = false;
  setDrawerOpen('drawer', false);
}

async function saveDrawer(goNext = false) {
  if (!state.editingId) return;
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
  const metaChanged =
    !cur ||
    nextName !== cur.name ||
    nextCat !== (cur.category || '日常反应') ||
    nextKw !== (cur.keywords || '') ||
    nextLore !== (cur.lore || '');
  const policyChanged = !cur || nextPolicy !== (cur.aiPolicy || 'normal');
  try {
    await callTool(
      'ui_update',
      policyChanged && !metaChanged
        ? { id: curId, ai_policy: nextPolicy }
        : {
            id: curId,
            new_name: nextName,
            category: nextCat,
            keywords: nextKw,
            lore: nextLore,
            ai_policy: nextPolicy,
          },
    );
    showToast(L.toastSaved);
    await refreshLibrary();
    if (goNext) {
      if (state.manualQueueMode) {
        const nextPending = state.stickers.find((s) => s.pendingTag && s.id !== curId);
        if (nextPending) return openDrawer(nextPending.id);
        closeDrawer();
        return void showToast(L.toastManualEmpty);
      }
      if (fallbackNext) return openDrawer(fallbackNext.id);
    }
    closeDrawer();
  } catch (err) {
    showToast(L.toastSaveFail(err.message), 3200);
  }
}

async function loadDemoPack() {
  try {
    const sc = await callTool('ui_load_demo_pack', { lang: activeLang() });
    await refreshLibrary();
    showToast(t().toastDemoOk(sc?.added || 0));
  } catch (err) {
    showToast(err.message, 3000);
  }
}

async function runBulkDelete(clearAll) {
  const ids = Array.from(state.selectedIds);
  if (!clearAll && ids.length === 0) return;
  if (clearAll && state.stickers.length === 0) return;
  const kind = clearAll ? 'clear' : 'selected';
  if (state.bulkConfirm !== kind) {
    armBulkConfirm(kind);
    return renderBulkBar(state.renderedItems);
  }
  clearBulkConfirm();
  const L = t();
  try {
    const sc = await callTool('ui_delete_batch', clearAll ? { clearAll: true } : { ids });
    if (clearAll) {
      state.mediaCache.clear();
      exitSelectMode({ syncDom: false });
    } else {
      for (const id of sc?.deletedIds || ids) {
        state.mediaCache.delete(id);
        state.selectedIds.delete(id);
      }
      if (state.selectedIds.size === 0) exitSelectMode({ syncDom: false });
    }
    const count = sc?.deletedCount ?? (clearAll ? state.stickers.length : ids.length);
    await refreshLibrary();
    showToast(clearAll ? L.toastClearedAll(count) : L.toastBulkDeleted(count), clearAll ? 3200 : 2600);
  } catch (err) {
    showToast(L.toastDeleteFail(err.message), 3200);
  }
}

function bindEvents() {
  $('btnLangToggle').onclick = () => persistPrefs({ lang: activeLang() === 'zh' ? 'en' : 'zh' });
  $('searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderAll();
  });
  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      renderAll();
    };
  }
  for (const [groupId, prefKey, attr] of [
    ['clickModeGroup', 'clickMode', 'mode'],
    ['surfacePicker', 'surface', 'surface'],
    ['densityPicker', 'density', 'density'],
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
    if (!e.target.closest?.('.menu-popover, #btnThemeMenu, #btnPackMenu')) closeMenus();
  });

  $('btnAddFiles').onclick = $('btnEmptyAdd').onclick = () => $('fileInput').click();
  $('btnEmptyFolder').onclick = () => $('folderInput').click();
  $('btnImportFolder').onclick = () => { closeMenus(); $('folderInput').click(); };
  $('btnImportZip').onclick = () => { closeMenus(); $('zipInput').click(); };
  $('btnMenuSplitSheet').onclick = () => { closeMenus(); $('splitInput').click(); };
  $('btnDrawerSplit').onclick = () => {
    if (state.editingId) splitModal.openForExistingSticker(state.editingId);
  };
  $('fileInput').onchange = $('folderInput').onchange = (e) => {
    dropUploader.uploadImageFiles(e.target.files);
    e.target.value = '';
  };
  $('zipInput').onchange = (e) => {
    dropUploader.uploadZipFile(e.target.files?.[0]);
    e.target.value = '';
  };
  $('splitInput').onchange = (e) => {
    splitModal.openForLocalFile(e.target.files?.[0]);
    e.target.value = '';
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

  $('btnSelectMode').onclick = () => {
    closeMenus();
    if (state.selectMode) return exitSelectMode();
    if (state.stickers.length === 0) return void showToast(t().toastEmptyAlready, 2200);
    state.selectMode = true;
    clearBulkConfirm();
    syncSelectionDom();
  };
  $('btnClearAllMenu').onclick = () => {
    closeMenus();
    if (state.stickers.length === 0) return void showToast(t().toastEmptyAlready, 2200);
    state.selectMode = true;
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
  $('btnBulkDone').onclick = () => exitSelectMode();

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

  $('btnDrawerClose').onclick = $('drawerBackdrop').onclick = closeDrawer;
  $('btnDrawerPin').onclick = async () => {
    if (!state.editingId) return;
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
    if (!state.editingId) return;
    const id = state.editingId;
    try {
      await callTool('ui_delete', { id });
      state.mediaCache.delete(id);
      closeDrawer();
      await refreshLibrary();
      showToast(t().toastDeleted);
    } catch (err) {
      showToast(t().toastDeleteFail(err.message), 3000);
    }
  };

  window.addEventListener('keydown', (e) => {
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
    if (state.selectMode && e.key === 'Escape') exitSelectMode();
  });

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    $('dropOverlay').classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) $('dropOverlay').classList.add('hidden');
  });
  window.addEventListener('drop', async (e) => {
    e.preventDefault();
    dragDepth = 0;
    $('dropOverlay').classList.add('hidden');
    const snapshot = snapshotDropSources(e.dataTransfer);
    const L = t();
    if (snapshot.hasDir || snapshot.dropItems.some((it) => it.handlePromise)) showToast(L.toastScanningDrop, 10000);
    const files = await resolveDroppedFiles(snapshot);
    const zips = files.filter((f) => /\.zip$/i.test(f.name));
    const imgs = files.filter((f) => !/\.zip$/i.test(f.name) && (MEDIA_EXT_RE.test(f.name) || (f.type && f.type.startsWith('image/'))));
    if (zips.length === 0 && imgs.length === 0) return void showToast(L.toastNoDropImages, 3200);
    for (const z of zips) await dropUploader.uploadZipFile(z);
    if (imgs.length > 0) await dropUploader.uploadImageFiles(imgs);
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
if (!state.canUpdateContext && !state.canMessage) {
  state.prefs.clickMode = 'copy';
  $('clickModeGroup').classList.add('hidden');
} else if (!state.canUpdateContext) {
  state.prefs.clickMode = 'send';
  for (const b of $('clickModeGroup').querySelectorAll('.seg-btn')) {
    if (b.dataset.mode === 'attach') b.classList.add('hidden');
  }
}
applyPrefsToDom();

await refreshLibrary();
