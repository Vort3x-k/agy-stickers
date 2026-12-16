import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps/app-with-deps';

const app = new App({ name: 'AGY Stickers Studio', version: '1.0.0' }, {});

const MOOD_COLORS = {
  开心大笑: '#f59e0b',
  可爱卖萌: '#fb7185',
  疑惑思考: '#38bdf8',
  无语吐槽: '#8b5cf6',
  震惊离谱: '#f97316',
  点赞收到: '#10b981',
  委屈崩溃: '#6366f1',
  调侃阴阳: '#ec4899',
  敷衍摸鱼: '#64748b',
  日常反应: '#14b8a6',
};

const SVG_STAR_OUTLINE =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const SVG_STAR_FILLED =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const SVG_PEN =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

const state = {
  stickers: [],
  categories: [],
  stats: { total: 0, animated: 0, annotated: 0, pendingTag: 0, pinned: 0, categories: {} },
  prefs: { surface: 'auto', density: 'cozy', clickMode: 'attach' },
  tab: 'all',
  category: '',
  query: '',
  editingId: null,
  mediaCache: new Map(),
  canMessage: false,
  canUpdateContext: false,
};

const $ = (id) => document.getElementById(id);

let toastTimer = null;
function showToast(msg, ms = 2400) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

function spawnConfetti(x, y) {
  const layer = $('fxLayer');
  const colors = ['#f25c3b', '#f59e0b', '#10b981', '#38bdf8', '#fb7185', '#a855f7'];
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement('span');
    dot.className = 'fx-dot';
    const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 24 + Math.random() * 24;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(ang) * dist - 10}px`);
    dot.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 240)}deg`);
    layer.appendChild(dot);
    setTimeout(() => dot.remove(), 580);
  }
}

// Batched media loader: packs up to 12 visible stickers into 1 single MCP RPC (10x faster gallery load!)
const pendingTargets = new Map(); // id -> Set<HTMLImageElement>
const inflightIds = new Set();
let batchFlushTimer = null;
let activeBatches = 0;
const MAX_CONCURRENT_BATCHES = 3;
const BATCH_CHUNK = 12;

function applyMediaUrlToDom(id, url, extraImgs = []) {
  for (const img of extraImgs) {
    if (img.isConnected && img.getAttribute('src') !== url) img.src = url;
  }
  for (const img of document.querySelectorAll('img[data-id]')) {
    if (img.dataset.id === id && !img.getAttribute('src')) img.src = url;
  }
}

function enqueueMedia(id, imgEl) {
  if (state.mediaCache.has(id)) {
    imgEl.src = state.mediaCache.get(id);
    return;
  }
  if (inflightIds.has(id)) return;
  let set = pendingTargets.get(id);
  if (!set) {
    set = new Set();
    pendingTargets.set(id, set);
  }
  set.add(imgEl);
  if (!batchFlushTimer) {
    batchFlushTimer = setTimeout(() => {
      batchFlushTimer = null;
      pumpMediaQueue();
    }, 12);
  }
}

function pumpMediaQueue() {
  while (activeBatches < MAX_CONCURRENT_BATCHES && pendingTargets.size > 0) {
    const ids = [];
    const targetsForIds = new Map();
    for (const [id, set] of pendingTargets) {
      const alive = [];
      for (const img of set) {
        if (img.isConnected) alive.push(img);
      }
      pendingTargets.delete(id);
      if (alive.length === 0) continue;
      if (state.mediaCache.has(id)) {
        const cached = state.mediaCache.get(id);
        applyMediaUrlToDom(id, cached, alive);
        continue;
      }
      if (inflightIds.has(id)) continue;
      inflightIds.add(id);
      ids.push(id);
      targetsForIds.set(id, alive);
      if (ids.length >= BATCH_CHUNK) break;
    }
    if (ids.length === 0) break;

    activeBatches++;
    app
      .callServerTool({ name: 'ui_media_batch', arguments: { ids } })
      .then((res) => {
        const map = res?.structuredContent?.items || {};
        for (const [id, imgs] of targetsForIds) {
          const url = map[id];
          if (!url) continue;
          state.mediaCache.set(id, url);
          applyMediaUrlToDom(id, url, imgs);
        }
      })
      .catch(() => {})
      .finally(() => {
        for (const id of ids) inflightIds.delete(id);
        activeBatches--;
        pumpMediaQueue();
      });
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      const id = img.dataset.id;
      observer.unobserve(img);
      if (id) enqueueMedia(id, img);
    }
  },
  { rootMargin: '140px' },
);

