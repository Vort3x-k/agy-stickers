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

function stopAntigravityWindows() {
  if (process.platform !== 'win32') return;
  try { execFileSync('taskkill', ['/f', '/im', 'Antigravity.exe'], { stdio: 'ignore', windowsHide: true }); } catch {}
  for (let i = 0; i < 30 && isAntigravityRunning(); i++) sleepSync(250);
  sleepSync(450);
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
  const asarPath = findAntigravityAsar(target || (action === 'uninstall' ? savedState?.target : undefined));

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
    stopAntigravityWindows();
    if (isAntigravityRunning()) {
      throw new Error(
        'Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.',
      );
    }
    // Wait up to 5s for Windows file locks on app.asar to release after exit
    for (let i = 0; i < 20; i++) {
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
    asarPath = findAntigravityAsar(target || state?.target);
  } catch (err) {
    return { found: false, error: err.message, enabledInState: Boolean(state?.enabled) };
  }
  return { found: true, target: asarPath, enabledInState: Boolean(state?.enabled), ...probeAsarCompatibility(fs.readFileSync(asarPath)) };
}

export function autoSyncOnStart({ dataDir, cliEntryPath } = {}) {
  const state = readDesktopState(dataDir);
  if (!state || state.enabled !== true || !state.target || !fs.existsSync(state.target)) return 'disabled';
  const probe = probeAsarCompatibility(fs.readFileSync(state.target));
  if (!probe.compatible) return 'incompatible';
  if (probe.installed) return 'ok';

  if (isAntigravityRunning()) {
    if (cliEntryPath && fs.existsSync(cliEntryPath)) {
      spawn(process.execPath, [cliEntryPath, 'desktop', 'watch', '--target', state.target], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      }).unref();
    }
    process.stderr.write('[agy-stickers] Client update detected; will re-apply desktop enhancement once Antigravity exits.\n');
    return 'watching';
  }

  try {
    applyDesktopAction('install', { target: state.target, dataDir });
    process.stderr.write('[agy-stickers] Client update detected; re-applied desktop enhancement (active on next launch).\n');
    return 'repatched';
  } catch {
    return 'locked';
  }
}

export function watchUntilUnlocked({ target, dataDir, intervalMs = 2500, timeoutMs = 6 * 3600 * 1000 } = {}) {
  const state = readDesktopState(dataDir);
  const asarPath = findAntigravityAsar(target || state?.target);
  const watchLock = lockPathForTarget(asarPath + ':watch');
  let fd;
  try { fd = fs.openSync(watchLock, 'wx'); } catch { return 'already_watching'; }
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
    try { fs.unlinkSync(watchLock); } catch {}
  }
}
