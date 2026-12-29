import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { patchAsarFiles, readAsarFile } from './asar.mjs';
import {
  MAIN_BEGIN,
  MAIN_END,
  PRELOAD_BEGIN,
  PRELOAD_END,
  findAntigravityAsar,
  probeAsarCompatibility,
} from './probe.mjs';
import { buildMainBridgeSnippet } from './bridge.mjs';
import { buildPreloadOverlaySnippet } from './overlay.mjs';
import { atomicWriteFileSync, resolveDataDir, withFileLockSync } from '../core/store.mjs';

function stripBlock(sourceStr, beginMarker, endMarker) {
  const bTrim = beginMarker.trim();
  const eTrim = endMarker.trim();
  if (!sourceStr.includes(bTrim)) return sourceStr;
  const startIdx = sourceStr.indexOf(bTrim);
  const endIdx = sourceStr.indexOf(eTrim, startIdx);
  if (endIdx === -1) throw new Error('Incomplete AGY Stickers desktop marker block detected; aborting safely');
  const cutStart = startIdx > 0 && sourceStr[startIdx - 1] === '\n' ? startIdx - 1 : startIdx;
  const endPos = endIdx + eTrim.length;
  const cutEnd = endPos < sourceStr.length && sourceStr[endPos] === '\n' ? endPos + 1 : endPos;
  return sourceStr.slice(0, cutStart) + sourceStr.slice(cutEnd);
}

export function transformAsarBuffer(archiveBuf, action, { dataDir } = {}) {
  const probe = probeAsarCompatibility(archiveBuf);
  if (action === 'install' && !probe.compatible) throw new Error(`Incompatible client: ${probe.reason}`);

  const cleanMain = stripBlock(readAsarFile(archiveBuf, probe.mainEntry).toString('utf8'), MAIN_BEGIN, MAIN_END);
  const cleanPreload = stripBlock(readAsarFile(archiveBuf, probe.preloadEntry).toString('utf8'), PRELOAD_BEGIN, PRELOAD_END);

  return patchAsarFiles(archiveBuf, {
    [probe.mainEntry]: Buffer.from(action === 'install' ? cleanMain + buildMainBridgeSnippet({ dataDir }) : cleanMain, 'utf8'),
    [probe.preloadEntry]: Buffer.from(action === 'install' ? cleanPreload + buildPreloadOverlaySnippet() : cleanPreload, 'utf8'),
  });
}

const stateFilePath = (dataDir) => path.join(resolveDataDir(dataDir), 'desktop-state.json');

function readDesktopState(dataDir) {
  const fp = stateFilePath(dataDir);
  if (!fs.existsSync(fp)) return null;
  try { return JSON.parse(fs.readFileSync(fp, 'utf8')); } catch { return null; }
}

function writeDesktopState(dataDir, stateObj) {
  const fp = stateFilePath(dataDir);
  if (!stateObj) {
    try { fs.unlinkSync(fp); } catch {}
    return;
  }
  atomicWriteFileSync(fp, JSON.stringify(stateObj, null, 2));
}

const syncDesktopState = (action, resolvedDataDir, asarPath) =>
  writeDesktopState(resolvedDataDir, action === 'install' ? { enabled: true, target: asarPath, updatedAt: new Date().toISOString() } : null);

export function isAntigravityRunning() {
  if (process.platform !== 'win32') return false;
  try {
    return execFileSync('tasklist', ['/FI', 'IMAGENAME eq Antigravity.exe', '/NH'], { encoding: 'utf8', windowsHide: true })
      .toLowerCase()
      .includes('antigravity.exe');
  } catch {
    return false;
  }
}

const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

export function resolveSavedTarget(savedState) {
  const saved = typeof savedState?.target === 'string' ? savedState.target : '';
  if (!saved.trim()) return undefined;
  try {
    if (path.basename(saved).toLowerCase() !== 'app.asar') return undefined;
    if (!fs.existsSync(saved) || !fs.statSync(saved).isFile()) return undefined;
    const probe = probeAsarCompatibility(fs.readFileSync(saved));
    return probe.compatible ? saved : undefined;
  } catch {
    return undefined;
  }
}

function decodeCommandOutput(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (Buffer.isBuffer(val)) {
    const utf8 = val.toString('utf8');
    if (!utf8.includes('\uFFFD')) return utf8;
    try {
      return `${utf8}\n${new TextDecoder('gbk').decode(val)}`;
    } catch {
      return utf8;
    }
  }
  return String(val);
}

