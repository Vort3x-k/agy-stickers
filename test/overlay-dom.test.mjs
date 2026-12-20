import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { buildCdpOverlayScript, buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';
import { COLLOQUIAL_SYNONYMS, matchInlineSuggestionsCore } from '../src/core/suggest.mjs';

/**
 * Lightweight DOM + Shadow DOM (slotAssignment: 'manual') harness for testing overlay kernel behavior in Node.
 */
function createMockDom() {
  class MockClassList {
    constructor(el) {
      this._el = el;
      this._set = new Set();
    }
    _syncFromString(str) {
      this._set = new Set(String(str || '').split(/\s+/).filter(Boolean));
    }
    add(...cls) {
      cls.forEach((c) => this._set.add(c));
    }
    remove(...cls) {
      cls.forEach((c) => this._set.delete(c));
    }
    toggle(c, force) {
      const next = force === undefined ? !this._set.has(c) : Boolean(force);
      if (next) this._set.add(c);
      else this._set.delete(c);
      return next;
    }
    contains(c) {
      return this._set.has(c);
    }
    toString() {
      return Array.from(this._set).join(' ');
    }
  }

  class MockNode {
    constructor(nodeType) {
      this.nodeType = nodeType;
      this.parentNode = null;
      this.childNodes = [];
    }
    get parentElement() {
      return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null;
    }
    get isConnected() {
      let cur = this;
      while (cur) {
        if (cur === doc.documentElement || cur === doc.body || cur === doc.head || cur._isShadowRoot) return true;
        cur = cur.parentNode;
      }
      return false;
    }
    appendChild(child) {
      if (child.nodeType === 11) {
        for (const c of [...child.childNodes]) this.appendChild(c);
        return child;
      }
      if (child.parentNode) child.parentNode.removeChild(child);
      child.parentNode = this;
      this.childNodes.push(child);
      return child;
    }
    append(...nodes) {
      for (const n of nodes) this.appendChild(typeof n === 'string' ? new MockText(n) : n);
    }
    removeChild(child) {
      const i = this.childNodes.indexOf(child);
      if (i >= 0) {
        this.childNodes.splice(i, 1);
        child.parentNode = null;
      }
      return child;
    }
    remove() {
      if (this.parentNode) this.parentNode.removeChild(this);
    }
    insertBefore(newNode, refNode) {
      if (!refNode) return this.appendChild(newNode);
      const i = this.childNodes.indexOf(refNode);
      if (i < 0) return this.appendChild(newNode);
      if (newNode.parentNode) newNode.parentNode.removeChild(newNode);
      newNode.parentNode = this;
      this.childNodes.splice(i, 0, newNode);
      return newNode;
    }
    get children() {
      return this.childNodes.filter((n) => n.nodeType === 1);
    }
    get firstElementChild() {
      return this.children[0] || null;
    }
    get firstChild() {
      return this.childNodes[0] || null;
    }
    get nextSibling() {
      if (!this.parentNode) return null;
      const i = this.parentNode.childNodes.indexOf(this);
      return i >= 0 ? this.parentNode.childNodes[i + 1] || null : null;
    }
    get textContent() {
      return this.childNodes.map((c) => c.textContent).join('');
    }
    set textContent(v) {
      this.childNodes = [];
      if (v) this.appendChild(new MockText(String(v)));
    }
  }

  class MockText extends MockNode {
    constructor(val) {
      super(3);
      this.nodeValue = String(val);
    }
    get textContent() {
      return this.nodeValue;
    }
    set textContent(v) {
      this.nodeValue = String(v);
    }
  }

  class MockComment extends MockNode {
    constructor(val) {
      super(8);
      this.nodeValue = String(val);
    }
    get textContent() {
      return '';
    }
  }

  class MockFragment extends MockNode {
    constructor() {
      super(11);
    }
  }

  class MockElement extends MockNode {
    constructor(tagName) {
      super(1);
      this.tagName = String(tagName).toUpperCase();
      this.attrs = new Map();
      this.style = { cssText: '' };
      this.classList = new MockClassList(this);
      this.shadowRoot = null;
      this._assignedNodes = [];
      this.src = '';
    }
    get id() {
      return this.attrs.get('id') || '';
    }
    set id(v) {
      this.attrs.set('id', String(v));
    }
    get className() {
      return this.classList.toString();
    }
    set className(v) {
      this.classList._syncFromString(v);
    }
    setAttribute(k, v) {
      this.attrs.set(k, String(v));
      if (k === 'class') this.classList._syncFromString(v);
    }
    getAttribute(k) {
      return this.attrs.has(k) ? this.attrs.get(k) : null;
    }
    hasAttribute(k) {
      return this.attrs.has(k);
    }
    removeAttribute(k) {
      this.attrs.delete(k);
    }
    set innerHTML(v) {
      this.childNodes = [];
      this._innerHTML = String(v);
    }
    get innerHTML() {
      return this._innerHTML || '';
    }
    attachShadow(opts) {
      const sr = new MockElement('#shadow-root');
      sr._isShadowRoot = true;
      sr.mode = opts?.mode || 'open';
      sr.slotAssignment = opts?.slotAssignment || 'named';
      sr.host = this;
      this.shadowRoot = sr;
      return sr;
    }
    assign(...nodes) {
      for (const n of nodes) {
        if (!n || (n.nodeType !== 1 && n.nodeType !== 3)) {
          throw new TypeError('HTMLSlotElement.assign only accepts Element or Text nodes');
        }
      }
      this._assignedNodes = nodes;
    }
    assignedNodes() {
      return this._assignedNodes;
    }
    addEventListener() {}
    getBoundingClientRect() {
      return { left: 20, top: 200, width: 100, height: 32 };
    }
    matches(selector) {
      return selector.split(',').some((raw) => {
        const s = raw.trim();
        if (!s) return false;
        if (s === '*') return true;
        if (s.startsWith('.')) return this.classList.contains(s.slice(1).replace(/\\\//g, '/'));
        const attrEq = s.match(/^\[([^=\]]+)="([^"]*)"\]$/);
        if (attrEq) return this.getAttribute(attrEq[1]) === attrEq[2];
        const attrSub = s.match(/^\[([^=*\]]+)\*="([^"]*)"\]$/);
        if (attrSub) return (this.getAttribute(attrSub[1]) || '').includes(attrSub[2]);
        const attrHas = s.match(/^\[([^\]]+)\]$/);
        if (attrHas) return this.hasAttribute(attrHas[1]);
        return this.tagName === s.toUpperCase();
      });
    }
    closest(selector) {
      let cur = this;
      while (cur && cur.nodeType === 1) {
        if (cur.matches(selector)) return cur;
        cur = cur.parentElement;
      }
      return null;
    }
    querySelectorAll(selector) {
      const out = [];
      const walk = (n) => {
        for (const ch of n.childNodes) {
          if (ch.nodeType === 1) {
            if (ch.matches(selector)) out.push(ch);
            walk(ch);
          }
        }
      };
      walk(this);
      return out;
    }
    querySelector(selector) {
      return this.querySelectorAll(selector)[0] || null;
    }
  }

  const docListeners = new Map();
  const doc = {
    readyState: 'complete',
    hidden: false,
    documentElement: new MockElement('html'),
    head: new MockElement('head'),
    body: new MockElement('body'),
    createElement: (tag) => new MockElement(tag),
    createTextNode: (txt) => new MockText(txt),
    createComment: (txt) => new MockComment(txt),
    createDocumentFragment: () => new MockFragment(),
    getElementById: (id) => doc.head.querySelectorAll('*').concat(doc.body.querySelectorAll('*')).find((e) => e.id === id) || null,
    querySelectorAll: (sel) => doc.body.querySelectorAll(sel),
    querySelector: (sel) => doc.body.querySelector(sel),
    addEventListener: (type, fn) => {
      if (!docListeners.has(type)) docListeners.set(type, new Set());
      docListeners.get(type).add(fn);
    },
    removeEventListener: (type, fn) => {
      docListeners.get(type)?.delete(fn);
    },
    dispatchEvent: (evt) => {
      const list = Array.from(docListeners.get(evt?.type) || []);
      for (const fn of list) fn(evt);
      return true;
    },
    createTreeWalker: (root, filter) => {
      const list = [];
      const walk = (n) => {
        for (const ch of n.childNodes) {
          if (filter === 4 && ch.nodeType === 3) list.push(ch);
          walk(ch);
        }
      };
      walk(root);
      let idx = -1;
      return {
        nextNode: () => (++idx < list.length ? list[idx] : null),
      };
    },
  };
  doc.documentElement.append(doc.head, doc.body);

  return { doc, MockElement, MockText };
}

