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
    addEventListener: () => {},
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
    { id: '1', name: '白狗问号', category: '疑惑思考', keywords: '为什么 问号 疑惑 why', _nameL: '白狗问号', _catL: '疑惑思考 confused', _kwL: '为什么 问号 疑惑 why', _hay: '白狗问号 疑惑思考 confused 为什么 问号 疑惑 why', _boost: 10 },
  ];
  const res = fn('为什么会这样', stickers, COLLOQUIAL_SYNONYMS, 5);
  assert.ok(res && res.items.length === 1 && res.items[0].name === '白狗问号');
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

  doc.body.append(bSolo, bRow, bInline, bForeign);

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

  // Case B: Clean mount -> transient /api/list failure does NOT advance lastSig -> retries next poll -> sidecar restart hot-recovers!
  const { doc: doc2 } = createMockDom();
  const seenHeaders = [];
  const seenUrls = [];
  let versionSig = 'v1';
  let failNextList = false;
  let pollFn = null;

  const sandbox = {
    document: doc2,
    window: { innerWidth: 1280, innerHeight: 800, addEventListener: () => {}, removeEventListener: () => {}, matchMedia: () => ({ matches: true }) },
    navigator: { language: 'en-US' },
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class { observe() {} disconnect() {} },
    getComputedStyle: () => ({ backgroundColor: 'rgb(255, 255, 255)', color: 'rgb(20, 20, 20)' }),
    requestAnimationFrame: (cb) => cb(),
    setTimeout,
    clearTimeout,
    setInterval: (fn) => {
      pollFn = fn;
      return 1;
    },
    clearInterval: () => {},
    localStorage: { getItem: () => null, setItem: () => {} },
    fetch: async (url, init) => {
      seenUrls.push(url);
      seenHeaders.push(init?.headers?.['X-Agy-Stickers-Token']);
      if (url.endsWith('/api/list')) {
        if (failNextList) {
          failNextList = false;
          return { ok: false, status: 500, json: async () => ({}) };
        }
        return { ok: true, json: async () => [] };
      }
      if (url.endsWith('/api/prefs')) return { ok: true, json: async () => ({ lang: 'en' }) };
      if (url.endsWith('/api/version')) return { ok: true, json: async () => ({ sig: versionSig }) };
      return { ok: true, json: async () => ({}) };
    },
    globalThis: {},
  };
  sandbox.globalThis = sandbox;

  const script1 = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:41234', token: 'tok_1', instanceId: 'inst_1' });
  assert.doesNotThrow(() => new vm.Script(script1));
  vm.runInNewContext(script1, sandbox);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sandbox.__agyStickersInstanceId, 'inst_1');
  assert.equal(doc2.documentElement.getAttribute('data-agy-stickers-overlay'), 'sidecar:inst_1');

  // Same instanceId re-injection is a clean no-op
  const callsBefore = seenUrls.length;
  vm.runInNewContext(script1, sandbox);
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

  // Sidecar crash & restart with a new port, token, and instanceId hot-recovers cleanly!
  const script2 = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:49999', token: 'tok_2', instanceId: 'inst_2' });
  vm.runInNewContext(script2, sandbox);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sandbox.__agyStickersInstanceId, 'inst_2');
  assert.equal(doc2.documentElement.getAttribute('data-agy-stickers-overlay'), 'sidecar:inst_2');
  assert.ok(seenUrls.some((u) => u === 'http://127.0.0.1:49999/api/list'));
  assert.ok(seenHeaders.includes('tok_2'));
});
