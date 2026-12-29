#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { detectSystemLang } from './core/i18n.mjs';
import { formatShellNodeCommand, realpathSafe, samePath } from './core/runtime.mjs';
import { APP_VERSION } from './core/version.mjs';
import { MAX_PACK_BYTES, StickerStore, atomicWriteFileSync, resolveDataDir } from './core/store.mjs';
import { inspectImage } from './core/media.mjs';
import { exportStickerPack, importLocalFolder, importStickerPack } from './core/pack.mjs';
import { runByokAutoTag } from './core/vlm.mjs';
import { applyDesktopAction, hasMacAsarIntegrityFuse, statusDesktop, watchUntilUnlocked } from './desktop/manager.mjs';
import { defaultPortFile, listDevToolsTargets, readDevToolsPort } from './sidecar/cdp-client.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CLI_TEXT = {
  en: {
    missingServer: 'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',
    alreadyInTarget: (d) => `Plugin is already located in the target directory: ${d}`,
    missingMcpTpl: 'Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.',
    seededStarter: '[AGY Stickers] Pre-installed 16 original animated ice-cube starter GIFs (CC0, bilingual EN/ZH pre-tagged — works right away; remove anytime with 1 click in Studio without affecting your own memes).',
    coreInstalled: (d) => `[AGY Stickers] Core plugin installed to: ${d}`,
    nextStep: 'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',
    step1Core: '\n[1/2] Installing official core plugin (zero edits to Antigravity files: sidebar Studio + zero-image-token replies + 16-in-1 vision tagging)...',
    noDesktopCompat: '\n[2/2] No compatible local desktop app.asar detected. Keeping the pure official core plugin (all core features are ready).',
    macFuseSkip: '\n[2/2] Detected macOS ElectronAsarIntegrity fuse on Antigravity. Skipped app.asar patching automatically for safety; the pure official core plugin is ready.',
    qMacSidecarEnable: 'Enable optional zero-patch Sidecar + CDP mode instead? (Requires launching Antigravity with --remote-debugging-port=9222) [y/N]: ',
    sidecarEnabled: (p) => `[AGY Stickers] Zero-patch Sidecar + CDP mode enabled: ${p}\n  Tip: launch Antigravity with --remote-debugging-port=9222 (or set AGY_CDP_PORT) so the sidecar can attach without modifying app.asar.`,
    sidecarDisabled: (p) => `[AGY Stickers] Zero-patch Sidecar + CDP mode disabled: ${p}`,
    sidecarNotEnabled: (p) => `[AGY Stickers] Sidecar mode is not currently enabled in: ${p}`,
    step2Intro:
      '\n[2/2] Optional: Desktop UI Enhancement (pure Node.js local extension; cleanly reversible byte-for-byte via uninstall)\n' +
      '  Unlocks:\n' +
      '  - Inline type-to-suggest meme bar above the composer (auto-mutes while coding or typing URLs)\n' +
      '  - Quick picker button on the left of the composer toolbar (Alt+E)\n' +
      '  - Live full-speed GIF rendering for your own :cue: chat bubbles\n' +
      '  - Caption-free 136px sticker display in AI replies',
    step2WinNote: '  Note: enabling updates local resources/app.asar and restarts Antigravity automatically. Please save open work first.',
    step2UnixNote: '  Note: enabling updates local resources/app.asar. Quit Antigravity first for a clean write.',
    qDesktopRefresh: '\n[2/2] Existing Desktop UI enhancement detected — refreshing automatically...',
    qDesktopEnable: '\nEnable optional Desktop UI enhancement now? (Press Enter for Yes, or N for pure official core plugin) [Y/n]: ',
    desktopSkipped: 'Skipped Desktop UI enhancement. Pure official core plugin is active. Re-run install anytime to enable it later.',
    desktopWritten: (t) => `[AGY Stickers] Desktop UI enhancement applied: ${t}`,
    desktopUpToDate: (t) => `[AGY Stickers] Desktop UI enhancement is already up to date: ${t}`,
    restartHint: 'Please restart Antigravity for desktop changes to take effect.',
    notInstalled: (d) => `Plugin directory not found: ${d}`,
    uninstalledDir: (d) => `[AGY Stickers] Removed plugin directory: ${d}`,
    purgedData: (d) => `[AGY Stickers] Cleanly removed local sticker library & data directory: ${d}`,
    keptData: (d) => `[AGY Stickers] Local sticker library preserved at: ${d}`,
    desktopStillActive: 'Note: optional Desktop UI enhancement appears active. Run "node dist/cli.mjs desktop uninstall" to restore app.asar.',
    uninstDesktopFound: '\nDetected active optional Desktop UI enhancement on this machine.',
    uninstWinNote: 'Note: restoring app.asar byte-for-byte will close and restart Antigravity. Please save open work first.',
    qUninstDesktop: 'Restore app.asar and remove Desktop UI enhancement? [Y/n]: ',
    desktopRestored: (t) => `[AGY Stickers] Desktop UI enhancement removed (app.asar restored): ${t}`,
    desktopAlreadyStock: (t) => `[AGY Stickers] Client app.asar is already stock: ${t}`,
    qPurgeData: (d) => `\nAlso remove your local sticker library & index at ${d}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,
    batchProgress: ({ batch, totalBatches, count }) => `[auto-tag] Tagging batch ${batch}/${totalBatches} (${count} sticker(s))...`,
    help: `AGY Stickers CLI v${APP_VERSION} (MIT License · by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--recover] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`,
  },
  zh: {
    missingServer: '缺少 dist/server.mjs，请先运行 npm run build 或下载官方 Release 压缩包',
    alreadyInTarget: (d) => `插件已位于目标目录: ${d}`,
    missingMcpTpl: '缺少 assets/mcp.template.json，无法生成插件 MCP 配置',
    seededStarter: '[AGY Stickers] 已预装 16 张原创水彩小冰块动图示例（CC0，中英文打标就绪、开箱即用；随时可在图库一键移除，不影响个人表情）。',
    coreInstalled: (d) => `[AGY Stickers] 核心插件已安装至: ${d}`,
    nextStep: '下一步：打开或刷新 Antigravity，在插件管理启用「AGY Stickers」，从侧边栏 + 菜单打开即可使用。',
    step1Core: '\n[1/2] 正在安装官方核心插件（零客户端修改：侧边栏工作台 + AI 零延迟发图 + 16 合 1 视觉打标）…',
    noDesktopCompat: '\n[2/2] 未检测到可兼容的本地桌面端 app.asar，已保留纯官方核心插件（可正常使用全部核心功能）。',
    macFuseSkip: '\n[2/2] 检测到当前 macOS 客户端启用了 ElectronAsarIntegrity 签名强校验，已自动跳过 app.asar 修改以保安全，纯官方核心插件已就绪。',
    qMacSidecarEnable: '是否改用「免改包 Sidecar + CDP」可选桌面增强通道？（需为 Antigravity 启用 --remote-debugging-port=9222）[y/N]: ',
    sidecarEnabled: (p) => `[AGY Stickers] 已启用免改包 Sidecar + CDP 通道: ${p}\n  提示：启动 Antigravity 时附带 --remote-debugging-port=9222（或设置环境变量 AGY_CDP_PORT），即可零修改 app.asar 自动挂载桌面增强。`,
    sidecarDisabled: (p) => `[AGY Stickers] 已停用免改包 Sidecar + CDP 通道: ${p}`,
    sidecarNotEnabled: (p) => `[AGY Stickers] 当前插件目录尚未启用 Sidecar 通道: ${p}`,
    step2Intro:
      '\n[2/2] 可选：桌面 UI 增强（纯 Node.js 本地扩展，随时可由 uninstall 一键按字节无损还原）\n' +
      '  可额外解锁：\n' +
      '  - 输入框微信同款「打字联想梗图浮窗」（写代码与输入网址自动静默）\n' +
      '  - 底栏左侧快捷表情入口（Alt+E，紧贴 + 按钮绝不挤占发送键）\n' +
      '  - 自己发出的 :暗号: 在聊天气泡里直接显示原速 GIF 动图\n' +
      '  - AI 回复表情隐藏斜体小字字幕，以 136px 无边框贴图展示',
    step2WinNote: '  注意：启用将修改本地 resources/app.asar 并自动重启 Antigravity，请先保存进行中的工作。',
    step2UnixNote: '  注意：启用将修改本地 resources/app.asar，建议先完全退出 Antigravity。',
    qDesktopRefresh: '\n[2/2] 检测到桌面 UI 增强已启用，正在自动刷新至最新版本…',
    qDesktopEnable: '\n是否现在一并启用「桌面 UI 增强」？(回车默认启用，输入 N 跳过仅保留纯官方版) [Y/n]: ',
    desktopSkipped: '已跳过桌面 UI 增强，当前为 100% 零侵入纯官方核心插件。日后如需启用，重新运行 install 脚本即可。',
    desktopWritten: (t) => `[AGY Stickers] 桌面 UI 增强已写入: ${t}`,
    desktopUpToDate: (t) => `[AGY Stickers] 桌面 UI 增强已是最新状态: ${t}`,
    restartHint: '请重新启动 Antigravity 生效。',
    notInstalled: (d) => `未检测到已安装的插件目录: ${d}`,
    uninstalledDir: (d) => `[AGY Stickers] 已卸载插件目录: ${d}`,
    purgedData: (d) => `[AGY Stickers] 已彻底清空本地图库与索引目录（零残留）: ${d}`,
    keptData: (d) => `[AGY Stickers] 已按您的选择保留本地个人图库于: ${d}`,
    desktopStillActive: '提示：检测到您此前启用了可选桌面 UI 增强，如需一并移除请运行 node dist/cli.mjs desktop uninstall。',
    uninstDesktopFound: '\n检测到本机已启用可选「桌面 UI 增强」。',
    uninstWinNote: '注意：无损还原客户端 app.asar 将自动关闭并重启 Antigravity，请先保存进行中的工作。',
    qUninstDesktop: '是否一并按字节无损卸载桌面 UI 增强？[Y/n]: ',
    desktopRestored: (t) => `[AGY Stickers] 桌面 UI 增强已无损还原: ${t}`,
    desktopAlreadyStock: (t) => `[AGY Stickers] 客户端已是原版状态: ${t}`,
    qPurgeData: (d) => `\n是否连同删除本地图库与索引目录 (${d})？(默认回车保留个人图库；如需彻底清空请输入 Y) [y/N]: `,
    batchProgress: ({ batch, totalBatches, count }) => `[auto-tag] 正在识别第 ${batch}/${totalBatches} 批（${count} 张）…`,
    help: `AGY Stickers CLI v${APP_VERSION} (MIT License · by Vort3x)

用法:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--recover] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`,
  },
};

function resolveSourceRoot() {
  for (const cand of [path.resolve(__dirname, '..'), path.resolve(__dirname, '..', '..')]) {
    if (fs.existsSync(path.join(cand, 'plugin.json'))) return cand;
  }
  return path.resolve(__dirname, '..');
}

function defaultPluginInstallDir() {
  return path.join(os.homedir(), '.gemini', 'config', 'plugins', 'agy-stickers');
}

function copyRecursiveSync(src, dst) {
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === 'node_modules' || entry === '.git' || entry === 'release') continue;
      copyRecursiveSync(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

function parseFlags(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const cur = argv[i];
    if (!cur.startsWith('--')) {
      pos.push(cur);
      continue;
    }
    const eq = cur.indexOf('=');
    if (eq !== -1) {
      flags[cur.slice(2, eq)] = cur.slice(eq + 1);
    } else {
      const next = argv[i + 1];
      flags[cur.slice(2)] = next && !next.startsWith('--') ? (i++, next) : true;
    }
  }
  return { pos, flags };
}

function resolvedNodeExecutable() {
  const bin = String(process.execPath || '').trim();
  return bin || 'node';
}

function lstatSafe(targetPath) {
  try {
    return fs.lstatSync(targetPath);
  } catch {
    return null;
  }
}

function unlinkSymlinkEntrySync(linkPath) {
  try {
    fs.unlinkSync(linkPath);
  } catch (err) {
    // Windows directory junctions require rmdirSync to remove only the reparse point (never target contents)
    if (process.platform === 'win32' && (err?.code === 'EPERM' || err?.code === 'EISDIR')) {
      fs.rmdirSync(linkPath);
    } else {
      throw err;
    }
  }
}

// Match a single Node executable token (portable, quoted, @"...", legacy call "...", or POSIX single-quoted)
// before dist/hook.mjs without eating custom leading ENV=val prefixes.
const PINNABLE_HOOK_CMD_RE =
  /^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;

function pinNodeInInstalledConfigs(dest, mcpSrc, { pinHooks = true } = {}) {
  const nodeBin = resolvedNodeExecutable();
  const mcpDoc = JSON.parse(fs.readFileSync(mcpSrc, 'utf8'));
  if (mcpDoc?.mcpServers && typeof mcpDoc.mcpServers === 'object') {
    for (const [key, srv] of Object.entries(mcpDoc.mcpServers)) {
      if (srv && typeof srv === 'object' && (srv.command === 'node' || key === 'agy_stickers')) {
        srv.command = nodeBin;
      }
    }
  }
  fs.writeFileSync(path.join(dest, 'mcp_config.json'), JSON.stringify(mcpDoc, null, 2) + '\n', 'utf8');

  if (pinHooks) {
    const hooksPath = path.join(dest, 'hooks.json');
    if (fs.existsSync(hooksPath)) {
      const hooksDoc = JSON.parse(fs.readFileSync(hooksPath, 'utf8'));
      for (const group of Object.values(hooksDoc || {})) {
        if (!group || typeof group !== 'object') continue;
        for (const list of Object.values(group)) {
          if (!Array.isArray(list)) continue;
          for (const item of list) {
            if (!item || typeof item !== 'object' || typeof item.command !== 'string') continue;
            const nodeMatch = item.command.match(/^node\s+(.+)$/);
            const hookMatch = !nodeMatch ? item.command.match(PINNABLE_HOOK_CMD_RE) : null;
            const suffix = nodeMatch ? nodeMatch[1] : hookMatch ? hookMatch[1] : null;
            if (suffix) {
              item.command = formatShellNodeCommand(nodeBin, suffix);
            }
          }
        }
      }
      fs.writeFileSync(hooksPath, JSON.stringify(hooksDoc, null, 2) + '\n', 'utf8');
    }
  }

  const sidecarPath = path.join(dest, 'sidecars', 'agy_stickers', 'sidecar.json');
  if (fs.existsSync(sidecarPath)) {
    try {
      const sidecarDoc = JSON.parse(fs.readFileSync(sidecarPath, 'utf8'));
      if (
        sidecarDoc &&
        typeof sidecarDoc === 'object' &&
        typeof sidecarDoc.command === 'string' &&
        Array.isArray(sidecarDoc.args) &&
        sidecarDoc.args.some((a) => String(a).includes('sidecar.mjs'))
      ) {
        sidecarDoc.command = nodeBin;
        fs.writeFileSync(sidecarPath, JSON.stringify(sidecarDoc, null, 2) + '\n', 'utf8');
      }
    } catch {}
  }
}

function installPlugin(targetDir, { lang, dataDir } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  const srcRoot = resolveSourceRoot();
  if (!fs.existsSync(path.join(srcRoot, 'dist', 'server.mjs'))) throw new Error(T.missingServer);
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  const isInPlace = samePath(srcRoot, dest);
  const isGitCheckout = isInPlace && fs.existsSync(path.join(dest, '.git'));

  if (!isInPlace) {
    const runtimeItems = [
      'plugin.json', 'hooks.json', 'agy-market.json', 'LICENSE', 'SECURITY.md',
      'assets', 'rules', 'skills', 'dist',
      'install.bat', 'install.sh', 'uninstall.bat', 'uninstall.sh',
    ];

    if (fs.existsSync(dest)) {
      const existing = fs.readdirSync(dest);
      if (existing.length > 0) {
        let isExistingPlugin = false;
        const mp = path.join(dest, 'plugin.json');
        if (fs.existsSync(mp)) {
          try { isExistingPlugin = JSON.parse(fs.readFileSync(mp, 'utf8'))?.name === 'agy-stickers'; } catch {}
        }
        if (!isExistingPlugin) {
          throw new Error(`Refusing to overwrite non-empty directory "${dest}": not an existing agy-stickers plugin`);
        }
      }
    }
    fs.mkdirSync(dest, { recursive: true });
    for (const item of runtimeItems) {
      const src = path.join(srcRoot, item);
      if (!fs.existsSync(src)) continue;
      const dst = path.join(dest, item);
      if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });
      copyRecursiveSync(src, dst);
    }
  }

  if (!isGitCheckout) {
    // Install clean, image-free Antigravity-native plugin Overview README (avoids blocked remote shields.io cards)
    const effectiveLang = detectSystemLang(lang);
    const overviewSrc = path.join(srcRoot, 'assets', effectiveLang === 'zh' ? 'overview.zh-CN.md' : 'overview.en.md');
    const fallbackReadme = path.join(srcRoot, effectiveLang === 'zh' ? 'README.zh-CN.md' : 'README.md');
    const chosenReadme = fs.existsSync(overviewSrc) ? overviewSrc : fallbackReadme;
    const destReadme = path.join(dest, 'README.md');
    if (fs.existsSync(chosenReadme) && !samePath(chosenReadme, destReadme)) {
      fs.copyFileSync(chosenReadme, destReadme);
    }
    for (const staleReadme of ['README.en.md', 'README.zh-CN.md']) {
      const p = path.join(dest, staleReadme);
      if (fs.existsSync(p)) {
        try { fs.unlinkSync(p); } catch {}
      }
    }

    try {
      const installedManifest = path.join(dest, 'plugin.json');
      if (fs.existsSync(installedManifest)) {
        const meta = JSON.parse(fs.readFileSync(installedManifest, 'utf8'));
        if (effectiveLang === 'zh') {
          meta.displayName = '个人表情库';
          meta.description = '本地优先的 Antigravity 个人表情包与 GIF 斗图插件：AI 零图像 Token 静默自动斗图，Studio 侧栏支持整文件夹拖入、合集大图自由切图、拉框多选、16 合 1 免 Key 视觉打标与可选桌面 Alt+E / 语义联想。';
          meta.suggestedPrompts = [
            '打开 AGY Stickers 个人表情库',
            '把我本地文件夹里的表情导入并批量打标',
            '找一张疑惑或震惊的表情包',
          ];
        } else {
          meta.displayName = 'AGY Stickers';
          meta.description = 'Local-first personal meme & GIF chat MCP App for Google Antigravity: zero-token silent AI meme replies, Studio sidebar with folder drag-drop, sheet splitter, marquee select, 16-in-1 no-key vision tagging, and optional Alt+E / semantic suggest.';
          meta.suggestedPrompts = [
            'Open the AGY Stickers studio',
            'Import my local meme folder into agy-stickers and batch-tag it',
            'Find a confused or shocked reaction meme',
          ];
        }
        fs.writeFileSync(installedManifest, JSON.stringify(meta, null, 2) + '\n', 'utf8');
      }
    } catch {}
  }

  const mcpSrc = [path.join(srcRoot, 'assets', 'mcp.template.json'), path.join(srcRoot, 'mcp_config.json')].find((p) => fs.existsSync(p));
  if (!mcpSrc) throw new Error(T.missingMcpTpl);
  pinNodeInInstalledConfigs(dest, mcpSrc, { pinHooks: !isGitCheckout });

  try {
    if (
      new StickerStore(resolveDataDir(dataDir)).ensureStarterSeeded(dest, {
        lang,
        inspectBuffer: (buf) => inspectImage(buf, { includeFingerprint: true }),
      })
    ) {
      console.log(T.seededStarter);
    }
  } catch {}

  console.log(isInPlace ? T.alreadyInTarget(dest) : T.coreInstalled(dest));
  console.log(T.nextStep);
}

async function promptYesNo(question, defaultYes = true) {
  if (!process.stdin.isTTY) return defaultYes;
  const { createInterface } = await import('node:readline/promises');
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const ans = (await rl.question(question)).trim().toLowerCase();
    return !ans ? defaultYes : ans === 'y' || ans === 'yes';
  } finally {
    rl.close();
  }
}

async function runInteractiveInstall({ targetDir, target, dataDir, configPath, coreOnly = false, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  console.log(T.step1Core);
  installPlugin(targetDir, { lang, dataDir });
  if (coreOnly || !process.stdin.isTTY) return;

  const st = statusDesktop({ target, dataDir });
  if (!st.found || !st.compatible) return console.log(T.noDesktopCompat);
  if (process.platform === 'darwin' && hasMacAsarIntegrityFuse(st.target)) {
    console.log(T.macFuseSkip);
    if (await promptYesNo(T.qMacSidecarEnable, false)) {
      const cfgPath = enableSidecarMode(targetDir, { configPath });
      console.log(T.sidecarEnabled(cfgPath));
    }
    return;
  }

  if (st.installed) {
    console.log(T.qDesktopRefresh);
  } else {
    console.log(T.step2Intro);
    console.log(process.platform === 'win32' ? T.step2WinNote : T.step2UnixNote);
    if (!(await promptYesNo(T.qDesktopEnable, true))) return console.log(T.desktopSkipped);
  }

  const res = applyDesktopAction('install', { target: target || st.target, dataDir, restart: process.platform === 'win32' });
  console.log(res.changed ? T.desktopWritten(res.target) : T.desktopUpToDate(res.target));
  if (process.platform !== 'win32') console.log(T.restartHint);
}

function assertSafeRemoveDir(dirPath, kind) {
  const abs = path.resolve(String(dirPath || ''));
  const st = lstatSafe(abs);
  if (!st) return;
  const norm = (p) => (process.platform === 'win32' ? p.toLowerCase() : p);
  const homeRaw = path.resolve(os.homedir());
  const homeReal = realpathSafe(homeRaw);
  const cwdReal = realpathSafe(process.cwd());
  const protectedAncestors = Array.from(new Set([norm(homeRaw), norm(homeReal), norm(cwdReal)]));
  const isProtectedPath = (target) => {
    const nt = norm(target);
    const root = norm(path.parse(target).root);
    const sep = path.sep;
    const prefix = nt.endsWith(sep) ? nt : nt + sep;
    if (nt === root) return true;
    return protectedAncestors.some((anc) => nt === anc || anc.startsWith(prefix));
  };

  if (st.isSymbolicLink()) {
    const linkCanonical = norm(abs) === norm(path.parse(abs).root)
      ? abs
      : path.join(realpathSafe(path.dirname(abs)), path.basename(abs));
    if (isProtectedPath(linkCanonical)) {
      throw new Error(`Refusing to unlink protected symlink path: ${linkCanonical}`);
    }
    const base = path.basename(linkCanonical).toLowerCase();
    const osDefaultPlugin = path.resolve(homeReal, '.gemini', 'config', 'plugins', 'agy-stickers');
    const osDefaultData = path.resolve(homeReal, '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
    const isDefault = kind === 'plugin'
      ? norm(linkCanonical) === norm(osDefaultPlugin)
      : norm(linkCanonical) === norm(osDefaultData);
    let hasValidMarker = false;
    if (kind === 'plugin') {
      const manifestPath = path.join(abs, 'plugin.json');
      if (fs.existsSync(manifestPath)) {
        try { hasValidMarker = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))?.name === 'agy-stickers'; } catch {}
      }
    } else if (kind === 'data') {
      const libPath = path.join(abs, 'library.json');
      hasValidMarker = fs.existsSync(path.join(abs, 'desktop-state.json'));
      if (!hasValidMarker && fs.existsSync(libPath)) {
        try { hasValidMarker = Array.isArray(JSON.parse(fs.readFileSync(libPath, 'utf8'))?.stickers); } catch {}
      }
    }
    if (base !== 'agy-stickers' && !isDefault && !hasValidMarker) {
      throw new Error(`Refusing to unlink "${linkCanonical}": not a recognized agy-stickers ${kind} path`);
    }
    return;
  }

  const real = realpathSafe(abs);
  if (isProtectedPath(real)) {
    throw new Error(`Refusing to recursively remove protected path: ${real}`);
  }

  const base = path.basename(real).toLowerCase();
  if (kind === 'plugin') {
    let hasValidManifest = false;
    const manifestPath = path.join(real, 'plugin.json');
    if (fs.existsSync(manifestPath)) {
      try { hasValidManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))?.name === 'agy-stickers'; } catch {}
    }
    if (!hasValidManifest) {
      throw new Error(`Refusing to remove "${real}": not a recognized agy-stickers plugin directory`);
    }
    return;
  }

  if (kind === 'data') {
    const libPath = path.join(real, 'library.json');
    let hasKnownData = fs.existsSync(path.join(real, 'desktop-state.json'));
    if (!hasKnownData && fs.existsSync(libPath)) {
      try { hasKnownData = Array.isArray(JSON.parse(fs.readFileSync(libPath, 'utf8'))?.stickers); } catch {}
    }
    const osDefaultData = path.resolve(homeReal, '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
    const isDefaultPath = norm(real) === norm(osDefaultData);
    if (!hasKnownData && !isDefaultPath) {
      throw new Error(`Refusing to purge "${real}": not a recognized agy-stickers data directory`);
    }
  }
}

function isDefaultPluginDir(dirPath) {
  return samePath(dirPath || defaultPluginInstallDir(), defaultPluginInstallDir());
}

function shouldTouchGlobalConfig(targetDir, configPath) {
  return Boolean(configPath) || isDefaultPluginDir(targetDir);
}

function isSameOrInsidePath(childPath, parentPath) {
  const norm = (p) => {
    const resolved = path.resolve(String(p || ''));
    return process.platform === 'win32' || process.platform === 'darwin' ? resolved.toLowerCase() : resolved;
  };
  const child = norm(childPath);
  const parent = norm(parentPath);
  if (child === parent) return true;
  const sep = path.sep;
  const prefix = parent.endsWith(sep) ? parent : parent + sep;
  return child.startsWith(prefix);
}

function uninstallPlugin(targetDir, { silentDesktopHint = false, purgeData = false, dataDir, configPath, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  const resolvedData = resolveDataDir(dataDir);
  // Evaluate BEFORE removing dest so symlink/canonical casing checks still resolve properly
  const touchGlobal = shouldTouchGlobalConfig(dest, configPath);
  const destStat = lstatSafe(dest);
  const dataStat = lstatSafe(resolvedData);
  if (!purgeData && destStat && dataStat) {
    const destReal = realpathSafe(dest);
    const dataReal = realpathSafe(resolvedData);
    const overlapsPhysical = !destStat.isSymbolicLink() && isSameOrInsidePath(dataReal, destReal);
    const overlapsLogical = isSameOrInsidePath(resolvedData, dest);
    if (overlapsPhysical || overlapsLogical) {
      throw new Error(
        `Refusing to remove plugin directory "${destReal}" while preserving overlapping data directory "${dataReal}". Move your data directory out first or pass --purge to delete both.`,
      );
    }
  }
  if (!destStat) {
    console.log(T.notInstalled(dest));
  } else {
    assertSafeRemoveDir(dest, 'plugin');
    if (destStat.isSymbolicLink()) {
      unlinkSymlinkEntrySync(dest);
    } else {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    console.log(T.uninstalledDir(dest));
  }
  if (touchGlobal) {
    try { updateSidecarGlobalConfig(defaultGlobalConfigPath(configPath), false); } catch {}
  }

  const postDataStat = lstatSafe(resolvedData);
  if (purgeData) {
    if (postDataStat) {
      assertSafeRemoveDir(resolvedData, 'data');
      if (postDataStat.isSymbolicLink()) {
        unlinkSymlinkEntrySync(resolvedData);
      } else {
        fs.rmSync(resolvedData, { recursive: true, force: true });
      }
      console.log(T.purgedData(resolvedData));
    }
  } else if (fs.existsSync(resolvedData)) {
    console.log(T.keptData(resolvedData));
    if (!silentDesktopHint && fs.existsSync(path.join(resolvedData, 'desktop-state.json'))) {
      console.log(T.desktopStillActive);
    }
  }
}

async function runInteractiveUninstall({ targetDir, target, dataDir, configPath, purgeFlag, keepDataFlag, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  let desktopHandled = false;
  const st = statusDesktop({ target, dataDir });
  if (st.found && st.installed && process.stdin.isTTY) {
    console.log(T.uninstDesktopFound);
    if (process.platform === 'win32') console.log(T.uninstWinNote);
    if (await promptYesNo(T.qUninstDesktop, true)) {
      const res = applyDesktopAction('uninstall', { target: target || st.target, dataDir, restart: process.platform === 'win32' });
      console.log(res.changed ? T.desktopRestored(res.target) : T.desktopAlreadyStock(res.target));
      desktopHandled = true;
    }
  }

  const resolvedData = resolveDataDir(dataDir);
  let shouldPurge = false;
  if (purgeFlag) shouldPurge = true;
  else if (!keepDataFlag && fs.existsSync(resolvedData) && process.stdin.isTTY) {
    shouldPurge = await promptYesNo(T.qPurgeData(resolvedData), false);
  }

  uninstallPlugin(targetDir, { silentDesktopHint: desktopHandled, purgeData: shouldPurge, dataDir, configPath, lang });
}

function parseBoolFlag(val, flagName = '', defaultVal = false) {
  if (val === undefined) return defaultVal;
  if (val === true || val === false) return val;
  const norm = String(val).trim().toLowerCase();
  if (norm === 'true' || norm === '1' || norm === 'yes' || norm === 'on') return true;
  if (norm === 'false' || norm === '0' || norm === 'no' || norm === 'off' || norm === '') return false;
  throw new Error(`Invalid boolean value for --${flagName}: "${val}"`);
}

function defaultGlobalConfigPath(explicitPath) {
  return path.resolve(explicitPath || path.join(os.homedir(), '.gemini', 'config', 'config.json'));
}

function assertRecognizedPluginDir(dirPath) {
  const dest = path.resolve(dirPath || defaultPluginInstallDir());
  const manifestPath = path.join(dest, 'plugin.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Plugin is not installed at "${dest}". Run "node dist/cli.mjs install" first.`);
  }
  let manifest = null;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {}
  if (manifest?.name !== 'agy-stickers') {
    throw new Error(`Refusing operation on "${dest}": not a recognized agy-stickers plugin directory`);
  }
  return dest;
}