function applyPrefsToDom() {
  document.body.dataset.surface = state.prefs.surface || 'auto';
  document.body.dataset.density = state.prefs.density || 'cozy';

  for (const b of $('surfacePicker').querySelectorAll('.menu-opt')) {
    b.classList.toggle('active', b.dataset.surface === state.prefs.surface);
  }
  for (const b of $('densityPicker').querySelectorAll('.menu-opt')) {
    b.classList.toggle('active', b.dataset.density === state.prefs.density);
  }
  for (const b of $('clickModeGroup').querySelectorAll('.seg-btn')) {
    b.classList.toggle('active', b.dataset.mode === state.prefs.clickMode);
  }
}

async function persistPrefs(partial) {
  state.prefs = { ...state.prefs, ...partial };
  applyPrefsToDom();
  try {
    await app.callServerTool({ name: 'ui_save_prefs', arguments: partial });
  } catch {}
}

async function refreshLibrary() {
  const res = await app.callServerTool({ name: 'ui_list', arguments: {} });
  const sc = res?.structuredContent;
  if (!sc) return;
  state.stickers = sc.stickers || [];
  state.stats = sc.stats || state.stats;
  state.categories = sc.categories || [];
  if (sc.prefs) {
    state.prefs = { ...state.prefs, ...sc.prefs };
    if (!state.canUpdateContext && state.prefs.clickMode === 'attach') {
      state.prefs.clickMode = state.canMessage ? 'send' : 'copy';
    }
    applyPrefsToDom();
  }
  renderAll();
}

