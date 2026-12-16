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
  if (endIdx === -1) {
    throw new Error('检测到不完整的 AGY Stickers 桌面标记块，已安全中止');
  }
  let cutStart = startIdx;
  if (cutStart > 0 && sourceStr[cutStart - 1] === '\n') cutStart--;
  let cutEnd = endIdx + eTrim.length;
  if (cutEnd < sourceStr.length && sourceStr[cutEnd] === '\n') cutEnd++;
  return sourceStr.slice(0, cutStart) + sourceStr.slice(cutEnd);
}

export function transformAsarBuffer(archiveBuf, action, { dataDir } = {}) {
  const probe = probeAsarCompatibility(archiveBuf);
  if (action === 'install' && !probe.compatible) {
    throw new Error(`客户端不兼容：${probe.reason}`);
  }

  const origMain = readAsarFile(archiveBuf, probe.mainEntry).toString('utf8');
  const origPreload = readAsarFile(archiveBuf, probe.preloadEntry).toString('utf8');

  const cleanMain = stripBlock(origMain, MAIN_BEGIN, MAIN_END);
  const cleanPreload = stripBlock(origPreload, PRELOAD_BEGIN, PRELOAD_END);

  const nextMain =
    action === 'install' ? cleanMain + buildMainBridgeSnippet({ dataDir }) : cleanMain;
  const nextPreload =
    action === 'install' ? cleanPreload + buildPreloadOverlaySnippet() : cleanPreload;

  return patchAsarFiles(archiveBuf, {
    [probe.mainEntry]: Buffer.from(nextMain, 'utf8'),
    [probe.preloadEntry]: Buffer.from(nextPreload, 'utf8'),
  });
}

function stateFilePath(dataDir) {
  return path.join(resolveDataDir(dataDir), 'desktop-state.json');
}

function readDesktopState(dataDir) {
  const fp = stateFilePath(dataDir);
  if (!fs.existsSync(fp)) return null;
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch {
    return null;
  }
}

function writeDesktopState(dataDir, stateObj) {
  const fp = stateFilePath(dataDir);
  if (!stateObj) {
    try {
      fs.unlinkSync(fp);
    } catch {}
    return;
  }
  atomicWriteFileSync(fp, JSON.stringify(stateObj, null, 2));
}

export function isAntigravityRunning() {
  if (process.platform !== 'win32') return false;
  try {
    const out = execFileSync('tasklist', ['/FI', 'IMAGENAME eq Antigravity.exe', '/NH'], {
      encoding: 'utf8',
      windowsHide: true,
    });
    return out.toLowerCase().includes('antigravity.exe');
  } catch {
    return false;
  }
}

function sleepSync(ms) {
  const sab = new SharedArrayBuffer(4);
  Atomics.wait(new Int32Array(sab), 0, 0, ms);
}

function stopAntigravityWindows() {
  if (process.platform !== 'win32') return;
  try {
    execFileSync('taskkill', ['/f', '/im', 'Antigravity.exe'], {
      stdio: 'ignore',
      windowsHide: true,
    });
  } catch {}
  for (let i = 0; i < 30; i++) {
    if (!isAntigravityRunning()) break;
    sleepSync(250);
  }
  sleepSync(450);
}

function relaunchAntigravityWindows() {
  if (process.platform !== 'win32') return;
  const appData = process.env.APPDATA || '';
  const localApp = process.env.LOCALAPPDATA || '';
  const candidates = [
    path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity', 'Antigravity.lnk'),
    path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity.lnk'),
    path.join(localApp, 'Programs', 'Antigravity', 'Antigravity.exe'),
  ];
  for (const cand of candidates) {
    if (fs.existsSync(cand)) {
      spawn('cmd.exe', ['/c', 'start', '', cand], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      }).unref();
      return;
    }
  }
}

function lockPathForTarget(target) {
  const key = crypto.createHash('sha256').update(target.toLowerCase()).digest('hex').slice(0, 16);
  return path.join(os.tmpdir(), `agy-stickers-asar-${key}.lock`);
}