test('matchInlineSuggestionsCore stays 100% self-contained with zero closure dependencies when serialized via toString()', () => {
  const fn = vm.runInNewContext(`(${matchInlineSuggestionsCore.toString()})`, {});
  const stickers = [
    { id: '1', name: '白狗问号', category: '疑惑思考', keywords: '为什么 问号 疑惑 why', lore: '', _nameL: '白狗问号', _catL: '疑惑思考 confused', _kwL: '为什么 问号 疑惑 why', _loreL: '', _hay: '白狗问号 疑惑思考 confused 为什么 问号 疑惑 why', _boost: 10 },
    { id: '2', name: '墨镜凝视', category: '无语吐槽', keywords: '凝视', lore: '反讽名场面', _nameL: '墨镜凝视', _catL: '无语吐槽 speechless', _kwL: '凝视', _loreL: '反讽名场面', _hay: '墨镜凝视 无语吐槽 speechless 凝视 反讽名场面', _boost: 4 },
  ];
  const res = fn('为什么会这样', stickers, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(res && res.items.length === 1 && res.items[0].name === '白狗问号');
  const loreRes = fn('alpha_slang', stickers, COLLOQUIAL_SYNONYMS, 5, { alpha_slang: [['反讽'], ['问号']] });
  assert.ok(loreRes && loreRes.items.length === 2 && loreRes.items.some((s) => s.name === '墨镜凝视'));
  assert.equal(fn('not nice', stickers, COLLOQUIAL_SYNONYMS, 5), null);
  // Overlay kernel serializes allowNegated/exclusive flags, reads prefs.customAliases, and precomputes _loreL cleanly
  const kernelSrc = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:41234', token: 'tok', instanceId: 'inst' });
  assert.doesNotThrow(() => new vm.Script(kernelSrc));
  assert.match(kernelSrc, /allowNegated:\s*true/);
  assert.match(kernelSrc, /exclusive:\s*true/);
  assert.match(kernelSrc, /customAliases/);
  assert.match(kernelSrc, /s\._loreL\s*=/);
});

test('Non-destructive Shadow DOM manual-slot bubble projection preserves Light DOM, enforces 3-tier sizing, skips code, and restores cleanly', async () => {
  const { doc } = createMockDom();
  const sampleStickers = [
    { id: 's1', name: '问号狗', category: '疑惑思考', keywords: '问号 why', hash: 'a'.repeat(64), ext: 'gif', animated: true },
    { id: 's2', name: '点赞猫', category: '点赞收到', keywords: 'ok', hash: 'b'.repeat(64), ext: 'png', animated: false },
  ];

  // Bubble 1: Solo sticker -> 112px (.agy-stk-solo)
  const bSolo = doc.createElement('div');
  bSolo.setAttribute('data-testid', 'user-message-content');
  const pSolo = doc.createElement('p');
  const tSolo = doc.createTextNode(':问号狗:');
  pSolo.appendChild(tSolo);
  bSolo.appendChild(pSolo);

  // Bubble 2: Multi-sticker row -> 88px (.agy-stk-row)
  const bRow = doc.createElement('div');
  bRow.setAttribute('data-testid', 'user-message-content');
  const pRow = doc.createElement('p');
  pRow.appendChild(doc.createTextNode(':问号狗: :点赞猫:'));
  bRow.appendChild(pRow);

  // Bubble 3: Mixed inline text + <code> protection + React Comment placeholder -> 48px (.agy-stk-inline), no throw!
  const bInline = doc.createElement('div');
  bInline.setAttribute('data-testid', 'user-message-content');
  const pInline = doc.createElement('p');
  const codeEl = doc.createElement('code');
  codeEl.appendChild(doc.createTextNode(':问号狗:'));
  pInline.append(doc.createTextNode('看看这个 :点赞猫: 以及 '), doc.createComment('react-placeholder'), codeEl);
  bInline.appendChild(pInline);

  // Bubble 4: Pre-existing foreign shadowRoot must NOT be overwritten
  const bForeign = doc.createElement('div');
  bForeign.setAttribute('data-testid', 'user-message-content');
  const pForeign = doc.createElement('p');
  pForeign.appendChild(doc.createTextNode(':问号狗:'));
  const foreignShadow = pForeign.attachShadow({ mode: 'open' });
  foreignShadow.appendChild(doc.createElement('span'));
  bForeign.appendChild(pForeign);

  // Bubble 5: Plain-text paired backticks (`...` and ```...```) stay literal while outside/unclosed/adjacent tokens still render!
  const bBacktick = doc.createElement('div');
  bBacktick.setAttribute('data-testid', 'user-message-content');
  const pBacktick = doc.createElement('p');
  pBacktick.appendChild(
    doc.createTextNode('inline `:问号狗:` and ```html\n<div>:问号狗:</div>\n``` plus ok:点赞猫: and it`s :问号狗:'),
  );
  bBacktick.appendChild(pBacktick);

  // Bubble 6: Pure fenced code block (3-open / 4-close + internal ``` string literal) & split-span double backticks must NOT render stickers
  const bCodeOnly = doc.createElement('div');
  bCodeOnly.setAttribute('data-testid', 'user-message-content');
  const pCodeOnly1 = doc.createElement('p');
  pCodeOnly1.appendChild(doc.createTextNode('```js'));
  const pCodeOnly2 = doc.createElement('p');
  pCodeOnly2.appendChild(doc.createTextNode('const fence = "```"; const x = ":问号狗:";'));
  const pCodeOnly3 = doc.createElement('p');
  pCodeOnly3.appendChild(doc.createTextNode('````'));
  const pSplitInline = doc.createElement('p');
  const s1 = doc.createElement('span');
  s1.appendChild(doc.createTextNode('``foo '));
  const s2 = doc.createElement('span');
  s2.appendChild(doc.createTextNode(':问号狗: bar``'));
  pSplitInline.append(s1, s2);
  bCodeOnly.append(pCodeOnly1, pCodeOnly2, pCodeOnly3, pSplitInline);

  doc.body.append(bSolo, bRow, bInline, bForeign, bBacktick, bCodeOnly);

  let currentList = sampleStickers;
  let changedHandler = null;
  const fakeIpc = {
    invoke: async (ch, args) => {
      if (ch === 'agy-stickers:list') return currentList;
      if (ch === 'agy-stickers:prefs') return { lang: 'zh' };
      if (ch === 'agy-stickers:media') return `data:image/png;base64,MOCK_${args.hash.slice(0, 6)}`;
      if (ch === 'agy-stickers:media-batch') return {};
      return null;
    },
    on: (ch, cb) => {
      if (ch === 'agy-stickers:changed') changedHandler = cb;
    },
  };

  const sandbox = {
    require: () => ({ ipcRenderer: fakeIpc }),
    document: doc,
    window: {
      innerWidth: 1280,
      innerHeight: 800,
      addEventListener: () => {},
      matchMedia: () => ({ matches: true }),
    },
    navigator: { language: 'zh-CN' },
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class {
      observe() {}
    },
    getComputedStyle: () => ({ backgroundColor: 'rgb(18, 21, 30)', color: 'rgb(240, 240, 240)' }),
    requestAnimationFrame: (cb) => cb(),
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    localStorage: { getItem: () => null, setItem: () => {} },
    globalThis: {},
  };
  sandbox.globalThis = sandbox;

  vm.runInNewContext(buildPreloadOverlaySnippet(), sandbox);
  await new Promise((r) => setTimeout(r, 40));

  // 1. Light DOM MUST remain 100% untouched for React reconciliation!
  assert.equal(pSolo.childNodes.length, 1);
  assert.equal(pSolo.childNodes[0], tSolo);
  assert.equal(tSolo.nodeValue, ':问号狗:');
  assert.equal(pInline.childNodes.length, 3);
  assert.equal(pInline.childNodes[2], codeEl);
  assert.equal(codeEl.textContent, ':问号狗:');

  // 2. Shadow DOM manual-slot projection & 3-tier sizing
  assert.equal(pSolo.shadowRoot?.slotAssignment, 'manual');
  const soloImgs = pSolo.shadowRoot.querySelectorAll('img');
  assert.equal(soloImgs.length, 1);
  assert.equal(soloImgs[0].getAttribute('data-agy-tier'), 'solo');
  assert.ok(soloImgs[0].classList.contains('agy-stk-solo'));
  assert.match(soloImgs[0].src, /^data:image\/png;base64,MOCK_aaaaaa/);

  const rowImgs = pRow.shadowRoot.querySelectorAll('img');
  assert.equal(rowImgs.length, 2);
  assert.ok(rowImgs.every((img) => img.classList.contains('agy-stk-row')));

  const inlineImgs = pInline.shadowRoot.querySelectorAll('img');
  assert.equal(inlineImgs.length, 1);
  assert.ok(inlineImgs[0].classList.contains('agy-stk-inline'));
  // <code> element in mixed bubble was preserved via manual slot assignment (never replaced!)
  const inlineSlots = pInline.shadowRoot.querySelectorAll('slot');
  assert.equal(inlineSlots.length, 1);
  assert.deepEqual(inlineSlots[0].assignedNodes(), [codeEl]);
  assert.equal(codeEl.shadowRoot, null, 'Code blocks must never be projected into stickers');

  // 3. Foreign shadowRoot stays untouched
  assert.equal(pForeign.shadowRoot, foreignShadow);
  assert.equal(foreignShadow.querySelectorAll('img').length, 0);

  // 3.5 Paired backtick protection: skips `...` and ```...```, preserves ok:点赞猫: and stray unclosed ` !
  const btImgs = pBacktick.shadowRoot.querySelectorAll('img');
  assert.equal(btImgs.length, 2, 'Only outside ok:点赞猫: and post-unclosed-backtick :问号狗: should render');
  assert.deepEqual(btImgs.map((im) => im.alt), [':点赞猫:', ':问号狗:']);
  assert.equal(pCodeOnly2.shadowRoot, null, '3-open/4-close fenced block with internal ``` must not project stickers');
  assert.equal(s2.shadowRoot, null, 'Double backtick span split across inline <span> siblings must stay masked');

  // 4. React text reuse restoration: bubble text changes to plain text -> manual slot restores native children!
  tSolo.nodeValue = '现在变成普通纯文本了';
  assert.ok(typeof changedHandler === 'function');
  changedHandler();
  await new Promise((r) => setTimeout(r, 30));
  const restoredSlots = pSolo.shadowRoot.querySelectorAll('slot');
  assert.equal(restoredSlots.length, 1);
  assert.deepEqual(restoredSlots[0].assignedNodes(), [tSolo]);
  assert.equal(pSolo.shadowRoot.querySelectorAll('img').length, 0);

  // 5. Clearing entire library restores previously projected bubbles (even when byName.size === 0 + Comment node present!)
  currentList = [];
  changedHandler();
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(pRow.shadowRoot.querySelectorAll('img').length, 0);
  assert.equal(pInline.shadowRoot.querySelectorAll('img').length, 0);
  assert.equal(pInline.shadowRoot.querySelectorAll('slot')[0].assignedNodes().length, 2, 'Comment node filtered out on restore');
});

test('CDP HTTP overlay respects shared DOM IPC guard, retries failed poll refreshes, and hot-recovers on sidecar restart', async () => {
  const { doc } = createMockDom();

  // Case A: When ASAR IPC overlay already set shared DOM marker, CDP overlay MUST stay silent (cross-contextIsolation mutex)
  doc.documentElement.setAttribute('data-agy-stickers-overlay', 'ipc');
  let fetchCalled = 0;
  const blockedSandbox = {
    document: doc,
    window: { innerWidth: 1280, innerHeight: 800, addEventListener: () => {}, removeEventListener: () => {}, matchMedia: () => ({ matches: true }) },
    navigator: { language: 'en-US' },
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class { observe() {} disconnect() {} },
    getComputedStyle: () => ({ backgroundColor: 'rgb(255, 255, 255)', color: 'rgb(20, 20, 20)' }),
    requestAnimationFrame: (cb) => cb(),
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval: () => {},
    localStorage: { getItem: () => null, setItem: () => {} },
    fetch: async () => {
      fetchCalled++;
      return { ok: true, json: async () => [] };
    },
    globalThis: {},
  };
  blockedSandbox.globalThis = blockedSandbox;
  vm.runInNewContext(buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:41234', token: 'tok_a', instanceId: 'inst_a' }), blockedSandbox);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(fetchCalled, 0, 'Sidecar must not mount when IPC overlay already owns shared DOM marker');

  // Case B: Clean mount -> transient /api/list failure retries next poll -> sidecar restart in a BRAND-NEW isolated world tears down old world cleanly & reclaims bubbles!
  const { doc: doc2 } = createMockDom();
  const footer2 = doc2.createElement('div');
  footer2.className = 'agy-composer-footer';
  const bubble2 = doc2.createElement('div');
  bubble2.setAttribute('data-testid', 'user-message-content');
  const p2 = doc2.createElement('p');
  p2.appendChild(doc2.createTextNode(':侧车狗:'));
  bubble2.appendChild(p2);
  doc2.body.append(footer2, bubble2);

  const seenHeaders = [];
  const seenUrls = [];
  let versionSig = 'v1';
  let failNextList = false;
  let currentSidecarList = [
    { id: 'sc1', name: '侧车狗', category: '疑惑思考', keywords: 'why', hash: 'c'.repeat(64), ext: 'png', animated: false },
  ];
  let pollFn = null;
  let world1MoDisconnected = false;
  let world1IntervalsCleared = 0;

  const makeIsolatedSandbox = ({ trackCleanup = false } = {}) => {
    const sb = {
      document: doc2,
      Event: class MockEvent {
        constructor(type) {
          this.type = type;
        }
      },
      window: { innerWidth: 1280, innerHeight: 800, addEventListener: () => {}, removeEventListener: () => {}, matchMedia: () => ({ matches: true }) },
      navigator: { language: 'en-US' },
      NodeFilter: { SHOW_TEXT: 4 },
      MutationObserver: class {
        observe() {}
        disconnect() {
          if (trackCleanup) world1MoDisconnected = true;
        }
      },
      getComputedStyle: () => ({ backgroundColor: 'rgb(255, 255, 255)', color: 'rgb(20, 20, 20)' }),
      requestAnimationFrame: (cb) => cb(),
      setTimeout,
      clearTimeout,
      setInterval: (fn) => {
        pollFn = fn;
        return 101;
      },
      clearInterval: () => {
        if (trackCleanup) world1IntervalsCleared++;
      },
      localStorage: { getItem: () => null, setItem: () => {} },
      fetch: async (url, init) => {
        seenUrls.push(url);
        seenHeaders.push(init?.headers?.['X-Agy-Stickers-Token']);
        if (url.endsWith('/api/list')) {
          if (failNextList) {
            failNextList = false;
            return { ok: false, status: 500, json: async () => ({}) };
          }
          return { ok: true, json: async () => currentSidecarList };
        }
        if (url.endsWith('/api/prefs')) return { ok: true, json: async () => ({ lang: 'en' }) };
        if (url.endsWith('/api/version')) return { ok: true, json: async () => ({ sig: versionSig }) };
        if (url.includes('/api/media?')) return { ok: true, json: async () => ({ url: `data:image/png;base64,FROM_${init?.headers?.['X-Agy-Stickers-Token']}` }) };
        return { ok: true, json: async () => ({}) };
      },
      globalThis: {},
    };
    sb.globalThis = sb;
    return sb;
  };

  const sandbox1 = makeIsolatedSandbox({ trackCleanup: true });
  const script1 = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:41234', token: 'tok_1', instanceId: 'inst_1' });
  assert.doesNotThrow(() => new vm.Script(script1));
  vm.runInNewContext(script1, sandbox1);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sandbox1.__agyStickersInstanceId, 'inst_1');
  assert.equal(doc2.documentElement.getAttribute('data-agy-stickers-overlay'), 'sidecar:inst_1');
  assert.equal(footer2.querySelectorAll('.agy-stk-composer-btn').length, 1);
  assert.equal(p2.shadowRoot?.querySelectorAll('img').length, 1);
  assert.match(p2.shadowRoot.querySelectorAll('img')[0].src, /FROM_tok_1/);

  // Same instanceId re-injection in same world is a clean no-op
  const callsBefore = seenUrls.length;
  vm.runInNewContext(script1, sandbox1);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(seenUrls.length, callsBefore);

  // Version changes to v2 while /api/list transiently fails -> next poll MUST retry /api/list!
  versionSig = 'v2';
  failNextList = true;
  await pollFn();
  const listCallsAfterFail = seenUrls.filter((u) => u.endsWith('/api/list')).length;
  await pollFn();
  const listCallsAfterRetry = seenUrls.filter((u) => u.endsWith('/api/list')).length;
  assert.equal(listCallsAfterRetry, listCallsAfterFail + 1, 'Failed list refresh must NOT commit lastSig and must retry on next poll');

  // Sidecar crash & restart injects into a SEPARATE isolated world (empty globalThis!) -> old world tears down cleanly & new world reclaims bubble shadow!
  const sandbox2 = makeIsolatedSandbox();
  const script2 = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:49999', token: 'tok_2', instanceId: 'inst_2' });
  vm.runInNewContext(script2, sandbox2);
  await new Promise((r) => setTimeout(r, 30));

  assert.equal(world1MoDisconnected, true, 'Prior isolated world MutationObserver must disconnect on cross-world teardown');
  assert.ok(world1IntervalsCleared >= 1, 'Prior isolated world version poller must stop on cross-world teardown');
  assert.equal(sandbox1.__agyStickersOverlayReady, false, 'Prior isolated world must mark itself torn down');
  assert.equal(sandbox2.__agyStickersInstanceId, 'inst_2');
  assert.equal(doc2.documentElement.getAttribute('data-agy-stickers-overlay'), 'sidecar:inst_2');
  assert.equal(footer2.querySelectorAll('.agy-stk-composer-btn').length, 1, 'Composer button must be cleanly replaced, never duplicated or left stale');
  assert.ok(seenUrls.some((u) => u === 'http://127.0.0.1:49999/api/list'));
  assert.ok(seenHeaders.includes('tok_2'));
  assert.match(p2.shadowRoot.querySelectorAll('img')[0].src, /FROM_tok_2/, 'New isolated world must reclaim existing bubble shadowRoot');

  // Delayed /api/list from torn-down World #1 resolving AFTER World #2 takeover MUST NOT overwrite World #2 bubbles!
  let resolveSlowList = null;
  const slowSandbox1 = makeIsolatedSandbox({ trackCleanup: false });
  const origFetch = slowSandbox1.fetch;
  slowSandbox1.fetch = async (url, init) => {
    if (url.endsWith('/api/list')) {
      return new Promise((resolve) => {
        resolveSlowList = () => resolve({ ok: true, json: async () => [{ id: 'stale', name: '侧车狗', category: '疑惑思考', keywords: 'old', hash: 'd'.repeat(64), ext: 'png', animated: false }] });
      });
    }
    return origFetch(url, init);
  };
  currentSidecarList = [{ id: 'sc1', name: '侧车狗', category: '疑惑思考', keywords: 'why', hash: 'c'.repeat(64), ext: 'png', animated: false }];
  vm.runInNewContext(buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:41234', token: 'tok_old', instanceId: 'inst_old' }), slowSandbox1);
  const sandbox3 = makeIsolatedSandbox();
  vm.runInNewContext(buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:49999', token: 'tok_new', instanceId: 'inst_new' }), sandbox3);
  await new Promise((r) => setTimeout(r, 30));
  assert.match(p2.shadowRoot.querySelectorAll('img')[0].src, /FROM_tok_new/);
  resolveSlowList?.();
  await new Promise((r) => setTimeout(r, 30));
  assert.match(p2.shadowRoot.querySelectorAll('img')[0].src, /FROM_tok_new/, 'Late async response from torn-down world must never resurrect');

  // Clearing library after cross-world takeover restores reclaimed bubble cleanly
  currentSidecarList = [];
  versionSig = 'v3';
  await pollFn();
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(p2.shadowRoot.querySelectorAll('img').length, 0);
  assert.equal(p2.shadowRoot.querySelectorAll('slot').length, 1);
});
