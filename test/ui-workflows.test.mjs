import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDroppedFiles } from '../src/ui/drop-upload.js';
import { state } from '../src/ui/state.js';
import { MOOD_COLORS, UI_STRINGS } from '../src/ui/strings.js';
import { createByokDrawer } from '../src/ui/byok-drawer.js';

function createMockDom() {
  const els = new Map();
  const makeEl = (id) => {
    const obj = {
      id,
      value: '',
      textContent: '',
      innerHTML: '',
      disabled: false,
      placeholder: '',
      className: '',
      style: {},
      children: [],
      classList: {
        set: new Set(),
        add(c) { this.set.add(c); },
        remove(c) { this.set.delete(c); },
        toggle(c, force) {
          if (force === undefined ? !this.set.has(c) : force) this.set.add(c);
          else this.set.delete(c);
        },
        contains(c) { return this.set.has(c); },
      },
      appendChild(child) {
        this.children.push(child);
        return child;
      },
      get options() {
        return this.children;
      },
      focus() {},
      querySelectorAll() { return []; },
    };
    els.set(id, obj);
    return obj;
  };
  for (const id of [
    'apiModel', 'apiBaseUrl', 'apiKeyInput', 'apiKeyField', 'apiEnvPill', 'apiKeySource',
    'apiModelList', 'apiModelHint', 'apiErrorBox', 'btnFetchModels', 'apiTagLang',
    'btnApiRun', 'btnApiStop', 'apiProgressWrap', 'apiProgressBar', 'apiProgressText', 'toast',
    'apiDrawer', 'apiContextHint', 'tagContextHint', 'apiTokenBadge', 'apiModeNote', 'apiModeRow',
  ]) {
    makeEl(id);
  }
  els.get('apiDrawer').setAttribute = () => {};
  return {
    els,
    doc: {
      getElementById: (id) => els.get(id) || makeEl(id),
      querySelectorAll: () => [],
      createElement: (tag) => ({ tag, children: [], appendChild(c) { this.children.push(c); return c; } }),
    },
  };
}

test('resolveDroppedFiles keeps distinct files with identical name, size, and mtime across folders and drop items', async () => {
  const mtime = 1700000000000;
  const makeFileEntry = (fullPath, name, tag) => ({
    isFile: true,
    isDirectory: false,
    name,
    fullPath,
    file(cb) { cb({ name, size: 1024, lastModified: mtime, _tag: tag }); },
  });
  const makeDirEntry = (name, children) => ({
    isFile: false,
    isDirectory: true,
    name,
    createReader() {
      let done = false;
      return {
        readEntries(cb) {
          if (done) return cb([]);
          done = true;
          cb(children);
        },
      };
    },
  });

  // Case 1: Two folders inside a dropped root containing same name/size/mtime different images
  const rootEntry = makeDirEntry('pack', [
    makeDirEntry('dirA', [makeFileEntry('/pack/dirA/meme.png', 'meme.png', 'A')]),
    makeDirEntry('dirB', [makeFileEntry('/pack/dirB/meme.png', 'meme.png', 'B')]),
  ]);
  const res1 = await resolveDroppedFiles({ dropItems: [{ entry: rootEntry }], fallbackFiles: [] });
  assert.deepEqual(res1.map((f) => f._tag), ['A', 'B']);

  // Case 2: Two separate top-level dropped files (e.g. from OS search results) sharing /meme.png fullPath
  const res2 = await resolveDroppedFiles({
    dropItems: [
      { entry: makeFileEntry('/meme.png', 'meme.png', 'X') },
      { entry: makeFileEntry('/meme.png', 'meme.png', 'Y') },
    ],
    fallbackFiles: [],
  });
  assert.deepEqual(res2.map((f) => f._tag), ['X', 'Y']);

  // Case 3: FileSystemHandle directory traversal without fullPath preserves distinct subfolders
  const makeHandleFile = (name, tag) => ({
    kind: 'file',
    name,
    async getFile() { return { name, size: 1024, lastModified: mtime, _tag: tag }; },
  });
  const makeHandleDir = (name, children) => ({
    kind: 'directory',
    name,
    async *values() { for (const c of children) yield c; },
  });
  const rootHandle = makeHandleDir('root', [
    makeHandleDir('sub1', [makeHandleFile('same.gif', 'H1')]),
    makeHandleDir('sub2', [makeHandleFile('same.gif', 'H2')]),
  ]);
  const res3 = await resolveDroppedFiles({
    dropItems: [{ entry: null, handlePromise: Promise.resolve(rootHandle) }],
    fallbackFiles: [],
  });
  assert.deepEqual(res3.map((f) => f._tag), ['H1', 'H2']);
});