export function parseTaskkillFailure({ status = 0, stdout = '', stderr = '', code = '' } = {}) {
  const codeHint = code === 'EPERM' || code === 'EACCES' ? 'Access is denied' : '';
  const combined = [stdout, stderr, codeHint].map((s) => String(s || '').trim()).filter(Boolean).join('\n');
  const accessDenied = /access is denied|access denied|拒绝访问/i.test(combined);
  const notFound =
    !accessDenied &&
    (/not found|no running instance|没有找到进程|找不到进程|未找到/i.test(combined) || status === 128);
  return {
    accessDenied,
    notFound,
    output: combined,
  };
}

export function formatStopAntigravityError(killInfo) {
  if (killInfo?.accessDenied) {
    return (
      'Could not close Antigravity.exe because access was denied (Antigravity is running with Administrator privileges). ' +
      'Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.'
    );
  }
  return (
    'Could not close Antigravity.exe automatically (it may be running elevated). ' +
    'Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.'
  );
}

export function stopAntigravityWindows({
  execFn = execFileSync,
  isRunningFn = isAntigravityRunning,
  sleepFn = sleepSync,
  platform = process.platform,
} = {}) {
  if (platform !== 'win32') return { accessDenied: false, notFound: true, output: '' };
  let killInfo = { accessDenied: false, notFound: false, output: '' };
  try {
    const out = execFn('taskkill', ['/f', '/t', '/im', 'Antigravity.exe'], {
      stdio: 'pipe',
      windowsHide: true,
    });
    killInfo.output = decodeCommandOutput(out).trim();
  } catch (err) {
    const stdout = decodeCommandOutput(err?.stdout);
    const stderr = decodeCommandOutput(err?.stderr);
    const fallbackErr = !stdout && !stderr ? String(err?.message || '') : '';
    killInfo = parseTaskkillFailure({
      status: err?.status ?? 1,
      stdout,
      stderr: stderr || fallbackErr,
      code: err?.code || '',
    });
    if (killInfo.notFound) return killInfo;
  }
  for (let i = 0; i < 30 && isRunningFn(); i++) sleepFn(250);
  sleepFn(450);
  return killInfo;
}

function relaunchAntigravityWindows(asarPath) {
  if (process.platform !== 'win32') return;
  const appData = process.env.APPDATA || '';
  const localApp = process.env.LOCALAPPDATA || '';
  // Prefer Start Menu .lnk first to preserve custom theme/debugger flags (e.g. Obsidian Prism)
  const candidates = [
    path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity', 'Antigravity.lnk'),
    path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity.lnk'),
    ...(asarPath ? [path.resolve(path.dirname(asarPath), '..', 'Antigravity.exe')] : []),
    path.join(localApp, 'Programs', 'Antigravity', 'Antigravity.exe'),
  ];
  for (const cand of candidates) {
    if (fs.existsSync(cand)) {
      // Delegate through explorer.exe so Antigravity launches at Medium Integrity (prevents Windows UIPI drag-drop lock)
      spawn('explorer.exe', [cand], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
      return;
    }
  }
}

const lockPathForTarget = (target) =>
  path.join(os.tmpdir(), `agy-stickers-asar-${crypto.createHash('sha256').update(target.toLowerCase()).digest('hex').slice(0, 16)}.lock`);

export function hasMacAsarIntegrityFuse(asarPath) {
  try {
    const plistPath = path.resolve(path.dirname(asarPath), '..', 'Info.plist');
    return fs.existsSync(plistPath) && fs.readFileSync(plistPath, 'utf8').includes('ElectronAsarIntegrity');
  } catch {
    return false;
  }
}

export function applyDesktopAction(action, { target, dataDir, restart = false } = {}) {
  const resolvedDataDir = resolveDataDir(dataDir);
  const savedState = readDesktopState(resolvedDataDir);
  const asarPath = findAntigravityAsar(target || (action === 'uninstall' ? resolveSavedTarget(savedState) : undefined));

  if (action === 'install' && process.platform === 'darwin' && hasMacAsarIntegrityFuse(asarPath)) {
    throw new Error(
      'macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.',
    );
  }

  // Pre-check in memory BEFORE closing Antigravity so an already-current patch never kills the client!
  const previewBefore = fs.readFileSync(asarPath);
  const previewAfter = transformAsarBuffer(previewBefore, action, { dataDir: resolvedDataDir });
  if (previewBefore.equals(previewAfter)) {
    syncDesktopState(action, resolvedDataDir, asarPath);
    return { changed: false, target: asarPath };
  }

  if (restart && process.platform === 'win32') {
    const killInfo = stopAntigravityWindows();
    if (isAntigravityRunning()) {
      throw new Error(formatStopAntigravityError(killInfo));
    }
    // Wait up to 10s for Windows file locks on app.asar to release after exit
    for (let i = 0; i < 40; i++) {
      try {
        fs.closeSync(fs.openSync(asarPath, 'r+'));
        break;
      } catch (err) {
        if (err && (err.code === 'EBUSY' || err.code === 'EPERM' || err.code === 'EACCES')) sleepSync(250);
        else break;
      }
    }
  }

  const result = withFileLockSync(lockPathForTarget(asarPath), () => {
    const before = fs.readFileSync(asarPath);
    const after = transformAsarBuffer(before, action, { dataDir: resolvedDataDir });
    if (before.equals(after)) {
      syncDesktopState(action, resolvedDataDir, asarPath);
      return { changed: false, target: asarPath };
    }
    if (!transformAsarBuffer(after, action, { dataDir: resolvedDataDir }).equals(after)) {
      throw new Error('Patch idempotency check failed; aborted write');
    }
    try {
      atomicWriteFileSync(asarPath, after);
    } catch (err) {
      if (err && (err.code === 'EPERM' || err.code === 'EACCES' || err.code === 'EBUSY')) {
        throw new Error(
          `Permission denied or file locked while writing ${asarPath} (${err.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`,
        );
      }
      throw err;
    }
    syncDesktopState(action, resolvedDataDir, asarPath);
    return { changed: true, target: asarPath, beforeBytes: before.length, afterBytes: after.length };
  });

  if (restart && process.platform === 'win32') relaunchAntigravityWindows(asarPath);
  return result;
}

export function statusDesktop({ target, dataDir } = {}) {
  const state = readDesktopState(dataDir);
  let asarPath;
  try {
    asarPath = findAntigravityAsar(target || resolveSavedTarget(state));
  } catch (err) {
    return { found: false, error: err.message, enabledInState: Boolean(state?.enabled) };
  }
  try {
    return { found: true, target: asarPath, enabledInState: Boolean(state?.enabled), ...probeAsarCompatibility(fs.readFileSync(asarPath)) };
  } catch (err) {
    return { found: true, target: asarPath, enabledInState: Boolean(state?.enabled), compatible: false, reason: err?.message || String(err) };
  }
}

const WATCH_DEFAULT_TIMEOUT_MS = 6 * 3600 * 1000;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === 'EPERM';
  }
}

