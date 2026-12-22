import { PROTOCOL_DEFAULTS } from './strings.js';
import { $, activeLang, el, setDrawerOpen, showToast, state, t } from './state.js';

function isLoopbackUrl(raw) {
  try {
    const h = new URL(String(raw || '').trim()).hostname.toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
  } catch {
    return false;
  }
}

const detectedEnvList = () => (Array.isArray(state.byokEnv.detectedEnvKeys) ? state.byokEnv.detectedEnvKeys : []);

function parseKeySourceValue(val) {
  const s = String(val || 'manual');
  if (s === 'none') return { keySource: 'none', envKeyName: '' };
  if (s.startsWith('env:')) return { keySource: 'env', envKeyName: s.slice(4) };
  return { keySource: 'manual', envKeyName: '' };
}

const shQuote = (val) => "'" + String(val || '').replace(/'/g, "'\\''") + "'";
const psQuote = (val) => "'" + String(val || '').replace(/'/g, "''") + "'";
const isWindowsClient = () =>
  typeof navigator !== 'undefined' && /Win/i.test(String(navigator?.platform || navigator?.userAgent || ''));
const cleanHintText = (raw) =>
  String(raw ?? '')
    .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 240);

export function createByokDrawer({ callTool, refreshLibrary, closeMenus }) {
  let modelsReqSeq = 0;
  let modelsAbortController = null;
  let drawerOpenSeq = 0;

  function getByokForm() {
    const proto = state.apiProtocol;
    const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
    const tagMode = state.apiTagMode === 'precision' ? 'precision' : 'fast';
    return {
      proto,
      keySource,
      envKeyName,
      tagMode,
      baseUrl: $('apiBaseUrl').value.trim() || PROTOCOL_DEFAULTS[proto],
      apiKey: keySource === 'manual' ? $('apiKeyInput').value.trim() : '',
      model: $('apiModel').value.trim(),
      lang: $('apiTagLang').value || activeLang(),
      contextHint: cleanHintText($('apiContextHint')?.value || ''),
    };
  }

  function setApiTagMode(nextMode) {
    if (state.apiRunning) return;
    state.apiTagMode = nextMode === 'precision' ? 'precision' : 'fast';
    const row = $('apiModeRow');
    if (row) {
      for (const b of row.querySelectorAll('.chip')) {
        b.classList.toggle('active', b.dataset.apiMode === state.apiTagMode);
      }
    }
    updateApiDrawerUi();
  }

  function setByokControlsLocked(locked) {
    const modeRow = $('apiModeRow');
    if (modeRow) {
      for (const b of modeRow.querySelectorAll('.chip')) b.disabled = Boolean(locked);
    }
    const hintInput = $('apiContextHint');
    if (hintInput) hintInput.disabled = Boolean(locked);
  }

  function setApiProtocolChips(proto) {
    state.apiProtocol = proto === 'gemini' ? 'gemini' : 'openai';
    for (const b of $('apiProtocolRow').querySelectorAll('.chip')) {
      b.classList.toggle('active', b.dataset.protocol === state.apiProtocol);
    }
  }

  function rebuildApiKeySourceOptions() {
    const L = t();
    const sel = $('apiKeySource');
    const prev = state.apiKeySourceVal || 'manual';
    sel.innerHTML = '';
    sel.appendChild(el('option', { value: 'manual', textContent: L.optKeyManual }));
    for (const e of detectedEnvList()) sel.appendChild(el('option', { value: `env:${e.envName}`, textContent: L.optKeyEnv(e.envName) }));
    sel.appendChild(el('option', { value: 'none', textContent: L.optKeyNone }));
    const validVals = Array.from(sel.options, (o) => o.value);
    state.apiKeySourceVal = validVals.includes(prev) ? prev : 'manual';
    sel.value = state.apiKeySourceVal;
  }

  function setApiError(msg = '') {
    const node = $('apiErrorBox');
    node.textContent = String(msg);
    node.classList.toggle('hidden', !msg);
  }

  function invalidateModelFetch() {
    modelsReqSeq++;
    try { modelsAbortController?.abort(); } catch {}
    modelsAbortController = null;
    const btn = $('btnFetchModels');
    if (btn) btn.disabled = false;
  }

  function clearModelListUi() {
    invalidateModelFetch();
    $('apiModelList').innerHTML = '';
    const hint = $('apiModelHint');
    hint.textContent = '';
    hint.className = 'model-hint hidden';
  }

  function onApiBaseUrlInput() {
    clearModelListUi();
    setApiError();
    updateApiDrawerUi();
  }

  function onApiKeyInput() {
    invalidateModelFetch();
    setApiError();
  }

  function updateApiDrawerUi() {
    const L = t();
    const isGemini = state.apiProtocol === 'gemini';
    const { keySource } = parseKeySourceValue(state.apiKeySourceVal);
    const envs = detectedEnvList();

    $('apiModel').placeholder = isGemini ? L.phApiModelGemini : L.phApiModelOpenai;
    $('apiBaseUrl').placeholder = isGemini ? L.phBaseGemini : L.phBaseOpenai;
    $('apiKeyInput').placeholder = L.phApiKeyReq;
    $('apiKeyField').classList.toggle('hidden', keySource !== 'manual');

    const envEl = $('apiEnvPill');
    const pillText = keySource === 'none' ? L.apiEnvLocal : envs.length > 0 ? L.apiEnvMulti(envs.length) : '';
    envEl.textContent = pillText;
    envEl.classList.toggle('hidden', !pillText);

    const isPrec = state.apiTagMode === 'precision';
    const badgeEl = $('apiTokenBadge');
    if (badgeEl) badgeEl.textContent = isPrec ? L.apiTokenBadgePrecision : L.apiTokenBadge;
    const modeNoteEl = $('apiModeNote');
    if (modeNoteEl) modeNoteEl.textContent = isPrec ? L.apiModeNotePrecision : L.apiModeNoteFast;
    const modeRow = $('apiModeRow');
    if (modeRow) {
      for (const b of modeRow.querySelectorAll('.chip')) {
        b.classList.toggle('active', b.dataset.apiMode === (isPrec ? 'precision' : 'fast'));
      }
    }
    const runBtn = $('btnApiRun');
    if (runBtn && !state.apiRunning) runBtn.textContent = isPrec ? L.btnApiRunPrecision : L.btnApiRun;
  }

  async function fetchAvailableVisionModels({ silent = false } = {}) {
    const L = t();
    const { proto, keySource, envKeyName, baseUrl, apiKey } = getByokForm();
    if (keySource === 'manual' && !apiKey && !isLoopbackUrl(baseUrl)) {
      if (!silent) setApiError(L.phApiKeyReq);
      return;
    }

    const reqSeq = ++modelsReqSeq;
    try { modelsAbortController?.abort(); } catch {}
    const controller = new AbortController();
    modelsAbortController = controller;
    const isSameForm = () => {
      const cur = getByokForm();
      return (
        cur.proto === proto &&
        cur.baseUrl === baseUrl &&
        cur.keySource === keySource &&
        cur.envKeyName === envKeyName &&
        cur.apiKey === apiKey
      );
    };
    setApiError();
    const btn = $('btnFetchModels');
    const hint = $('apiModelHint');
    btn.disabled = true;
    hint.textContent = L.modelLoading;
    hint.className = 'model-hint';

    try {
      const sc =
        (await callTool(
          'ui_byok_models',
          {
            provider: proto,
            keySource,
            ...(envKeyName ? { envKeyName } : {}),
            ...(apiKey ? { apiKey } : {}),
            baseUrl,
          },
          { signal: controller.signal },
        )) || {};
      if (reqSeq !== modelsReqSeq || !isSameForm()) return;
      const models = Array.isArray(sc.models) ? sc.models : [];
      const listEl = $('apiModelList');
      listEl.innerHTML = '';
      for (const m of models) listEl.appendChild(el('option', { value: m.id, label: m.vision ? `[Vision] ${m.id}` : m.id }));
      if (sc.visionCount > 0) {
        hint.textContent = L.modelFoundVision(sc.visionCount);
        hint.className = 'model-hint ok';
        if (!$('apiModel').value.trim() && models[0]?.id) $('apiModel').value = models[0].id;
      } else {
        hint.textContent = L.modelNoVision(sc.totalRaw || models.length);
        hint.className = 'model-hint warn';
      }
    } catch (err) {
      if (reqSeq !== modelsReqSeq || controller.signal.aborted || err?.name === 'AbortError' || !isSameForm()) return;
      hint.textContent = silent ? '' : L.modelFetchFail(err.message || err);
      hint.className = silent ? 'model-hint hidden' : 'model-hint warn';
    } finally {
      if (modelsAbortController === controller) modelsAbortController = null;
      if (reqSeq === modelsReqSeq) btn.disabled = false;
    }
  }

  function selectApiProtocol(proto, { resetBase = true } = {}) {
    invalidateModelFetch();
    setApiProtocolChips(proto);
    const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
    if (keySource === 'env') {
      const entry = detectedEnvList().find((e) => e.envName === envKeyName);
      if (entry && entry.provider !== state.apiProtocol) {
        state.apiKeySourceVal = 'manual';
        $('apiKeySource').value = 'manual';
        $('apiKeyInput').value = '';
      }
    }
    if (resetBase) {
      $('apiKeyInput').value = '';
      $('apiModel').value = '';
      clearModelListUi();
      setApiError();
      const curMode = parseKeySourceValue(state.apiKeySourceVal);
      $('apiBaseUrl').value = curMode.keySource === 'none' ? PROTOCOL_DEFAULTS.local : PROTOCOL_DEFAULTS[state.apiProtocol];
    }
    updateApiDrawerUi();
  }

  function onApiKeySourceChange(nextVal) {
    state.apiKeySourceVal = nextVal || 'manual';
    $('apiKeyInput').value = '';
    $('apiModel').value = '';
    clearModelListUi();
    setApiError();
    const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
    if (keySource === 'env') {
      const entry = detectedEnvList().find((e) => e.envName === envKeyName);
      if (entry) {
        setApiProtocolChips(entry.provider);
        $('apiBaseUrl').value = entry.envBaseUrl || entry.defaultBaseUrl;
        $('apiModel').value = entry.envModel || '';
      }
    } else if (keySource === 'none') {
      setApiProtocolChips('openai');
      $('apiBaseUrl').value = PROTOCOL_DEFAULTS.local;
    } else if (isLoopbackUrl($('apiBaseUrl').value)) {
      $('apiBaseUrl').value = PROTOCOL_DEFAULTS[state.apiProtocol];
    }
    updateApiDrawerUi();
    if (keySource === 'env' || keySource === 'none') fetchAvailableVisionModels({ silent: true });
  }

  async function openApiDrawer() {
    const openSeq = ++drawerOpenSeq;
    closeMenus();
    invalidateModelFetch();
    try {
      const sc = await callTool('ui_byok_env');
      if (openSeq !== drawerOpenSeq) return;
      if (sc) state.byokEnv = { ...state.byokEnv, ...sc };
    } catch {
      if (openSeq !== drawerOpenSeq) return;
    }
    if (!state.apiRunning) {
      $('apiTagLang').value = activeLang();
      $('apiKeyInput').value = '';
      state.apiTagMode = state.tagMode === 'precision' ? 'precision' : 'fast';
      const apiHintEl = $('apiContextHint');
      if (apiHintEl) {
        apiHintEl.value = state.tagMode === 'precision' ? cleanHintText($('tagContextHint')?.value || '') : '';
      }
      rebuildApiKeySourceOptions();
      if (!$('apiBaseUrl').value.trim()) $('apiBaseUrl').value = PROTOCOL_DEFAULTS[state.apiProtocol];
    }
    updateApiDrawerUi();
    setDrawerOpen('apiDrawer', true);
  }

  function abortActiveApiTagging() {
    state.apiAbort = true;
    try { state.apiAbortController?.abort(); } catch {}
  }

  function closeApiDrawer() {
    drawerOpenSeq++;
    invalidateModelFetch();
    $('apiKeyInput').value = '';
    const apiHintEl = $('apiContextHint');
    if (apiHintEl) apiHintEl.value = '';
    if (state.apiRunning) abortActiveApiTagging();
    setDrawerOpen('apiDrawer', false);
  }

  function buildByokCliSnippet({ platform } = {}) {
    const { proto, keySource, envKeyName, tagMode, baseUrl, model, lang, contextHint } = getByokForm();
    const m = model || '<your-vision-model>';
    const isWin = platform ? /^win/i.test(platform) : isWindowsClient();
    const q = isWin ? psQuote : shQuote;
    const modeArg = tagMode === 'precision' ? ' --mode precision' : '';
    const hintArg = contextHint ? ` --context-hint ${q(contextHint)}` : '';
    if (keySource === 'none') {
      return `node dist/cli.mjs auto-tag --provider openai --no-key --base-url ${q(baseUrl)} --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
    }
    if (keySource === 'env' && envKeyName) {
      return `node dist/cli.mjs auto-tag --provider ${q(proto)} --env-key ${q(envKeyName)} --base-url ${q(baseUrl)} --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
    }
    if (proto === 'gemini') {
      const baseArg = baseUrl !== PROTOCOL_DEFAULTS.gemini ? ` --base-url ${q(baseUrl)}` : '';
      if (isWin) {
        return `$env:GEMINI_API_KEY='<your_key>'; node dist/cli.mjs auto-tag --provider gemini${baseArg} --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
      }
      const basePrefix = baseUrl !== PROTOCOL_DEFAULTS.gemini ? `GEMINI_BASE_URL=${q(baseUrl)} ` : '';
      return `${basePrefix}GEMINI_API_KEY=<your_key> node dist/cli.mjs auto-tag --provider gemini --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
    }
    if (isWin) {
      return `$env:OPENAI_API_KEY='<your_key>'; node dist/cli.mjs auto-tag --provider openai --base-url ${q(baseUrl)} --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
    }
    return `OPENAI_API_KEY=<your_key> OPENAI_BASE_URL=${q(baseUrl)} node dist/cli.mjs auto-tag --provider openai --model ${q(m)} --lang ${q(lang)}${modeArg}${hintArg}`;
  }

  async function runExternalApiTagging() {
    if (state.apiRunning) return;
    const L = t();
    const { proto, keySource, envKeyName, tagMode, baseUrl, apiKey, model, lang, contextHint } = getByokForm();
    if (!model) {
      showToast(L.apiNeedModel, 3000);
      return void $('apiModel').focus();
    }
    const initialPending = state.stats.pendingTag || 0;
    if (initialPending === 0) return void showToast(L.apiNeedPending, 2800);

    setApiError();
    state.apiRunning = true;
    state.apiAbort = false;
    setByokControlsLocked(true);
    $('btnApiRun').disabled = true;
    $('btnApiRun').textContent = L.btnApiRunning;
    $('btnApiStop').classList.remove('hidden');
    $('apiProgressWrap').classList.remove('hidden');
    $('apiProgressBar').style.width = '4%';
    $('apiProgressText').textContent = L.apiProgress(0, initialPending, 0, 0);

    let totalUpdated = 0;
    let totalCalls = 0;
    let totalTokens = 0;
    let totalProtected = 0;
    let settled = false;

    try {
      for (let i = 0; i < initialPending + 2; i++) {
        if (state.apiAbort) {
          showToast(L.apiStoppedToast);
          settled = true;
          break;
        }
        const controller = new AbortController();
        state.apiAbortController = controller;
        const sc = await callTool(
          'ui_byok_tag',
          {
            provider: proto,
            keySource,
            ...(envKeyName ? { envKeyName } : {}),
            ...(apiKey ? { apiKey } : {}),
            ...(contextHint ? { contextHint } : {}),
            baseUrl,
            model,
            lang,
            mode: tagMode,
            batchSize: tagMode === 'precision' ? 8 : 16,
          },
          { signal: controller.signal },
        );
        state.apiAbortController = null;
        if (state.apiAbort) {
          await refreshLibrary();
          showToast(L.apiStoppedToast);
          settled = true;
          break;
        }
        if (!sc) {
          setApiError(L.apiNoMatchErr);
          settled = true;
          break;
        }
        totalUpdated += sc.updated || 0;
        totalCalls += sc.usage?.apiCalls || 0;
        totalTokens += sc.usage?.totalTokens || 0;
        totalProtected +=
          (sc.safetyProtected?.manual_only?.length || 0) + (sc.safetyProtected?.dampen?.length || 0);

        const remaining = sc.remainingPending ?? Math.max(0, initialPending - totalUpdated);
        const pct = Math.min(100, Math.round(((initialPending - remaining) / initialPending) * 100));
        $('apiProgressBar').style.width = `${Math.max(8, pct)}%`;
        $('apiProgressText').textContent = L.apiProgress(totalUpdated, initialPending, totalCalls, totalTokens);
        await refreshLibrary();

        if (sc.done || sc.remainingPending === 0 || (sc.updated || 0) === 0 || (sc.errors?.length && remaining > 0)) {
          if (sc.done || sc.remainingPending === 0) showToast(L.apiDoneToast(totalUpdated, totalCalls, totalTokens, totalProtected), 4600);
          else if (sc.errors?.length) setApiError(sc.errors.join('\n'));
          else setApiError(L.apiNoMatchErr);
          settled = true;
          break;
        }
      }
      if (!settled && !state.apiAbort) {
        setApiError(L.apiNoMatchErr);
      }
    } catch (err) {
      if (state.apiAbort || err?.name === 'AbortError' || /cancel/i.test(String(err?.message || ''))) {
        showToast(L.apiStoppedToast);
        await refreshLibrary().catch(() => {});
      } else {
        setApiError(err.message || String(err));
      }
    } finally {
      state.apiRunning = false;
      state.apiAbort = false;
      state.apiAbortController = null;
      setByokControlsLocked(false);
      $('btnApiRun').disabled = false;
      const curL = t();
      $('btnApiRun').textContent = state.apiTagMode === 'precision' ? curL.btnApiRunPrecision : curL.btnApiRun;
      $('btnApiStop').classList.add('hidden');
    }
  }

  return {
    rebuildApiKeySourceOptions,
    updateApiDrawerUi,
    setApiTagMode,
    onApiBaseUrlInput,
    onApiKeyInput,
    openApiDrawer,
    closeApiDrawer,
    selectApiProtocol,
    onApiKeySourceChange,
    fetchAvailableVisionModels,
    buildByokCliSnippet,
    runExternalApiTagging,
    abortActiveApiTagging,
  };
}
