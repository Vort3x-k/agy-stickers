import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { atomicWriteFileSync, withFileLockSync } from './fs-lock.mjs';

export const USAGE_SCHEMA_VERSION = 1;
export const USAGE_FILE_NAME = 'usage-state.json';
export const USAGE_LOCK_NAME = '.usage.lock';
export const USAGE_LOCK_TIMEOUT_MS = 150;
export const MAX_SESSIONS_LRU = 24;
export const DEFAULT_MAX_PALETTE = 18;
export const OTHER_SESSION_ACTIVE_MS = 2 * 60 * 60 * 1000;
export const TEMP_BAN_7D_MS = 7 * 24 * 60 * 60 * 1000;

export const AI_POLICIES = Object.freeze(['boost', 'normal', 'dampen', 'manual_only']);
export const AI_COOLDOWN_LEVELS = Object.freeze(['relaxed', 'balanced', 'strict']);
export const COOLDOWN_ACTIONS = Object.freeze(['ban_temp_7d', 'cooldown_now', 'reset']);

export const PREF_SCALE = Object.freeze({
  relaxed: 0.65,
  balanced: 1.0,
  strict: 1.45,
});

export const EPOCH_SEND_THRESHOLD = Object.freeze({
  relaxed: 10,
  balanced: 8,
  strict: 4,
});

const GUMBEL_TEMPERATURE = 0.90;
const HARD_COOLDOWN_HOURS = 6;
const HARD_COOLDOWN_PENALTY = 8.0;

export function normalizeAiPolicy(val) {
  const s = String(val || '').trim().toLowerCase();
  return AI_POLICIES.includes(s) ? s : 'normal';
}

export function isValidAiPolicy(val) {
  return AI_POLICIES.includes(String(val || '').trim().toLowerCase());
}

export function normalizeCooldownLevel(val) {
  const s = String(val || '').trim().toLowerCase();
  return AI_COOLDOWN_LEVELS.includes(s) ? s : 'balanced';
}

export function isValidCooldownAction(val) {
  return COOLDOWN_ACTIONS.includes(String(val || '').trim().toLowerCase());
}

export function hasSafeMedia(s) {
  return (
    /^[a-f0-9]{64}$/i.test(String(s?.hash || '')) &&
    ['png', 'jpg', 'gif', 'webp'].includes(String(s?.ext || '').toLowerCase())
  );
}

export function isEligibleForAi(s) {
  return Boolean(s && !s.pendingTag && hasSafeMedia(s) && normalizeAiPolicy(s.aiPolicy) !== 'manual_only');
}

/**
 * Deterministic PRNG (mulberry32) for reproducible sampling tests.
 */
export function createMulberry32(seed = 0x51a7c3d9) {
  let a = seed >>> 0;
  return function nextRand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Structural fingerprint over sorted sticker core fields so non-structural writes
 * (e.g. legacy useCount or updatedAt bumps) never trigger false full-palette refreshes.
 * Uses \x1f field separator to avoid '|' collisions and covers media/pendingTag state.
 */
export function computeCatalogRev(stickers) {
  const rows = [];
  for (const s of stickers || []) {
    if (!s || typeof s !== 'object') continue;
    rows.push(
      [
        s.id || '',
        s.name || '',
        s.category || '',
        s.keywords || '',
        s.lore || '',
        s.pinned ? 1 : 0,
        s.annotated ? 1 : 0,
        normalizeAiPolicy(s.aiPolicy),
        s.pendingTag ? 1 : 0,
        String(s.hash || '').toLowerCase(),
        String(s.ext || '').toLowerCase(),
        s.animated ? 1 : 0,
      ].join('\x1f'),
    );
  }
  rows.sort();
  return crypto.createHash('sha256').update(rows.join('\n')).digest('hex').slice(0, 12);
}

export function createEmptyUsageState() {
  return {
    schemaVersion: USAGE_SCHEMA_VERSION,
    globalTau: 0,
    totalExp: 0,
    items: {},
    sessions: {},
  };
}

export function createEmptySessionState(nowMs = Date.now()) {
  return {
    epoch: 0,
    catalogRev: '',
    bootstrapped: false,
    statusTag: '',
    activePalette: [],
    aiSentInConv: [],
    epochSendCount: 0,
    pendingRevoke: [],
    casualTurnsNoSend: 0,
    lastUserInputHash: '',
    lastInjectTs: 0,
    cursor: null,
    ts: nowMs,
  };
}

const ITEM_NON_NEG_FIELDS = Object.freeze([
  'fSent',
  'fExp',
  'fEcho',
  'lastTau',
  'lastTs',
  'lastSentTs',
  'expTotal',
  'userSent',
  'aiSentTotal',
  'muteUntilMs',
]);

function sanitizeFiniteNonNeg(val, max = Infinity) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.min(max, num);
}

function sanitizeUsageItem(raw, fallbackTau = 0) {
  const safeFallbackTau = sanitizeFiniteNonNeg(fallbackTau);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      fSent: 0,
      fExp: 0,
      fEcho: 0,
      lastTau: safeFallbackTau,
      lastTs: 0,
      lastSentTau: -1,
      lastSentTs: 0,
      expTotal: 0,
      userSent: 0,
      aiSentTotal: 0,
      muteUntilMs: 0,
    };
  }
  const rawLastTau = Number(raw.lastTau);
  const rawLastSentTau = Number(raw.lastSentTau);
  return {
    fSent: sanitizeFiniteNonNeg(raw.fSent, 4.5),
    fExp: sanitizeFiniteNonNeg(raw.fExp, 3.0),
    fEcho: sanitizeFiniteNonNeg(raw.fEcho, 2.0),
    lastTau: raw.lastTau === undefined ? safeFallbackTau : Number.isFinite(rawLastTau) && rawLastTau >= 0 ? rawLastTau : safeFallbackTau,
    lastTs: sanitizeFiniteNonNeg(raw.lastTs),
    lastSentTau: Number.isFinite(rawLastSentTau) && rawLastSentTau >= 0 ? rawLastSentTau : -1,
    lastSentTs: sanitizeFiniteNonNeg(raw.lastSentTs),
    expTotal: sanitizeFiniteNonNeg(raw.expTotal),
    userSent: sanitizeFiniteNonNeg(raw.userSent),
    aiSentTotal: sanitizeFiniteNonNeg(raw.aiSentTotal),
    muteUntilMs: sanitizeFiniteNonNeg(raw.muteUntilMs),
  };
}

