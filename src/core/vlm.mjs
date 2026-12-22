import { allowedCategoriesForPrompt, detectSystemLang, findByokEnvEntry, isLoopbackHostname } from './i18n.mjs';
import { buildContactSheet } from './media.mjs';
import { mimeForExt, normalizeSafetyRisk, sanitizeLore } from './store.mjs';
import { isValidAiPolicy, normalizeAiPolicy } from './usage.mjs';

export const DEFAULT_GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';
export const DEFAULT_OPENAI_BASE = 'https://api.openai.com/v1';

const GEMINI_LEGACY_NO_LEVEL_RE = /^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i;
const THINKING_ERR_RE = /thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i;
const THINKING_UNKNOWN_FIELD_RE = /unknown name\s*["']?thinking/i;
const thinkingSupportCache = new Map();
const unsupportedThinkingLevels = new Set();

function setThinkingSupport(cacheKey, supported) {
  if (thinkingSupportCache.size >= 256 && !thinkingSupportCache.has(cacheKey)) {
    thinkingSupportCache.clear();
  }
  thinkingSupportCache.set(cacheKey, Boolean(supported));
}

function markThinkingLevelUnsupported(cacheKey, level) {
  const key = `${cacheKey}|${String(level || '').toUpperCase()}`;
  if (unsupportedThinkingLevels.size >= 512 && !unsupportedThinkingLevels.has(key)) {
    unsupportedThinkingLevels.clear();
  }
  unsupportedThinkingLevels.add(key);
}

function shouldSendGeminiThinkingLevel(model, cacheKey) {
  const cached = thinkingSupportCache.get(cacheKey);
  if (cached !== undefined) return cached;
  const norm = String(model || '').trim().replace(/^models\//i, '');
  if (GEMINI_LEGACY_NO_LEVEL_RE.test(norm)) return false;
  return /^gemini-/i.test(norm) || /thinking/i.test(norm);
}

export function validateEndpointBaseUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    throw new Error('Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.');
  }
  if (parsed.username || parsed.password) throw new Error('Base URL must not embed credentials (username/password).');
  if (parsed.search || parsed.hash) throw new Error('Base URL must not contain query parameters or URL fragments.');
  if (parsed.protocol === 'https:' || (parsed.protocol === 'http:' && isLoopbackHostname(parsed.hostname))) {
    return parsed.href.replace(/\/+$/, '');
  }
  throw new Error(
    `Unsupported Base URL "${parsed.protocol}//${parsed.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`,
  );
}

function keyVariants(apiKey, minLen) {
  const k = String(apiKey || '').trim();
  if (!k || k.length < minLen) return [];
  const out = [k];
  try {
    const enc = encodeURIComponent(k);
    if (enc && enc !== k) out.push(enc);
  } catch {}
  return out;
}

/** Redact credential material FIRST (raw + URL-encoded, len >= 3), THEN truncate. */
export function sanitizeErrorSnippet(text, apiKey) {
  let out = String(text || '');
  for (const v of keyVariants(apiKey, 3)) out = out.split(v).join('[REDACTED]');
  return out.slice(0, 320);
}

