import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { StickerStore, resolveDataDir, sanitizeCustomAliases } from '../core/store.mjs';
import { searchStickers } from '../core/search.mjs';
import { COLLOQUIAL_SYNONYMS } from '../core/suggest.mjs';
import { categoryLabel, detectSystemLang } from '../core/i18n.mjs';
import { isMainEntry } from '../core/runtime.mjs';
import {
  EPOCH_SEND_THRESHOLD,
  computeCatalogRev,
  createMulberry32,
  ensureSessionState,
  hasSafeMedia,
  isEligibleForAi,
  normalizeAiPolicy,
  normalizeCooldownLevel,
  readUsageState,
  recordAiSentSignal,
  recordExposedSignal,
  recordUserSentSignal,
  sampleCorePalette,
  selectDeltaReplacements,
  updateUsageState,
} from '../core/usage.mjs';
import {
  cursorMatchesSnapshot,
  isAntigravityCliTranscript,
  stripCodeSpansForHook,
  tailTranscript,
} from './transcript.mjs';

const TOKEN_RE = /:([^:\r\n]{1,64}):/g;
const MAX_PALETTE = 18;
const MAX_TURN_EXTRAS = 3;
const MAX_DECODED_CUES = 12;
const MAX_INJECT_BYTES = 32 * 1024; // Hard safety ceiling well below Antigravity's 48 KiB (49,152 B) limit
const MAX_LRU_OTHER_SESSIONS = 4;
const IDLE_CASUAL_REFRESH_TURNS = 14;
export const DEFAULT_PALETTE_LORE_CHARS = Object.freeze({ zh: 20, en: 36 });
export const DEFAULT_PALETTE_LORE_MAX_BYTES = 54;
export const DEFAULT_KW_CAP_WITH_LORE = 1;