function isValidFiniteNonNegField(val) {
  return val === undefined || (typeof val === 'number' && Number.isFinite(val) && val >= 0);
}

function isValidLastSentTauField(val) {
  return val === undefined || (typeof val === 'number' && Number.isFinite(val) && val >= -1);
}

const UNSAFE_OBJ_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeObjKey(key) {
  return typeof key === 'string' && key.length > 0 && !UNSAFE_OBJ_KEYS.has(key);
}

function ownRec(map, key) {
  if (!map || typeof map !== 'object' || !isSafeObjKey(key)) return null;
  return Object.hasOwn(map, key) ? map[key] || null : null;
}

function sanitizeUsageState(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return createEmptyUsageState();
  const globalTau = sanitizeFiniteNonNeg(raw.globalTau);
  const totalExp = sanitizeFiniteNonNeg(raw.totalExp);
  const items = {};
  if (raw.items && typeof raw.items === 'object' && !Array.isArray(raw.items)) {
    for (const [id, rec] of Object.entries(raw.items)) {
      if (!isSafeObjKey(id)) continue;
      if (rec && typeof rec === 'object' && !Array.isArray(rec)) {
        items[id] = sanitizeUsageItem(rec, globalTau);
      }
    }
  }
  const sessions = {};
  if (raw.sessions && typeof raw.sessions === 'object' && !Array.isArray(raw.sessions)) {
    for (const [cid, srec] of Object.entries(raw.sessions)) {
      if (!isSafeObjKey(cid)) continue;
      if (srec && typeof srec === 'object' && !Array.isArray(srec)) {
        sessions[cid] = { ...srec };
      }
    }
  }
  return {
    schemaVersion: USAGE_SCHEMA_VERSION,
    globalTau,
    totalExp,
    items,
    sessions,
  };
}

export function usageFilePath(dataDir) {
  return path.join(dataDir, USAGE_FILE_NAME);
}

export function usageLockPath(dataDir) {
  return path.join(dataDir, USAGE_LOCK_NAME);
}

function sleepBriefSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function readUsageRawWithRetry(fp) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const raw = fs.readFileSync(fp, 'utf8');
      return { exists: true, ioError: null, raw };
    } catch (err) {
      if (err?.code === 'ENOENT') return { exists: false, ioError: null, raw: null };
      if (err && (err.code === 'EBUSY' || err.code === 'EPERM' || err.code === 'EACCES') && attempt < 2) {
        sleepBriefSync(20 * (attempt + 1));
        continue;
      }
      return { exists: true, ioError: err, raw: null };
    }
  }
  return { exists: true, ioError: new Error('Unable to read usage-state.json'), raw: null };
}

export function readUsageState(dataDir, { throwOnIoError = false } = {}) {
  const fp = usageFilePath(dataDir);
  const res = readUsageRawWithRetry(fp);
  if (!res.exists) return createEmptyUsageState();
  if (res.ioError) {
    if (throwOnIoError) throw res.ioError;
    return createEmptyUsageState();
  }
  try {
    const parsed = JSON.parse(res.raw);
    return sanitizeUsageState(parsed);
  } catch {
    return createEmptyUsageState();
  }
}

export function inspectUsageStateFile(dataDir) {
  const fp = usageFilePath(dataDir);
  const res = readUsageRawWithRetry(fp);
  if (!res.exists) return { exists: false, corrupted: false, ioError: false, state: createEmptyUsageState() };
  if (res.ioError) {
    return { exists: true, corrupted: false, ioError: true, error: res.ioError, state: createEmptyUsageState() };
  }
  try {
    const parsed = JSON.parse(res.raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
    }
    if (
      (parsed.items !== undefined && (typeof parsed.items !== 'object' || parsed.items === null || Array.isArray(parsed.items))) ||
      (parsed.sessions !== undefined && (typeof parsed.sessions !== 'object' || parsed.sessions === null || Array.isArray(parsed.sessions))) ||
      !isValidFiniteNonNegField(parsed.globalTau) ||
      !isValidFiniteNonNegField(parsed.totalExp)
    ) {
      return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
    }
    if (parsed.items) {
      for (const rec of Object.values(parsed.items)) {
        if (!rec || typeof rec !== 'object' || Array.isArray(rec)) {
          return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
        }
        for (const field of ITEM_NON_NEG_FIELDS) {
          if (!isValidFiniteNonNegField(rec[field])) {
            return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
          }
        }
        if (!isValidLastSentTauField(rec.lastSentTau)) {
          return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
        }
      }
    }
    return { exists: true, corrupted: false, ioError: false, state: sanitizeUsageState(parsed) };
  } catch {
    return { exists: true, corrupted: true, ioError: false, state: createEmptyUsageState() };
  }
}

export function pruneSessionsLru(sessions, maxSessions = MAX_SESSIONS_LRU) {
  if (!sessions || typeof sessions !== 'object') return;
  const keys = Object.keys(sessions);
  if (keys.length <= maxSessions) return;
  keys.sort((a, b) => (Number(sessions[a]?.ts) || 0) - (Number(sessions[b]?.ts) || 0));
  const dropCount = keys.length - maxSessions;
  for (let i = 0; i < dropCount; i++) delete sessions[keys[i]];
}

export function ensureUsageItem(state, stickerId) {
  if (!state.items) state.items = {};
  const key = isSafeObjKey(stickerId) ? stickerId : '_invalid';
  let rec = Object.hasOwn(state.items, key) ? state.items[key] : undefined;
  if (!rec || typeof rec !== 'object' || Array.isArray(rec)) {
    rec = sanitizeUsageItem(null, state.globalTau);
    state.items[key] = rec;
  }
  return rec;
}