const SIDECAR_CONFIG_KEY = 'agy-stickers/agy_stickers';

function readGlobalConfigSafe(configPath) {
  if (!fs.existsSync(configPath)) return { exists: false, data: {}, valid: true };
  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { exists: true, data: null, valid: false };
    return { exists: true, data: parsed, valid: true };
  } catch {
    return { exists: true, data: null, valid: false };
  }
}

function updateSidecarGlobalConfig(configPath, enabled) {
  const state = readGlobalConfigSafe(configPath);
  if (!state.valid) {
    throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${configPath}`);
  }
  const doc = state.data || {};
  if (enabled) {
    if (!doc.sidecars || typeof doc.sidecars !== 'object' || Array.isArray(doc.sidecars)) doc.sidecars = {};
    doc.sidecars[SIDECAR_CONFIG_KEY] = { ...(doc.sidecars[SIDECAR_CONFIG_KEY] || {}), enabled: true };
    atomicWriteFileSync(configPath, JSON.stringify(doc, null, 2) + '\n');
    return true;
  }
  if (doc.sidecars && typeof doc.sidecars === 'object' && Object.prototype.hasOwnProperty.call(doc.sidecars, SIDECAR_CONFIG_KEY)) {
    delete doc.sidecars[SIDECAR_CONFIG_KEY];
    atomicWriteFileSync(configPath, JSON.stringify(doc, null, 2) + '\n');
    return true;
  }
  return false;
}

function resolveSidecarConfigPath(targetDir) {
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  return { dest, dir: path.join(dest, 'sidecars', 'agy_stickers'), file: path.join(dest, 'sidecars', 'agy_stickers', 'sidecar.json') };
}

function enableSidecarMode(targetDir, { configPath } = {}) {
  const srcRoot = resolveSourceRoot();
  const dest = assertRecognizedPluginDir(targetDir);
  const { dir, file } = resolveSidecarConfigPath(dest);
  const tplSrc = [path.join(dest, 'assets', 'sidecar.template.json'), path.join(srcRoot, 'assets', 'sidecar.template.json')].find((p) =>
    fs.existsSync(p),
  );
  if (!tplSrc) throw new Error('Missing assets/sidecar.template.json; rebuild or re-download release ZIP.');
  fs.mkdirSync(dir, { recursive: true });
  const sidecarDoc = JSON.parse(fs.readFileSync(tplSrc, 'utf8'));
  if (sidecarDoc && typeof sidecarDoc === 'object' && sidecarDoc.command === 'node') {
    sidecarDoc.command = resolvedNodeExecutable();
  }
  fs.writeFileSync(file, JSON.stringify(sidecarDoc, null, 2) + '\n', 'utf8');
  if (shouldTouchGlobalConfig(dest, configPath)) {
    updateSidecarGlobalConfig(defaultGlobalConfigPath(configPath), true);
  }
  return file;
}

function disableSidecarMode(targetDir, { configPath } = {}) {
  const dest = assertRecognizedPluginDir(targetDir);
  const { dir, file } = resolveSidecarConfigPath(dest);
  const configChanged = shouldTouchGlobalConfig(dest, configPath)
    ? updateSidecarGlobalConfig(defaultGlobalConfigPath(configPath), false)
    : false;
  let fileRemoved = false;
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    fileRemoved = true;
  }
  // Remove only empty directories; NEVER recursively delete user-placed files
  try {
    if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  } catch {}
  const parent = path.join(dest, 'sidecars');
  try {
    if (fs.existsSync(parent) && fs.readdirSync(parent).length === 0) fs.rmdirSync(parent);
  } catch {}
  return { removed: fileRemoved || configChanged, dest: file };
}

async function getSidecarStatus({ targetDir, target, dataDir, configPath } = {}) {
  const { file } = resolveSidecarConfigPath(targetDir);
  const installed = fs.existsSync(file);
  const cfgPath = defaultGlobalConfigPath(configPath);
  const cfgState = readGlobalConfigSafe(cfgPath);
  const enabledInConfig = Boolean(cfgState.valid && cfgState.data?.sidecars?.[SIDECAR_CONFIG_KEY]?.enabled === true);
  const portInfo = readDevToolsPort({ portFile: defaultPortFile() });
  let cdpReachable = false;
  if (portInfo.port) {
    try {
      await listDevToolsTargets(portInfo.port, { timeoutMs: 800 });
      cdpReachable = true;
    } catch {}
  }
  const desktop = statusDesktop({ target, dataDir });
  return {
    installed,
    enabledInConfig,
    enabled: installed && enabledInConfig,
    sidecarConfigPath: file,
    globalConfigPath: cfgPath,
    devToolsPortFile: portInfo.portFile,
    devToolsPort: portInfo.port,
    portSource: portInfo.source,
    cdpReachable,
    asarInstalled: Boolean(desktop.installed),
  };
}

const printJson = (obj) => console.log(JSON.stringify(obj, null, 2));

async function main() {
  const nodeMajor = Number(String(process.versions?.node || '0').split('.')[0]) || 0;
  if (nodeMajor < 20) {
    throw new Error(`Node.js 20+ is required (found v${process.versions?.node || 'unknown'}). Please upgrade from https://nodejs.org/`);
  }
  const { pos, flags } = parseFlags(process.argv.slice(2));
  const cmd = pos[0];
  const lang = flags.lang;
  const T = CLI_TEXT[detectSystemLang(lang)];
  if (!cmd || cmd === 'help' || flags.help) return console.log(T.help);

  const dataDir = flags['data-dir'];
  if (cmd === 'install') {
    return parseBoolFlag(flags.interactive, 'interactive')
      ? runInteractiveInstall({ targetDir: flags.dir, target: flags.target, dataDir, configPath: flags.config, coreOnly: parseBoolFlag(flags['core-only'], 'core-only'), lang })
      : installPlugin(flags.dir, { lang, dataDir });
  }
  if (cmd === 'uninstall') {
    return parseBoolFlag(flags.interactive, 'interactive')
      ? runInteractiveUninstall({
          targetDir: flags.dir,
          target: flags.target,
          dataDir,
          configPath: flags.config,
          purgeFlag: parseBoolFlag(flags.purge, 'purge'),
          keepDataFlag: parseBoolFlag(flags['keep-data'], 'keep-data'),
          lang,
        })
      : uninstallPlugin(flags.dir, { purgeData: parseBoolFlag(flags.purge, 'purge'), dataDir, configPath: flags.config, lang });
  }
  if (cmd === 'desktop') {
    const sub = pos[1];
    const target = flags.target;
    const restart = parseBoolFlag(flags.restart, 'restart');
    if (sub === 'install' || sub === 'uninstall') {
      const res = applyDesktopAction(sub, { target, dataDir, restart });
      const msg =
        sub === 'install'
          ? (res.changed ? T.desktopWritten(res.target) : T.desktopUpToDate(res.target))
          : (res.changed ? T.desktopRestored(res.target) : T.desktopAlreadyStock(res.target));
      console.log(msg);
      if (!restart) console.log(T.restartHint);
      return;
    }
    if (sub === 'status') return printJson(statusDesktop({ target, dataDir }));
    if (sub === 'watch') return void watchUntilUnlocked({ target, dataDir });
    if (sub === 'sidecar-enable') {
      const cfgPath = enableSidecarMode(flags.dir, { configPath: flags.config });
      return console.log(T.sidecarEnabled(cfgPath));
    }
    if (sub === 'sidecar-disable') {
      const r = disableSidecarMode(flags.dir, { configPath: flags.config });
      return console.log(r.removed ? T.sidecarDisabled(r.dest) : T.sidecarNotEnabled(r.dest));
    }
    if (sub === 'sidecar-status') {
      return printJson(await getSidecarStatus({ targetDir: flags.dir, target, dataDir, configPath: flags.config }));
    }
    throw new Error(`Unknown desktop subcommand: ${sub}`);
  }

  if (cmd === 'doctor') {
    const repair = parseBoolFlag(flags.repair, 'repair');
    const recover = parseBoolFlag(flags.recover, 'recover');
    const report = new StickerStore(dataDir, { createDirs: repair || recover }).doctor({
      repair,
      recover,
      inspectBuffer: (buf) => inspectImage(buf, { includeFingerprint: true }),
    });
    printJson(report);
    if (!report.healthy) process.exitCode = 1;
    return;
  }

  if (cmd === 'stats') {
    const readOnlyStore = new StickerStore(dataDir, { createDirs: false });
    return printJson({ dataDir: readOnlyStore.dataDir, ...readOnlyStore.stats() });
  }

  const store = new StickerStore(dataDir);
  if (cmd === 'import-folder') {
    if (!pos[1]) throw new Error('Please specify a local folder path');
    return printJson(
      importLocalFolder(store, pos[1], {
        recursive: !parseBoolFlag(flags['no-recursive'], 'no-recursive'),
        dedupePerceptual: !parseBoolFlag(flags['no-dedupe'], 'no-dedupe'),
        limit: Number(flags.limit) || 300,
      }),
    );
  }
  if (cmd === 'import-pack') {
    if (!pos[1]) throw new Error('Please specify a ZIP pack path');
    const packAbs = path.resolve(pos[1]);
    let st;
    try { st = fs.statSync(packAbs); } catch { st = null; }
    if (!st || !st.isFile()) throw new Error(`ZIP pack file not found: ${packAbs}`);
    if (st.size > MAX_PACK_BYTES) throw new Error(`ZIP pack exceeds ${Math.round(MAX_PACK_BYTES / 1024 / 1024)} MiB limit`);
    return printJson(importStickerPack(store, fs.readFileSync(packAbs)));
  }
  if (cmd === 'export-pack') return printJson(exportStickerPack(store, { outPath: flags.out }));
  if (cmd === 'auto-tag') {
    let tagMode = 'fast';
    if (flags.mode !== undefined) {
      if (typeof flags.mode !== 'string') {
        throw new Error('Missing value for --mode. Expected "fast" or "precision".');
      }
      const normMode = flags.mode.trim().toLowerCase();
      if (normMode !== 'fast' && normMode !== 'precision') {
        throw new Error(`Invalid --mode value: "${flags.mode}". Expected "fast" or "precision".`);
      }
      tagMode = normMode;
    }
    let explicitBatchSize;
    if (flags['batch-size'] !== undefined) {
      const rawBatch = flags['batch-size'];
      if (typeof rawBatch !== 'string' || !/^\d+$/.test(rawBatch.trim())) {
        throw new Error(`Invalid --batch-size value: "${rawBatch}". Expected an integer from 1 to 16.`);
      }
      const parsedBatch = Number(rawBatch.trim());
      if (parsedBatch < 1 || parsedBatch > 16) {
        throw new Error(`Invalid --batch-size value: "${rawBatch}". Expected an integer from 1 to 16.`);
      }
      explicitBatchSize = parsedBatch;
    }
    const res = await runByokAutoTag(store, {
      provider: flags.provider || (flags['env-key'] ? '' : 'gemini'),
      keySource: flags['env-key'] ? 'env' : parseBoolFlag(flags['no-key'], 'no-key') ? 'none' : 'auto',
      envKeyName: flags['env-key'] || '',
      apiKey: flags['api-key'],
      baseUrl: flags['base-url'],
      model: flags.model,
      lang: detectSystemLang(lang),
      mode: tagMode,
      ...(explicitBatchSize !== undefined ? { batchSize: explicitBatchSize } : {}),
      contextHint: typeof flags['context-hint'] === 'string' ? flags['context-hint'] : '',
      onProgress: (info) => console.log(T.batchProgress(info)),
    });
    printJson(res);
    if (res.errors.length > 0 || res.remainingPending > 0) process.exitCode = 1;
    return;
  }

  throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error(`[AGY Stickers Error] ${err.message}`);
  process.exit(1);
});
