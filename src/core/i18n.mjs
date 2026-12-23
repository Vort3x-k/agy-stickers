/**
 * Zero-dependency internationalization & category mapping helpers.
 * Keeps legacy Chinese category keys 100% compatible while exposing localized EN/ZH labels.
 */

export const CATEGORY_MAP = [
  { key: '开心大笑', en: 'Laugh',     zh: '开心大笑', aliases: ['laugh', 'haha', 'lol', 'funny', 'happy', 'joy'] },
  { key: '可爱卖萌', en: 'Cute',      zh: '可爱卖萌', aliases: ['cute', 'adorable', 'wholesome', 'hype', 'sweet'] },
  { key: '疑惑思考', en: 'Confused',  zh: '疑惑思考', aliases: ['confused', 'huh', 'question', 'thinking', 'doubt', 'why'] },
  { key: '无语吐槽', en: 'Sarcastic', zh: '无语吐槽', aliases: ['sarcastic', 'speechless', 'bruh', 'meh', 'facepalm', 'sigh'] },
  { key: '震惊离谱', en: 'Shocked',   zh: '震惊离谱', aliases: ['shocked', 'wtf', 'surprised', 'wow', 'mindblown', 'omg'] },
  { key: '点赞收到', en: 'Approved',  zh: '点赞收到', aliases: ['approved', 'ok', 'thumbsup', 'nice', 'lgtm', 'thanks', 'good'] },
  { key: '委屈崩溃', en: 'Panic',     zh: '委屈崩溃', aliases: ['panic', 'sad', 'cry', 'cooked', 'tired', 'help', 'stressed'] },
  { key: '调侃阴阳', en: 'Teasing',   zh: '调侃阴阳', aliases: ['teasing', 'smirk', 'troll', 'cheeky', 'roast'] },
  { key: '敷衍摸鱼', en: 'Slacking',  zh: '敷衍摸鱼', aliases: ['slacking', 'lazy', 'sleepy', 'chill', 'bored', 'afk'] },
  { key: '日常反应', en: 'Daily',     zh: '日常反应', aliases: ['daily', 'reaction', 'general', 'misc', 'other', 'hello'] },
];

const CANONICAL_BY_LOWER = new Map();
for (const entry of CATEGORY_MAP) {
  CANONICAL_BY_LOWER.set(entry.key.toLowerCase(), entry.key);
  CANONICAL_BY_LOWER.set(entry.en.toLowerCase(), entry.key);
  for (const a of entry.aliases) CANONICAL_BY_LOWER.set(a.toLowerCase(), entry.key);
}

export function normalizeLang(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s || s === 'auto') return 'auto';
  return s.startsWith('zh') ? 'zh' : 'en';
}

export function detectSystemLang(override) {
  const fromArg = normalizeLang(override);
  if (fromArg !== 'auto') return fromArg;
  const fromEnv = normalizeLang(process.env.AGY_STICKERS_LANG);
  if (fromEnv !== 'auto') return fromEnv;
  const envLocale = process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || '';
  if (envLocale) {
    const low = envLocale.toLowerCase();
    if (low.startsWith('zh')) return 'zh';
    if (/^[a-z]{2}([_-]|$)/.test(low) && !low.startsWith('c.') && low !== 'c' && low !== 'posix') return 'en';
  }
  try {
    return String(Intl.DateTimeFormat().resolvedOptions().locale || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

const PROTO_RESERVED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function normalizeCategoryKey(raw) {
  const clean = String(raw || '').replace(/[\x00-\x1f\x7f]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) return '日常反应';
  const lower = clean.toLowerCase();
  if (PROTO_RESERVED_KEYS.has(lower)) return '日常反应';
  const mapped = CANONICAL_BY_LOWER.get(lower) || clean.slice(0, 40);
  return PROTO_RESERVED_KEYS.has(mapped.toLowerCase()) ? '日常反应' : mapped;
}

export function categoryLabel(key, lang = 'en') {
  const found = CATEGORY_MAP.find((c) => c.key === key);
  return found ? (lang === 'zh' ? found.zh : found.en) : key;
}

export function allowedCategoriesForPrompt(lang = 'en') {
  return CATEGORY_MAP.map((c) => (lang === 'zh' ? c.zh : c.en));
}

export function isLoopbackHostname(hostname) {
  const h = String(hostname || '').toLowerCase();
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
}

export function sanitizeSafeBaseUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  let parsed;
  try { parsed = new URL(s); } catch { return ''; }
  if (parsed.username || parsed.password || parsed.search || parsed.hash) return '';
  if (parsed.protocol === 'https:' || (parsed.protocol === 'http:' && isLoopbackHostname(parsed.hostname))) {
    return parsed.href.replace(/\/+$/, '');
  }
  return '';
}

/** Auditable allowlist of standard 12-Factor Vision API env vars (memory-only, never exposes secrets). */
export const STANDARD_BYOK_ENV_CATALOG = [
  ['OPENAI', 'openai', 'https://api.openai.com/v1'],
  ['GEMINI', 'gemini', 'https://generativelanguage.googleapis.com/v1beta'],
  ['DEEPSEEK', 'openai', 'https://api.deepseek.com/v1'],
  ['OPENROUTER', 'openai', 'https://openrouter.ai/api/v1'],
  ['SILICONFLOW', 'openai', 'https://api.siliconflow.cn/v1'],
  ['DASHSCOPE', 'openai', 'https://dashscope.aliyuncs.com/compatible-mode/v1'],
  ['MOONSHOT', 'openai', 'https://api.moonshot.cn/v1'],
  ['ZHIPU', 'openai', 'https://open.bigmodel.cn/api/paas/v4'],
  ['GROQ', 'openai', 'https://api.groq.com/openai/v1'],
  ['TOGETHER', 'openai', 'https://api.together.xyz/v1'],
].map(([prefix, provider, defaultBaseUrl]) => ({
  envName: `${prefix}_API_KEY`,
  provider,
  defaultBaseUrl,
  baseUrlEnv: `${prefix}_BASE_URL`,
  modelEnv: `${prefix}_MODEL`,
}));

export function findByokEnvEntry(envName) {
  const name = String(envName || '').trim();
  return STANDARD_BYOK_ENV_CATALOG.find((e) => e.envName === name) || null;
}

export function getStandardByokEnvStatus() {
  const detectedEnvKeys = [];
  for (const entry of STANDARD_BYOK_ENV_CATALOG) {
    if ((process.env[entry.envName] || '').trim()) {
      detectedEnvKeys.push({
        envName: entry.envName,
        provider: entry.provider,
        defaultBaseUrl: entry.defaultBaseUrl,
        envBaseUrl: sanitizeSafeBaseUrl(process.env[entry.baseUrlEnv]),
        envModel: (process.env[entry.modelEnv] || '').trim(),
      });
    }
  }
  return {
    detectedEnvKeys,
    hasGeminiEnvKey: Boolean((process.env.GEMINI_API_KEY || '').trim()),
    geminiEnvModel: (process.env.GEMINI_MODEL || '').trim(),
    geminiEnvBaseUrl: sanitizeSafeBaseUrl(process.env.GEMINI_BASE_URL),
    hasOpenAiEnvKey: Boolean((process.env.OPENAI_API_KEY || '').trim()),
    openAiEnvModel: (process.env.OPENAI_MODEL || '').trim(),
    openAiEnvBaseUrl: sanitizeSafeBaseUrl(process.env.OPENAI_BASE_URL),
  };
}
