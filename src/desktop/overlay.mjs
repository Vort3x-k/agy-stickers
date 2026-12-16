import { PRELOAD_BEGIN, PRELOAD_END } from './probe.mjs';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestionsCore } from '../core/suggest.mjs';

/**
 * Shadow-DOM-isolated Antigravity Desktop UI Enhancer:
 * - 100% style-isolated popover & inline type-to-suggest dock (compatible with stock & custom UI themes)
 * - Live host luminance sampling for native obsidian/porcelain frosted glass look
 * - WeChat-style inline type-to-suggest popup ("按 ↓ 键选择表情" + `:colon` autocomplete, IME-safe, anti-code-spam)
 * - Alt+E global toggle, arrow-key navigation, 132px floating live GIF hover stage, pinned favorites & random dice
 * - Scoped 136px borderless, caption-free AI sticker rendering + live animated user bubble GIFs
 */
export function buildPreloadOverlaySnippet() {
  const serializedRules = COLLOQUIAL_SYNONYMS.map(
    (r) => `{ match: ${r.match.toString()}, expand: ${JSON.stringify(r.expand)} }`,
  ).join(',\n      ');

  const body = `(() => {
  try {
    const { ipcRenderer } = require('electron');
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;

    const INLINE_RULES = [
      ${serializedRules}
    ];
    const matchInlineSuggestionsCore = ${matchInlineSuggestionsCore.toString()};

    let stickers = [];
    let byName = new Map();
    let byHashExt = new Set();
    const mediaCache = new Map();
    const inflight = new Map();

    let shadowHost = null;
    let shadow = null;
    let popEl = null;
    let stageEl = null;
    let suggestEl = null;
    let draftBarEl = null;

    let activeCategory = '';
    let searchText = '';
    let isOpen = false;
    let focusIndex = 0;
    let currentFiltered = [];

    // Inline type-to-suggest state
    let suggestEnabled = true;
    try {
      if (localStorage.getItem('agy-stickers-inline-suggest') === '0') suggestEnabled = false;
    } catch {}
    let isComposing = false;
    let suggestTimer = null;
    let suggestResult = null;
    let suggestFocusIdx = -1;
    let suggestEditor = null;
    let dismissedText = '';

    const ICON_TRIGGER =
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M6.5 3.5h11a3 3 0 0 1 3 3v8.5l-5.5 5.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3Z"/>' +
      '<path d="M15 20.5V16a1.5 1.5 0 0 1 1.5-1.5h4"/>' +
      '<circle cx="9.2" cy="10.2" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="14.8" cy="10.2" r="1" fill="currentColor" stroke="none"/>' +
      '<path d="M9.2 13.6c1 1.4 3.6 1.4 4.6 0"/>' +
      '</svg>';

    const ICON_DICE =
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/></svg>';

    const ICON_STAR =
      '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    async function fetchMedia(s) {
      const key = s.hash + '.' + s.ext;
      if (mediaCache.has(key)) return mediaCache.get(key);
      if (inflight.has(key)) return inflight.get(key);
      const p = ipcRenderer
        .invoke('agy-stickers:media', { hash: s.hash, ext: s.ext })
        .then((url) => {
          inflight.delete(key);
          if (url) {
            if (mediaCache.size > 420) {
              const first = mediaCache.keys().next().value;
              mediaCache.delete(first);
            }
            mediaCache.set(key, url);
          }
          return url;
        })
        .catch(() => {
          inflight.delete(key);
          return null;
        });
      inflight.set(key, p);
      return p;
    }

    async function prefetchMediaBatch(items) {
      const missing = [];
      const seen = new Set();
      for (let i = 0; i < items.length; i++) {
        const s = items[i];
        const key = s.hash + '.' + s.ext;
        if (mediaCache.has(key) || seen.has(key)) continue;
        seen.add(key);
        missing.push({ hash: s.hash, ext: s.ext });
      }
      if (missing.length === 0) return;
      for (let i = 0; i < missing.length; i += 32) {
        const chunk = missing.slice(i, i + 32);
        try {
          const map = await ipcRenderer.invoke('agy-stickers:media-batch', { items: chunk });
          if (map && typeof map === 'object') {
            for (const [k, url] of Object.entries(map)) {
              if (!url) continue;
              if (mediaCache.size > 480) {
                const first = mediaCache.keys().next().value;
                mediaCache.delete(first);
              }
              mediaCache.set(k, url);
            }
          }
        } catch {
          break;
        }
      }
    }

    function detectHostDarkMode() {
      try {
        const probeNodes = [
          document.querySelector('.agy-sheet'),
          document.body,
          document.documentElement,
        ].filter(Boolean);
        for (const el of probeNodes) {
          const bg = getComputedStyle(el).backgroundColor || '';
          const m = bg.match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)(?:\\s*,\\s*([\\d.]+))?\\s*\\)/);
          if (m) {
            const alpha = m[4] !== undefined ? parseFloat(m[4]) : 1;
            if (alpha > 0.15) {
              const lum = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
              return lum < 140;
            }
          }
        }
        const bCls = document.body?.classList;
        const hCls = document.documentElement?.classList;
        if (bCls?.contains('theme-light') && !bCls?.contains('dark')) return false;
        if (bCls?.contains('dark') || bCls?.contains('theme-dark') || bCls?.contains('dark-theme') || hCls?.contains('dark')) {
          return true;
        }
        const fg = getComputedStyle(document.body).color || '';
        const fm = fg.match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)/);
        if (fm) {
          const flum = 0.299 * Number(fm[1]) + 0.587 * Number(fm[2]) + 0.114 * Number(fm[3]);
          return flum > 145;
        }
      } catch {}
      return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? true;
    }

    function computeSuggestions(rawText) {
      return matchInlineSuggestionsCore(rawText, stickers, INLINE_RULES, 5);
    }

    async function refreshList() {
      try {
        const list = await ipcRenderer.invoke('agy-stickers:list');
        if (!Array.isArray(list)) return;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          s._nameL = (s.name || '').toLowerCase();
          s._kwL = (s.keywords || '').toLowerCase();
          s._catL = (s.category || '').toLowerCase();
          s._hay = s._nameL + ' ' + s._catL + ' ' + s._kwL;
          s._boost = (s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0);
        }
        stickers = list;
        byName = new Map(list.map((s) => [s.name, s]));
        byHashExt = new Set(list.map((s) => (s.hash + '.' + s.ext).toLowerCase()));
        tagStickerMediaCards(document);
        scanUserBubbles(document);
        if (isOpen) renderGrid();
      } catch {}
    }

    function injectScopedPageStyles() {
      if (document.getElementById('agy-stickers-scoped-css')) return;
      const style = document.createElement('style');
      style.id = 'agy-stickers-scoped-css';
      const imgMatch = [
        '[data-carousel-media-src*="agy-stickers/media/"] img',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"] img',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"] img',
        '[data-agy-sticker="1"] img',
        'img[src*="/agy-stickers/media/"]',
        'img[src*="agy-stickers%2Fmedia%2F"]',
        'img[alt^="agy-stickers:"]',
      ].join(', ');
      const cardHas = [
        '[data-carousel-media-src*="agy-stickers/media/"]',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"]',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"]',
        'img[src*="/agy-stickers/media/"]',
        'img[src*="agy-stickers%2Fmedia%2F"]',
        'img[alt^="agy-stickers:"]',
      ];
      const frameSel = [
        '[data-agy-sticker="1"]',
        '[data-agy-sticker="1"] [data-testid="media-card-frame"]',
        '[data-agy-sticker="1"] [data-carousel-media-src]',
        ...cardHas.map((s) => '[data-testid="media-card-frame"]:has(' + s + ')'),
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ')'),
        '[data-carousel-media-src*="agy-stickers/media/"]',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"]',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"]',
      ].join(', ');
      const captionHideSel = [
        '[data-agy-sticker="1"] > [data-testid="media-card-frame"] ~ div',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') > [data-testid="media-card-frame"] ~ div'),
      ].join(', ');
      const menuHideSel = [
        '[data-agy-sticker="1"] [data-testid="media-overflow-menu"]',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') [data-testid="media-overflow-menu"]'),
      ].join(', ');
      style.textContent = [
        imgMatch + ' {',
        '  max-width: 136px !important;',
        '  max-height: 136px !important;',
        '  width: auto !important;',
        '  height: auto !important;',
        '  object-fit: contain !important;',
        '  border-radius: 10px !important;',
        '  border: none !important;',
        '  box-shadow: none !important;',
        '  background: transparent !important;',
        '  display: inline-block !important;',
        '  margin: 2px 0 !important;',
        '  filter: drop-shadow(0 3px 8px rgba(0,0,0,0.16));',
        '}',
        frameSel + ' {',
        '  width: fit-content !important;',
        '  max-width: fit-content !important;',
        '  border: none !important;',
        '  background: transparent !important;',
        '  box-shadow: none !important;',
        '  padding: 0 !important;',
        '  overflow: visible !important;',
        '}',
        captionHideSel + ', ' + menuHideSel + ' {',
        '  display: none !important;',
        '}',
        '.agy-stk-bubble-img {',
        '  display: inline-block;',
        '  vertical-align: middle;',
        '  max-width: 72px;',
        '  max-height: 72px;',
        '  border-radius: 8px;',
        '  margin: 0 3px;',
        '  object-fit: contain;',
        '  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15));',
        '}',
        '.agy-stk-composer-btn {',
        '  display: inline-flex; align-items: center; justify-content: center;',
        '  flex: 0 0 auto; pointer-events: auto;',
        '  width: 28px; height: 28px; margin: 0 2px; padding: 0;',
        '  border-radius: 9999px; border: none;',
        '  background: transparent; color: var(--muted-foreground, inherit); cursor: pointer;',
        '  opacity: 0.82; transition: opacity .14s, background .14s, transform .14s, color .14s;',
        '}',
        '.agy-stk-composer-btn:hover { opacity: 1; color: var(--foreground, inherit); background: rgba(128,128,128,0.16); transform: scale(1.06); }',
        '.agy-stk-composer-btn:active { transform: scale(0.92); }',
      ].join('\\n');
      document.head.appendChild(style);
    }

    function pasteTextIntoEditor(editor, text) {
      if (!editor) {
        navigator.clipboard?.writeText(text).catch(() => {});
        return;
      }
      editor.focus();
      try {
        const dt = new DataTransfer();
        dt.setData('text/plain', text);
        const evt = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
        if (!editor.dispatchEvent(evt)) return;
      } catch {}
      try {
        document.execCommand('insertText', false, text);
      } catch {}
    }

    function insertTokenIntoComposer(token, editorOverride = null) {
      const editor =
        editorOverride ||
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]') ||
        document.querySelector('[contenteditable="true"]');
      pasteTextIntoEditor(editor, token);
    }

    function applySuggestedSticker(sticker, { replacePhrase = false } = {}) {
      const editor =
        suggestEditor ||
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]');
      const token = ':' + sticker.name + ':';
      const curResult = suggestResult;
      hideSuggestions();
      if (!editor) {
        insertTokenIntoComposer(token);
        return;
      }
      editor.focus();

      if (curResult && curResult.mode === 'colon' && curResult.replaceLen > 0) {
        try {
          const sel = window.getSelection();
          if (sel && sel.rangeCount > 0 && typeof sel.modify === 'function') {
            for (let i = 0; i < curResult.replaceLen; i++) {
              sel.modify('extend', 'backward', 'character');
            }
          }
        } catch {}
        pasteTextIntoEditor(editor, token);
        setTimeout(() => updateDraftPreview(editor), 45);
        return;
      }

      if (replacePhrase && curResult && curResult.replaceLen > 0) {
        try {
          document.execCommand('selectAll', false, null);
        } catch {}
        pasteTextIntoEditor(editor, token);
        setTimeout(() => updateDraftPreview(editor), 45);
        return;
      }

      // Default for natural phrase: keep user's text and neatly append " :表情名:"
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const prefix = raw.length > 0 && !/\\s$/.test(raw) ? ' ' : '';
      pasteTextIntoEditor(editor, prefix + token);
      setTimeout(() => updateDraftPreview(editor), 45);
    }

    function ensureShadowUI() {
      if (shadow) return;
      shadowHost = document.createElement('div');
      shadowHost.id = 'agy-stickers-shadow-host';
      shadowHost.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;';
      shadow = shadowHost.attachShadow({ mode: 'open' });

      const style = document.createElement('style');
      style.textContent = [
        ':host { all: initial; font-family: "SF Pro Text", "PingFang SC", "Segoe UI Variable", "Microsoft YaHei", sans-serif; }',
        '.wrap, .suggest-dock, .draft-bar { position: fixed; display: none; pointer-events: auto; }',
        '.draft-bar.open { display: flex; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 12px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%); box-shadow: var(--sh); animation: agyPop .15s ease; }',
        '.draft-chip { display: inline-flex; align-items: center; gap: 5px; padding: 2px 6px 2px 4px; border-radius: 8px; background: var(--elev); font-size: 11px; font-weight: 600; }',
        '.draft-chip img { width: 34px; height: 34px; object-fit: contain; border-radius: 6px; }',
        '.wrap.open { display: flex; align-items: flex-end; gap: 10px; animation: agyPop .18s cubic-bezier(0.34,1.56,0.64,1); }',
        '.suggest-dock.open { display: flex; flex-direction: column; gap: 7px; padding: 10px 12px 11px; border-radius: 15px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); max-width: 410px; animation: agyPop .16s cubic-bezier(0.34,1.56,0.64,1); }',
        '.panel {',
        '  width: 368px; max-height: 432px; display: flex; flex-direction: column; overflow: hidden;',
        '  border-radius: 16px; border: 1px solid var(--bd);',
        '  background: var(--bg); color: var(--fg);',
        '  backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%);',
        '  box-shadow: var(--sh);',
        '}',
        '.dark {',
        '  --bg: rgba(18, 21, 30, 0.86); --elev: rgba(255,255,255,0.07); --fg: #f4f4f5; --sub: #a1a1aa;',
        '  --bd: rgba(255,255,255,0.13); --accent: #f25c3b; --sh: 0 22px 54px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.09);',
        '}',
        '.light {',
        '  --bg: rgba(252, 250, 247, 0.90); --elev: rgba(24,24,27,0.055); --fg: #18181b; --sub: #71717a;',
        '  --bd: rgba(24,24,27,0.12); --accent: #ea580c; --sh: 0 18px 46px rgba(15,23,42,0.16), inset 0 1px 0 rgba(255,255,255,0.75);',
        '}',
        '.head { padding: 10px 10px 8px; display: flex; align-items: center; gap: 6px; border-bottom: 1px solid var(--bd); }',
        '.search { flex: 1; padding: 6px 10px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); font-size: 12.5px; outline: none; font-family: inherit; }',
        '.search:focus { border-color: var(--accent); }',
        '.dice { width: 30px; height: 30px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }',
        '.dice:hover { border-color: var(--accent); color: var(--accent); }',
        '.cats { display: flex; gap: 5px; padding: 7px 10px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--bd); }',
        '.cats::-webkit-scrollbar { display: none; }',
        '.cat { flex: none; padding: 3px 9px; border-radius: 999px; border: 1px solid transparent; background: var(--elev); color: var(--sub); font-size: 11px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.cat:hover { color: var(--fg); }',
        '.cat.active { background: var(--accent); color: #fffdf9; }',
        '.grid { flex: 1; overflow-y: auto; padding: 8px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }',
        '.grid::-webkit-scrollbar { width: 5px; }',
        '.grid::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 99px; }',
        '.tile { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 4px; border-radius: 11px; border: 1px solid transparent; background: transparent; color: var(--fg); cursor: pointer; font-family: inherit; transition: transform .15s cubic-bezier(0.34,1.56,0.64,1), background .12s, border-color .12s; }',
        '.tile:hover, .tile.focused { background: var(--elev); border-color: color-mix(in srgb, var(--accent) 60%, transparent); transform: translateY(-2px); }',
        '.tile img { width: 62px; height: 62px; object-fit: contain; border-radius: 7px; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.16)); }',
        '.tile span { font-size: 10.5px; font-weight: 600; max-width: 74px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: 0.88; }',
        '.gif-tag { position: absolute; top: 4px; left: 4px; font-size: 8.5px; font-weight: 800; padding: 1px 4px; border-radius: 4px; background: #f43f5e; color: #fff; }',
        '.star-tag { position: absolute; top: 4px; right: 4px; color: #f59e0b; opacity: 0.92; }',
        '.foot { padding: 6px 12px; border-top: 1px solid var(--bd); display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: var(--sub); gap: 8px; }',
        '.foot-toggle { border: 1px solid var(--bd); background: var(--elev); color: var(--fg); border-radius: 999px; padding: 2px 8px; font-size: 10.5px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.foot-toggle.on { border-color: color-mix(in srgb, var(--accent) 55%, transparent); color: var(--accent); }',
        '.stage { width: 162px; padding: 12px; border-radius: 15px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); display: none; flex-direction: column; align-items: center; gap: 8px; }',
        '.stage.show { display: flex; animation: agyPop .14s ease; }',
        '.stage img { width: 132px; height: 132px; object-fit: contain; border-radius: 10px; filter: drop-shadow(0 6px 14px rgba(0,0,0,0.22)); }',
        '.stage-name { font-size: 12px; font-weight: 700; text-align: center; word-break: break-all; }',
        '.stage-cat { font-size: 10.5px; color: var(--sub); padding: 2px 8px; border-radius: 999px; background: var(--elev); }',
        /* Inline Type-to-Suggest Floating Dock */
        '.sg-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: var(--sub); }',
        '.sg-hint { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
        '.sg-hint b { color: var(--fg); font-weight: 700; }',
        '.sg-close { border: none; background: transparent; color: var(--sub); cursor: pointer; font-size: 13px; padding: 0 3px; line-height: 1; }',
        '.sg-close:hover { color: var(--fg); }',
        '.sg-row { display: flex; align-items: center; gap: 7px; }',
        '.sg-item { position: relative; width: 70px; height: 70px; padding: 5px; border-radius: 12px; border: 1.5px solid transparent; background: var(--elev); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .15s cubic-bezier(0.34,1.56,0.64,1), border-color .12s, box-shadow .12s; }',
        '.sg-item:hover, .sg-item.active { border-color: var(--accent); transform: translateY(-2px) scale(1.05); box-shadow: 0 6px 18px rgba(0,0,0,0.24); }',
        '.sg-item img { max-width: 58px; max-height: 58px; object-fit: contain; border-radius: 7px; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.18)); }',
        '.sg-name { font-size: 10.5px; color: var(--sub); text-align: left; display: flex; justify-content: space-between; align-items: center; }',
        '.sg-name strong { color: var(--fg); font-weight: 700; }',
        '@keyframes agyPop { from { opacity: 0; transform: translateY(8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }',
      ].join('\\n');

      popEl = document.createElement('div');
      popEl.className = 'wrap dark';
      popEl.innerHTML =
        '<div class="panel">' +
        '  <div class="head">' +
        '    <input class="search" placeholder="搜索个人表情… (↑↓←→ + Enter)" />' +
        '    <button class="dice" title="随机来一张">' + ICON_DICE + '</button>' +
        '  </div>' +
        '  <div class="cats"></div>' +
        '  <div class="grid"></div>' +
        '  <div class="foot">' +
        '    <span class="foot-count"></span>' +
        '    <button class="foot-toggle" title="打字时自动弹出表情联想（按 ↓ 键选图）"></button>' +
        '    <span>Alt+E</span>' +
        '  </div>' +
        '</div>' +
        '<div class="stage"><img alt="" /><div class="stage-name"></div><div class="stage-cat"></div></div>';

      suggestEl = document.createElement('div');
      suggestEl.className = 'suggest-dock dark';
      suggestEl.innerHTML =
        '<div class="sg-head"><span class="sg-hint"></span><button class="sg-close" title="忽略 (Esc)">✕</button></div>' +
        '<div class="sg-row"></div>' +
        '<div class="sg-name"></div>';
      suggestEl.querySelector('.sg-close').addEventListener('click', (e) => {
        e.stopPropagation();
        if (suggestEditor) {
          dismissedText = (suggestEditor.innerText || suggestEditor.textContent || '').replace(/\\u200B/g, '').trim();
        }
        hideSuggestions();
      });

      stageEl = popEl.querySelector('.stage');
      const searchEl = popEl.querySelector('.search');
      searchEl.addEventListener('input', (e) => {
        searchText = e.target.value.trim().toLowerCase();
        focusIndex = 0;
        renderGrid();
      });
      searchEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { closePopover(); return; }
        if (currentFiltered.length === 0) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); focusIndex = Math.min(currentFiltered.length - 1, focusIndex + 1); updateFocusTile(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); focusIndex = Math.max(0, focusIndex - 1); updateFocusTile(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); focusIndex = Math.min(currentFiltered.length - 1, focusIndex + 4); updateFocusTile(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); focusIndex = Math.max(0, focusIndex - 4); updateFocusTile(); }
        else if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = currentFiltered[focusIndex];
          if (chosen) pickSticker(chosen);
        }
      });

      popEl.querySelector('.dice').addEventListener('click', () => {
        if (currentFiltered.length === 0) return;
        const chosen = currentFiltered[Math.floor(Math.random() * currentFiltered.length)];
        pickSticker(chosen);
      });

      const toggleBtn = popEl.querySelector('.foot-toggle');
      const syncToggleBtn = () => {
        toggleBtn.textContent = suggestEnabled ? '打字联想: 开' : '打字联想: 关';
        toggleBtn.classList.toggle('on', suggestEnabled);
      };
      syncToggleBtn();
      toggleBtn.addEventListener('click', () => {
        suggestEnabled = !suggestEnabled;
        try { localStorage.setItem('agy-stickers-inline-suggest', suggestEnabled ? '1' : '0'); } catch {}
        syncToggleBtn();
        if (!suggestEnabled) hideSuggestions();
      });

      draftBarEl = document.createElement('div');
      draftBarEl.className = 'draft-bar dark';

      shadow.append(style, popEl, suggestEl, draftBarEl);
      document.body.appendChild(shadowHost);

      document.addEventListener('mousedown', (e) => {
        const path = e.composedPath ? e.composedPath() : [];
        if (isOpen && !path.includes(popEl) && !e.target.closest?.('.agy-stk-composer-btn')) {
          closePopover();
        }
        if (suggestResult && !path.includes(suggestEl) && !e.target.closest?.('[data-lexical-editor="true"]')) {
          hideSuggestions();
        }
      });
    }

    function renderSuggestionDock() {
      if (!suggestResult || !suggestEditor) {
        hideSuggestions();
        return;
      }
      ensureShadowUI();
      const dark = detectHostDarkMode();
      suggestEl.classList.toggle('dark', dark);
      suggestEl.classList.toggle('light', !dark);

      const hintEl = suggestEl.querySelector('.sg-hint');
      const rowEl = suggestEl.querySelector('.sg-row');
      const nameEl = suggestEl.querySelector('.sg-name');
      const setMetaLine = (leftText, rightText, boldLeft = false) => {
        nameEl.textContent = '';
        const left = document.createElement(boldLeft ? 'strong' : 'span');
        left.textContent = leftText;
        const right = document.createElement('span');
        right.textContent = rightText;
        nameEl.append(left, right);
      };

      if (suggestFocusIdx >= 0) {
        const active = suggestResult.items[suggestFocusIdx];
        hintEl.innerHTML =
          suggestResult.mode === 'colon'
            ? '<b>← →</b> 切换 · <b>Enter</b> 补全 · Esc 取消'
            : '<b>← →</b> 切换 · <b>Enter</b> 追加 · <b>Shift+Enter</b> 替换';
        setMetaLine(':' + active.name + ':', (active.animated ? 'GIF · ' : '') + active.category, true);
      } else {
        hintEl.innerHTML =
          suggestResult.mode === 'colon'
            ? '按 <b>"↓"</b> 或 <b>Tab</b> 补全表情'
            : '按 <b>"↓"</b> 键选择表情';
        setMetaLine('匹配「' + suggestResult.trigger + '」', '点击或按 ↓ 选用', false);
      }

      rowEl.innerHTML = '';
      suggestResult.items.forEach((s, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sg-item' + (idx === suggestFocusIdx ? ' active' : '');
        btn.title = ':' + s.name + ':（点击追加 / Shift+点击替换）';
        const img = document.createElement('img');
        img.alt = s.name;
        btn.appendChild(img);
        if (s.animated) {
          const g = document.createElement('i');
          g.className = 'gif-tag';
          g.textContent = 'GIF';
          btn.appendChild(g);
        }
        btn.onmouseenter = () => {
          setMetaLine(':' + s.name + ':', (s.animated ? 'GIF · ' : '') + s.category, true);
        };
        btn.onmousedown = (e) => {
          e.preventDefault(); // Keep Lexical focus & selection intact
          applySuggestedSticker(s, { replacePhrase: e.shiftKey });
        };
        rowEl.appendChild(btn);
        fetchMedia(s).then((url) => {
          if (url && img.isConnected) img.src = url;
        });
      });

      const rect = suggestEditor.getBoundingClientRect();
      const left = Math.max(12, Math.min(window.innerWidth - 420, rect.left));
      const bottom = Math.max(20, window.innerHeight - rect.top + 10);
      suggestEl.style.left = left + 'px';
      suggestEl.style.bottom = bottom + 'px';
      suggestEl.classList.add('open');
    }

    function hideSuggestions() {
      suggestResult = null;
      suggestFocusIdx = -1;
      suggestEl?.classList.remove('open');
    }

    function updateDraftPreview(editor) {
      if (!editor || isOpen || suggestResult || byName.size === 0) {
        draftBarEl?.classList.remove('open');
        return;
      }
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const matched = [];
      const seen = new Set();
      TOKEN_RE.lastIndex = 0;
      let m;
      while ((m = TOKEN_RE.exec(raw)) !== null) {
        const stk = byName.get(m[1]);
        if (stk && !seen.has(stk.name)) {
          seen.add(stk.name);
          matched.push(stk);
        }
      }
      if (matched.length === 0) {
        draftBarEl?.classList.remove('open');
        return;
      }
      ensureShadowUI();
      const dark = detectHostDarkMode();
      draftBarEl.classList.toggle('dark', dark);
      draftBarEl.classList.toggle('light', !dark);
      draftBarEl.innerHTML = '';
      for (const s of matched.slice(0, 4)) {
        const chip = document.createElement('div');
        chip.className = 'draft-chip';
        const img = document.createElement('img');
        img.alt = s.name;
        const txt = document.createElement('span');
        txt.textContent = s.name;
        chip.append(img, txt);
        draftBarEl.appendChild(chip);
        fetchMedia(s).then((url) => {
          if (url && img.isConnected) img.src = url;
        });
      }
      const rect = editor.getBoundingClientRect();
      draftBarEl.style.left = Math.max(12, Math.min(window.innerWidth - 280, rect.left)) + 'px';
      draftBarEl.style.bottom = Math.max(20, window.innerHeight - rect.top + 8) + 'px';
      draftBarEl.classList.add('open');
    }

    function evaluateEditorSuggestions(editor) {
      if (!suggestEnabled || isOpen || isComposing || !editor) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const trimmed = raw.trim();
      if (!trimmed || trimmed === dismissedText) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
      const res = computeSuggestions(raw);
      if (!res) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
      draftBarEl?.classList.remove('open');
      suggestEditor = editor;
      suggestResult = res;
      suggestFocusIdx = -1;
      renderSuggestionDock();
    }

    function showHoverStage(s) {
      if (!stageEl || !s) return;
      const img = stageEl.querySelector('img');
      stageEl.querySelector('.stage-name').textContent = s.name;
      stageEl.querySelector('.stage-cat').textContent = (s.animated ? 'GIF · ' : '') + s.category;
      stageEl.classList.add('show');
      fetchMedia(s).then((url) => {
        if (url && stageEl.classList.contains('show')) img.src = url;
      });
    }

    function hideHoverStage() {
      stageEl?.classList.remove('show');
    }

    function pickSticker(s) {
      closePopover();
      const editor =
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]') ||
        document.querySelector('[contenteditable="true"]');
      insertTokenIntoComposer(':' + s.name + ':', editor);
      setTimeout(() => updateDraftPreview(editor), 45);
    }

    function updateFocusTile() {
      const tiles = popEl.querySelectorAll('.tile');
      tiles.forEach((t, idx) => t.classList.toggle('focused', idx === focusIndex));
      const focused = currentFiltered[focusIndex];
      if (focused) showHoverStage(focused);
    }

    function renderGrid() {
      const catsEl = popEl.querySelector('.cats');
      const gridEl = popEl.querySelector('.grid');
      const cats = Array.from(new Set(stickers.map((s) => s.category)));
      const hasPinned = stickers.some((s) => s.pinned);

      catsEl.innerHTML = '';
      const tabs = ['', ...(hasPinned ? ['__PINNED__'] : []), ...cats];
      for (const cat of tabs) {
        const b = document.createElement('button');
        b.className = 'cat' + (activeCategory === cat ? ' active' : '');
        b.textContent = cat === '' ? '全部' : cat === '__PINNED__' ? '★ 常用' : cat;
        b.onclick = () => {
          activeCategory = cat;
          focusIndex = 0;
          renderGrid();
        };
        catsEl.appendChild(b);
      }

      currentFiltered = stickers
        .filter((s) => {
          if (activeCategory === '__PINNED__' && !s.pinned) return false;
          if (activeCategory && activeCategory !== '__PINNED__' && s.category !== activeCategory) return false;
          if (searchText && !s._hay.includes(searchText)) return false;
          return true;
        })
        .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.useCount || 0) - (a.useCount || 0));

      popEl.querySelector('.foot-count').textContent = '共 ' + currentFiltered.length + ' 张';
      gridEl.innerHTML = '';
      hideHoverStage();

      if (currentFiltered.length === 0) {
        gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px 10px;opacity:0.6;font-size:12px;">暂无匹配表情 · 可在侧边栏导入</div>';
        return;
      }

      const visible = currentFiltered.slice(0, 120);
      const imgPairs = [];
      const frag = document.createDocumentFragment();
      visible.forEach((s, idx) => {
        const tile = document.createElement('button');
        tile.className = 'tile' + (idx === focusIndex ? ' focused' : '');
        tile.title = ':' + s.name + ':';
        const img = document.createElement('img');
        img.alt = s.name;
        img.decoding = 'async';
        const key = s.hash + '.' + s.ext;
        if (mediaCache.has(key)) img.src = mediaCache.get(key);
        else imgPairs.push([s, img]);
        const lbl = document.createElement('span');
        lbl.textContent = s.name;
        tile.append(img, lbl);
        if (s.animated) {
          const g = document.createElement('i');
          g.className = 'gif-tag';
          g.textContent = 'GIF';
          tile.appendChild(g);
        }
        if (s.pinned) {
          const st = document.createElement('i');
          st.className = 'star-tag';
          st.innerHTML = ICON_STAR;
          tile.appendChild(st);
        }
        tile.onmouseenter = () => {
          focusIndex = idx;
          showHoverStage(s);
        };
        tile.onclick = () => pickSticker(s);
        frag.appendChild(tile);
      });
      gridEl.appendChild(frag);
      if (imgPairs.length > 0) {
        prefetchMediaBatch(imgPairs.map((p) => p[0])).then(() => {
          for (let i = 0; i < imgPairs.length; i++) {
            const [s, img] = imgPairs[i];
            if (!img.isConnected || img.src) continue;
            const cached = mediaCache.get(s.hash + '.' + s.ext);
            if (cached) img.src = cached;
            else fetchMedia(s).then((url) => { if (url && img.isConnected) img.src = url; });
          }
        });
      }
    }

    function openPopoverNear(anchorRect) {
      hideSuggestions();
      draftBarEl?.classList.remove('open');
      ensureShadowUI();
      const dark = detectHostDarkMode();
      popEl.classList.toggle('dark', dark);
      popEl.classList.toggle('light', !dark);
      const left = anchorRect
        ? Math.max(12, Math.min(window.innerWidth - 384, anchorRect.left))
        : Math.max(12, Math.round((window.innerWidth - 368) / 2));
      const bottom = anchorRect
        ? Math.max(14, window.innerHeight - anchorRect.top + 10)
        : 92;
      popEl.style.left = left + 'px';
      popEl.style.bottom = bottom + 'px';
      popEl.classList.add('open');
      isOpen = true;
      focusIndex = 0;
      renderGrid();
      setTimeout(() => popEl.querySelector('.search')?.focus(), 10);
    }

    function closePopover() {
      isOpen = false;
      hideHoverStage();
      popEl?.classList.remove('open');
    }

    const processedBubbles = new WeakMap();

    function findComposerFooters(root = document) {
      const explicit = [];
      if (root !== document && root.matches?.('.agy-composer-footer, [data-testid="composer-footer"]')) {
        explicit.push(root);
      }
      if (root.querySelectorAll) {
        const list = root.querySelectorAll('.agy-composer-footer, [data-testid="composer-footer"]');
        for (let i = 0; i < list.length; i++) explicit.push(list[i]);
      }
      if (explicit.length > 0) return explicit;
      if (root !== document) return [];
      const editors = document.querySelectorAll('[data-lexical-editor="true"][contenteditable="true"]');
      const found = [];
      for (const ed of editors) {
        const box = ed.closest('form, [class*="composer"], [class*="input"]');
        if (!box) continue;
        const bar = box.querySelector('[class*="footer"], [class*="toolbar"], [class*="actions"]');
        if (bar) found.push(bar);
      }
      return found;
    }

    function mountComposerTrigger(root = document) {
      for (const footer of findComposerFooters(root)) {
        if (footer.querySelector('.agy-stk-composer-btn')) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'agy-stk-composer-btn';
        btn.title = 'AGY Stickers 个人表情库 (Alt+E)';
        btn.setAttribute('aria-label', 'AGY Stickers 个人表情库');
        btn.innerHTML = ICON_TRIGGER;
        btn.onclick = (e) => {
          e.stopPropagation();
          if (isOpen) closePopover();
          else openPopoverNear(btn.getBoundingClientRect());
        };
        const first = footer.firstElementChild;
        const leftGroup = first && first.tagName === 'DIV' ? first : null;
        if (leftGroup) {
          let anchor = null;
          for (const ch of leftGroup.children) {
            if (ch.tagName === 'INPUT') continue;
            anchor = ch;
            break;
          }
          if (anchor && anchor.nextSibling) {
            leftGroup.insertBefore(btn, anchor.nextSibling);
          } else if (anchor) {
            leftGroup.appendChild(btn);
          } else {
            leftGroup.insertBefore(btn, leftGroup.firstChild);
          }
        } else {
          footer.insertBefore(btn, footer.firstChild);
        }
      }
    }

    function tagStickerMediaCards(root = document) {
      if (byHashExt.size === 0) return;
      const cards = [];
      if (root !== document && root.hasAttribute?.('data-carousel-media-src')) cards.push(root);
      if (root.querySelectorAll) {
        const list = root.querySelectorAll('[data-carousel-media-src]');
        for (let i = 0; i < list.length; i++) cards.push(list[i]);
      }
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const outer = el.closest('.group\\\\/media') || el.closest('[data-testid="media-card-frame"]') || el;
        if (outer.getAttribute('data-agy-sticker') === '1') continue;
        const src = (el.getAttribute('data-carousel-media-src') || '').toLowerCase();
        const fileMatch = src.match(/([a-f0-9]{64}\\.(?:png|jpg|jpeg|gif|webp))(?:$|[?#])/);
        if (
          src.includes('agy-stickers/media/') ||
          src.includes('agy-stickers%2fmedia%2f') ||
          src.includes('agy-stickers\\\\media\\\\') ||
          (fileMatch && byHashExt.has(fileMatch[1]))
        ) {
          outer.setAttribute('data-agy-sticker', '1');
        }
      }
    }

    const TOKEN_RE = /:([^:\\r\\n]{1,32}):/g;
    const BUBBLE_SEL = '[data-testid="user-message-content"], [class*="user-message-content"]';

    function scanUserBubbles(root = document) {
      if (byName.size === 0) return;
      const bubbles = [];
      if (root !== document) {
        if (root.matches?.(BUBBLE_SEL)) bubbles.push(root);
        else {
          const ancestor = root.closest?.(BUBBLE_SEL);
          if (ancestor) bubbles.push(ancestor);
        }
      }
      if (root.querySelectorAll) {
        const list = root.querySelectorAll(BUBBLE_SEL);
        for (let i = 0; i < list.length; i++) bubbles.push(list[i]);
      }
      for (let bi = 0; bi < bubbles.length; bi++) {
        const bubble = bubbles[bi];
        if (bubble.closest('[contenteditable="true"]')) continue;
        const sig = bubble.textContent || '';
        if (!sig.includes(':')) {
          processedBubbles.set(bubble, sig);
          continue;
        }
        if (processedBubbles.get(bubble) === sig) continue;
        const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) {
          if (!n.nodeValue || !n.nodeValue.includes(':')) continue;
          if (n.parentElement?.closest('code, pre, script, style, textarea, input, [contenteditable="true"]')) continue;
          nodes.push(n);
        }
        for (let ni = 0; ni < nodes.length; ni++) {
          const textNode = nodes[ni];
          const text = textNode.nodeValue;
          TOKEN_RE.lastIndex = 0;
          let match;
          let lastIdx = 0;
          let replaced = false;
          const frag = document.createDocumentFragment();

          while ((match = TOKEN_RE.exec(text)) !== null) {
            const stk = byName.get(match[1]);
            if (!stk) continue;
            replaced = true;
            if (match.index > lastIdx) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
            }
            const img = document.createElement('img');
            img.className = 'agy-stk-bubble-img';
            img.alt = ':' + stk.name + ':';
            img.title = ':' + stk.name + ':';
            frag.appendChild(img);
            fetchMedia(stk).then((url) => {
              if (url && img.isConnected) img.src = url;
            });
            lastIdx = match.index + match[0].length;
          }
          if (replaced) {
            if (lastIdx < text.length) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            }
            textNode.parentNode?.replaceChild(frag, textNode);
          }
        }
        processedBubbles.set(bubble, bubble.textContent || '');
      }
    }

    function activeComposerFromEvent(e) {
      const t = e.target;
      if (!t || !t.closest) return null;
      return t.closest('[data-lexical-editor="true"][contenteditable="true"], [role="textbox"][contenteditable="true"]');
    }

    function bindInlineSuggestionListeners() {
      document.addEventListener('compositionstart', (e) => {
        if (activeComposerFromEvent(e)) isComposing = true;
      }, true);
      document.addEventListener('compositionend', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed) return;
        isComposing = false;
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 70);
      }, true);
      document.addEventListener('input', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed || isComposing) return;
        dismissedText = '';
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 130);
      }, true);

      // Capture-phase key handler so ArrowDown / ArrowLeft / ArrowRight / Enter cleanly drive suggestion dock ONLY when engaged
      document.addEventListener('keydown', (e) => {
        if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'e') {
          e.preventDefault();
          if (isOpen) closePopover();
          else {
            const btn = document.querySelector('.agy-stk-composer-btn');
            openPopoverNear(btn?.getBoundingClientRect() || null);
          }
          return;
        }

        if (!suggestResult) {
          const ed0 = activeComposerFromEvent(e);
          if (ed0 && e.key === 'Enter' && !e.shiftKey) {
            draftBarEl?.classList.remove('open');
          }
          return;
        }
        const ed = activeComposerFromEvent(e);
        if (!ed) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          dismissedText = (ed.innerText || ed.textContent || '').replace(/\\u200B/g, '').trim();
          hideSuggestions();
          return;
        }

        if (suggestFocusIdx === -1) {
          if (e.key === 'ArrowDown' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            e.stopPropagation();
            suggestFocusIdx = 0;
            renderSuggestionDock();
            return;
          }
          if (e.key === 'Tab' && suggestResult.mode === 'colon') {
            e.preventDefault();
            e.stopPropagation();
            applySuggestedSticker(suggestResult.items[0]);
            return;
          }
          // Let Enter / normal typing pass through untouched; hide dock after sending
          if (e.key === 'Enter' && !e.shiftKey) {
            hideSuggestions();
          }
          return;
        }

        // Focused inside the suggestion strip
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = (suggestFocusIdx + 1) % suggestResult.items.length;
          renderSuggestionDock();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = (suggestFocusIdx - 1 + suggestResult.items.length) % suggestResult.items.length;
          renderSuggestionDock();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = -1;
          renderSuggestionDock();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          const chosen = suggestResult.items[suggestFocusIdx];
          if (chosen) applySuggestedSticker(chosen, { replacePhrase: e.shiftKey });
        }
      }, true);
    }

    function boot() {
      injectScopedPageStyles();
      refreshList();
      mountComposerTrigger(document);
      bindInlineSuggestionListeners();
      let rafScheduled = false;
      const pendingRoots = new Set();
      const mo = new MutationObserver((mutations) => {
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (node.nodeType === 1) {
              if (node.id === 'agy-stickers-shadow-host') continue;
              pendingRoots.add(node);
            }
          }
        }
        if (pendingRoots.size === 0 && !draftBarEl?.classList.contains('open')) return;
        if (rafScheduled) return;
        rafScheduled = true;
        requestAnimationFrame(() => {
          rafScheduled = false;
          if (pendingRoots.size > 40) {
            pendingRoots.clear();
            mountComposerTrigger(document);
            tagStickerMediaCards(document);
            scanUserBubbles(document);
          } else {
            for (const root of pendingRoots) {
              if (!root.isConnected) continue;
              mountComposerTrigger(root);
              tagStickerMediaCards(root);
              scanUserBubbles(root);
            }
            pendingRoots.clear();
          }
          if (draftBarEl?.classList.contains('open')) {
            const ed = document.querySelector('[data-lexical-editor="true"][contenteditable="true"]');
            if (ed) updateDraftPreview(ed);
            else draftBarEl.classList.remove('open');
          }
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
      ipcRenderer.on('agy-stickers:changed', () => refreshList());
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  } catch {}
})();`;

  return `${PRELOAD_BEGIN}${body}${PRELOAD_END}`;
}