function filteredStickers() {
  const q = state.query.trim().toLowerCase();
  const list = state.stickers.filter((s) => {
    if (state.tab === 'pinned' && !s.pinned) return false;
    if (state.tab === 'gif' && !s.animated) return false;
    if (state.tab === 'pending' && !s.pendingTag) return false;
    if (state.tab === 'annotated' && !s.annotated) return false;
    if (state.category && s.category !== state.category) return false;
    if (q) {
      const hay = `${s.name} ${s.category} ${s.keywords}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return list.sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
    return (b.useCount || 0) - (a.useCount || 0);
  });
}

function renderMoodBar() {
  const bar = $('moodBar');
  const st = state.stats;
  if (!st.total) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  bar.innerHTML = '';
  const entries = Object.entries(st.categories || {}).sort((a, b) => b[1] - a[1]);
  for (const [cat, cnt] of entries) {
    if (!cnt) continue;
    const seg = document.createElement('div');
    seg.className = 'mood-seg';
    seg.style.flex = String(cnt);
    seg.style.background = MOOD_COLORS[cat] || '#94a3b8';
    seg.title = `${cat}：${cnt} 张（点击筛选）`;
    seg.onclick = () => {
      state.category = state.category === cat ? '' : cat;
      renderAll();
    };
    bar.appendChild(seg);
  }
}

function renderPinnedShelf() {
  const shelf = $('pinnedShelf');
  const strip = $('pinnedStrip');
  const pinned = state.stickers.filter((s) => s.pinned);
  if (pinned.length === 0 || state.tab === 'pinned' || state.query.trim()) {
    shelf.classList.add('hidden');
    return;
  }
  shelf.classList.remove('hidden');
  strip.innerHTML = '';
  for (const s of pinned.slice(0, 14)) {
    const item = document.createElement('button');
    item.className = 'pin-mini';
    item.title = `${s.token}（点击立即使用）`;
    const img = document.createElement('img');
    img.alt = s.name;
    img.dataset.id = s.id;
    const lbl = document.createElement('span');
    lbl.textContent = s.name;
    item.append(img, lbl);
    item.onclick = (e) => onStickerClick(s, e);
    strip.appendChild(item);
    if (state.mediaCache.has(s.id)) img.src = state.mediaCache.get(s.id);
    else enqueueMedia(s.id, img);
  }
}

function renderAll() {
  pendingTargets.clear();
  const st = state.stats;
  $('totalPill').textContent = String(st.total);
  $('statsLine').textContent = `动图 ${st.animated} · 置顶 ${st.pinned || 0} · 已批注 ${st.annotated}`;

  renderMoodBar();
  renderPinnedShelf();

  const banner = $('tagBanner');
  if (st.pendingTag > 0) {
    $('pendingCount').textContent = String(st.pendingTag);
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    const t = btn.dataset.tab;
    btn.classList.toggle('active', t === state.tab);
    if (t === 'pending') {
      btn.textContent = st.pendingTag > 0 ? `待打标 (${st.pendingTag})` : '待打标';
    } else if (t === 'pinned') {
      btn.textContent = st.pinned > 0 ? `常用置顶 (${st.pinned})` : '常用置顶';
    }
  }

  const catRow = $('catRow');
  catRow.innerHTML = '';
  const allChip = document.createElement('button');
  allChip.className = `chip${state.category === '' ? ' active' : ''}`;
  allChip.textContent = '全部分类';
  allChip.onclick = () => {
    state.category = '';
    renderAll();
  };
  catRow.appendChild(allChip);

  for (const cat of state.categories) {
    const cnt = st.categories?.[cat] || 0;
    if (cnt === 0 && state.category !== cat) continue;
    const btn = document.createElement('button');
    btn.className = `chip${state.category === cat ? ' active' : ''}`;
    btn.textContent = `${cat} · ${cnt}`;
    btn.onclick = () => {
      state.category = state.category === cat ? '' : cat;
      renderAll();
    };
    catRow.appendChild(btn);
  }

  const sel = $('editCat');
  if (sel.options.length === 0 && state.categories.length > 0) {
    for (const c of state.categories) {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    }
  }

  const items = filteredStickers();
  const empty = $('emptyState');
  const grid = $('grid');
  if (state.stickers.length === 0) {
    empty.classList.remove('hidden');
    grid.innerHTML = '';
    return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = '';

  if (items.length === 0) {
    const tip = document.createElement('div');
    tip.style.cssText = 'grid-column:1/-1;text-align:center;padding:38px 16px;color:var(--s-sub);';
    tip.textContent = '没有找到匹配的表情，试试换个情绪词或切换分类';
    grid.appendChild(tip);
    return;
  }

  items.forEach((s, idx) => {
    const card = document.createElement('div');
    card.className = `card${s.pinned ? ' is-pinned' : ''}`;
    card.dataset.id = s.id;
    card.style.setProperty('--tilt', `${idx % 2 === 0 ? -1.1 : 1.1}deg`);
    card.title = `${s.token}\n${s.keywords || '待识别打标'}`;

    const thumb = document.createElement('div');
    thumb.className = 'card-thumb';
    const img = document.createElement('img');
    img.alt = s.name;
    img.dataset.id = s.id;
    thumb.appendChild(img);

    if (s.animated) {
      const gifTag = document.createElement('span');
      gifTag.className = 'badge-gif';
      gifTag.textContent = 'GIF';
      card.appendChild(gifTag);
    }
    if (s.pendingTag) {
      const dot = document.createElement('span');
      dot.className = 'badge-dot pending';
      dot.title = '待打标';
      card.appendChild(dot);
    } else if (s.annotated) {
      const dot = document.createElement('span');
      dot.className = 'badge-dot annotated';
      dot.title = '人工已批注';
      card.appendChild(dot);
    }

    const tools = document.createElement('div');
    tools.className = 'card-tools';

    const pinBtn = document.createElement('button');
    pinBtn.className = `card-mini-btn${s.pinned ? ' pinned' : ''}`;
    pinBtn.title = s.pinned ? '取消置顶' : '置顶到常用';
    pinBtn.innerHTML = s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;
    pinBtn.onclick = async (e) => {
      e.stopPropagation();
      await togglePinSticker(s.id);
    };

    const editBtn = document.createElement('button');
    editBtn.className = 'card-mini-btn edit-only';
    editBtn.title = '批注纠偏';
    editBtn.innerHTML = SVG_PEN;
    editBtn.onclick = (e) => {
      e.stopPropagation();
      openDrawer(s.id);
    };
    tools.append(pinBtn, editBtn);

    const name = document.createElement('div');
    name.className = 'card-name';
    name.textContent = s.name;

    card.append(thumb, name, tools);
    card.onclick = (e) => {
      card.classList.add('stamped');
      setTimeout(() => card.classList.remove('stamped'), 140);
      onStickerClick(s, e);
    };
    grid.appendChild(card);

    if (state.mediaCache.has(s.id)) img.src = state.mediaCache.get(s.id);
    else observer.observe(img);
  });
}

async function togglePinSticker(id) {
  try {
    const res = await app.callServerTool({ name: 'ui_toggle_pin', arguments: { id } });
    const pinned = res?.structuredContent?.sticker?.pinned;
    await refreshLibrary();
    showToast(pinned ? '已置顶到常用顺手栏' : '已取消置顶');
  } catch {}
}

async function copyTextFallback(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}
    ta.remove();
    return ok;
  }
}

async function onStickerClick(s, evt) {
  if (evt && typeof evt.clientX === 'number' && evt.clientX > 0) {
    spawnConfetti(evt.clientX, evt.clientY);
  }
  const token = s.token;
  const mode = state.prefs.clickMode;

  if (mode === 'send' && state.canMessage) {
    try {
      const res = await app.sendMessage({
        role: 'user',
        content: [{ type: 'text', text: token }],
      });
      if (!res?.isError) {
        showToast(`已发出 ${token}`);
        return;
      }
    } catch {}
  }

  if (mode === 'attach' && state.canUpdateContext) {
    try {
      await app.updateModelContext({
        content: [
          {
            type: 'text',
            text: `用户附带了个人表情 ${token}（分类：${s.category}；含义：${s.keywords || s.name}）`,
            _meta: { 'com.google.antigravity/ui': { label: s.name } },
          },
        ],
      });
      await copyTextFallback(token);
      showToast(`已附带「${s.name}」胶囊（同时已复制暗号）`);
      return;
    } catch {}
  }

  await copyTextFallback(token);
  showToast(`已复制暗号 ${token}`);
}

function rollRandomSticker() {
  const pool = filteredStickers();
  if (pool.length === 0) {
    showToast('当前列表没有可抽取的表情');
    return;
  }
  const cards = Array.from($('grid').querySelectorAll('.card'));
  let step = 0;
  const totalSteps = Math.min(7, pool.length + 2);
  let lastCard = null;
  const tick = () => {
    if (lastCard) lastCard.classList.remove('dice-hit');
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const card = cards.find((c) => c.dataset.id === pick.id);
    if (card) {
      card.classList.add('dice-hit');
      lastCard = card;
    }
    step++;
    if (step < totalSteps) {
      setTimeout(tick, 65 + step * 18);
    } else {
      const rect = card?.getBoundingClientRect();
      if (rect) spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
      onStickerClick(pick);
      setTimeout(() => card?.classList.remove('dice-hit'), 900);
    }
  };
  tick();
}

function openDrawer(id) {
  const s = state.stickers.find((item) => item.id === id);
  if (!s) return;
  state.editingId = id;
  $('editName').value = s.name;
  $('editCat').value = s.category || '日常反应';
  $('editKeywords').value = s.keywords || '';

  const pinBtn = $('btnDrawerPin');
  pinBtn.classList.toggle('active', Boolean(s.pinned));
  pinBtn.innerHTML = s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;

  const stEl = $('drawerStatus');
  if (s.pendingTag) {
    stEl.textContent = '待打标';
    stEl.className = 'status-pill warn';
  } else if (s.annotated) {
    stEl.textContent = '✓ 已人工批注';
    stEl.className = 'status-pill ok';
  } else {
    stEl.textContent = 'AI 自动识别';
    stEl.className = 'status-pill';
  }

  $('drawerMeta').textContent = `${s.ext.toUpperCase()}${s.animated ? ' · 动图' : ''}${s.width ? ` · ${s.width}×${s.height}` : ''}`;

  const img = $('drawerImg');
  img.removeAttribute('src');
  if (state.mediaCache.has(s.id)) img.src = state.mediaCache.get(s.id);
  else enqueueMedia(s.id, img);

  $('drawer').classList.remove('hidden');
  $('drawer').setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  state.editingId = null;
  $('drawer').classList.add('hidden');
  $('drawer').setAttribute('aria-hidden', 'true');
}

async function saveDrawer(goNext = false) {
  if (!state.editingId) return;
  const items = filteredStickers();
  const curIdx = items.findIndex((s) => s.id === state.editingId);
  const nextItem = curIdx >= 0 && curIdx + 1 < items.length ? items[curIdx + 1] : null;

  try {
    const res = await app.callServerTool({
      name: 'ui_update',
      arguments: {
        id: state.editingId,
        new_name: $('editName').value.trim(),
        category: $('editCat').value,
        keywords: $('editKeywords').value.trim(),
      },
    });
    if (res?.isError) throw new Error(res.content?.[0]?.text || '保存失败');
    showToast('✓ 批注已保存并即时同步');
    await refreshLibrary();
    if (goNext && nextItem) openDrawer(nextItem.id);
    else closeDrawer();
  } catch (err) {
    showToast(`保存失败：${err.message}`, 3200);
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`读取 ${file.name} 失败`));
    reader.readAsDataURL(file);
  });
}

async function uploadImageFiles(fileList) {
  const files = Array.from(fileList || []).filter(
    (f) => /\.(png|jpe?g|gif|webp)$/i.test(f.name) || f.type.startsWith('image/'),
  );
  if (files.length === 0) return;

  showToast(`正在导入 ${files.length} 张表情…`, 5000);
  let totalAdded = 0;
  let totalDup = 0;
  const chunkSize = 8;
  for (let i = 0; i < files.length; i += chunkSize) {
    const slice = files.slice(i, i + chunkSize);
    const payload = await Promise.all(
      slice.map(async (f) => ({ filename: f.name, data: await fileToBase64(f) })),
    );
    const res = await app.callServerTool({ name: 'ui_upload_files', arguments: { files: payload } });
    const sc = res?.structuredContent;
    if (sc) {
      totalAdded += sc.added || 0;
      totalDup += sc.duplicates || 0;
    }
  }
  await refreshLibrary();
  showToast(`导入完成：新增 ${totalAdded} 张${totalDup ? `，去重跳过 ${totalDup} 张` : ''}`);
}

async function uploadZipFile(file) {
  if (!file) return;
  showToast(`正在导入图包 ${file.name}…`, 5000);
  try {
    const data = await fileToBase64(file);
    const res = await app.callServerTool({ name: 'ui_import_zip', arguments: { data } });
    if (res?.isError) throw new Error(res.content?.[0]?.text || '导入失败');
    await refreshLibrary();
    showToast(`图包导入成功：新增 ${res.structuredContent?.added || 0} 张`);
  } catch (err) {
    showToast(`导入失败：${err.message}`, 3500);
  }
}

async function loadDemoPack() {
  try {
    const res = await app.callServerTool({ name: 'ui_load_demo_pack', arguments: {} });
    if (res?.isError) throw new Error(res.content?.[0]?.text || '载入失败');
    await refreshLibrary();
    showToast(`已载入 ${res.structuredContent?.added || 0} 张原创示例（含真 GIF 动图）`);
  } catch (err) {
    showToast(err.message, 3000);
  }
}

function closeMenus() {
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
}

function bindEvents() {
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

  for (const btn of $('clickModeGroup').querySelectorAll('.seg-btn')) {
    btn.onclick = () => persistPrefs({ clickMode: btn.dataset.mode });
  }

  $('btnRandom').onclick = rollRandomSticker;

  $('btnThemeMenu').onclick = (e) => {
    e.stopPropagation();
    const wasHidden = $('themePopover').classList.contains('hidden');
    closeMenus();
    if (wasHidden) $('themePopover').classList.remove('hidden');
  };
  $('btnPackMenu').onclick = (e) => {
    e.stopPropagation();
    const wasHidden = $('packPopover').classList.contains('hidden');
    closeMenus();
    if (wasHidden) $('packPopover').classList.remove('hidden');
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.menu-popover') && !e.target.closest?.('#btnThemeMenu') && !e.target.closest?.('#btnPackMenu')) {
      closeMenus();
    }
  });

  for (const b of $('surfacePicker').querySelectorAll('.menu-opt')) {
    b.onclick = () => persistPrefs({ surface: b.dataset.surface });
  }
  for (const b of $('densityPicker').querySelectorAll('.menu-opt')) {
    b.onclick = () => persistPrefs({ density: b.dataset.density });
  }

  $('btnAddFiles').onclick = () => $('fileInput').click();
  $('btnEmptyAdd').onclick = () => $('fileInput').click();
  $('fileInput').onchange = (e) => {
    uploadImageFiles(e.target.files);
    e.target.value = '';
  };

  $('btnImportZip').onclick = () => {
    closeMenus();
    $('zipInput').click();
  };
  $('zipInput').onchange = (e) => {
    uploadZipFile(e.target.files?.[0]);
    e.target.value = '';
  };

  $('btnExportZip').onclick = async () => {
    closeMenus();
    try {
      const res = await app.callServerTool({ name: 'ui_export_zip', arguments: {} });
      if (res?.isError) throw new Error(res.content?.[0]?.text || '导出失败');
      const p = res.structuredContent?.path;
      await copyTextFallback(p || '');
      showToast(`已导出 ${res.structuredContent?.count || 0} 张，路径已复制：${p}`, 4000);
    } catch (err) {
      showToast(`导出失败：${err.message}`, 3200);
    }
  };

  $('btnLoadDemo').onclick = loadDemoPack;
  $('btnMenuDemo').onclick = () => {
    closeMenus();
    loadDemoPack();
  };

  $('btnAutoTag').onclick = async () => {
    const prompt =
      '请按 agy-stickers 技能流程调用 prepare_tag_batch 和 read_file，用内置视觉能力把所有待打标表情自动起名、分类并调用 apply_tag_batch 保存。';
    if (state.canMessage) {
      try {
        const res = await app.sendMessage({
          role: 'user',
          content: [{ type: 'text', text: prompt }],
        });
        if (!res?.isError) {
          showToast('已触发 Antigravity 免 API Key 自动打标！');
          return;
        }
      } catch {}
    }
    await copyTextFallback(prompt);
    showToast('已复制自动打标指令，粘贴到聊天框发送即可免 Key 批量打标！', 3800);
  };

  // Drawer interactions + shortcuts
  $('btnDrawerClose').onclick = closeDrawer;
  $('drawerBackdrop').onclick = closeDrawer;
  $('btnDrawerPin').onclick = async () => {
    if (!state.editingId) return;
    await togglePinSticker(state.editingId);
    openDrawer(state.editingId);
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
      const res = await app.callServerTool({ name: 'ui_delete', arguments: { id } });
      if (res?.isError) throw new Error(res.content?.[0]?.text || '删除失败');
      state.mediaCache.delete(id);
      closeDrawer();
      await refreshLibrary();
      showToast('已从个人手账移除');
    } catch (err) {
      showToast(`删除失败：${err.message}`, 3000);
    }
  };

  window.addEventListener('keydown', (e) => {
    if ($('drawer').classList.contains('hidden')) return;
    if (e.key === 'Escape') closeDrawer();
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      saveDrawer(true);
    }
  });

  // Drag & drop anywhere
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
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    $('dropOverlay').classList.add('hidden');
    const files = Array.from(e.dataTransfer?.files || []);
    const zip = files.find((f) => /\.zip$/i.test(f.name));
    if (zip) uploadZipFile(zip);
    const imgs = files.filter((f) => !/\.zip$/i.test(f.name));
    if (imgs.length > 0) uploadImageFiles(imgs);
  });
}

function applyThemeFromContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
}

app.onhostcontextchanged = (ctx) => applyThemeFromContext(ctx);
app.ontoolresult = () => {
  refreshLibrary().catch(() => {});
};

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