function writeAllSync(fd, str) {
  const buf = Buffer.from(str, 'utf8');
  let offset = 0;
  while (offset < buf.length) {
    const n = fs.writeSync(fd, buf, offset, buf.length - offset);
    if (!n || n <= 0) {
      const err = new Error('Short write on watch lock file');
      err.code = 'ESHORTWRITE';
      throw err;
    }
    offset += n;
  }
}

function isWatchLockStale(watchLock, maxLockAgeMs) {
  let st;
  try {
    st = fs.statSync(watchLock);
  } catch {
    return { stale: false };
  }
  let raw = '';
  try {
    raw = fs.readFileSync(watchLock, 'utf8');
  } catch {
    return { stale: false };
  }
  const now = Date.now();
  const lines = raw.split(/\r?\n/);
  const pidStr = lines[0] || '';
  const tsStr = lines[1] || '';
  const ownerPid = /^\d+$/.test(pidStr) ? Number.parseInt(pidStr, 10) : 0;
  const lockTs = /^\d+$/.test(tsStr) ? Number.parseInt(tsStr, 10) : 0;
  const complete = ownerPid > 0 && lines.length >= 3 && Boolean(lines[2]);
  const mtimeAge = now - st.mtimeMs;
  const recordAge = lockTs > 0 ? Math.max(mtimeAge, now - lockTs) : mtimeAge;

  let stale = false;
  if (ownerPid > 0 && !isPidAlive(ownerPid) && (complete || mtimeAge > 250 || mtimeAge < -1000)) {
    stale = true;
  } else if (ownerPid <= 0 && (mtimeAge > 15000 || mtimeAge < -15000)) {
    stale = true;
  } else if (recordAge > maxLockAgeMs || mtimeAge < -60000) {
    stale = true;
  }
  return { stale, ino: st.ino, raw };
}