function thinkingCacheKey(baseUrl, modelId) {
  let normBase = String(baseUrl || '').trim().replace(/\/+$/, '');
  try {
    const parsed = new URL(normBase);
    normBase = `${parsed.origin.toLowerCase()}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    normBase = normBase.toLowerCase();
  }
  const normModel = String(modelId || '').trim().replace(/^models\//i, '').toLowerCase();
  return `${normBase}|${normModel}`;
}

function safeOrigin(rawUrl) {
  try {
    return new URL(String(rawUrl || '').trim()).origin.toLowerCase();
  } catch {
    return '';
  }
}

function containsCredentialMaterial(value, apiKey) {
  const s = String(value || '');
  if (!s) return false;
  return keyVariants(apiKey, 4).some((v) => s.includes(v));
}

function makeAbortError() {
  const err = new Error('Tagging request cancelled');
  err.name = 'AbortError';
  return err;
}

function isOriginAuthorized(targetOrigin, defaultBase, envBaseRaw) {
  const origins = new Set([safeOrigin(defaultBase)]);
  if (envBaseRaw.trim()) {
    const eo = safeOrigin(envBaseRaw);
    if (eo) origins.add(eo);
  }
  return origins.has(targetOrigin);
}

export function normalizeTagMode(raw) {
  return String(raw ?? '').trim().toLowerCase() === 'precision' ? 'precision' : 'fast';
}

/**
 * Resolve BYOK config strictly from session arguments or explicitly authorized standard env vars.
 * Modes: `manual` (session key only), `none` (loopback only), `env` (allowlisted + origin check), `auto` (CLI).
 */
export function resolveByokConfig({
  provider = 'openai',
  keySource = 'auto',
  envKeyName = '',
  apiKey,
  baseUrl,
  model,
  lang,
  mode: rawTagMode,
  tagMode: rawTagModeAlt,
  batchSize,
  allowEmptyModel = false,
} = {}) {
  const mode = String(keySource || (envKeyName ? 'env' : 'auto')).trim().toLowerCase();
  const tagMode = normalizeTagMode(rawTagMode ?? rawTagModeAlt);
  const defaultBatchSize = tagMode === 'precision' ? 8 : 16;
  if (!['auto', 'manual', 'env', 'none'].includes(mode)) {
    throw new Error(`Unsupported keySource "${keySource}". Use "manual", "env", "none", or "auto".`);
  }

  let envEntry = null;
  if (mode === 'env' || (mode === 'auto' && envKeyName)) {
    envEntry = findByokEnvEntry(envKeyName);
    if (!envEntry) {
      throw new Error(
        `Unsupported environment variable "${envKeyName}". Choose one of the recognized standard API key variables or paste a session key.`,
      );
    }
  }

  const chosenProvider = String(provider || envEntry?.provider || 'openai').trim().toLowerCase();
  if (chosenProvider !== 'gemini' && chosenProvider !== 'openai') {
    throw new Error(`Unsupported protocol "${provider}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);
  }

  const isGemini = chosenProvider === 'gemini';
  const defaultBase = envEntry?.defaultBaseUrl || (isGemini ? DEFAULT_GEMINI_BASE : DEFAULT_OPENAI_BASE);
  const envBaseRaw = envEntry
    ? process.env[envEntry.baseUrlEnv] || ''
    : (isGemini ? process.env.GEMINI_BASE_URL : process.env.OPENAI_BASE_URL) || '';
  const envModelRaw = envEntry
    ? process.env[envEntry.modelEnv] || ''
    : (isGemini ? process.env.GEMINI_MODEL : process.env.OPENAI_MODEL) || '';

  const resolvedBase = validateEndpointBaseUrl(baseUrl || envBaseRaw || defaultBase);
  const parsedUrl = new URL(resolvedBase);
  const targetOrigin = parsedUrl.origin.toLowerCase();
  const isLocal = isLoopbackHostname(parsedUrl.hostname);

  let resolvedKey = '';
  if (mode === 'none') {
    if (!isLocal) {
      throw new Error(
        `Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${parsedUrl.host}.`,
      );
    }
  } else if (mode === 'manual') {
    resolvedKey = String(apiKey || '').trim();
    if (!resolvedKey && !isLocal) {
      throw new Error(`Please paste a session API key for ${parsedUrl.host}, or choose a detected environment variable.`);
    }
  } else if (mode === 'env' || envEntry) {
    if (isLocal) {
      throw new Error(`Refusing to send environment variable ${envEntry.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);
    }
    if (!isOriginAuthorized(targetOrigin, envEntry.defaultBaseUrl, envBaseRaw)) {
      throw new Error(
        `Refusing to send ${envEntry.envName} to unrecognized host "${parsedUrl.host}". Match the endpoint to ${new URL(envEntry.defaultBaseUrl).host}, set ${envEntry.baseUrlEnv}, or paste a manual session key.`,
      );
    }
    resolvedKey = String(process.env[envEntry.envName] || '').trim();
    if (!resolvedKey) throw new Error(`Environment variable ${envEntry.envName} is empty or not set.`);
  } else {
    const envKeyRaw = (isGemini ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY) || '';
    const canInheritEnv = !isLocal && isOriginAuthorized(targetOrigin, defaultBase, envBaseRaw);
    resolvedKey = String(apiKey || '').trim() || (canInheritEnv ? String(envKeyRaw).trim() : '');
    if (!resolvedKey && !isLocal) {
      throw new Error(
        `Missing API key for ${parsedUrl.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${isGemini ? 'GEMINI_API_KEY' : 'OPENAI_API_KEY'}.`,
      );
    }
  }

  const resolvedModel = String(model || (mode === 'env' || (!baseUrl && mode === 'auto') ? envModelRaw : '') || '').trim();
  if (!resolvedModel && !allowEmptyModel) {
    throw new Error('Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.');
  }

  const hasExplicitBatch = batchSize !== undefined && batchSize !== null && batchSize !== '' && typeof batchSize !== 'boolean';
  const parsedBatch = hasExplicitBatch ? Number(batchSize) : NaN;
  const resolvedBatchSize =
    Number.isFinite(parsedBatch) && parsedBatch >= 1
      ? Math.max(1, Math.min(16, Math.floor(parsedBatch)))
      : defaultBatchSize;

  return {
    provider: chosenProvider,
    keySource: mode,
    envKeyName: envEntry?.envName || '',
    apiKey: resolvedKey,
    baseUrl: resolvedBase,
    model: resolvedModel,
    lang: detectSystemLang(lang),
    tagMode,
    batchSize: resolvedBatchSize,
  };
}

function sliceCodePoints(str, max) {
  const s = String(str ?? '');
  if (s.length <= max) return s;
  return Array.from(s).slice(0, max).join('');
}

export function sanitizeContextHint(raw) {
  return sliceCodePoints(
    String(raw ?? '')
      .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
    240,
  );
}

/** Token-efficient bilingual prompt for 4x4 (fast) or 4x2 HD (precision) filmstrip contact sheets & direct WebP batches. */
export function buildCompactVisionPrompt(items, { lang = 'en', mode = 'sheet', contextHint = '', tagMode = 'fast' } = {}) {
  const isZh = lang === 'zh';
  const isPrecision = normalizeTagMode(tagMode) === 'precision';
  const cats = allowedCategoriesForPrompt(lang).join(isZh ? '、' : ', ');
  const cleanHint = sanitizeContextHint(contextHint);
  const mapLines = items
    .map((c, idx) => {
      const label = mode === 'sheet' ? `#${c.cellNumber}` : `Image ${idx + 1}`;
      const isAnim = Boolean(c.decoded?.animated ?? c.animated);
      const frames = c.decoded?.frameCount || 0;
      const hint = isAnim
        ? isZh
          ? ` [GIF${frames ? `·${frames}f` : ''}·F1→F3同一主角连帧]`
          : ` [GIF${frames ? ` ${frames}f` : ''}; F1->F3 one subject]`
        : '';
      return `${label} -> id="${c.id}"${hint}`;
    })
    .join('\n');

  if (isZh) {
    const lines = [
      mode === 'sheet' ? '表情包标注员：标完下图所有蓝色编号(#1,#2...)。' : '表情包标注员：按序标注每张图。',
      '1. 粉色「GIF 1>2>3」/「GIF 1>2」格内金色边框大图(上方或左侧)是相邻连帧的高清主帧放大，整格同属同一动图绝不数成多物体，兼看大主帧五官细节与 F1→F3 动作和字幕演变。',
      '2. 认人/认角色优先：出现可辨识的真实人物(明星/歌手/爱豆/主播/选手)、动漫或游戏角色、虚拟主播、影视剧名场面或热梗原型时，务必将准确姓名/角色名/作品名写入 name 或 keywords（有字幕或已认出剧名也绝不只抄字，必补具体人物/角色名与出处）；真人撞脸无队服/剧集铁证时宁写战队/作品名+外貌，严禁张冠李戴错认他人或虚拟主播。',
      `3. name: 3~8字中文暗号(无标点、禁写“三帧/拼图/胶片”、批内不重名)；category 单选: ${cats}。`,
      '4. keywords: 6~10个空格词=人物/主体+动作/字+聊天触发词（禁写“动图/GIF/静态图/表情包”等格式废词）；若属知名热梗，务必补入2~4个聊天常用接梗口头禅/对暗号短词/原台词。',
      '5. lore(选填，≤18字；普通图或拿不准必留空严禁瞎编): 仅高置信认出知名梗/特定语境时填写简洁提示(如“自嘲认错用”“熟人调侃·看场合”)。',
      '6. risk(选填，默认"safe"，从宽不滥拦): 自嘲黑色幽默/夸张吐槽/中二抽象/普通恶搞一律省略；仅现实仇恨/种族地域歧视/针对具体真人的恶性人身攻击填"high"；仅涉性取向敏感/指名粉黑引战/真灾祸地狱梗填"edgy"。',
    ];
    if (isPrecision) {
      lines.push(
        '[精准模式] 本批已切换高清大格布局：请细看每格五官特征、服饰/队服、背景道具、角落水印与微小字幕，尽量给出精确的人物/角色/作品名与高频接梗词；拿不准时依然保持客观描述，绝不盲猜错认。',
      );
    }
    if (cleanHint) {
      lines.push(
        `[一次性圈子参考] ${cleanHint}。请积极在该圈子范围内辨认特征吻合的人物、角色与圈内梗并写入准确名字；同时守住反锚点红线：仅对明显无关或仅外观略似的混入图/路人保持客观描述并留空lore，严禁硬套错认。`,
      );
    }
    lines.push(
      mapLines,
      '仅输出JSON数组(普通安全图可省略lore与risk)：[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]',
    );
    return lines.join('\n');
  }

  const lines = [
    mode === 'sheet' ? 'Tag every numbered meme cell (#1, #2...) in this contact sheet.' : 'Tag each meme image in order.',
    '1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip—all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',
    '2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name—include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.',
    `3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${cats}.`,
    '4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).',
    '5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure—never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").',
    '6. risk (optional, default "safe" — pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.',
  ];
  if (isPrecision) {
    lines.push(
      '[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing.',
    );
  }
  if (cleanHint) {
    lines.push(
      `[One-time circle hint] ${cleanHint}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes—tag them objectively and omit lore.`,
    );
  }
  lines.push(
    mapLines,
    'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]',
  );
  return lines.join('\n');
}

export function extractJsonArray(text) {
  const trimmed = String(text || '').trim();
  const tryParseArraySlice = (src) => {
    const s = src.trim();
    const start = s.indexOf('[');
    const end = s.lastIndexOf(']');
    if (start === -1 || end === -1 || end <= start) return { found: false, parsed: null };
    try {
      const p = JSON.parse(s.slice(start, end + 1));
      if (Array.isArray(p)) return { found: true, parsed: p };
    } catch {}
    // Fallback when leading prose includes bracketed labels like "[Batch 1]: [{...}]"
    const objRe = /\[\s*\{/g;
    let m;
    while ((m = objRe.exec(s)) !== null) {
      let depth = 0;
      let inStr = false;
      let esc = false;
      for (let i = m.index; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
          if (esc) esc = false;
          else if (ch === '\\') esc = true;
          else if (ch === '"') inStr = false;
          continue;
        }
        if (ch === '"') inStr = true;
        else if (ch === '[') depth++;
        else if (ch === ']') {
          depth--;
          if (depth === 0) {
            try {
              const p = JSON.parse(s.slice(m.index, i + 1));
              if (Array.isArray(p)) return { found: true, parsed: p };
            } catch {}
            break;
          }
        }
      }
    }
    return { found: true, parsed: null };
  };

  let sawBrackets = false;
  for (const m of trimmed.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)) {
    const res = tryParseArraySlice(m[1]);
    if (res.parsed) return res.parsed;
    if (res.found) sawBrackets = true;
  }
  const whole = tryParseArraySlice(trimmed);
  if (whole.parsed) return whole.parsed;
  if (whole.found || sawBrackets) {
    throw new Error('Model response contained malformed JSON');
  }
  throw new Error('Model response did not contain a valid JSON array');
}

function emptyUsage() {
  return { inputTokens: 0, outputTokens: 0, totalTokens: 0, apiCalls: 0 };
}

function addUsage(acc, inc) {
  if (!inc) return;
  acc.inputTokens += Number(inc.inputTokens || 0);
  acc.outputTokens += Number(inc.outputTokens || 0);
  acc.totalTokens += Number(inc.totalTokens || 0);
  acc.apiCalls += Number(inc.apiCalls || 0);
}

async function parseJsonSafe(res, label, apiKey) {
  const raw = typeof res.text === 'function' ? await res.text() : '';
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      throw new Error(`${label} returned invalid JSON: ${sanitizeErrorSnippet(raw, apiKey)}`);
    }
  }
  if (typeof res.json === 'function') {
    try {
      return await res.json();
    } catch (err) {
      throw new Error(`${label} JSON parse failed: ${sanitizeErrorSnippet(err?.message || err, apiKey)}`);
    }
  }
  throw new Error(`${label} returned an empty response body`);
}

