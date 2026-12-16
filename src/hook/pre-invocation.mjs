import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { StickerStore, resolveDataDir } from '../core/store.mjs';
import { searchStickers } from '../core/search.mjs';
import { COLLOQUIAL_SYNONYMS } from '../core/suggest.mjs';

const TOKEN_RE = /:([^:\r\n\s]{1,32}):/g;
const MAX_PALETTE = 18;
const MAX_TURN_EXTRAS = 3;

function resolvePluginRootFromHook() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  for (const cand of [
    process.env.PLUGIN_ROOT,
    path.resolve(here, '..'),
    path.resolve(here, '..', '..'),
  ]) {
    if (cand && fs.existsSync(path.join(cand, 'assets', 'starter', 'welcome_sticker.png'))) {
      return cand;
    }
  }
  return null;
}

function readStdinSync() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function readLibraryFast(dataDir) {
  const indexPath = path.join(dataDir, 'library.json');
  if (!fs.existsSync(indexPath)) return null;
  try {
    const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    if (!doc || !Array.isArray(doc.stickers) || doc.stickers.length === 0) return null;
    return doc;
  } catch {
    return null;
  }
}

function stickerUri(mediaDir, s) {
  return pathToFileURL(path.join(mediaDir, `${s.hash}.${s.ext}`)).href;
}