function tryCleanupStaleWatchLock(watchLock, maxLockAgeMs) {
  const snap = isWatchLockStale(watchLock, maxLockAgeMs);
  if (!snap.stale) return false;
  const gcPath = `${watchLock}.gc`;
  const gcToken = `${process.pid}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  let gcFd = null;
  try {
    gcFd = fs.openSync(gcPath, 'wx');
    try {
      writeAllSync(gcFd, `${process.pid}\n${Date.now()}\n${gcToken}\n`);
    } catch {
      try { fs.closeSync(gcFd); } catch {}
      gcFd = null;
      try { fs.unlinkSync(gcPath); } catch {}
      return false;
    }
    const reSnap = isWatchLockStale(watchLock, maxLockAgeMs);
    if (reSnap.stale && reSnap.ino === snap.ino && reSnap.raw === snap.raw) {
      const verifySt = fs.statSync(watchLock);
      const verifyRaw = fs.readFileSync(watchLock, 'utf8');
      if (verifySt.ino === snap.ino && verifyRaw === snap.raw) {
        fs.unlinkSync(watchLock);
        return true;
      }
    }
    return false;
  } catch (err) {
    if (err?.code === 'EEXIST') {
      try {
        const gcStat = fs.statSync(gcPath);
        const gcAge = Date.now() - gcStat.mtimeMs;
        let gcRaw = '';
        let readOk = false;
        try {
          gcRaw = fs.readFileSync(gcPath, 'utf8');
          readOk = true;
        } catch {}
        if (readOk) {
          const first = (gcRaw.split(/\r?\n/)[0] || '').trim();
          const gcPid = /^\d+$/.test(first) ? Number.parseInt(first, 10) : 0;
          if ((!isPidAlive(gcPid) && gcAge > 5000) || gcAge > 30000 || gcAge < -5000) {
            const reStat = fs.statSync(gcPath);
            const reRaw = fs.readFileSync(gcPath, 'utf8');
            if (reStat.ino === gcStat.ino && reRaw === gcRaw) fs.unlinkSync(gcPath);
          }
        } else if (gcAge > 30000 || gcAge < -5000) {
          fs.unlinkSync(gcPath);
        }
      } catch {}
    }
    return false;
  } finally {
    if (gcFd !== null) {
      try { fs.closeSync(gcFd); } catch {}
      gcFd = null;
      try {
        if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
      } catch {}
    }
  }
}

export function watchUntilUnlocked({
  target,
  dataDir,
  intervalMs = 2500,
  timeoutMs = WATCH_DEFAULT_TIMEOUT_MS,
  maxLockAgeMs = Math.max(WATCH_DEFAULT_TIMEOUT_MS + 60_000, Number(timeoutMs) || 0),
} = {}) {
  const state = readDesktopState(dataDir);
  const asarPath = findAntigravityAsar(target || resolveSavedTarget(state));
  const watchLock = lockPathForTarget(asarPath + ':watch');
  fs.mkdirSync(path.dirname(watchLock), { recursive: true });
  const token = `${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  let fd = null;
  for (let attempt = 0; attempt < 3 && fd === null; attempt++) {
    let openedFd = null;
    try {
      openedFd = fs.openSync(watchLock, 'wx');
      try {
        writeAllSync(openedFd, `${process.pid}\n${Date.now()}\n${token}\n`);
      } catch (writeErr) {
        try { fs.closeSync(openedFd); } catch {}
        try { fs.unlinkSync(watchLock); } catch {}
        throw writeErr;
      }
      fd = openedFd;
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      if (tryCleanupStaleWatchLock(watchLock, maxLockAgeMs)) continue;
      if (attempt === 0) {
        sleepSync(30);
        if (tryCleanupStaleWatchLock(watchLock, maxLockAgeMs)) continue;
      }
      return 'already_watching';
    }
  }
  if (fd === null) return 'already_watching';
  const deadline = Date.now() + timeoutMs;
  try {
    while (Date.now() < deadline) {
      const curState = readDesktopState(dataDir);
      if (!curState || curState.enabled !== true) return 'disabled';
      if (!fs.existsSync(asarPath)) return 'missing';
      const probe = probeAsarCompatibility(fs.readFileSync(asarPath));
      if (!probe.compatible) return 'incompatible';
      if (probe.installed) return 'ok';
      if (isAntigravityRunning()) {
        sleepSync(intervalMs);
        continue;
      }
      try {
        applyDesktopAction('install', { target: asarPath, dataDir });
        return 'repatched';
      } catch {
        sleepSync(intervalMs);
      }
    }
    return 'timeout';
  } finally {
    try { fs.closeSync(fd); } catch {}
    try {
      if (fs.readFileSync(watchLock, 'utf8').includes(token)) {
        fs.unlinkSync(watchLock);
      }
    } catch {}
  }
}