export function hasMacAsarIntegrityFuse(asarPath) {
  try {
    const plistPath = path.resolve(path.dirname(asarPath), '..', 'Info.plist');
    if (!fs.existsSync(plistPath)) return false;
    const raw = fs.readFileSync(plistPath, 'utf8');
    return raw.includes('ElectronAsarIntegrity');
  } catch {
    return false;
  }
}

export function applyDesktopAction(action, { target, dataDir, restart = false } = {}) {
  const resolvedDataDir = resolveDataDir(dataDir);
  const asarPath = findAntigravityAsar(target);

  if (action === 'install' && process.platform === 'darwin' && hasMacAsarIntegrityFuse(asarPath)) {
    throw new Error(
      '检测到当前 macOS Antigravity 启用了 ElectronAsarIntegrity 签名强校验，为避免客户端无法启动已安全中止修改。请直接使用零侵入的官方核心插件（Studio + 静默 Hook + 免 Key 识图）即可。',
    );
  }

  if (restart && process.platform === 'win32') {
    stopAntigravityWindows();
  }

  const result = withFileLockSync(lockPathForTarget(asarPath), () => {
    const before = fs.readFileSync(asarPath);
    const after = transformAsarBuffer(before, action, { dataDir: resolvedDataDir });
    if (before.equals(after)) {
      if (action === 'install') {
        writeDesktopState(resolvedDataDir, {
          enabled: true,
          target: asarPath,
          updatedAt: new Date().toISOString(),
        });
      } else {
        writeDesktopState(resolvedDataDir, null);
      }
      return { changed: false, target: asarPath };
    }

    // Verify idempotency in memory before writing a single byte to disk
    const twice = transformAsarBuffer(after, action, { dataDir: resolvedDataDir });
    if (!twice.equals(after)) {
      throw new Error('补丁幂等校验未通过，已中止写入');
    }

    atomicWriteFileSync(asarPath, after);
    if (action === 'install') {
      writeDesktopState(resolvedDataDir, {
        enabled: true,
        target: asarPath,
        updatedAt: new Date().toISOString(),
      });
    } else {
      writeDesktopState(resolvedDataDir, null);
    }
    return { changed: true, target: asarPath, beforeBytes: before.length, afterBytes: after.length };
  });

  if (restart && process.platform === 'win32') {
    relaunchAntigravityWindows();
  }
  return result;
}

export function statusDesktop({ target, dataDir } = {}) {
  const state = readDesktopState(dataDir);
  let asarPath = null;
  try {
    asarPath = findAntigravityAsar(target || state?.target);
  } catch (err) {
    return { found: false, error: err.message, enabledInState: Boolean(state?.enabled) };
  }
  const buf = fs.readFileSync(asarPath);
  const probe = probeAsarCompatibility(buf);
  return {
    found: true,
    target: asarPath,
    enabledInState: Boolean(state?.enabled),
    ...probe,
  };
}

export function autoSyncOnStart({ dataDir, cliEntryPath } = {}) {
  const state = readDesktopState(dataDir);
  if (!state || state.enabled !== true || !state.target || !fs.existsSync(state.target)) {
    return 'disabled';
  }
  const buf = fs.readFileSync(state.target);
  const probe = probeAsarCompatibility(buf);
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
    process.stderr.write('[agy-stickers] 检测到客户端已更新，将在退出 Antigravity 后自动回补桌面增强。\n');
    return 'watching';
  }

  try {
    applyDesktopAction('install', { target: state.target, dataDir });
    process.stderr.write('[agy-stickers] 检测到客户端更新，已自动回补桌面增强，下次重启生效。\n');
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
  try {
    fd = fs.openSync(watchLock, 'wx');
  } catch {
    return 'already_watching';
  }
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
    try {
      fs.closeSync(fd);
    } catch {}
    try {
      fs.unlinkSync(watchLock);
    } catch {}
  }
}
