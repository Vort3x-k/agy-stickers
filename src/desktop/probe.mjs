import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { readAsarFile } from './asar.mjs';

export const MAIN_BEGIN = '\n/* AGY_STICKERS_MAIN_BEGIN_V1 */\n';
export const MAIN_END = '\n/* AGY_STICKERS_MAIN_END_V1 */\n';
export const PRELOAD_BEGIN = '\n/* AGY_STICKERS_PRELOAD_BEGIN_V1 */\n';
export const PRELOAD_END = '\n/* AGY_STICKERS_PRELOAD_END_V1 */\n';

export function findAntigravityAsar(explicitTarget) {
  const requested = explicitTarget || process.env.AGY_APP_ASAR;
  const candidates = [];

  if (requested) {
    const resolved = path.resolve(requested);
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      candidates.push(
        path.join(resolved, 'resources', 'app.asar'),
        path.join(resolved, 'Contents', 'Resources', 'app.asar'),
        path.join(resolved, 'app.asar'),
      );
    } else {
      candidates.push(resolved);
    }
  } else if (process.platform === 'win32') {
    const localApp = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    candidates.push(
      path.join(localApp, 'Programs', 'Antigravity', 'resources', 'app.asar'),
      path.join(localApp, 'Programs', 'antigravity', 'resources', 'app.asar'),
      path.join('C:\\Program Files', 'Antigravity', 'resources', 'app.asar'),
    );
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Antigravity.app/Contents/Resources/app.asar',
      path.join(os.homedir(), 'Applications', 'Antigravity.app', 'Contents', 'Resources', 'app.asar'),
    );
  } else {
    try {
      const bin = execFileSync('which', ['antigravity'], { encoding: 'utf8' }).trim();
      if (bin) {
        const realDir = path.dirname(fs.realpathSync(bin));
        candidates.push(
          path.join(realDir, 'resources', 'app.asar'),
          path.join(path.dirname(realDir), 'resources', 'app.asar'),
        );
      }
    } catch {}
    candidates.push(
      '/usr/share/antigravity/resources/app.asar',
      '/opt/antigravity/resources/app.asar',
      '/opt/Antigravity/resources/app.asar',
      path.join(os.homedir(), '.local', 'share', 'antigravity', 'resources', 'app.asar'),
    );
  }

  for (const cand of candidates) {
    if (path.basename(cand).toLowerCase() === 'app.asar' && fs.existsSync(cand) && fs.statSync(cand).isFile()) {
      return fs.realpathSync(cand);
    }
  }
  throw new Error('未自动找到 Antigravity 的 app.asar，请通过 --target 参数指定安装目录或 app.asar 路径');
}

export function probeAsarCompatibility(archiveBuf) {
  const pkgRaw = readAsarFile(archiveBuf, 'package.json').toString('utf8');
  const pkg = JSON.parse(pkgRaw);
  const mainEntry = String(pkg.main || '').replace(/^\.\//, '');
  if (pkg.name !== 'antigravity' || !mainEntry) {
    return { compatible: false, reason: '目标 app.asar 不是标准的 Antigravity 桌面包' };
  }

  const mainBuf = readAsarFile(archiveBuf, mainEntry);
  const preloadEntry = path.posix.join(path.posix.dirname(mainEntry), 'preload.js');
  let preloadBuf;
  try {
    preloadBuf = readAsarFile(archiveBuf, preloadEntry);
  } catch {
    return { compatible: false, reason: `找不到预加载脚本入口 ${preloadEntry}` };
  }

  const mainText = mainBuf.toString('utf8');
  const preloadText = preloadBuf.toString('utf8');

  if (!/require\(\s*['"]electron['"]\s*\)/.test(mainText)) {
    return { compatible: false, reason: '主进程入口未检测到 Electron 模块引用' };
  }
  if (!preloadText.includes('ipcRenderer')) {
    return { compatible: false, reason: '预加载脚本未检测到 ipcRenderer 接口' };
  }

  const mainPatched = mainText.includes(MAIN_BEGIN.trim()) && mainText.includes(MAIN_END.trim());
  const preloadPatched = preloadText.includes(PRELOAD_BEGIN.trim()) && preloadText.includes(PRELOAD_END.trim());

  return {
    compatible: true,
    version: pkg.version || 'unknown',
    mainEntry,
    preloadEntry,
    installed: mainPatched && preloadPatched,
    partial: mainPatched !== preloadPatched,
  };
}