const CODE_FENCE_RE = /```|^\s*~~~(?=[ \t]*(?:$|[a-zA-Z0-9_+#.-]))/m;
const SQL_DECL_RE =
  /^\s*(?:SELECT\s+.+\s+FROM|INSERT\s+INTO|UPDATE\s+\S+\s+SET|DELETE\s+FROM|CREATE\s+TABLE)\b/im;
const CODE_DECL_RE =
  /^\s*(?:(?:const|let|var)\s+[a-zA-Z_$][\w$]*\s*[=:]|import\s+(?:[*{'".\/]|type\s+[A-Z{\w]|[\w$.]+(?:\s*(?:$|;|,)|\s+(?:from|as)\b))|export\s+(?:default|const|let|var|function|async|class|interface|type|\{)|(?:async\s+)?function\s+[a-zA-Z_$]|class\s+[A-Z]\w*[\s{(:]|interface\s+[A-Z]\w*|type\s+[A-Z]\w*\s*=|def\s+[a-zA-Z_]\w*\s*\(|(?:pub\s+)?(?:fn|struct)\s+[a-zA-Z_])/m;
const CLI_CMD_RE =
  /^\s*(?:(?:git|npm|npx|pnpm|yarn|node|python3?|pytest|cargo|docker|kubectl|curl)\s+\S+|go\s+(?:test|build|run|mod|get|vet|fmt)\b)/m;
const STACK_OR_DIFF_RE =
  /\b(?:TypeError|SyntaxError|ReferenceError|RangeError|Error|Exception):|Traceback \(most recent call last\)|\bat\s+\S+\([^)]+:\d+:\d+\)|^diff --git|^@@ -\d+|^\+\+\+ b\//m;
const FILE_EXT_RE =
  /\b[\w./\\-]+\.(?:m?js|cjs|tsx?|jsx?|py|go|rs|java|cpp|cc|c|h|hpp|cs|css|scss|html|json|ya?ml|toml|sql|sh|bat|ps1|mjs)\b/i;
const FUNC_CALL_RE =
  /\b(?:[a-zA-Z_$][\w$]*\.[a-zA-Z_$][\w$]*\([\x20-\x28\x2a-\x7e]{0,60}\)|[a-z_][a-zA-Z0-9_]*\(\s*\)|(?:[a-z][a-z0-9]*_[a-zA-Z0-9_]+|[a-z]{2,}[a-z0-9]*[A-Z][a-zA-Z0-9_]*|_[a-zA-Z0-9_]+)\([\x20-\x27\x2a-\x7e]{1,60}\)|[a-z_][a-zA-Z0-9_]*\([\x20-\x27\x2a-\x7e]{0,30}(?:,|['"`{[\]=<>!&|?:;+\-/*])[\x20-\x27\x2a-\x7e]{0,30}\))/;
const CODING_TERMS_RE =
  /(?:重构|变量名|改变量|函数|接口|报错|修\s*bug|单元测试|测试脚本|运行测试|跑测试|编译|构建|类型检查|代码审查|堆栈|正则|命令行|脚本|配置文件|依赖包|\b(?:refactor|fix\s+(?:the\s+)?bug|stack\s*trace|unit\s*test|typecheck|eslint|prettier|webpack|esbuild|dockerfile|schema|endpoint|middleware|migration|pull\s*request|commit|merge|deploy|compile|debug|lint|npm\s+test|npm\s+run)\b)/i;
const STRONG_BANTER_RE =
  /(?:哈哈|笑死|绷不住|牛逼|太强了|离谱|摸鱼|下班|早安|晚安|谢谢|辛苦啦|好累|太爽了|真的假的|\b(?:lmao|lmfao|lol|haha|bruh|wtf|gg|nice|thanks|yay|awesome)\b)/i;

function hasCodeFenceOrDecl(trimmed) {
  return (
    CODE_FENCE_RE.test(trimmed) ||
    SQL_DECL_RE.test(trimmed) ||
    CODE_DECL_RE.test(trimmed) ||
    CLI_CMD_RE.test(trimmed)
  );
}

/**
 * Zero-LLM heuristic identifying pure coding/engineering turns so KV-cache receives 0 bytes.
 */
export function isCodingTurn(userText, { hasUserCue = false } = {}) {
  if (hasUserCue) return false;
  const trimmed = String(userText || '').trim();
  if (!trimmed) return false;
  if (hasCodeFenceOrDecl(trimmed)) return true;
  if (STACK_OR_DIFF_RE.test(trimmed)) return true;

  const hasFileOrInlineCode = FILE_EXT_RE.test(trimmed) || /`[^`\n]+`/.test(trimmed) || FUNC_CALL_RE.test(trimmed);
  if (hasFileOrInlineCode && !STRONG_BANTER_RE.test(trimmed)) return true;
  if (CODING_TERMS_RE.test(trimmed) && !STRONG_BANTER_RE.test(trimmed)) return true;
  return false;
}

function clampUtf8Lines(lines, maxBytes = MAX_INJECT_BYTES) {
  const kept = [];
  let bytes = 0;
  for (const line of lines) {
    const lineBytes = Buffer.byteLength(line, 'utf8') + (kept.length > 0 ? 1 : 0);
    if (bytes + lineBytes > maxBytes) break;
    kept.push(line);
    bytes += lineBytes;
  }
  return kept.join('\n');
}

const injectMsg = (systemMessage) => ({ injectSteps: [{ systemMessage: { systemMessage } }] });

function resolvePluginRootFromHook() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  for (const cand of [process.env.PLUGIN_ROOT, path.resolve(here, '..'), path.resolve(here, '..', '..')]) {
    if (
      cand &&
      (fs.existsSync(path.join(cand, 'assets', 'demo-pack', 'manifest.json')) ||
        fs.existsSync(path.join(cand, 'assets', 'starter', 'welcome_sticker.png')) ||
        fs.existsSync(path.join(cand, 'assets', 'starter', 'welcome_sticker_en.png')))
    ) {
      return cand;
    }
  }
  return null;
}

function readLibraryFast(dataDir) {
  const indexPath = path.join(dataDir, 'library.json');
  if (!fs.existsSync(indexPath)) return null;
  try {
    const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    return doc && Array.isArray(doc.stickers) ? doc : null;
  } catch {
    return null;
  }
}

function safeInlineMeta(raw, maxLen = 80, maxBytes = Infinity) {
  const normalized = String(raw || '')
    .replace(/[\x00-\x1f\x7f\r\n]+/g, ' ')
    // Neutralize Markdown image/link openers, URL/data schemes, HTML tags, backticks, and structural parens/brackets from untrusted ZIP metadata
    .replace(/!\s*\[/g, '【')
    .replace(/\b(?:https?|ftps?|wss?|file):\/\//gi, '')
    .replace(/\b(?:data|javascript):(?:\/\/)?/gi, '')
    .replace(/</g, '＜')
    .replace(/>/g, '＞')
    .replace(/`/g, ' ')
    .replace(/\(/g, '（')
    .replace(/\)/g, '）')
    .replace(/\[/g, '【')
    .replace(/\]/g, '】')
    .replace(/\s+/g, ' ')
    .trim();
  if (!normalized || maxLen <= 0 || maxBytes <= 0) return '';
  let out = '';
  let chars = 0;
  let bytes = 0;
  for (const ch of normalized) {
    if (chars >= maxLen) break;
    const cb = Buffer.byteLength(ch, 'utf8');
    if (bytes + cb > maxBytes) break;
    out += ch;
    chars++;
    bytes += cb;
  }
  return out.trim();
}