function formatCompactLine(mediaDir, s) {
  const shortKw = String(s.keywords || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .join('/');
  const tag = s.animated ? 'GIF·' : '';
  const hint = shortKw ? `${tag}${s.category}/${shortKw}` : `${tag}${s.category}`;
  return `- ${s.name}(${hint}): ![](${stickerUri(mediaDir, s)})`;
}

function buildCorePalette(stickers, maxCount = MAX_PALETTE) {
  const eligible = stickers.filter((s) => !s.pendingTag && s.hash && s.ext);
  if (eligible.length === 0) return [];

  const rankScore = (s) =>
    (s.pinned ? 120 : 0) +
    (s.annotated ? 80 : 0) +
    Math.min(40, (s.useCount || 0) * 5) +
    (s.animated ? 12 : 0);

  const sorted = [...eligible].sort((a, b) => rankScore(b) - rankScore(a));
  const picked = [];
  const pickedIds = new Set();

  const tryAdd = (s) => {
    if (!s || pickedIds.has(s.id) || picked.length >= maxCount) return false;
    pickedIds.add(s.id);
    picked.push(s);
    return true;
  };

  // 1. User's pinned & human-annotated favorites first (up to 6)
  for (const s of sorted) {
    if (picked.length >= 6) break;
    if (s.pinned || s.annotated) tryAdd(s);
  }

  // 2. Round-robin across all distinct mood categories for full emotional coverage
  const byCat = new Map();
  for (const s of sorted) {
    const c = s.category || '日常反应';
    let list = byCat.get(c);
    if (!list) {
      list = [];
      byCat.set(c, list);
    }
    list.push(s);
  }

  let round = 0;
  while (picked.length < maxCount && round < 4) {
    let addedThisRound = false;
    for (const list of byCat.values()) {
      if (picked.length >= maxCount) break;
      const cand = list[round];
      if (cand && tryAdd(cand)) addedThisRound = true;
    }
    if (!addedThisRound) break;
    round++;
  }

  // 3. Fill any remaining slots with highest-ranked stickers
  for (const s of sorted) {
    if (picked.length >= maxCount) break;
    tryAdd(s);
  }
  return picked;
}

function extractIntentQuery(text) {
  const trimmed = String(text || '').replace(TOKEN_RE, ' ').trim();
  if (!trimmed || trimmed.length > 260) return '';
  // Skip code blocks / stack traces / pure commands
  if (/```|^\s*(import|export|function|const|let|class|def |SELECT |git |npm |node )/i.test(trimmed)) {
    return '';
  }

  const expanded = new Set();
  for (const rule of COLLOQUIAL_SYNONYMS) {
    if (rule.match.test(trimmed)) {
      for (const kw of rule.expand) expanded.add(kw);
    }
  }
  if (expanded.size > 0) {
    return Array.from(expanded).slice(0, 8).join(' ');
  }
  // Short conversational text (<= 24 chars) can be searched directly
  if (trimmed.length >= 2 && trimmed.length <= 24) {
    return trimmed;
  }
  return '';
}

function stateFilePath(payload) {
  if (payload?.artifactDirectoryPath) {
    return path.join(payload.artifactDirectoryPath, 'scratch', '.agy_stk_hook_state.json');
  }
  return path.join(os.tmpdir(), 'agy-stickers-hook-state.json');
}

function loadState(fp, conversationId) {
  try {
    if (!fs.existsSync(fp)) return { bootstrapped: false, updatedAt: '', seen: [], turnsSinceInject: 0, lastInjectTs: 0 };
    const all = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const entry = all && typeof all === 'object' ? all[conversationId || '_default'] : null;
    if (entry && typeof entry === 'object') {
      return {
        bootstrapped: Boolean(entry.bootstrapped),
        updatedAt: String(entry.updatedAt || ''),
        seen: Array.isArray(entry.seen) ? entry.seen : [],
        turnsSinceInject: Number(entry.turnsSinceInject || 0),
        lastInjectTs: Number(entry.lastInjectTs || 0),
      };
    }
  } catch {}
  return { bootstrapped: false, updatedAt: '', seen: [], turnsSinceInject: 0, lastInjectTs: 0 };
}

function saveState(fp, conversationId, entry) {
  try {
    fs.mkdirSync(path.dirname(fp), { recursive: true });
    let all = {};
    if (fs.existsSync(fp)) {
      try {
        all = JSON.parse(fs.readFileSync(fp, 'utf8')) || {};
      } catch {}
    }
    const key = conversationId || '_default';
    all[key] = { ...entry, ts: Date.now() };
    // Prune stale entries beyond 32 conversations
    const keys = Object.keys(all);
    if (keys.length > 32) {
      keys
        .sort((a, b) => (all[a]?.ts || 0) - (all[b]?.ts || 0))
        .slice(0, keys.length - 32)
        .forEach((k) => delete all[k]);
    }
    fs.writeFileSync(fp, JSON.stringify(all));
  } catch {}
}

export function runHookPayload(payload) {
  if (!payload || typeof payload !== 'object') return {};

  const event = String(payload.hookEventName || '');
  // Fast exit on follow-up model invocations within the same turn (0ms overhead on tool loops!)
  if (event === 'PreInvocation' && Number(payload.invocationNum || 0) > 0) {
    return {};
  }

  const dataDir = resolveDataDir();
  if (!fs.existsSync(path.join(dataDir, 'library.json'))) {
    try {
      const root = resolvePluginRootFromHook();
      if (root) new StickerStore(dataDir).ensureStarterSeeded(root);
    } catch {}
  }
  const doc = readLibraryFast(dataDir);
  const convId = String(payload.conversationId || '');
  const statePath = stateFilePath(payload);
  const st = loadState(statePath, convId);

  // Clean empty-library handling (if user explicitly deleted the starter sticker without adding others yet)
  const eligible = doc ? doc.stickers.filter((s) => !s.pendingTag && s.hash && s.ext) : [];
  if (!doc || eligible.length === 0) {
    if (event === 'SessionStart' || !st.bootstrapped || st.updatedAt !== '__EMPTY__') {
      saveState(statePath, convId, { bootstrapped: true, updatedAt: '__EMPTY__', seen: [] });
      return {
        injectSteps: [
          {
            systemMessage: {
              systemMessage:
                '[AGY Stickers] 当前个人表情库暂无已打标表情，日常回复无需调用 pick_sticker/search_stickers；仅当用户要求打开工作台、载入示例或导入表情包时再调用对应工具。',
            },
          },
        ],
      };
    }
    return {};
  }

  const mediaDir = path.join(dataDir, 'media');
  const stickers = doc.stickers;

  // Friendly onboarding mode when library only contains the auto-seeded starter placeholder sticker
  if (eligible.length === 1 && eligible[0].isStarter) {
    if (event === 'SessionStart' || !st.bootstrapped || st.updatedAt !== '__STARTER__') {
      saveState(statePath, convId, { bootstrapped: true, updatedAt: '__STARTER__', seen: [eligible[0].id] });
      return {
        injectSteps: [
          {
            systemMessage: {
              systemMessage: [
                '[AGY Stickers 瞬发表情板 · 默认引导占位示例（0工具直出）] 用户刚安装完插件、尚未导入个人表情，库内仅有 1 张默认欢迎占位图；仅在本会话的首条非纯技术回复末尾附上它一次，顺手提醒用户点击侧边栏「个人表情库」拖入自己的表情包（导入后可随时删除）。同一会话后续回复切勿反复复读此占位图，也不要调用 pick_sticker / search_stickers：',
                formatCompactLine(mediaDir, eligible[0]),
              ].join('\n'),
            },
          },
        ],
      };
    }
    return {};
  }

  const seen = new Set(st.seen);
  const lines = [];

  // 1. Session bootstrap (on SessionStart, library update, or periodic refresh every 12 turns / 25 min to survive compaction)
  const nowTs = Date.now();
  const stalePalette =
    st.turnsSinceInject >= 12 || (st.lastInjectTs > 0 && nowTs - st.lastInjectTs > 25 * 60 * 1000);
  const needsBootstrap =
    event === 'SessionStart' ||
    !st.bootstrapped ||
    stalePalette ||
    st.updatedAt === '__EMPTY__' ||
    st.updatedAt === '__STARTER__' ||
    (doc.updatedAt && st.updatedAt && doc.updatedAt !== st.updatedAt);

  if (needsBootstrap) {
    const palette = buildCorePalette(stickers, MAX_PALETTE);
    if (palette.length > 0) {
      lines.push(
        `[AGY Stickers 瞬发表情板 · 0工具调用直出] 日常回复末尾或句首直接复制最贴切的 1 张 Markdown（![](file:///...)）即可，严禁为日常配图调用 pick_sticker/search_stickers/get_sticker 弹出工具卡片（仅当用户明确点名找某张冷门表情时才允许调用 pick_sticker）：`,
      );
      for (const s of palette) {
        seen.add(s.id);
        lines.push(formatCompactLine(mediaDir, s));
      }
      st.bootstrapped = true;
      st.updatedAt = doc.updatedAt || '';
      st.turnsSinceInject = 0;
      st.lastInjectTs = nowTs;
    }
  } else if (event === 'PreInvocation') {
    st.turnsSinceInject = (st.turnsSinceInject || 0) + 1;
  }

  // 2. Per-turn zero-tool-call `:token:` decoding + smart mood delta
  const userText = String(payload.lastUserInput || '');
  if (userText) {
    const byName = new Map(stickers.map((s) => [s.name, s]));
    const decodedTokens = [];
    const tokenHints = [];
    TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = TOKEN_RE.exec(userText)) !== null) {
      const stk = byName.get(m[1]);
      if (stk) {
        decodedTokens.push(
          `- 用户暗号 :${stk.name}: → 分类「${stk.category}」· 含义：${stk.keywords || stk.name}`,
        );
        tokenHints.push(stk.category, stk.keywords || stk.name);
      }
    }
    if (decodedTokens.length > 0) {
      lines.push('[AGY Stickers 用户暗号已零延迟解码（无需调 get_sticker）]');
      lines.push(...decodedTokens);
    }

    const intentQuery = extractIntentQuery(userText) || (tokenHints.length > 0 ? tokenHints.slice(0, 3).join(' ') : '');
    if (intentQuery) {
      const hit = searchStickers(stickers, { query: intentQuery, limit: 8 });
      const extras = [];
      for (const cand of hit.stickers || []) {
        if (seen.has(cand.id)) continue;
        const full = stickers.find((x) => x.id === cand.id);
        if (!full || !full.hash || !full.ext) continue;
        seen.add(full.id);
        extras.push(formatCompactLine(mediaDir, full));
        if (extras.length >= MAX_TURN_EXTRAS) break;
      }
      if (extras.length > 0) {
        lines.push('[AGY Stickers 本轮语境补充候选（0工具直出）]');
        lines.push(...extras);
      }
    }
  }

  if (lines.length === 0) {
    if (event === 'PreInvocation') saveState(statePath, convId, st);
    return {};
  }

  st.seen = Array.from(seen).slice(-80);
  saveState(statePath, convId, st);

  return {
    injectSteps: [
      {
        systemMessage: {
          systemMessage: lines.join('\n'),
        },
      },
    ],
  };
}

// Execute only when run directly as hook entrypoint
const isEntry =
  process.argv[1] &&
  path.resolve(process.argv[1]).toLowerCase() === path.resolve(fileURLToPath(import.meta.url)).toLowerCase();

if (isEntry) {
  try {
    const raw = readStdinSync().trim();
    const payload = raw ? JSON.parse(raw) : {};
    const out = runHookPayload(payload);
    process.stdout.write(JSON.stringify(out));
  } catch {
    process.stdout.write('{}');
  }
}