export function ensureSessionState(state, convId, nowMs = Date.now()) {
  if (!state.sessions) state.sessions = {};
  const rawKey = convId || '_default';
  const key = isSafeObjKey(rawKey) ? rawKey : '_default';
  const raw = Object.hasOwn(state.sessions, key) ? state.sessions[key] : undefined;
  if (!raw || typeof raw !== 'object') {
    const fresh = createEmptySessionState(nowMs);
    state.sessions[key] = fresh;
    return fresh;
  }
  const normalized = {
    epoch: Number.isFinite(Number(raw.epoch)) ? Math.max(0, Number(raw.epoch)) : 0,
    catalogRev: String(raw.catalogRev || ''),
    bootstrapped: Boolean(raw.bootstrapped),
    statusTag: String(raw.statusTag || ''),
    activePalette: Array.isArray(raw.activePalette) ? raw.activePalette : [],
    aiSentInConv: Array.isArray(raw.aiSentInConv) ? raw.aiSentInConv : [],
    epochSendCount: Number.isFinite(Number(raw.epochSendCount)) ? Math.max(0, Number(raw.epochSendCount)) : 0,
    pendingRevoke: Array.isArray(raw.pendingRevoke) ? raw.pendingRevoke : [],
    casualTurnsNoSend: Number.isFinite(Number(raw.casualTurnsNoSend)) ? Math.max(0, Number(raw.casualTurnsNoSend)) : 0,
    lastUserInputHash: String(raw.lastUserInputHash || ''),
    lastInjectTs: Number.isFinite(Number(raw.lastInjectTs)) ? Number(raw.lastInjectTs) : 0,
    cursor: raw.cursor && typeof raw.cursor === 'object' ? { ...raw.cursor } : null,
    ts: Number.isFinite(Number(raw.ts)) ? Number(raw.ts) : nowMs,
  };
  state.sessions[key] = normalized;
  return normalized;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function computeDecayFactors(poolSize, deltaTau, deltaHours) {
  const n = Math.max(1, Number(poolSize) || 1);
  const rho = clamp(n / 60, 0.20, 1.00);
  const dTau = Math.max(0, Number(deltaTau) || 0);
  const dHr = Math.max(0, Number(deltaHours) || 0);

  const hTauSent = Math.max(2, 14 * rho);
  const hHrSent = 36 * Math.max(0.35, rho);
  const hTauExp = Math.max(1.5, 6 * rho);
  const hHrExp = 4;
  const hTauEcho = 2;
  const hHrEcho = 0.5;

  return {
    gSent: Math.pow(2, -(dTau / hTauSent + dHr / hHrSent)),
    gExp: Math.pow(2, -(dTau / hTauExp + dHr / hHrExp)),
    gEcho: Math.pow(2, -(dTau / hTauEcho + dHr / hHrEcho)),
  };
}

export function getDecayedItemFatigue(item, { globalTau = 0, nowMs = Date.now(), poolSize = 60 } = {}) {
  if (!item) return { fSent: 0, fExp: 0, fEcho: 0 };
  const safeGlobalTau = sanitizeFiniteNonNeg(globalTau);
  const safeNowMs = Number.isFinite(Number(nowMs)) && Number(nowMs) >= 0 ? Number(nowMs) : Date.now();
  const rawLastTau = Number(item.lastTau);
  const lastTau = Number.isFinite(rawLastTau) && rawLastTau >= 0 ? rawLastTau : safeGlobalTau;
  const rawLastTs = Number(item.lastTs);
  const lastTs = Number.isFinite(rawLastTs) && rawLastTs > 0 ? rawLastTs : safeNowMs;
  const deltaTau = Math.max(0, safeGlobalTau - lastTau);
  const deltaHours = Math.max(0, (safeNowMs - lastTs) / 3600000);
  const { gSent, gExp, gEcho } = computeDecayFactors(poolSize, deltaTau, deltaHours);
  const fSent = sanitizeFiniteNonNeg(item.fSent, 4.5) * gSent;
  const fExp = sanitizeFiniteNonNeg(item.fExp, 3.0) * gExp;
  const fEcho = sanitizeFiniteNonNeg(item.fEcho, 2.0) * gEcho;
  return {
    fSent: Number.isFinite(fSent) ? fSent : 0,
    fExp: Number.isFinite(fExp) ? fExp : 0,
    fEcho: Number.isFinite(fEcho) ? fEcho : 0,
  };
}

function decayItemInPlace(item, { globalTau, nowMs, poolSize }) {
  const safeTau = sanitizeFiniteNonNeg(globalTau);
  const safeNowMs = sanitizeFiniteNonNeg(nowMs);
  const d = getDecayedItemFatigue(item, { globalTau: safeTau, nowMs: safeNowMs, poolSize });
  item.fSent = d.fSent < 1e-6 ? 0 : d.fSent;
  item.fExp = d.fExp < 1e-6 ? 0 : d.fExp;
  item.fEcho = d.fEcho < 1e-6 ? 0 : d.fEcho;
  item.lastTau = safeTau;
  item.lastTs = safeNowMs;
}

export function recordAiSentSignal(state, stickerIds, { nowMs = Date.now(), poolSize = 60 } = {}) {
  const unique = new Set();
  for (const id of stickerIds || []) {
    if (id) unique.add(id);
  }
  const tau = sanitizeFiniteNonNeg(state.globalTau);
  const safeNowMs = sanitizeFiniteNonNeg(nowMs);
  for (const id of unique) {
    const rec = ensureUsageItem(state, id);
    decayItemInPlace(rec, { globalTau: tau, nowMs: safeNowMs, poolSize });
    rec.fSent = Math.min(4.5, rec.fSent + 2.6);
    rec.lastSentTau = tau;
    rec.lastSentTs = safeNowMs;
    rec.aiSentTotal = sanitizeFiniteNonNeg(rec.aiSentTotal) + 1;
  }
}

export function recordExposedSignal(state, stickerIds, { nowMs = Date.now(), poolSize = 60 } = {}) {
  const unique = new Set();
  for (const id of stickerIds || []) {
    if (id) unique.add(id);
  }
  if (unique.size === 0) return;
  const tau = sanitizeFiniteNonNeg(state.globalTau);
  const safeNowMs = sanitizeFiniteNonNeg(nowMs);
  for (const id of unique) {
    const rec = ensureUsageItem(state, id);
    decayItemInPlace(rec, { globalTau: tau, nowMs: safeNowMs, poolSize });
    rec.fExp = Math.min(3.0, rec.fExp + 0.75);
    rec.expTotal = sanitizeFiniteNonNeg(rec.expTotal) + 1;
  }
  state.totalExp = sanitizeFiniteNonNeg(state.totalExp) + unique.size;
}

export function recordUserSentSignal(state, stickerIds, { nowMs = Date.now(), poolSize = 60 } = {}) {
  const unique = new Set();
  for (const id of stickerIds || []) {
    if (id) unique.add(id);
  }
  const tau = sanitizeFiniteNonNeg(state.globalTau);
  const safeNowMs = sanitizeFiniteNonNeg(nowMs);
  for (const id of unique) {
    const rec = ensureUsageItem(state, id);
    decayItemInPlace(rec, { globalTau: tau, nowMs: safeNowMs, poolSize });
    rec.userSent = sanitizeFiniteNonNeg(rec.userSent) + 1;
    rec.fEcho = Math.min(2.0, rec.fEcho + 1.0);
  }
}

export function applyCooldownActionInState(state, stickerIds, action, { nowMs = Date.now(), poolSize = 60 } = {}) {
  const act = String(action || '').trim().toLowerCase();
  if (!isValidCooldownAction(act)) throw new Error(`Invalid cooldown_action: "${action}"`);
  const tau = sanitizeFiniteNonNeg(state.globalTau);
  const safeNowMs = sanitizeFiniteNonNeg(nowMs);
  const ids = Array.from(new Set((stickerIds || []).filter(Boolean)));
  for (const id of ids) {
    const rec = ensureUsageItem(state, id);
    if (act === 'ban_temp_7d') {
      decayItemInPlace(rec, { globalTau: tau, nowMs: safeNowMs, poolSize });
      rec.muteUntilMs = safeNowMs + TEMP_BAN_7D_MS;
      for (const sess of Object.values(state.sessions || {})) {
        if (!sess || typeof sess !== 'object') continue;
        if (Array.isArray(sess.activePalette) && sess.activePalette.includes(id)) {
          if (!Array.isArray(sess.pendingRevoke)) sess.pendingRevoke = [];
          if (!sess.pendingRevoke.includes(id)) sess.pendingRevoke.push(id);
        }
      }
    } else if (act === 'cooldown_now') {
      decayItemInPlace(rec, { globalTau: tau, nowMs: safeNowMs, poolSize });
      rec.fSent = 4.5;
      rec.lastSentTau = tau;
      rec.lastSentTs = safeNowMs;
      for (const sess of Object.values(state.sessions || {})) {
        if (!sess || typeof sess !== 'object') continue;
        if (Array.isArray(sess.activePalette) && sess.activePalette.includes(id)) {
          if (!Array.isArray(sess.pendingRevoke)) sess.pendingRevoke = [];
          if (!sess.pendingRevoke.includes(id)) sess.pendingRevoke.push(id);
        }
      }
    } else if (act === 'reset') {
      rec.fSent = 0;
      rec.fExp = 0;
      rec.fEcho = 0;
      rec.muteUntilMs = 0;
      rec.lastSentTau = -1;
      rec.lastSentTs = 0;
      rec.lastTau = tau;
      rec.lastTs = safeNowMs;
      for (const sess of Object.values(state.sessions || {})) {
        if (!sess || typeof sess !== 'object') continue;
        if (Array.isArray(sess.aiSentInConv)) sess.aiSentInConv = sess.aiSentInConv.filter((x) => x !== id);
        if (Array.isArray(sess.pendingRevoke)) sess.pendingRevoke = sess.pendingRevoke.filter((x) => x !== id);
      }
    }
  }
  return ids;
}

export function resetAllCooldownsInState(state, { nowMs = Date.now() } = {}) {
  const tau = Number(state.globalTau) || 0;
  for (const rec of Object.values(state.items || {})) {
    if (!rec || typeof rec !== 'object') continue;
    rec.fSent = 0;
    rec.fExp = 0;
    rec.fEcho = 0;
    rec.muteUntilMs = 0;
    rec.lastSentTau = -1;
    rec.lastSentTs = 0;
    rec.lastTau = tau;
    rec.lastTs = nowMs;
  }
  for (const sess of Object.values(state.sessions || {})) {
    if (!sess || typeof sess !== 'object') continue;
    sess.aiSentInConv = [];
    sess.pendingRevoke = [];
    sess.epochSendCount = 0;
  }
}

export function buildOtherActivePaletteSet(usageState, currentConvId, nowMs = Date.now()) {
  const set = new Set();
  const sessions = usageState?.sessions;
  if (!sessions || typeof sessions !== 'object') return set;
  for (const [id, sess] of Object.entries(sessions)) {
    if (id === (currentConvId || '_default') || id === currentConvId) continue;
    if (!sess || !Array.isArray(sess.activePalette)) continue;
    const ts = Number(sess.ts) || 0;
    if (ts <= 0 || nowMs - ts > OTHER_SESSION_ACTIVE_MS) continue;
    for (const sid of sess.activePalette) set.add(sid);
  }
  return set;
}

export function isHardCooling(item, { globalTau = 0, nowMs = Date.now(), poolSize = 0, maxCount = DEFAULT_MAX_PALETTE } = {}) {
  if (!item || poolSize <= maxCount) return false;
  const cHard = Math.min(6, Math.floor(poolSize / 30));
  if (cHard <= 0) return false;
  const lastSentTau = Number.isFinite(Number(item.lastSentTau)) ? Number(item.lastSentTau) : -1;
  const lastSentTs = Number.isFinite(Number(item.lastSentTs)) ? Number(item.lastSentTs) : 0;
  if (lastSentTau < 0 || lastSentTs <= 0) return false;
  const dTau = Math.max(0, globalTau - lastSentTau);
  const dHr = Math.max(0, (nowMs - lastSentTs) / 3600000);
  return dTau < cHard && dHr < HARD_COOLDOWN_HOURS;
}

export function computeStickerFatigue(
  stickerId,
  usageState,
  {
    poolSize = 60,
    maxCount = DEFAULT_MAX_PALETTE,
    cooldownLevel = 'balanced',
    convSentSet = null,
    nowMs = Date.now(),
    recentSet = null,
  } = {},
) {
  const prefScale = PREF_SCALE[normalizeCooldownLevel(cooldownLevel)] || 1.0;
  const globalTau = sanitizeFiniteNonNeg(usageState?.globalTau);
  const item = ownRec(usageState?.items, stickerId);
  const decayed = getDecayedItemFatigue(item, { globalTau, nowMs, poolSize });
  const inConvSent = convSentSet?.has(stickerId) ? 1 : 0;
  const muted = item && sanitizeFiniteNonNeg(item.muteUntilMs) > nowMs ? 1 : 0;
  const hard = isHardCooling(item, { globalTau, nowMs, poolSize, maxCount }) ? HARD_COOLDOWN_PENALTY : 0;
  const legacyRecent = !usageState && recentSet?.has(stickerId) ? 2.5 : 0;

  return (
    prefScale * (decayed.fSent + decayed.fExp) +
    1.2 * decayed.fEcho +
    4.0 * inConvSent +
    6.0 * muted +
    hard +
    legacyRecent
  );
}

export function summarizeStickerCooldown(stickerId, usageState, { poolSize = 60, cooldownLevel = 'balanced', nowMs = Date.now() } = {}) {
  const item = ownRec(usageState?.items, stickerId);
  if (!item) return { cooling: false, muted: false, muteUntilMs: 0, fatigue: 0 };
  const globalTau = sanitizeFiniteNonNeg(usageState?.globalTau);
  const muteUntilMs = sanitizeFiniteNonNeg(item.muteUntilMs);
  const muted = muteUntilMs > nowMs;
  const hard = isHardCooling(item, { globalTau, nowMs, poolSize, maxCount: DEFAULT_MAX_PALETTE });
  const decayed = getDecayedItemFatigue(item, { globalTau, nowMs, poolSize });
  const fatigue = computeStickerFatigue(stickerId, usageState, { poolSize, cooldownLevel, nowMs });
  const cooling = muted || hard || decayed.fSent >= 0.45;
  return {
    cooling,
    muted,
    muteUntilMs: muted ? muteUntilMs : 0,
    fatigue: Math.round(fatigue * 100) / 100,
  };
}

export function computeStickerUtility(
  sticker,
  usageState,
  {
    poolSize = 60,
    maxCount = DEFAULT_MAX_PALETTE,
    cooldownLevel = 'balanced',
    convSentSet = null,
    otherActiveSet = null,
    nowMs = Date.now(),
    recentSet = null,
  } = {},
) {
  const policy = normalizeAiPolicy(sticker.aiPolicy);
  let bPolicy = 0;
  if (policy === 'dampen') bPolicy = -1.50;
  else if (sticker.pinned) bPolicy = 1.60;
  else if (policy === 'boost') bPolicy = 0.90;

  const item = ownRec(usageState?.items, sticker.id);
  const uCount = Math.min(20, Math.max(0, Number(item?.userSent) || 0));
  const expTotal = Math.max(0, Number(item?.expTotal) || 0);
  const eAll = Math.max(0, Number(usageState?.totalExp) || 0);
  const wCold = Math.min(0.95, 0.30 * Math.sqrt(Math.log(2 + eAll) / (1 + expTotal)));

  // aiSent long-term affinity weight is strictly 0
  const affinity = bPolicy + (sticker.annotated ? 0.45 : 0) + 0.35 * Math.log(1 + uCount) + wCold;
  const motionBias = sticker.animated ? 0.15 : 0;
  const fatigue = computeStickerFatigue(sticker.id, usageState, {
    poolSize,
    maxCount,
    cooldownLevel,
    convSentSet,
    nowMs,
    recentSet,
  });
  const otherBias = otherActiveSet?.has(sticker.id) ? 0.30 : 0;

  return {
    utility: affinity + motionBias - fatigue - otherBias,
    affinity,
    fatigue,
  };
}

function gumbelKey(utility, rng) {
  const u = Math.min(1 - 1e-12, Math.max(1e-12, rng()));
  return utility / GUMBEL_TEMPERATURE - Math.log(-Math.log(u));
}

function shuffleInPlace(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.max(0, Math.min(i, Math.floor(rng() * (i + 1))));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function toIdSet(val) {
  if (val instanceof Set) return val;
  if (Array.isArray(val) && val.length > 0) return new Set(val);
  return new Set();
}

function isCoolingOrSentItem(item, sId, { convSentSet, globalTau, nowMs, poolSize, maxCount }) {
  if (convSentSet?.has(sId)) return true;
  if (!item) return false;
  if (sanitizeFiniteNonNeg(item.muteUntilMs) > nowMs) return true;
  if (isHardCooling(item, { globalTau, nowMs, poolSize, maxCount })) return true;
  return getDecayedItemFatigue(item, { globalTau, nowMs, poolSize }).fSent >= 3.5;
}

/**
 * 5-step Gumbel-Top-k stratified sampler with pinned anchors, category floor,
 * sqrt-damped allocation, static/animated balance guardrail, and Fisher-Yates shuffle.
 */
export function sampleCorePalette(
  stickers,
  maxCount = DEFAULT_MAX_PALETTE,
  {
    usageState = null,
    convId = '',
    prefs = null,
    recentIds = null,
    nowMs = Date.now(),
    rng = null,
    seed = null,
  } = {},
) {
  if (maxCount !== undefined && Number(maxCount) <= 0) return [];
  const eligible = (stickers || []).filter(isEligibleForAi);
  if (eligible.length === 0) return [];

  const n = eligible.length;
  const rawMax = maxCount === undefined ? DEFAULT_MAX_PALETTE : Number(maxCount);
  const flooredMax = Number.isFinite(rawMax) ? Math.floor(rawMax) : rawMax === Infinity ? n : DEFAULT_MAX_PALETTE;
  if (maxCount !== undefined && flooredMax <= 0) return [];
  const m = Math.max(1, Math.min(flooredMax, n));
  const rand = typeof rng === 'function' ? rng : seed !== null && seed !== undefined ? createMulberry32(seed) : Math.random;
  const cooldownLevel = normalizeCooldownLevel(prefs?.aiCooldownLevel);
  const sess = convId ? ownRec(usageState?.sessions, convId) : null;
  const convSentSet = sess?.aiSentInConv?.length ? new Set(sess.aiSentInConv) : null;
  const otherActiveSet = usageState ? buildOtherActivePaletteSet(usageState, convId, nowMs) : null;
  const recentSet =
    recentIds instanceof Set
      ? recentIds
      : Array.isArray(recentIds) && recentIds.length > 0
        ? new Set(recentIds)
        : null;

  const globalTau = sanitizeFiniteNonNeg(usageState?.globalTau);

  // Step 1: Compute log-utility U_i and Gumbel sort key K_i
  const scored = eligible.map((s) => {
    const { utility } = computeStickerUtility(s, usageState, {
      poolSize: n,
      maxCount: m,
      cooldownLevel,
      convSentSet,
      otherActiveSet,
      nowMs,
      recentSet,
    });
    const item = ownRec(usageState?.items, s.id);
    const isMuted = Boolean(item && sanitizeFiniteNonNeg(item.muteUntilMs) > nowMs);
    const justSent = isCoolingOrSentItem(item, s.id, { convSentSet, globalTau, nowMs, poolSize: n, maxCount: m });
    return {
      sticker: s,
      id: s.id,
      cat: s.category || '日常反应',
      animated: Boolean(s.animated),
      utility,
      key: gumbelKey(utility, rand),
      isMuted,
      justSent,
    };
  });

  const nonMutedCount = scored.reduce((acc, e) => acc + (e.isMuted ? 0 : 1), 0);
  const picked = [];
  const pickedIds = new Set();
  const pinnedAnchorIds = new Set();
  const catPickedCount = new Map();

  const addEntry = (entry, { isAnchor = false } = {}) => {
    if (!entry || pickedIds.has(entry.id) || picked.length >= m) return false;
    pickedIds.add(entry.id);
    if (isAnchor) pinnedAnchorIds.add(entry.id);
    picked.push(entry);
    catPickedCount.set(entry.cat, (catPickedCount.get(entry.cat) || 0) + 1);
    return true;
  };

  // Phase 1: Pinned anchor slots (up to min(3, floor(M/6), |P|), excluding recently sent/dampened)
  const pinnedPool = scored
    .filter((e) => e.sticker.pinned && normalizeAiPolicy(e.sticker.aiPolicy) !== 'dampen' && !e.justSent)
    .sort((a, b) => b.key - a.key);
  const kPin = Math.min(3, Math.floor(m / 6), pinnedPool.length);
  for (let i = 0; i < kPin; i++) {
    addEntry(pinnedPool[i], { isAnchor: true });
  }

  // Group all entries by category sorted by descending K_i
  const byCat = new Map();
  for (const e of scored) {
    let arr = byCat.get(e.cat);
    if (!arr) {
      arr = [];
      byCat.set(e.cat, arr);
    }
    arr.push(e);
  }
  const catCursor = new Map();
  for (const [cat, arr] of byCat) {
    arr.sort((a, b) => b.key - a.key);
    catCursor.set(cat, 0);
  }

  const nextUnpickedInCat = (cat, { skipMuted = false } = {}) => {
    const arr = byCat.get(cat);
    if (!arr) return null;
    if (skipMuted) {
      for (let idx = catCursor.get(cat) || 0; idx < arr.length; idx++) {
        if (!pickedIds.has(arr[idx].id) && !arr[idx].isMuted) return arr[idx];
      }
      return null;
    }
    let idx = catCursor.get(cat) || 0;
    while (idx < arr.length && pickedIds.has(arr[idx].id)) idx++;
    catCursor.set(cat, idx);
    return idx < arr.length ? arr[idx] : null;
  };

  // Phase 2: Category floor (prefer non-muted candidates; fall back to muted-only categories only when non-muted pool < m)
  const missingNonMutedCats = [];
  for (const cat of byCat.keys()) {
    if ((catPickedCount.get(cat) || 0) === 0) {
      const top = nextUnpickedInCat(cat, { skipMuted: true });
      if (top) missingNonMutedCats.push({ cat, top });
    }
  }
  missingNonMutedCats.sort((a, b) => b.top.key - a.top.key);
  for (const mc of missingNonMutedCats) {
    if (picked.length >= m) break;
    addEntry(mc.top);
  }
  if (picked.length < m && nonMutedCount < m) {
    const missingMutedCats = [];
    for (const cat of byCat.keys()) {
      if ((catPickedCount.get(cat) || 0) === 0) {
        const top = nextUnpickedInCat(cat, { skipMuted: false });
        if (top) missingMutedCats.push({ cat, top });
      }
    }
    missingMutedCats.sort((a, b) => b.top.key - a.top.key);
    for (const mc of missingMutedCats) {
      if (picked.length >= m) break;
      addEntry(mc.top);
    }
  }

  // Phase 3: Sqrt-damped quota allocation q_c = sqrt(n_c) / (1 + 1.2 * m_c)
  // Prefer non-muted entries while any unpicked non-muted candidates remain; softly fall back only if pool is exhausted
  for (const skipMuted of [true, false]) {
    while (picked.length < m) {
      let bestCat = null;
      let bestQ = -Infinity;
      let bestCand = null;
      for (const [cat, arr] of byCat) {
        const cand = nextUnpickedInCat(cat, { skipMuted });
        if (!cand) continue;
        const mc = catPickedCount.get(cat) || 0;
        const q = Math.sqrt(arr.length) / (1 + 1.2 * mc);
        if (q > bestQ + 1e-12 || (Math.abs(q - bestQ) <= 1e-12 && (!bestCand || cand.key > bestCand.key))) {
          bestQ = q;
          bestCat = cat;
          bestCand = cand;
        }
      }
      if (!bestCat || !bestCand) break;
      addEntry(bestCand);
    }
  }

  // Phase 4: Static / animated balance guardrail when both pools have >= 4 stickers
  const totalAnim = scored.reduce((acc, e) => acc + (e.animated ? 1 : 0), 0);
  const totalStatic = n - totalAnim;
  if (totalAnim >= 4 && totalStatic >= 4) {
    const rStatic = totalStatic / n;
    const rAnim = totalAnim / n;
    const minStatic = Math.min(totalStatic, Math.round(m * Math.min(0.45, 0.75 * rStatic)));
    const rawMinAnim = Math.max(4, Math.round(m * Math.min(0.35, 0.80 * rAnim)));
    const minAnim = Math.min(totalAnim, Math.max(0, Math.min(rawMinAnim, m - minStatic)));

    const swapToTarget = (wantAnimated, targetMin) => {
      let curCount = picked.reduce((acc, e) => acc + (e.animated === wantAnimated ? 1 : 0), 0);
      while (curCount < targetMin) {
        const candidates = scored.filter((e) => !pickedIds.has(e.id) && e.animated === wantAnimated);
        const replaceable = picked
          .map((e, idx) => ({ e, idx }))
          .filter(({ e }) => e.animated !== wantAnimated && !pinnedAnchorIds.has(e.id));
        if (candidates.length === 0 || replaceable.length === 0) break;

        let bestPair = null;
        let bestFresh = false;
        let bestKeepsCat = false;
        let bestSameCat = false;
        let bestDelta = Infinity;

        for (const r of replaceable) {
          const keepsCat = (catPickedCount.get(r.e.cat) || 0) > 1;
          for (const c of candidates) {
            const fresh = !c.justSent;
            const sameCat = r.e.cat === c.cat;
            const delta = r.e.key - c.key;
            const better =
              !bestPair ||
              (fresh !== bestFresh
                ? fresh
                : keepsCat !== bestKeepsCat
                  ? keepsCat
                  : sameCat !== bestSameCat
                    ? sameCat
                    : delta < bestDelta);
            if (better) {
              bestPair = { r, c };
              bestFresh = fresh;
              bestKeepsCat = keepsCat;
              bestSameCat = sameCat;
              bestDelta = delta;
            }
          }
        }
        if (!bestPair) break;
        const outCat = bestPair.r.e.cat;
        const inCat = bestPair.c.cat;
        catPickedCount.set(outCat, Math.max(0, (catPickedCount.get(outCat) || 0) - 1));
        catPickedCount.set(inCat, (catPickedCount.get(inCat) || 0) + 1);
        pickedIds.delete(bestPair.r.e.id);
        pickedIds.add(bestPair.c.id);
        picked[bestPair.r.idx] = bestPair.c;
        curCount++;
      }
    };

    swapToTarget(false, minStatic);
    swapToTarget(true, minAnim);
  }

  // Phase 5: Fisher-Yates slot shuffle to remove LLM primacy/recency bias
  shuffleInPlace(picked, rand);
  return picked.map((e) => e.sticker);
}

/**
 * Pick 1-2 fresh replacement stickers for MICRO_DELTA (zero overlap with excludeIds,
 * prefers same category as revoked stickers and animated+static diversity).
 */
export function selectDeltaReplacements(
  stickers,
  {
    revokedStickers = [],
    revokedHashes = null,
    excludeIds = new Set(),
    activePaletteIds = new Set(),
    usageState = null,
    convId = '',
    prefs = null,
    nowMs = Date.now(),
    rng = null,
    maxCount = 2,
  } = {},
) {
  const cap = Math.floor(Number(maxCount));
  if (!Number.isFinite(cap) || cap <= 0) return [];
  const eligible = (stickers || []).filter(isEligibleForAi);
  if (eligible.length === 0) return [];

  const n = eligible.length;
  const rand = typeof rng === 'function' ? rng : Math.random;
  const cooldownLevel = normalizeCooldownLevel(prefs?.aiCooldownLevel);
  const sess = convId ? ownRec(usageState?.sessions, convId) : null;
  const convSentSet = sess?.aiSentInConv?.length ? new Set(sess.aiSentInConv) : null;
  const otherActiveSet = usageState ? buildOtherActivePaletteSet(usageState, convId, nowMs) : null;
  const globalTau = sanitizeFiniteNonNeg(usageState?.globalTau);

  const excludeSet = toIdSet(excludeIds);
  const activeSet = toIdSet(activePaletteIds);
  const revokedHashSet = new Set();
  if (revokedHashes instanceof Set || Array.isArray(revokedHashes)) {
    for (const h of revokedHashes) {
      if (h) revokedHashSet.add(String(h).toLowerCase());
    }
  }
  for (const rs of revokedStickers || []) {
    if (rs?.hash) revokedHashSet.add(String(rs.hash).toLowerCase());
  }

  const targetCats = new Set((revokedStickers || []).map((s) => s?.category || '日常反应').filter(Boolean));
  const revokedHasAnimated = (revokedStickers || []).some((s) => s?.animated);
  const revokedHasStatic = (revokedStickers || []).some((s) => !s?.animated);

  const buildFreshPool = (allowInActivePalette) =>
    eligible
      .filter((s) => {
        if (excludeSet.has(s.id)) return false;
        const hashLow = String(s.hash || '').toLowerCase();
        if (hashLow && revokedHashSet.has(hashLow)) return false;
        if (!allowInActivePalette && activeSet.has(s.id)) return false;
        const item = ownRec(usageState?.items, s.id);
        if (isCoolingOrSentItem(item, s.id, { convSentSet, globalTau, nowMs, poolSize: n, maxCount: DEFAULT_MAX_PALETTE })) {
          return false;
        }
        return true;
      })
      .map((s) => {
        const { utility } = computeStickerUtility(s, usageState, {
          poolSize: n,
          maxCount: DEFAULT_MAX_PALETTE,
          cooldownLevel,
          convSentSet,
          otherActiveSet,
          nowMs,
        });
        const sameCat = targetCats.has(s.category || '日常反应');
        return {
          sticker: s,
          sameCat,
          animated: Boolean(s.animated),
          key: gumbelKey(utility, rand),
        };
      })
      .sort((a, b) => (a.sameCat !== b.sameCat ? (a.sameCat ? -1 : 1) : b.key - a.key));

  const pool = buildFreshPool(false);
  if (pool.length < cap) {
    const fallback = buildFreshPool(true);
    const seen = new Set(pool.map((p) => p.sticker.id));
    for (const item of fallback) {
      if (!seen.has(item.sticker.id)) {
        pool.push(item);
        seen.add(item.sticker.id);
      }
    }
  }
  if (pool.length === 0) return [];

  if (cap === 1) {
    // When swapping 1 sticker, prefer opposite motion type in same category (or pool if sameCat is empty)
    const sameCatCount = pool.reduce((acc, p) => acc + (p.sameCat ? 1 : 0), 0);
    const wantStatic = revokedHasAnimated && !revokedHasStatic;
    if (wantStatic) {
      const staticMatch =
        pool.find((p) => p.sameCat && !p.animated) || (sameCatCount === 0 ? pool.find((p) => !p.animated) : null);
      if (staticMatch) return [staticMatch.sticker];
    } else if (!revokedHasAnimated && revokedHasStatic) {
      const animMatch =
        pool.find((p) => p.sameCat && p.animated) || (sameCatCount === 0 ? pool.find((p) => p.animated) : null);
      if (animMatch) return [animMatch.sticker];
    }
    return [pool[0].sticker];
  }

  // Prefer 1 GIF + 1 static from matching category first, then top up to maxCount
  const sameCatPool = pool.filter((p) => p.sameCat);
  const src = sameCatPool.length >= 2 ? sameCatPool : pool;
  const bestGif = src.find((p) => p.animated) || pool.find((p) => p.animated);
  const bestStatic = src.find((p) => !p.animated) || pool.find((p) => !p.animated);
  const picked = [];
  const pickedIds = new Set();
  if (bestGif && bestStatic) {
    picked.push(bestGif.sticker, bestStatic.sticker);
    pickedIds.add(bestGif.sticker.id);
    pickedIds.add(bestStatic.sticker.id);
  }
  for (const p of pool) {
    if (picked.length >= cap) break;
    if (!pickedIds.has(p.sticker.id)) {
      picked.push(p.sticker);
      pickedIds.add(p.sticker.id);
    }
  }
  return picked.slice(0, cap);
}

/**
 * Lock-protected atomic read-modify-write for usage-state.json.
 * - Errors thrown inside mutatorFn are never swallowed or retried.
 * - When failOpen is true, lock contention / pre-mutator lock failure degrades to in-memory execution.
 * - When failOpen is false, lock/write failures throw instead of faking success.
 */
export function updateUsageState(
  dataDir,
  mutatorFn,
  { timeoutMs = USAGE_LOCK_TIMEOUT_MS, failOpen = true, writeRetries = 3, writeRetryBaseMs = 15 } = {},
) {
  const fp = usageFilePath(dataDir);
  const lp = usageLockPath(dataDir);
  let enteredMutator = false;
  let mutatorDone = false;
  let capturedState = null;
  let capturedResult;
  try {
    return withFileLockSync(
      lp,
      () => {
        const state = readUsageState(dataDir, { throwOnIoError: true });
        capturedState = state;
        enteredMutator = true;
        const result = mutatorFn(state);
        capturedResult = result;
        mutatorDone = true;
        pruneSessionsLru(state.sessions, MAX_SESSIONS_LRU);
        atomicWriteFileSync(fp, JSON.stringify(state), {
          maxRetries: writeRetries,
          retryBaseMs: writeRetryBaseMs,
        });
        return { saved: true, state, result };
      },
      { timeoutMs, retryMs: 15 },
    );
  } catch (err) {
    if (enteredMutator && !mutatorDone) throw err;
    if (!failOpen) throw err;
    if (mutatorDone) {
      return { saved: false, state: capturedState, result: capturedResult };
    }
    const fallbackState = readUsageState(dataDir);
    const result = mutatorFn(fallbackState);
    return { saved: false, state: fallbackState, result };
  }
}

export function pruneUsageOrphans(dataDir, validIds, { timeoutMs = 400, resetOnCorrupt = false } = {}) {
  const fp = usageFilePath(dataDir);
  const skipOrphanPrune = validIds === null;
  const validSet = skipOrphanPrune ? null : validIds instanceof Set ? validIds : new Set(validIds || []);
  const lp = usageLockPath(dataDir);
  try {
    return withFileLockSync(
      lp,
      () => {
        const info = inspectUsageStateFile(dataDir);
        if (!info.exists) {
          return { pruned: 0, sessionPruned: 0, resetCorrupted: false };
        }
        if (info.ioError) {
          return { pruned: 0, sessionPruned: 0, resetCorrupted: false, skippedIoError: true };
        }
        if (info.corrupted) {
          if (!resetOnCorrupt) {
            return { pruned: 0, sessionPruned: 0, resetCorrupted: false, skippedCorrupted: true };
          }
          atomicWriteFileSync(fp, JSON.stringify(createEmptyUsageState()));
          return { pruned: 0, sessionPruned: 0, resetCorrupted: true };
        }
        if (skipOrphanPrune) {
          return { pruned: 0, sessionPruned: 0, resetCorrupted: false };
        }
        const st = info.state;
        let pruned = 0;
        for (const id of Object.keys(st.items || {})) {
          if (!validSet.has(id)) {
            delete st.items[id];
            pruned++;
          }
        }
        let sessionDirty = false;
        let sessionPruned = 0;
        for (const sess of Object.values(st.sessions || {})) {
          if (!sess || typeof sess !== 'object') continue;
          for (const field of ['activePalette', 'aiSentInConv', 'pendingRevoke']) {
            if (Array.isArray(sess[field])) {
              const next = sess[field].filter((id) => validSet.has(id));
              if (next.length !== sess[field].length) {
                sessionPruned += sess[field].length - next.length;
                sess[field] = next;
                if (field === 'activePalette') sess.catalogRev = '__INVALIDATED__';
                sessionDirty = true;
              }
            }
          }
        }
        if (pruned > 0 || sessionDirty) {
          pruneSessionsLru(st.sessions, MAX_SESSIONS_LRU);
          atomicWriteFileSync(fp, JSON.stringify(st));
        }
        return { pruned, sessionPruned, resetCorrupted: false };
      },
      { timeoutMs, retryMs: 15 },
    );
  } catch {
    return { pruned: 0, sessionPruned: 0, resetCorrupted: false };
  }
}
