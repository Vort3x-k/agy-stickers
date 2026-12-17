/**
 * Lightweight zero-dependency internationalization & category mapping helpers.
 * Automatically resolves user locale from environment/runtime without touching
 * any external files, while keeping legacy Chinese category keys 100% compatible.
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
  for (const a of entry.aliases) {
    CANONICAL_BY_LOWER.set(a.toLowerCase(), entry.key);
  }
}

export function normalizeLang(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s || s === 'auto') return 'auto';
  if (s.startsWith('zh')) return 'zh';
  return 'en';
}

/**
 * Detect system language cleanly using standard locale APIs and POSIX env vars.
 * Returns 'zh' for Chinese locales and 'en' for all other locales.
 */
export function detectSystemLang(override) {
  const explicit = normalizeLang(override || process.env.AGY_STICKERS_LANG);
  if (explicit !== 'auto') return explicit;
  const envLocale = process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || '';
  if (envLocale) {
    const low = envLocale.toLowerCase();
    if (low.startsWith('zh')) return 'zh';
    if (/^[a-z]{2}([_-]|$)/.test(low) && !low.startsWith('c.') && low !== 'c' && low !== 'posix') {
      return 'en';
    }
  }
  try {
    const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale || '';
    return String(intlLocale).toLowerCase().startsWith('zh') ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

/**
 * Normalize known Chinese or English category names (and aliases) to the canonical internal key,
 * while preserving arbitrary user-defined custom categories untouched.
 */
export function normalizeCategoryKey(raw) {
  const clean = String(raw || '').trim();
  if (!clean) return '日常反应';
  return CANONICAL_BY_LOWER.get(clean.toLowerCase()) || clean.slice(0, 40);
}

export function categoryLabel(key, lang = 'en') {
  const found = CATEGORY_MAP.find((c) => c.key === key);
  if (!found) return key;
  return lang === 'zh' ? found.zh : found.en;
}

export function allowedCategoriesForPrompt(lang = 'en') {
  return CATEGORY_MAP.map((c) => (lang === 'zh' ? c.zh : c.en));
}

/**
 * Inspect standard environment variables only (12-Factor convention).
 * Never scans arbitrary user files and never returns raw secret values to UI.
 */
export function getStandardByokEnvStatus() {
  return {
    hasGeminiEnvKey: Boolean((process.env.GEMINI_API_KEY || '').trim()),
    geminiEnvModel: (process.env.GEMINI_MODEL || '').trim(),
    geminiEnvBaseUrl: (process.env.GEMINI_BASE_URL || '').trim(),
    hasOpenAiEnvKey: Boolean((process.env.OPENAI_API_KEY || '').trim()),
    openAiEnvModel: (process.env.OPENAI_MODEL || '').trim(),
    openAiEnvBaseUrl: (process.env.OPENAI_BASE_URL || '').trim(),
  };
}