async function requestJson({ url, method = 'POST', headers, body, label, apiKey, fetchImpl = fetch, signal }) {
  let res;
  try {
    res = await fetchImpl(url, {
      method,
      headers,
      redirect: 'error',
      signal,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch (err) {
    if (signal?.aborted || err?.name === 'AbortError') throw makeAbortError();
    throw new Error(`${label} request failed: ${sanitizeErrorSnippet(err?.message || err, apiKey)}`);
  }
  if (!res.ok) {
    const rawBody = typeof res.text === 'function' ? await res.text() : '';
    const err = new Error(`${label} HTTP ${res.status}: ${sanitizeErrorSnippet(rawBody, apiKey)}`);
    err.status = res.status;
    err.rawBody = rawBody;
    throw err;
  }
  return parseJsonSafe(res, label, apiKey);
}

async function callGeminiVision({ apiKey, model, prompt, images, baseUrl, thinkingLevel = 'LOW', fetchImpl = fetch, signal }) {
  const normModel = String(model || '').trim().replace(/^models\//i, '');
  if (!normModel) throw new Error('Model ID is required.');
  const normBase = String(baseUrl || '').trim().replace(/\/+$/, '');
  const url = `${normBase}/models/${encodeURIComponent(normModel)}:generateContent`;
  const parts = [{ text: prompt }, ...images.map((img) => ({ inline_data: { mime_type: img.mimeType, data: img.base64 } }))];
  const headers = { 'Content-Type': 'application/json', ...(apiKey ? { 'x-goog-api-key': apiKey } : {}) };

  const cacheKey = thinkingCacheKey(normBase, normModel);
  const sentThinkingConfig = shouldSendGeminiThinkingLevel(normModel, cacheKey);
  const requestedLevel = String(thinkingLevel || 'LOW').toUpperCase();
  const effectiveLevel =
    requestedLevel === 'MEDIUM' && unsupportedThinkingLevels.has(`${cacheKey}|MEDIUM`) ? 'LOW' : requestedLevel;
  const generationConfig = {
    temperature: 0.2,
    responseMimeType: 'application/json',
    ...(sentThinkingConfig ? { thinkingConfig: { thinkingLevel: effectiveLevel } } : {}),
  };

  let data;
  let apiCalls = 1;
  try {
    data = await requestJson({ url, headers, body: { contents: [{ parts }], generationConfig }, label: 'Gemini API', apiKey, fetchImpl, signal });
  } catch (err) {
    const errText = err?.rawBody || err?.message || '';
    if (sentThinkingConfig && err?.status === 400 && THINKING_ERR_RE.test(errText) && !signal?.aborted) {
      if (effectiveLevel === 'MEDIUM' && !THINKING_UNKNOWN_FIELD_RE.test(errText)) {
        // Model may support LOW/HIGH without MEDIUM (e.g. gemini-3-pro-preview): degrade to LOW first without poisoning Fast mode!
        markThinkingLevelUnsupported(cacheKey, 'MEDIUM');
        generationConfig.thinkingConfig = { thinkingLevel: 'LOW' };
        apiCalls = 2;
        try {
          data = await requestJson({ url, headers, body: { contents: [{ parts }], generationConfig }, label: 'Gemini API', apiKey, fetchImpl, signal });
        } catch (err2) {
          const err2Text = err2?.rawBody || err2?.message || '';
          if (err2?.status === 400 && THINKING_ERR_RE.test(err2Text) && !signal?.aborted) {
            delete generationConfig.thinkingConfig;
            apiCalls = 3;
            data = await requestJson({ url, headers, body: { contents: [{ parts }], generationConfig }, label: 'Gemini API', apiKey, fetchImpl, signal });
            setThinkingSupport(cacheKey, false);
          } else {
            throw err2;
          }
        }
      } else {
        delete generationConfig.thinkingConfig;
        apiCalls = 2;
        data = await requestJson({ url, headers, body: { contents: [{ parts }], generationConfig }, label: 'Gemini API', apiKey, fetchImpl, signal });
        setThinkingSupport(cacheKey, false);
      }
    } else {
      throw err;
    }
  }

  const outParts = data?.candidates?.[0]?.content?.parts || [];
  const text = outParts.filter((p) => !p?.thought).map((p) => p?.text || '').join('');
  const u = data?.usageMetadata || {};
  const inputTokens = Number(u.promptTokenCount || 0);
  const outputTokens = Number(u.candidatesTokenCount || 0) + Number(u.thoughtsTokenCount || 0);
  let items;
  try {
    items = extractJsonArray(text);
  } catch (err) {
    throw new Error(`Gemini API output parse failed: ${sanitizeErrorSnippet(err?.message || err, apiKey)}`);
  }
  return {
    items,
    usage: { inputTokens, outputTokens, totalTokens: Number(u.totalTokenCount || inputTokens + outputTokens), apiCalls },
  };
}

async function callOpenAiCompatibleVision({ apiKey, model, prompt, images, baseUrl, fetchImpl = fetch, signal }) {
  const url = `${baseUrl}/chat/completions`;
  const headers = { 'Content-Type': 'application/json', ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) };
  const content = [
    { type: 'text', text: prompt },
    ...images.map((img) => ({ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.base64}` } })),
  ];
  const data = await requestJson({
    url,
    headers,
    body: { model, temperature: 0.2, messages: [{ role: 'user', content }] },
    label: 'OpenAI-compatible API',
    apiKey,
    fetchImpl,
    signal,
  });

  const rawContent = data?.choices?.[0]?.message?.content;
  const text = Array.isArray(rawContent)
    ? rawContent.map((p) => (typeof p === 'string' ? p : p?.text || '')).join('')
    : String(rawContent || '');
  const u = data?.usage || {};
  const inputTokens = Number(u.prompt_tokens || 0);
  const outputTokens = Number(u.completion_tokens || 0);
  let items;
  try {
    items = extractJsonArray(text);
  } catch (err) {
    throw new Error(`OpenAI-compatible API output parse failed: ${sanitizeErrorSnippet(err?.message || err, apiKey)}`);
  }
  return {
    items,
    usage: { inputTokens, outputTokens, totalTokens: Number(u.total_tokens || inputTokens + outputTokens), apiCalls: 1 },
  };
}

function validateModelTagItems(rawItems, allowedIds, apiKey) {
  const accepted = [];
  const rejectedErrors = [];
  const seenIds = new Set();

  for (const item of Array.isArray(rawItems) ? rawItems : []) {
    if (!item || typeof item !== 'object') continue;
    const id = String(item.id || '').trim();
    if (!id || !allowedIds.has(id) || seenIds.has(id)) continue;
    if ([id, item.name, item.category, item.keywords, item.lore, item.risk, item.aiPolicy, item.ai_policy].some((v) => containsCredentialMaterial(v, apiKey))) {
      rejectedErrors.push(`Sticker ${id}: rejected model output containing credential material`);
      continue;
    }
    const name = String(item.name || '').trim();
    const keywords = String(item.keywords || '').trim();
    if (!name || !keywords) {
      rejectedErrors.push(`Sticker ${id}: model omitted required name or keywords`);
      continue;
    }
    const lore = sanitizeLore(item.lore, { stripPlaceholders: true });
    const risk = normalizeSafetyRisk(item.risk);
    const rawPolicy = item.aiPolicy ?? item.ai_policy;
    const normPolicy = rawPolicy !== undefined && isValidAiPolicy(rawPolicy) ? normalizeAiPolicy(rawPolicy) : '';
    const aiPolicy = normPolicy === 'manual_only' || normPolicy === 'dampen' ? normPolicy : '';
    seenIds.add(id);
    accepted.push({
      id,
      name,
      category: String(item.category || '').trim(),
      keywords,
      ...(lore ? { lore } : {}),
      ...(risk !== 'safe' ? { risk } : {}),
      ...(aiPolicy ? { ai_policy: aiPolicy } : {}),
    });
  }
  return { accepted, rejectedErrors };
}

const NON_VISION_MODEL_RE =
  /(embed|embedding|whisper|tts|audio|speech|realtime|transcribe|dall-e|imagen|veo|lyria|sora|flux|stable-diffusion|sdxl|nano-banana|-image(?:-|$)|gemini-omni|robotics|computer-use|antigravity-|deep-research|moderation|rerank|bge-|aqa|bison|gecko|davinci|babbage|deepseek-chat|deepseek-reasoner|deepseek-coder|deepseek-r1|text-)/i;

const VISION_POSITIVE_RE =
  /(vision|\bvl\b|-vl\b|vl-|4o|gpt-4\.1|gpt-4\.5|gpt-5|\bo4\b|gemini|claude-3|claude-4|pixtral|llava|minicpm-v|internvl|glm-4\.?\d*v|qvq|qwen[\d.]*-vl|kimi-vl|gemma-[34]|mistral-small-3\.1|step-1v|yi-vision|grok-2-vision|llama-3\.2-(11|90)b)/i;

function scoreVisionModel(id, visionConfirmed) {
  const low = id.toLowerCase();
  let score = visionConfirmed ? 100 : 10;
  if (/flash-lite|\bmini\b|-mini\b|\bnano\b|-nano\b|\b[3478]b\b/i.test(low)) score += 35;
  else if (/\bflash\b|-flash\b|haiku|small|\blite\b|-lite\b/i.test(low)) score += 25;
  if (/latest/.test(low)) score += 8;
  const ver = low.match(/(?:^|[-/])(\d+(?:\.\d+)?)(?:-|$)/);
  if (ver) score += Math.min(12, parseFloat(ver[1]) * 2);
  if (/exp|001|002/.test(low)) score -= 4;
  return score;
}

/** Live zero-token model discovery via GET /models, ranking lightweight vision models first. */
export async function listByokVisionModels(options = {}) {
  const cfg = resolveByokConfig({ ...options, allowEmptyModel: true });
  const isGemini = cfg.provider === 'gemini';
  const headers = {};
  if (cfg.apiKey) headers[isGemini ? 'x-goog-api-key' : 'Authorization'] = isGemini ? cfg.apiKey : `Bearer ${cfg.apiKey}`;
  const data = await requestJson({
    url: isGemini ? `${cfg.baseUrl}/models?pageSize=100` : `${cfg.baseUrl}/models`,
    method: 'GET',
    headers,
    label: 'Model list',
    apiKey: cfg.apiKey,
    fetchImpl: options.fetchImpl || fetch,
    signal: options.signal,
  });

  const rawList = isGemini
    ? Array.isArray(data?.models) ? data.models : []
    : Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
  const visionModels = [];
  const otherChatModels = [];
  const seen = new Set();

  for (const m of rawList) {
    const id = (isGemini ? String(m?.name || '').trim().replace(/^models\//i, '') : String(m?.id || m?.name || '')).trim();
    if (!id || seen.has(id) || NON_VISION_MODEL_RE.test(id) || containsCredentialMaterial(id, cfg.apiKey)) continue;
    seen.add(id);

    if (isGemini) {
      const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
      if ((methods.length > 0 && !methods.includes('generateContent')) || !/gemini/i.test(id)) continue;
      const cacheKey = thinkingCacheKey(cfg.baseUrl, id);
      if (m?.thinking === false) setThinkingSupport(cacheKey, false);
      else if (m?.thinking === true && !GEMINI_LEGACY_NO_LEVEL_RE.test(id) && thinkingSupportCache.get(cacheKey) !== false) {
        setThinkingSupport(cacheKey, true);
      }
      visionModels.push({ id, vision: true, score: scoreVisionModel(id, true) });
      continue;
    }

    const mods = m?.architecture?.input_modalities || m?.modalities || m?.input_modalities;
    const explicitImage = Array.isArray(mods) && mods.some((x) => String(x).toLowerCase().includes('image'));
    if (Array.isArray(mods) && mods.length > 0 && !explicitImage) continue;
    const visionConfirmed = explicitImage || VISION_POSITIVE_RE.test(id);
    (visionConfirmed ? visionModels : otherChatModels).push({
      id,
      vision: visionConfirmed,
      score: scoreVisionModel(id, visionConfirmed),
    });
  }

  const byScore = (a, b) => b.score - a.score || a.id.localeCompare(b.id);
  visionModels.sort(byScore);
  otherChatModels.sort(byScore);
  const picked = visionModels.length > 0 ? visionModels.slice(0, 40) : otherChatModels.slice(0, 20);
  return { models: picked.map(({ id, vision }) => ({ id, vision })), visionCount: visionModels.length, totalRaw: rawList.length };
}

/** Tag ONE batch (up to 16 untagged stickers) via 4x4 filmstrip contact sheet + WebP multi-image fallback. */
export async function runByokTagBatch(store, options = {}) {
  const cfg = resolveByokConfig(options);
  const contextHint = sanitizeContextHint(options.contextHint);
  const fetchImpl = options.fetchImpl || fetch;
  const signal = options.signal;
  const pending = store.listAll().filter((s) => s.pendingTag && !s.annotated);
  if (pending.length === 0) {
    return {
      done: true,
      mode: cfg.tagMode,
      pendingBefore: 0,
      processed: 0,
      updated: 0,
      remainingPending: 0,
      errors: [],
      safetyProtected: { manual_only: [], dampen: [] },
      usage: emptyUsage(),
    };
  }

  const slice = pending.slice(0, cfg.batchSize);
  const expectedUpdatedAt = {};
  const entries = slice.map((s) => {
    expectedUpdatedAt[s.id] = s.updatedAt || '';
    return { id: s.id, name: s.name, ext: s.ext, animated: Boolean(s.animated), buffer: store.readMediaBytes(s) };
  });

  const cellSize = cfg.tagMode === 'precision' ? 480 : 400;
  const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, { cellSize, cols: 4 });
  const usage = emptyUsage();
  const errors = [];
  const safetyProtected = { manual_only: [], dampen: [] };
  let updated = 0;
  const callApi = cfg.provider === 'gemini' ? callGeminiVision : callOpenAiCompatibleVision;
  const thinkingLevel = cfg.tagMode === 'precision' ? 'MEDIUM' : 'LOW';

  const tagSubset = async (subset, images, mode) => {
    const prompt = buildCompactVisionPrompt(subset, { lang: cfg.lang, mode, contextHint, tagMode: cfg.tagMode });
    const result = await callApi({ apiKey: cfg.apiKey, model: cfg.model, prompt, images, baseUrl: cfg.baseUrl, thinkingLevel, fetchImpl, signal });
    addUsage(usage, result.usage);
    if (signal?.aborted) {
      if (mode === 'direct') {
        errors.push('Tagging cancelled before writing WebP batch');
        return false;
      }
      throw makeAbortError();
    }
    const { accepted, rejectedErrors } = validateModelTagItems(result.items, new Set(subset.map((x) => x.id)), cfg.apiKey);
    errors.push(...rejectedErrors);
    if (accepted.length > 0) {
      const applied = store.applyBatchTags(accepted, { markAnnotated: false, onlyPending: true, expectedUpdatedAt });
      updated += applied.updated;
      errors.push(...applied.errors);
      if (applied.safetyProtected?.manual_only?.length) safetyProtected.manual_only.push(...applied.safetyProtected.manual_only);
      if (applied.safetyProtected?.dampen?.length) safetyProtected.dampen.push(...applied.safetyProtected.dampen);
    }
    return true;
  };

  if (pngBuffer && sheetItems.length > 0) {
    if (signal?.aborted) throw makeAbortError();
    await tagSubset(sheetItems, [{ mimeType: 'image/png', base64: pngBuffer.toString('base64') }], 'sheet');
  }

  for (let i = 0; i < directItems.length; i += 8) {
    if (signal?.aborted) {
      if (updated > 0) {
        errors.push('Tagging cancelled before remaining WebP items completed');
        break;
      }
      throw makeAbortError();
    }
    const chunk = directItems.slice(i, i + 8);
    const images = chunk.map((item) => ({ mimeType: mimeForExt(item.ext || 'webp'), base64: item.buffer.toString('base64') }));
    try {
      if (!(await tagSubset(chunk, images, 'direct'))) break;
    } catch (err) {
      if (updated > 0 || usage.apiCalls > 0) {
        errors.push(sanitizeErrorSnippet(err?.message || err, cfg.apiKey));
        break;
      }
      throw err;
    }
  }

  const remainingPending = store.stats().pendingTag;
  return { done: remainingPending === 0, mode: cfg.tagMode, pendingBefore: pending.length, processed: slice.length, updated, remainingPending, errors, safetyProtected, usage };
}

/** Run BYOK batch vision tagging across all pending stickers in the library (used by CLI). */
export async function runByokAutoTag(store, options = {}) {
  const cfg = resolveByokConfig(options);
  const onProgress = typeof options.onProgress === 'function' ? options.onProgress : () => {};
  const totalPending = store.listAll().filter((s) => s.pendingTag && !s.annotated).length;
  if (totalPending === 0) {
    return { mode: cfg.tagMode, totalPending: 0, updated: 0, remainingPending: 0, errors: [], safetyProtected: { manual_only: [], dampen: [] }, usage: emptyUsage() };
  }

  const totalBatches = Math.ceil(totalPending / cfg.batchSize);
  let batchNum = 0;
  let updated = 0;
  const errors = [];
  const safetyProtected = { manual_only: [], dampen: [] };
  const usage = emptyUsage();

  for (let iter = 0; iter < totalBatches + 2; iter++) {
    const remainingNow = store.listAll().filter((s) => s.pendingTag && !s.annotated).length;
    if (remainingNow === 0) break;
    batchNum++;
    const count = Math.min(cfg.batchSize, remainingNow);
    onProgress({ batch: batchNum, totalBatches, count });
    try {
      const res = await runByokTagBatch(store, options);
      updated += res.updated;
      addUsage(usage, res.usage);
      errors.push(...res.errors);
      if (res.safetyProtected?.manual_only?.length) safetyProtected.manual_only.push(...res.safetyProtected.manual_only);
      if (res.safetyProtected?.dampen?.length) safetyProtected.dampen.push(...res.safetyProtected.dampen);
      if (res.updated === 0) {
        if (res.errors.length === 0) {
          errors.push(`Batch ${batchNum}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);
        }
        break;
      }
      if (res.errors.length > 0 && res.remainingPending > 0 && res.updated < count) break;
    } catch (err) {
      errors.push(`Batch ${batchNum}: ${sanitizeErrorSnippet(err?.message || err, cfg.apiKey)}`);
      break;
    }
  }

  return { mode: cfg.tagMode, totalPending, updated, remainingPending: store.stats().pendingTag, errors, safetyProtected, usage };
}