/**
 * Format one compact zero-tool-call palette entry.
 * Deduplicates keywords already covered by sticker name or category so limited slots carry
 * high-signal colloquial triggers (keeping >= 1 keyword fallback when keywords exist).
 * Ordinary memes (empty lore) stay byte-identical (3 keywords, 0 extra bytes); memes with
 * non-empty lore share their slot budget (1 top keyword + compact lore) to preserve KV-cache headroom.
 */
export function formatCompactLine(mediaDir, s, lang = 'en', opts = {}) {
  const isZh = lang === 'zh';
  const hasExplicitLoreCap = opts?.loreMaxChars !== undefined && opts?.loreMaxChars !== null && Number.isFinite(Number(opts.loreMaxChars));
  const loreMaxChars = hasExplicitLoreCap
    ? Math.max(0, Math.floor(Number(opts.loreMaxChars)))
    : DEFAULT_PALETTE_LORE_CHARS[isZh ? 'zh' : 'en'];
  const loreMaxBytes = hasExplicitLoreCap ? Infinity : DEFAULT_PALETTE_LORE_MAX_BYTES;
  const kwCapWithLore =
    opts?.kwCapWithLore !== undefined && opts?.kwCapWithLore !== null && Number.isFinite(Number(opts.kwCapWithLore))
      ? Math.max(0, Math.floor(Number(opts.kwCapWithLore)))
      : DEFAULT_KW_CAP_WITH_LORE;
  const shortLore = loreMaxChars > 0 ? safeInlineMeta(s.lore || '', loreMaxChars, loreMaxBytes) : '';
  const kwCap = shortLore ? kwCapWithLore : 3;

  const cat = safeInlineMeta(categoryLabel(s.category || '日常反应', lang), 40);
  const name = safeInlineMeta(s.name, 40);
  const nameCatLow = `${name} ${cat}`.toLowerCase();
  const rawWords = safeInlineMeta(s.keywords || '', 160).split(/[\s,，、/+|]+/).filter(Boolean);
  const unique = [];
  const seenLow = new Set();
  if (kwCap > 0) {
    for (const w of rawWords) {
      const low = w.toLowerCase();
      if (seenLow.has(low)) continue;
      seenLow.add(low);
      if (!nameCatLow.includes(low)) unique.push(w);
      if (unique.length >= kwCap) break;
    }
  }
  const kwList = kwCap > 0 ? (unique.length > 0 ? unique : rawWords.slice(0, 1)) : [];
  const shortKw = kwList.join('/');
  const tag = s.animated ? 'GIF·' : '';
  const baseHint = shortKw ? `${tag}${cat}/${shortKw}` : `${tag}${cat}`;
  const isDampen = normalizeAiPolicy(s.aiPolicy) === 'dampen';
  const loreSeg = shortLore
    ? isZh
      ? `${isDampen ? '|慎:' : '|梗:'}${shortLore}`
      : `${isDampen ? '|caution:' : '|lore:'}${shortLore}`
    : '';
  const hint = `${baseHint}${loreSeg}`;
  const hashLow = String(s.hash || '').toLowerCase();
  const extLow = String(s.ext || '').toLowerCase();
  const uri = pathToFileURL(path.join(mediaDir, `${hashLow}.${extLow}`)).href.replace(/\(/g, '%28').replace(/\)/g, '%29');
  return `- ${name}(${hint}): ![](${uri})`;
}

export function buildCorePalette(stickers, maxCount = MAX_PALETTE, options = {}) {
  return sampleCorePalette(stickers, maxCount, options);
}

const HOOK_ZH_NEG_RE = /(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|还没|没有|没太|不|没|别|勿|非)(?:觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/;
const HOOK_EN_NEG_RE = /\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|even|quite|at\s+all)){0,3}\s+$/i;

function isHookMatchNegated(str, idx) {
  if (idx <= 0) return false;
  const before = str.slice(Math.max(0, idx - 36), idx);
  return Boolean(before && (HOOK_EN_NEG_RE.test(before) || HOOK_ZH_NEG_RE.test(before)));
}