test('BYOK drawer ignores stale /models response after switching protocol and reports error on 0-match tagging', async () => {
  const prevDoc = globalThis.document;
  const { els, doc } = createMockDom();
  globalThis.document = doc;
  const prevProto = state.apiProtocol;
  const prevApiMode = state.apiTagMode;
  const prevKeySource = state.apiKeySourceVal;
  const prevPending = state.stats.pendingTag;
  const prevRunning = state.apiRunning;

  try {
    // 1. Stale /models response from OpenAI MUST NOT overwrite Gemini form after switching protocol,
    //    and editing apiBaseUrl aborts the in-flight request + prevents delayed error overwrite
    let resolveSlowOpenAi;
    let rejectSlowBaseUrl;
    let capturedSignals = [];
    let capturedTagArgs = [];
    let modelsCalls = 0;
    const drawer = createByokDrawer({
      callTool: (name, args, opts) => {
        if (name === 'ui_byok_models') {
          modelsCalls++;
          capturedSignals.push(opts?.signal || null);
          if (modelsCalls === 1) return new Promise((resolve) => { resolveSlowOpenAi = resolve; });
          return new Promise((_resolve, reject) => { rejectSlowBaseUrl = reject; });
        }
        if (name === 'ui_byok_tag') {
          capturedTagArgs.push(args);
          return Promise.resolve({
            done: false,
            pendingBefore: 1,
            processed: 1,
            updated: 0,
            remainingPending: 1,
            errors: [],
            usage: { apiCalls: 1, totalTokens: 120 },
          });
        }
        return Promise.resolve({});
      },
      refreshLibrary: async () => {},
      closeMenus: () => {},
    });

    state.apiProtocol = 'openai';
    state.apiKeySourceVal = 'manual';
    els.get('apiBaseUrl').value = 'https://api.openai.com/v1';
    els.get('apiKeyInput').value = 'example-session-key';

    const pendingFetch = drawer.fetchAvailableVisionModels();
    assert.equal(els.get('btnFetchModels').disabled, true);
    assert.equal(capturedSignals[0]?.aborted, false);

    drawer.selectApiProtocol('gemini');
    assert.equal(capturedSignals[0]?.aborted, true, 'switching protocol must abort in-flight /models request');
    assert.equal(els.get('btnFetchModels').disabled, false);

    resolveSlowOpenAi({ models: [{ id: 'gpt-4o-mini', vision: true }], visionCount: 1, totalRaw: 1 });
    await pendingFetch;

    assert.equal(state.apiProtocol, 'gemini');
    assert.equal(els.get('apiModel').value, '', 'stale OpenAI model must not populate Gemini input');
    assert.equal(els.get('apiModelList').children.length, 0, 'stale OpenAI datalist options must be ignored');

    // Editing apiBaseUrl while a fetch is in flight re-enables button and ignores delayed error
    els.get('apiBaseUrl').value = 'https://old.example.test/v1beta';
    els.get('apiKeyInput').value = 'example-session-key';
    const pendingErrFetch = drawer.fetchAvailableVisionModels();
    assert.equal(els.get('btnFetchModels').disabled, true);
    els.get('apiBaseUrl').value = 'https://new.example.test/v1beta';
    drawer.onApiBaseUrlInput();
    assert.equal(els.get('btnFetchModels').disabled, false);
    assert.equal(capturedSignals[1]?.aborted, true);
    rejectSlowBaseUrl(new Error('old endpoint timeout'));
    await pendingErrFetch;
    assert.equal(els.get('apiModelHint').textContent, '', 'delayed error from old baseUrl must not overwrite hint');

    // 2. Empty / 0-match tagging batch MUST display a visible error instead of stopping silently at 0/1
    els.get('apiModel').value = 'gemini-helium';
    state.stats.pendingTag = 1;
    drawer.setApiTagMode('precision');
    els.get('apiContextHint').value = "Team O'Brien\nExtra";
    assert.match(drawer.buildByokCliSnippet({ platform: 'linux' }), /--mode precision --context-hint 'Team O'\\''Brien Extra'/);
    assert.match(drawer.buildByokCliSnippet({ platform: 'win32' }), /\$env:GEMINI_API_KEY='<your_key>';.*--mode precision --context-hint 'Team O''Brien Extra'/);
    await drawer.runExternalApiTagging();

    assert.equal(capturedTagArgs[0]?.mode, 'precision');
    assert.equal(capturedTagArgs[0]?.batchSize, 8);
    assert.equal(els.get('apiErrorBox').classList.contains('hidden'), false, 'error box must be visible on 0-match stop');
    assert.ok(els.get('apiErrorBox').textContent.length > 0, 'error box must explain why tagging stopped');

    // 3. Hidden tagContextHint MUST NOT leak into BYOK drawer when main banner is in Fast mode, and DOES sync in Precision mode
    const prevTagMode = state.tagMode;
    try {
      els.get('tagContextHint').value = 'Hidden Circle Draft';
      state.tagMode = 'fast';
      await drawer.openApiDrawer();
      assert.equal(state.apiTagMode, 'fast');
      assert.equal(els.get('apiContextHint').value, '', 'fast mode must not inherit hidden precision draft');

      state.tagMode = 'precision';
      await drawer.openApiDrawer();
      assert.equal(state.apiTagMode, 'precision');
      assert.equal(els.get('apiContextHint').value, 'Hidden Circle Draft');
      drawer.closeApiDrawer();
      assert.equal(els.get('apiContextHint').value, '', 'closing BYOK drawer clears apiContextHint');
    } finally {
      state.tagMode = prevTagMode;
    }
  } finally {
    globalThis.document = prevDoc;
    state.apiProtocol = prevProto;
    state.apiTagMode = prevApiMode;
    state.apiKeySourceVal = prevKeySource;
    state.stats.pendingTag = prevPending;
    state.apiRunning = prevRunning;
  }
});

test('Studio removes standalone #moodBar and fuses mood colors, spectrum stack & proportion meters into #catRow buttons', () => {
  const htmlSrc = fs.readFileSync(path.resolve('src', 'ui', 'index.html'), 'utf8');
  const cssSrc = fs.readFileSync(path.resolve('src', 'ui', 'styles.css'), 'utf8');
  const mainSrc = fs.readFileSync(path.resolve('src', 'ui', 'main.js'), 'utf8');
  const builtHtml = fs.readFileSync(path.resolve('dist', 'studio.html'), 'utf8');

  for (const src of [htmlSrc, cssSrc, mainSrc, builtHtml]) {
    assert.doesNotMatch(src, /id="moodBar"/);
    assert.doesNotMatch(src, /\.mood-bar\b/);
    assert.doesNotMatch(src, /\.mood-seg\b/);
    assert.doesNotMatch(src, /renderMoodBar/);
  }

  assert.equal(Object.keys(MOOD_COLORS).length, 10);
  const enPctTip = UI_STRINGS.en.moodTip('Laugh', 12, '30%');
  assert.match(enPctTip, /Laugh: 12 \(30%\)/);
  assert.doesNotMatch(enPctTip, /%%/, 'English tooltip must never double-format %%');
  assert.match(UI_STRINGS.en.moodTip('Laugh', 12), /Laugh: 12 · Click to filter/);
  const zhPctTip = UI_STRINGS.zh.moodTip('开心大笑', 12, '30%');
  assert.match(zhPctTip, /开心大笑：12 张（30%）/);
  assert.doesNotMatch(zhPctTip, /%%/, 'Chinese tooltip must never double-format %%');
  assert.match(UI_STRINGS.zh.moodTip('开心大笑', 12), /开心大笑：12 张 · 点击筛选/);
  assert.match(UI_STRINGS.zh.allTagsTip(233, '调侃阴阳 15%'), /共 233 张.*调侃阴阳 15%/);
  assert.match(UI_STRINGS.en.allTagsTip(233, 'Teasing 15%'), /233 total.*Teasing 15%/);

  assert.match(cssSrc, /\.cat-chip\b/);
  assert.match(cssSrc, /\.cat-dot\b/);
  assert.match(cssSrc, /\.cat-meter-fill\b/);
  assert.match(cssSrc, /\.cat-stack-track\b/);
  assert.match(cssSrc, /\.cat-chip\.is-empty\s+\.cat-meter-fill/);
  assert.match(mainSrc, /cat-chip-all/);
  assert.match(mainSrc, /formatMoodPct/);
  assert.match(mainSrc, /renderCategoryChips/);
});
