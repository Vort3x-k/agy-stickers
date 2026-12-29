import { DEFAULT_CAT_EN, UI_STRINGS } from './strings.js';

export const STUDIO_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.0.0-dev';

const readNavigatorLang = () => (typeof navigator !== 'undefined' && navigator?.language ? String(navigator.language) : '');

export const state = {
  stickers: [],
  categories: [],
  categoryLabels: { ...DEFAULT_CAT_EN },
  stats: { total: 0, animated: 0, annotated: 0, pendingTag: 0, pinned: 0, starterCount: 0, categories: {} },
  starterBannerDismissed: (() => {
    try { return localStorage.getItem('agy-stickers-starter-banner-hidden') === '1'; } catch { return false; }
  })(),
  prefs: { surface: 'auto', density: 'cozy', bubbleSize: 'medium', clickMode: 'attach', lang: 'auto', sortBy: 'newest', autoTagGuided: false, aiCooldownLevel: 'balanced' },
  usageSummary: { coolingCount: 0, mutedCount: 0, globalTau: 0, coolingSig: '' },
  systemLang: readNavigatorLang().toLowerCase().startsWith('zh') ? 'zh' : 'en',
  byokEnv: { detectedEnvKeys: [] },
  tagMode: 'fast',
  apiTagMode: 'fast',
  apiProtocol: 'openai',
  apiKeySourceVal: 'manual',
  apiRunning: false,
  apiAbort: false,
  apiAbortController: null,
  autoTagPulseTimer: null,
  manualQueueMode: false,
  clearAllPrompt: false,
  selectedIds: new Set(),
  lastSelectedId: null,
  ctxStickerId: null,
  ctxDeleteArmed: false,
  bulkConfirm: '',
  bulkConfirmTimer: null,
  tab: 'all',
  category: '',
  query: '',
  editingId: null,
  editingPolicy: 'normal',
  editingOrigPolicy: 'normal',
  mediaCache: new Map(),
  renderedItems: [],
  canMessage: false,
  canUpdateContext: false,
};

export const $ = (id) => document.getElementById(id);

export const own = (obj, key) => (obj && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined);

export const activeLang = () =>
  state.prefs.lang === 'zh' || state.prefs.lang === 'en'
    ? state.prefs.lang
    : (readNavigatorLang().toLowerCase() || state.systemLang).startsWith('zh')
      ? 'zh'
      : 'en';

export const t = () => UI_STRINGS[activeLang()];

export const catDisplayName = (catKey) =>
  activeLang() === 'zh' ? catKey : own(state.categoryLabels, catKey) || own(DEFAULT_CAT_EN, catKey) || catKey;

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'dataset') Object.assign(node.dataset, v);
    else if (v !== undefined && (k.startsWith('aria-') || k === 'role') && typeof node.setAttribute === 'function') {
      node.setAttribute(k, String(v));
    }
    else if (v !== undefined) node[k] = v;
  }
  for (const ch of children) if (ch != null) node.append(ch);
  return node;
}

let toastTimer = null;
export function showToast(msg, ms = 2500) {
  const node = $('toast');
  node.textContent = msg;
  node.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.add('hidden'), ms);
}

export function spawnConfetti(x, y) {
  const layer = $('fxLayer');
  const colors = ['#f25c3b', '#f59e0b', '#10b981', '#38bdf8', '#fb7185', '#a855f7'];
  for (let i = 0; i < 8; i++) {
    const dot = el('span', { className: 'fx-dot' });
    const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 24 + Math.random() * 24;
    dot.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 10}px;--rot:${Math.round((Math.random() - 0.5) * 240)}deg;`;
    layer.appendChild(dot);
    setTimeout(() => dot.remove(), 580);
  }
}

export function setDrawerOpen(id, open) {
  const node = $(id);
  node.classList.toggle('hidden', !open);
  node.setAttribute('aria-hidden', open ? 'false' : 'true');
}

export async function copyTextFallback(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = el('textarea', { value: text });
    ta.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }
}