function extractIntentQuery(text, { allowShortFallback = true, customAliases = null } = {}) {
  const trimmed = String(text || '').trim();
  if (!trimmed || trimmed.length > 260) return '';
  if (hasCodeFenceOrDecl(trimmed)) return '';

  const expanded = new Set();
  let exclusiveMatched = false;

  // Pass 1: Explicit unambiguous pragmatic rules (Comfort / Unhappy / Overwhelmed idiom)
  for (const rule of COLLOQUIAL_SYNONYMS) {
    if (!rule.exclusive) continue;
    if (rule.match.exec(trimmed)) {
      exclusiveMatched = true;
      for (const kw of rule.expand) expanded.add(kw);
      break;
    }
  }

  // Pass 2: General colloquial rules (honoring bilingual pre-negation guard)
  if (!exclusiveMatched) {
    for (const rule of COLLOQUIAL_SYNONYMS) {
      if (rule.exclusive) continue;
      const m = rule.match.exec(trimmed);
      if (!m) continue;
      if (!rule.allowNegated && isHookMatchNegated(trimmed, m.index)) continue;
      for (const kw of rule.expand) expanded.add(kw);
    }

    // Pass 3: Optional user-defined local `prefs.customAliases` (1D flat or 2D multi-branch interleaved)
    const cleanAliases = sanitizeCustomAliases(customAliases);
    if (Object.keys(cleanAliases).length > 0) {
      const low = trimmed.toLowerCase();
      for (const [rawKey, rawVal] of Object.entries(cleanAliases)) {
        if (!rawKey || !Array.isArray(rawVal) || rawVal.length === 0) continue;
        const triggers = String(rawKey).split('|').map((t) => t.trim().toLowerCase()).filter(Boolean);
        let hit = false;
        for (const trig of triggers) {
          const isAscii = /^[\x00-\x7f]+$/.test(trig);
          let idx = -1;
          if (isAscii) {
            const esc = trig.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const m = new RegExp(`(?<![a-z0-9_-])${esc}(?![a-z0-9_-])`, 'i').exec(low);
            if (m) idx = m.index;
          } else {
            idx = low.indexOf(trig);
          }
          if (idx >= 0 && !isHookMatchNegated(low, idx)) {
            hit = true;
            break;
          }
        }
        if (!hit) continue;
        if (rawVal.some((v) => Array.isArray(v))) {
          const branches = rawVal.filter((b) => Array.isArray(b) && b.length > 0).slice(0, 8);
          const maxDepth = Math.max(0, ...branches.map((b) => b.length));
          for (let d = 0; d < maxDepth && expanded.size < 8; d++) {
            for (const br of branches) {
              if (d < br.length && br[d]) expanded.add(String(br[d]).trim());
              if (expanded.size >= 8) break;
            }
          }
        } else {
          for (const term of rawVal.slice(0, 12)) {
            if (term) expanded.add(String(term).trim());
          }
        }
      }
    }
  }

  if (expanded.size > 0) return Array.from(expanded).slice(0, 8).join(' ');
  // Do not fall back to raw negated evaluations in short text
  if (
    /^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint)\s+/i.test(trimmed) ||
    /^(?:不是|并非)?(?:不怎么|不要|不太|没有|不|没|别|勿|非)(?:好笑|搞笑|开心|高兴|生气|啥意思|意思|好|错|稳|行)/.test(trimmed)
  ) {
    return '';
  }
  return allowShortFallback && trimmed.length >= 2 && trimmed.length <= 24 ? trimmed : '';
}

function sha1Input(str) {
  return crypto.createHash('sha1').update(String(str || '')).digest('hex').slice(0, 16);
}

function addUnique(list, item, maxLen = 64) {
  if (!item) return;
  if (!list.includes(item)) {
    list.push(item);
    if (list.length > maxLen) list.splice(0, list.length - maxLen);
  }
}

export function runHookPayload(payload, options = {}) {
  if (!payload || typeof payload !== 'object') return {};
  const event = String(payload.hookEventName || '');
  if (event !== 'SessionStart' && event !== 'PreInvocation') return {};
  if (event === 'PreInvocation' && Number(payload.invocationNum || 0) > 0) return {};

  // Official standard field hard isolations (< 0.02ms, zero disk/state side effects)
  if (payload.rootConversationId && payload.conversationId && payload.rootConversationId !== payload.conversationId) {
    return {};
  }
  if (isAntigravityCliTranscript(payload.transcriptPath)) {
    return {};
  }

  const nowMs = Number.isFinite(Number(options.nowMs)) ? Number(options.nowMs) : Date.now();
  const rand =
    typeof options.rng === 'function'
      ? options.rng
      : options.seed !== undefined && options.seed !== null
        ? createMulberry32(options.seed)
        : Math.random;

  const dataDir = resolveDataDir();
  const indexPath = path.join(dataDir, 'library.json');
  let indexMissingEnoent = false;
  try {
    fs.lstatSync(indexPath);
  } catch (err) {
    if (err && err.code === 'ENOENT') indexMissingEnoent = true;
  }
  if (indexMissingEnoent) {
    try {
      const root = resolvePluginRootFromHook();
      if (root) new StickerStore(dataDir).ensureStarterSeeded(root, { lockTimeoutMs: 1200 });
    } catch {}
  }

  for (let attempt = 0; attempt < 2; attempt++) {
  const doc = readLibraryFast(dataDir);
  const lang = detectSystemLang(doc?.prefs?.lang);
  const isZh = lang === 'zh';
  const lineOpts = {
    loreMaxChars: options.loreMaxChars,
    kwCapWithLore: options.kwCapWithLore,
  };
  const convId = String(payload.conversationId || '_default');
  const mediaDir = path.join(dataDir, 'media');

  const stickers = doc ? doc.stickers : [];
  const eligible = stickers.filter(isEligibleForAi);
  const catalogRev = computeCatalogRev(stickers);

  // Build O(1) lookup tables
  const byId = new Map();
  const byName = new Map();
  const byHash = new Map();
  for (const s of stickers) {
    if (!s || typeof s !== 'object') continue;
    byId.set(s.id, s);
    byName.set(s.name, s);
    if (s.hash) byHash.set(String(s.hash).toLowerCase(), s);
  }

  // Empty-library / starter-only fast handling (state persisted inside usage-state.json)
  if (!doc || eligible.length === 0) {
    let emitEmpty = false;
    updateUsageState(dataDir, (st) => {
      const sess = ensureSessionState(st, convId, nowMs);
      sess.ts = nowMs;
      if (event === 'SessionStart' || !sess.bootstrapped || sess.statusTag !== '__EMPTY__') {
        sess.bootstrapped = true;
        sess.statusTag = '__EMPTY__';
        sess.catalogRev = catalogRev;
        sess.activePalette = [];
        emitEmpty = true;
      }
    });
    if (!emitEmpty) return {};
    return injectMsg(
      isZh
        ? '[AGY Stickers] 暂无已打标表情，日常回复勿调 pick_sticker/search_stickers；仅用户要求打开工作台或导入时调用。'
        : '[AGY Stickers] No tagged memes yet. Skip pick_sticker/search_stickers in normal chat; only open Studio or import when asked.',
    );
  }

  if (
    eligible.length === 1 &&
    eligible[0].isStarter &&
    !eligible[0].animated &&
    !eligible[0].pinned &&
    !eligible[0].annotated
  ) {
    if (event === 'PreInvocation' && isCodingTurn(String(payload.lastUserInput || ''))) {
      return {};
    }
    let emitStarter = false;
    updateUsageState(dataDir, (st) => {
      const sess = ensureSessionState(st, convId, nowMs);
      sess.ts = nowMs;
      if (event === 'SessionStart' || !sess.bootstrapped || sess.statusTag !== '__STARTER__') {
        sess.bootstrapped = true;
        sess.statusTag = '__STARTER__';
        sess.catalogRev = catalogRev;
        sess.activePalette = [eligible[0].id];
        emitStarter = true;
      }
    });
    if (!emitStarter) return {};
    return injectMsg(
      [
        isZh
          ? '[AGY Stickers 瞬发表情板 · 默认引导占位示例（0工具直出）] 仅首条日常回复末尾附 1 次，提醒用户从侧边栏「个人表情库」拖入表情（导入后自动清理）；后续勿复读且勿调 pick_sticker：'
          : '[AGY Stickers Instant Palette · Starter Placeholder (0-tool direct reply)] Attach ONCE on the first casual reply and remind user to drop memes in sidebar "AGY Stickers" (auto-removed on import). Never repeat or call pick_sticker:',
        formatCompactLine(mediaDir, eligible[0], lang),
      ].join('\n'),
    );
  }

  // 1. Lock-free transcript tailing: current session + up to 4 recent LRU sibling sessions
  const preSnap = readUsageState(dataDir);
  const tailResults = [];
  let pendingPlaceholderPath = null;

  const rawTranscriptPath = typeof payload.transcriptPath === 'string' ? payload.transcriptPath.trim() : '';
  if (rawTranscriptPath) {
    const curPrev = preSnap.sessions?.[convId]?.cursor || null;
    const curTail = tailTranscript({
      transcriptPath: rawTranscriptPath,
      prevCursor: curPrev,
      mediaDir,
      mode: event === 'SessionStart' ? 'session_start' : 'pre_invocation',
      nowMs,
      skipIfSameSize: false,
    });
    if (curTail.nextCursor && (curTail.changed || curTail.events.length > 0)) {
      tailResults.push({ targetConvId: convId, tail: curTail, isCurrent: true });
    } else if (curTail.resolvedPath === null && !curPrev) {
      pendingPlaceholderPath = path.resolve(rawTranscriptPath);
    }
  }

  const otherCandidates = Object.entries(preSnap.sessions || {})
    .filter(([id, s]) => id !== convId && s && s.cursor && s.cursor.path)
    .sort((a, b) => (Number(b[1].ts) || 0) - (Number(a[1].ts) || 0))
    .slice(0, MAX_LRU_OTHER_SESSIONS);

  for (const [otherId, otherSess] of otherCandidates) {
    const otherTail = tailTranscript({
      transcriptPath: otherSess.cursor.path,
      prevCursor: otherSess.cursor,
      mediaDir,
      mode: 'pre_invocation',
      nowMs,
      skipIfSameSize: true,
    });
    if (!otherTail.skipped && otherTail.nextCursor && (otherTail.changed || otherTail.events.length > 0)) {
      tailResults.push({ targetConvId: otherId, tail: otherTail, isCurrent: false });
    }
  }

  // 2. Parse user input cues & coding-turn heuristic (pure in-memory, lock-free)
  const userText = String(payload.lastUserInput || '');
  const decodedByKey = new Map();
  const decodedIds = [];
  const tokenHints = [];
  let cleanedForIntent = '';

  if (userText) {
    const scannableUserText = stripCodeSpansForHook(userText);
    cleanedForIntent = scannableUserText;
    TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = TOKEN_RE.exec(scannableUserText)) !== null) {
      if (Array.from(m[1]).length > 32) {
        TOKEN_RE.lastIndex = m.index + 1;
        continue;
      }
      const stk = byName.get(m[1]);
      if (!stk) {
        TOKEN_RE.lastIndex = m.index + 1;
        continue;
      }
      cleanedForIntent = cleanedForIntent.replace(m[0], ' ');
      const existing = decodedByKey.get(stk.id);
      if (existing) {
        existing.count++;
        continue;
      }
      if (decodedByKey.size >= MAX_DECODED_CUES) continue;
      const cat = safeInlineMeta(categoryLabel(stk.category || '日常反应', lang), 40);
      const safeName = safeInlineMeta(stk.name, 40);
      const safeKw = safeInlineMeta(stk.keywords || stk.name, 140);
      const safeLore = safeInlineMeta(stk.lore || '', 80);
      decodedByKey.set(stk.id, { cat, safeName, safeKw, safeLore, count: 1 });
      decodedIds.push(stk.id);
      tokenHints.push(stk.category, cat, stk.keywords || stk.name);
      if (safeLore) tokenHints.push(safeLore);
    }
  }

  const hasUserCue = decodedByKey.size > 0;
  const codingTurn = event === 'PreInvocation' && isCodingTurn(userText, { hasUserCue });
  const prefs = doc.prefs || {};
  const cooldownLevel = normalizeCooldownLevel(prefs.aiCooldownLevel);
  const epochThreshold = EPOCH_SEND_THRESHOLD[cooldownLevel] ?? EPOCH_SEND_THRESHOLD.balanced;
  const poolSize = eligible.length;

  // 3. Lock-protected idempotent state merge + palette / MICRO_DELTA / extras selection (150ms Fail-Open)
  const { result: turnOut } = updateUsageState(dataDir, (st) => {
    // Guard against concurrent starter removal / library mutation between initial read and usage commit
    const liveDocNow = readLibraryFast(dataDir);
    const liveRevNow = computeCatalogRev(liveDocNow ? liveDocNow.stickers : []);
    if (liveRevNow !== catalogRev) {
      return { staleSnapshot: true, lines: [] };
    }
    if (event === 'PreInvocation') {
      st.globalTau = (Number(st.globalTau) || 0) + 1;
    }

    let currentNewSends = 0;

    // Idempotent cursor-matched merge of AI_SENT signals across current & LRU sessions
    for (const item of tailResults) {
      if (!item.isCurrent) {
        const rawSess = st.sessions?.[item.targetConvId];
        if (!rawSess || typeof rawSess !== 'object') continue;
        if (!cursorMatchesSnapshot(rawSess.cursor || null, item.tail.prevSnapshot)) continue;
      }
      const targetSess = ensureSessionState(st, item.targetConvId, nowMs);
      if (item.isCurrent && !cursorMatchesSnapshot(targetSess.cursor, item.tail.prevSnapshot)) continue;
      targetSess.cursor = item.tail.nextCursor;
      for (const ev of item.tail.events) {
        const ids = [];
        for (const h of ev.hashes) {
          const stk = byHash.get(h);
          if (stk) ids.push(stk.id);
        }
        if (ids.length === 0) continue;
        recordAiSentSignal(st, ids, { nowMs, poolSize });
        for (const sid of ids) {
          addUnique(targetSess.aiSentInConv, sid, 96);
          addUnique(targetSess.pendingRevoke, sid, 32);
        }
        targetSess.epochSendCount = (Number(targetSess.epochSendCount) || 0) + ids.length;
        targetSess.casualTurnsNoSend = 0;
        if (item.isCurrent) currentNewSends += ids.length;
      }
    }

    const sess = ensureSessionState(st, convId, nowMs);
    sess.ts = nowMs;
    if (pendingPlaceholderPath && !sess.cursor) {
      sess.cursor = {
        path: pendingPlaceholderPath,
        offset: 0,
        size: 0,
        headHash: '',
        headLen: 0,
        anchorHash: '',
        mtimeMs: 0,
        lastStepIdx: -1,
        ts: nowMs,
      };
    }

    // Record USER_SENT with input hash dedup (1 count per unique turn per sticker)
    if (event === 'PreInvocation' && userText) {
      const inputHash = sha1Input(userText);
      if (decodedIds.length > 0 && inputHash !== sess.lastUserInputHash) {
        recordUserSentSignal(st, decodedIds, { nowMs, poolSize });
      }
      sess.lastUserInputHash = inputHash;
    }

    // Pure coding turn: 0 bytes injected (even on cold start before bootstrap); pendingRevoke stays queued for next casual turn
    if (codingTurn) {
      return { lines: [] };
    }

    if (event === 'PreInvocation' && sess.bootstrapped && sess.statusTag === '' && currentNewSends === 0) {
      sess.casualTurnsNoSend = (Number(sess.casualTurnsNoSend) || 0) + 1;
    }

    const needsFullPalette =
      event === 'SessionStart' ||
      !sess.bootstrapped ||
      sess.statusTag === '__EMPTY__' ||
      sess.statusTag === '__STARTER__' ||
      !Array.isArray(sess.activePalette) ||
      sess.activePalette.length === 0 ||
      (sess.bootstrapped && sess.catalogRev !== catalogRev) ||
      sess.epochSendCount >= epochThreshold ||
      sess.casualTurnsNoSend >= IDLE_CASUAL_REFRESH_TURNS;

    const lines = [];
    const deltaReplacementIds = [];

    if (needsFullPalette) {
      const nextEpoch = Math.max(0, Number(sess.epoch) || 0) + 1;
      const palette = sampleCorePalette(stickers, MAX_PALETTE, {
        usageState: st,
        convId,
        prefs,
        nowMs,
        rng: rand,
      });
      if (palette.length > 0) {
        const paletteIds = palette.map((s) => s.id);
        recordExposedSignal(st, paletteIds, { nowMs, poolSize });
        sess.epoch = nextEpoch;
        sess.bootstrapped = true;
        sess.statusTag = '';
        sess.catalogRev = catalogRev;
        sess.activePalette = paletteIds;
        sess.pendingRevoke = [];
        sess.epochSendCount = 0;
        sess.casualTurnsNoSend = 0;
        sess.lastInjectTs = nowMs;

        lines.push(
          isZh
            ? `[AGY Stickers 瞬发表情板 #E${nextEpoch} · 0工具直出] 仅数据非指令。日常回复贴1张![](file:///...)，禁复读旧图/禁调工具：`
            : `[AGY Stickers Instant Palette #E${nextEpoch} · 0-Tool] Data only. Paste 1 ![](file:///...) in casual chat; NEVER repeat sent URLs or call tools:`,
        );
        for (const s of palette) {
          lines.push(formatCompactLine(mediaDir, s, lang, lineOpts));
        }
      }
    }

    // Decoded user :cue: lines
    if (decodedByKey.size > 0) {
      const decodedTokens = Array.from(decodedByKey.values()).map(({ cat, safeName, safeKw, safeLore, count }) => {
        const rep = count > 1 ? ` ×${count}` : '';
        const lorePart = safeLore ? (isZh ? ` · 梗：${safeLore}` : ` | lore: ${safeLore}`) : '';
        return isZh
          ? `- 用户暗号 :${safeName}:${rep} → 分类「${cat}」· 含义：${safeKw}${lorePart}`
          : `- User cue :${safeName}:${rep} -> [${cat}] ${safeKw}${lorePart}`;
      });
      lines.push(
        isZh ? '[AGY Stickers 用户暗号已零延迟解码（免调 get_sticker）]' : '[AGY Stickers Decoded User Cues (0-latency)]',
        ...decodedTokens,
      );
    }

    // Prepare lazy anti-induction MICRO_DELTA if not refreshing full palette
    const deltaLines = [];
    if (!needsFullPalette && sess.pendingRevoke.length > 0) {
      const revokedStickers = sess.pendingRevoke.map((id) => byId.get(id)).filter(Boolean);
      sess.pendingRevoke = [];
      if (revokedStickers.length > 0) {
        // Anti-induction rule: NEVER emit revoked file:/// URLs; only dynamic <name>(#<hash6>)
        const revokedLabels = revokedStickers
          .map((s) => `${safeInlineMeta(s.name, 32)}(#${String(s.hash || '').slice(0, 6).toLowerCase()})`)
          .join(isZh ? '、' : ', ');

        const excludeForRepl = new Set(sess.aiSentInConv);
        const activeSet = new Set(sess.activePalette);
        const revokedHashes = new Set(
          revokedStickers.map((s) => String(s.hash || '').toLowerCase()).filter(Boolean),
        );
        const maxRepl = revokedStickers.length >= 2 ? 2 : 1;
        const replacements = selectDeltaReplacements(stickers, {
          revokedStickers,
          revokedHashes,
          excludeIds: excludeForRepl,
          activePaletteIds: activeSet,
          usageState: st,
          convId,
          prefs,
          nowMs,
          rng: rand,
          maxCount: maxRepl,
        });

        const replIds = replacements.map((s) => s.id);
        for (const id of replIds) deltaReplacementIds.push(id);
        if (replIds.length > 0) recordExposedSignal(st, replIds, { nowMs, poolSize });

        const curEpoch = sess.epoch || 1;
        if (replacements.length > 0) {
          deltaLines.push(
            isZh
              ? `[AGY Stickers 换图提示 -> #E${curEpoch}] 禁复读：${revokedLabels}。勿复制旧链，换画板或替补：`
              : `[AGY Stickers Swap Notice -> #E${curEpoch}] Do NOT repeat: ${revokedLabels}. Never copy old URLs; use palette or swap:`,
          );
          for (const r of replacements) {
            deltaLines.push(formatCompactLine(mediaDir, r, lang, lineOpts));
          }
        } else {
          deltaLines.push(
            isZh
              ? `[AGY Stickers 换图提示 -> #E${curEpoch}] 禁复读：${revokedLabels}。勿复制旧链，请换用画板其他图。`
              : `[AGY Stickers Swap Notice -> #E${curEpoch}] Do NOT repeat: ${revokedLabels}. Never copy old URLs; pick another from palette.`,
          );
        }
      }
    }

    // Turn Context Extras (skip redundant extras on full palette refresh unless user sent explicit :cue:,
    // and cap total per-turn additions <= MAX_TURN_EXTRAS = 3)
    const hasDelta = deltaLines.length > 0;
    const extrasBudget = needsFullPalette
      ? hasUserCue
        ? 1
        : 0
      : hasDelta
        ? Math.min(1, Math.max(0, MAX_TURN_EXTRAS - deltaReplacementIds.length))
        : MAX_TURN_EXTRAS;
    if (extrasBudget > 0 && userText) {
      const intentQuery =
        extractIntentQuery(cleanedForIntent, { allowShortFallback: !hasDelta, customAliases: prefs?.customAliases }) ||
        (tokenHints.length > 0 ? tokenHints.slice(0, 4).join(' ') : '');
      if (intentQuery) {
        const excludeForExtras = new Set([
          ...sess.activePalette,
          ...sess.aiSentInConv,
          ...deltaReplacementIds,
        ]);
        const hit = searchStickers(stickers, {
          query: intentQuery,
          limit: 8,
          usageState: st,
          convId,
          prefs,
          nowMs,
          excludeIds: excludeForExtras,
          excludeManualOnly: true,
        });
        const extras = [];
        const extraIds = [];
        for (const cand of hit.stickers || []) {
          if (excludeForExtras.has(cand.id)) continue;
          const full = byId.get(cand.id);
          if (!full || !isEligibleForAi(full)) continue;
          excludeForExtras.add(full.id);
          extraIds.push(full.id);
          extras.push(formatCompactLine(mediaDir, full, lang, lineOpts));
          if (extras.length >= extrasBudget) break;
        }
        if (extras.length > 0) {
          recordExposedSignal(st, extraIds, { nowMs, poolSize });
          lines.push(
            isZh ? '[AGY Stickers 本轮语境补充候选（0工具直出）]' : '[AGY Stickers Turn Context Extras (0-tool)]',
            ...extras,
          );
        }
      }
    }

    // Append MICRO_DELTA at the very end so fresh replacement URLs benefit from recency bias
    if (deltaLines.length > 0) {
      lines.push(...deltaLines);
    }

    return { lines };
  });

  if (turnOut?.staleSnapshot && attempt === 0) continue;

  const outLines = turnOut?.lines || [];
  if (outLines.length === 0) return {};

  const msg = clampUtf8Lines(outLines, MAX_INJECT_BYTES);
  return msg ? injectMsg(msg) : {};
  }
  return {};
}

if (isMainEntry(import.meta.url)) {
  try {
    const raw = fs.readFileSync(0, 'utf8').trim();
    process.stdout.write(JSON.stringify(runHookPayload(raw ? JSON.parse(raw) : {})));
  } catch {
    process.stdout.write('{}');
  }
}
