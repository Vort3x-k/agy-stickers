#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { detectSystemLang } from './core/i18n.mjs';
import { StickerStore, resolveDataDir } from './core/store.mjs';
import { exportStickerPack, importLocalFolder, importStickerPack } from './core/pack.mjs';
import { runByokAutoTag } from './core/vlm.mjs';
import {
  applyDesktopAction,
  hasMacAsarIntegrityFuse,
  statusDesktop,
  watchUntilUnlocked,
} from './desktop/manager.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CLI_TEXT = {
  en: {
    missingServer: 'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',
    alreadyInTarget: (d) => `Plugin is already located in the target directory: ${d}`,
    missingMcpTpl: 'Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.',
    seededStarter: '[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). Delete it anytime after importing your own memes.',
    coreInstalled: (d) => `[AGY Stickers] Core plugin installed to: ${d}`,
    nextStep: 'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',
    step1Core: '\n[1/2] Installing official core plugin (zero edits to Antigravity files: sidebar Studio + zero-image-token replies + 16-in-1 vision tagging)...',
    noDesktopCompat: '\n[2/2] No compatible local desktop app.asar detected. Keeping the pure official core plugin (all core features are ready).',
    macFuseSkip: '\n[2/2] Detected macOS ElectronAsarIntegrity fuse on Antigravity. Skipped desktop patching automatically for safety; the pure official core plugin is ready.',
    step2Header: '\n[2/2] Optional: Desktop UI Enhancement (pure Node.js local extension; cleanly reversible byte-for-byte via uninstall)',
    step2Unlock: '  Unlocks:',
    step2Bullet1: '  - Inline type-to-suggest meme bar above the composer (auto-mutes while coding or typing URLs)',
    step2Bullet2: '  - Quick picker button on the left of the composer toolbar (Alt+E)',
    step2Bullet3: '  - Live full-speed GIF rendering for your own :cue: chat bubbles',
    step2Bullet4: '  - Caption-free 136px sticker display in AI replies',
    step2WinNote: '  Note: enabling updates local resources/app.asar and restarts Antigravity automatically. Please save open work first.',
    step2UnixNote: '  Note: enabling updates local resources/app.asar. Quit Antigravity first for a clean write.',
    qDesktopRefresh: '\nDesktop UI enhancement is already installed. Refresh it to the latest version? [Y/n]: ',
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
    qPurgeData: (d) => `\nAlso remove your local sticker library & index at ${d}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,
    batchProgress: ({ batch, totalBatches, count }) => `[auto-tag] Tagging batch ${batch}/${totalBatches} (${count} sticker(s))...`,
    help: `AGY Stickers CLI v1.0.0 (MIT License · by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
      Install core plugin (--interactive runs the guided setup with optional Desktop UI enhancement)
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
      Uninstall plugin (--interactive defaults to clean wipe including local library; press N to keep data)
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
      Manage the optional Desktop UI enhancement directly
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
      Recursively import a local folder with 4-stage pixel deduplication
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
      Import a portable agy-stickers/1 ZIP pack or plain image ZIP
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
      Export your library as a portable ZIP pack
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
      Run token-saving 16-in-1 contact-sheet tagging via standard env vars (GEMINI_API_KEY / OPENAI_API_KEY)
  node dist/cli.mjs stats [--data-dir <dir>]
      Print local library statistics
`,
  },
  zh: {
    missingServer: '缺少 dist/server.mjs，请先运行 npm run build 或下载官方 Release 压缩包',
    alreadyInTarget: (d) => `插件已位于目标目录: ${d}`,
    missingMcpTpl: '缺少 assets/mcp.template.json，无法生成插件 MCP 配置',
    seededStarter: '[AGY Stickers] 已为新用户放入 1 张「快传你的图！」（by Vort3x）默认引导占位表情（导入个人图后可随时删除）。',
    coreInstalled: (d) => `[AGY Stickers] 核心插件已安装至: ${d}`,
    nextStep: '下一步：打开或刷新 Antigravity，在插件管理启用「AGY Stickers」，从侧边栏 + 菜单打开即可使用。',
    step1Core: '\n[1/2] 正在安装官方核心插件（零客户端修改：侧边栏工作台 + AI 零延迟发图 + 16 合 1 视觉打标）…',
    noDesktopCompat: '\n[2/2] 未检测到可兼容的本地桌面端 app.asar，已保留纯官方核心插件（可正常使用全部核心功能）。',
    macFuseSkip: '\n[2/2] 检测到当前 macOS 客户端启用了 ElectronAsarIntegrity 签名强校验，已自动跳过桌面修改以保安全，纯官方核心插件已就绪。',
    step2Header: '\n[2/2] 可选：桌面 UI 增强（纯 Node.js 本地扩展，随时可由 uninstall 一键按字节无损还原）',
    step2Unlock: '  可额外解锁：',
    step2Bullet1: '  - 输入框微信同款「打字联想梗图浮窗」（写代码与输入网址自动静默）',
    step2Bullet2: '  - 底栏左侧快捷表情入口（Alt+E，紧贴 + 按钮绝不挤占发送键）',
    step2Bullet3: '  - 自己发出的 :暗号: 在聊天气泡里直接显示原速 GIF 动图',
    step2Bullet4: '  - AI 回复表情隐藏斜体小字字幕，以 136px 无边框贴图展示',
    step2WinNote: '  注意：启用将修改本地 resources/app.asar 并自动重启 Antigravity，请先保存进行中的工作。',
    step2UnixNote: '  注意：启用将修改本地 resources/app.asar，建议先完全退出 Antigravity。',
    qDesktopRefresh: '\n检测到桌面 UI 增强已安装，是否刷新至最新版本？[Y/n]: ',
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
    qPurgeData: (d) => `\n是否连同删除本地图库与索引目录 (${d})？(默认回车彻底清空不留垃圾；如需保留请输入 N) [Y/n]: `,
    batchProgress: ({ batch, totalBatches, count }) => `[auto-tag] 正在识别第 ${batch}/${totalBatches} 批（${count} 张）…`,
    help: `AGY Stickers CLI v1.0.0 (MIT License · by Vort3x)

用法:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
      安装核心插件（--interactive 一体化向导含可选桌面增强）
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
      卸载插件（--interactive 默认彻底清空本地图库不留残留，输入 N 可保留图库）
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
      单独管理可选桌面 UI 增强
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
      批量扫描并四级去重导入本地梗图文件夹
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
      导入便携 ZIP 图包
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
      导出可分享 ZIP 图包
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
      通过标准环境变量（GEMINI_API_KEY / OPENAI_API_KEY）执行 16 合 1 省 Token 视觉打标
  node dist/cli.mjs stats [--data-dir <dir>]
      查看当前本地图库统计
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
  const st = fs.statSync(src);
  if (st.isDirectory()) {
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
    if (cur.startsWith('--')) {
      const eq = cur.indexOf('=');
      if (eq !== -1) {
        flags[cur.slice(2, eq)] = cur.slice(eq + 1);
      } else {
        const key = cur.slice(2);
        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      pos.push(cur);
    }
  }
  return { pos, flags };
}

function installPlugin(targetDir, { lang, dataDir } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  const srcRoot = resolveSourceRoot();
  const distServer = path.join(srcRoot, 'dist', 'server.mjs');
  if (!fs.existsSync(distServer)) {
    throw new Error(T.missingServer);
  }
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  if (path.resolve(srcRoot).toLowerCase() === dest.toLowerCase()) {
    console.log(T.alreadyInTarget(dest));
    return;
  }

  const runtimeItems = [
    'plugin.json',
    'hooks.json',
    'LICENSE',
    'README.md',
    'README.en.md',
    'assets',
    'rules',
    'skills',
    'dist',
    'install.bat',
    'install.sh',
    'uninstall.bat',
    'uninstall.sh',
  ];

  fs.mkdirSync(dest, { recursive: true });
  for (const item of runtimeItems) {
    const src = path.join(srcRoot, item);
    if (fs.existsSync(src)) {
      const dst = path.join(dest, item);
      if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });
      copyRecursiveSync(src, dst);
    }
  }

  // Generate standard plugin mcp_config.json from bundled zero-secret template
  const mcpSrc = [
    path.join(srcRoot, 'assets', 'mcp.template.json'),
    path.join(srcRoot, 'mcp_config.json'),
  ].find((p) => fs.existsSync(p));
  if (!mcpSrc) {
    throw new Error(T.missingMcpTpl);
  }
  fs.copyFileSync(mcpSrc, path.join(dest, 'mcp_config.json'));

  // Seed friendly 1-sticker starter placeholder ONLY for brand-new users without an existing library
  try {
    const store = new StickerStore(resolveDataDir(dataDir));
    if (store.ensureStarterSeeded(dest, { lang })) {
      console.log(T.seededStarter);
    }
  } catch {}

  console.log(T.coreInstalled(dest));
  console.log(T.nextStep);
}

async function promptYesNo(question, defaultYes = true) {
  if (!process.stdin.isTTY) return defaultYes;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const ans = (await rl.question(question)).trim().toLowerCase();
    if (!ans) return defaultYes;
    return ans === 'y' || ans === 'yes';
  } finally {
    rl.close();
  }
}

async function runInteractiveInstall({ targetDir, target, dataDir, coreOnly = false, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  console.log(T.step1Core);
  installPlugin(targetDir, { lang, dataDir });

  if (coreOnly || !process.stdin.isTTY) return;

  const st = statusDesktop({ target, dataDir });
  if (!st.found || !st.compatible) {
    console.log(T.noDesktopCompat);
    return;
  }
  if (process.platform === 'darwin' && hasMacAsarIntegrityFuse(st.target)) {
    console.log(T.macFuseSkip);
    return;
  }

  console.log(T.step2Header);
  console.log(T.step2Unlock);
  console.log(T.step2Bullet1);
  console.log(T.step2Bullet2);
  console.log(T.step2Bullet3);
  console.log(T.step2Bullet4);
  console.log(process.platform === 'win32' ? T.step2WinNote : T.step2UnixNote);

  const yes = await promptYesNo(st.installed ? T.qDesktopRefresh : T.qDesktopEnable, true);
  if (!yes) {
    console.log(T.desktopSkipped);
    return;
  }

  const res = applyDesktopAction('install', {
    target,
    dataDir,
    restart: process.platform === 'win32',
  });
  console.log(res.changed ? T.desktopWritten(res.target) : T.desktopUpToDate(res.target));
  if (process.platform !== 'win32') {
    console.log(T.restartHint);
  }
}

function uninstallPlugin(targetDir, { silentDesktopHint = false, purgeData = false, dataDir, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  if (!fs.existsSync(dest)) {
    console.log(T.notInstalled(dest));
  } else {
    fs.rmSync(dest, { recursive: true, force: true });
    console.log(T.uninstalledDir(dest));
  }

  const resolvedData = resolveDataDir(dataDir);
  if (purgeData) {
    if (fs.existsSync(resolvedData)) {
      fs.rmSync(resolvedData, { recursive: true, force: true });
      console.log(T.purgedData(resolvedData));
    }
  } else if (fs.existsSync(resolvedData)) {
    console.log(T.keptData(resolvedData));
    if (!silentDesktopHint && fs.existsSync(path.join(resolvedData, 'desktop-state.json'))) {
      console.log(T.desktopStillActive);
    }
  }
}

async function runInteractiveUninstall({ targetDir, target, dataDir, purgeFlag, keepDataFlag, lang } = {}) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  let desktopHandled = false;
  const st = statusDesktop({ target, dataDir });
  if (st.found && st.installed && process.stdin.isTTY) {
    console.log(T.uninstDesktopFound);
    if (process.platform === 'win32') {
      console.log(T.uninstWinNote);
    }
    const restore = await promptYesNo(T.qUninstDesktop, true);
    if (restore) {
      const res = applyDesktopAction('uninstall', {
        target,
        dataDir,
        restart: process.platform === 'win32',
      });
      console.log(res.changed ? T.desktopRestored(res.target) : T.desktopAlreadyStock(res.target));
      desktopHandled = true;
    }
  }

  const resolvedData = resolveDataDir(dataDir);
  let shouldPurge = false;
  if (purgeFlag) {
    shouldPurge = true;
  } else if (keepDataFlag) {
    shouldPurge = false;
  } else if (fs.existsSync(resolvedData) && process.stdin.isTTY) {
    // Default = Yes (clean wipe with zero leftover files when pressing Enter); user enters N to keep memes
    shouldPurge = await promptYesNo(T.qPurgeData(resolvedData), true);
  }

  uninstallPlugin(targetDir, {
    silentDesktopHint: desktopHandled,
    purgeData: shouldPurge,
    dataDir,
    lang,
  });
}

function printHelp(lang) {
  const T = CLI_TEXT[detectSystemLang(lang)];
  console.log(T.help);
}

async function main() {
  const { pos, flags } = parseFlags(process.argv.slice(2));
  const cmd = pos[0];
  const lang = flags.lang;
  const T = CLI_TEXT[detectSystemLang(lang)];

  if (!cmd || cmd === 'help' || flags.help) {
    printHelp(lang);
    return;
  }

  const dataDir = flags['data-dir'];

  if (cmd === 'install') {
    if (flags.interactive) {
      await runInteractiveInstall({
        targetDir: flags.dir,
        target: flags.target,
        dataDir,
        coreOnly: Boolean(flags['core-only']),
        lang,
      });
    } else {
      installPlugin(flags.dir, { lang, dataDir });
    }
    return;
  }

  if (cmd === 'uninstall') {
    if (flags.interactive) {
      await runInteractiveUninstall({
        targetDir: flags.dir,
        target: flags.target,
        dataDir,
        purgeFlag: Boolean(flags.purge),
        keepDataFlag: Boolean(flags['keep-data']),
        lang,
      });
    } else {
      uninstallPlugin(flags.dir, {
        purgeData: Boolean(flags.purge),
        dataDir,
        lang,
      });
    }
    return;
  }

  if (cmd === 'desktop') {
    const sub = pos[1];
    const target = flags.target;
    const restart = Boolean(flags.restart);
    if (sub === 'install') {
      const res = applyDesktopAction('install', { target, dataDir, restart });
      console.log(res.changed ? T.desktopWritten(res.target) : T.desktopUpToDate(res.target));
      if (!restart) console.log(T.restartHint);
      return;
    }
    if (sub === 'uninstall') {
      const res = applyDesktopAction('uninstall', { target, dataDir, restart });
      console.log(res.changed ? T.desktopRestored(res.target) : T.desktopAlreadyStock(res.target));
      if (!restart) console.log(T.restartHint);
      return;
    }
    if (sub === 'status') {
      console.log(JSON.stringify(statusDesktop({ target, dataDir }), null, 2));
      return;
    }
    if (sub === 'watch') {
      watchUntilUnlocked({ target, dataDir });
      return;
    }
    throw new Error(`Unknown desktop subcommand: ${sub}`);
  }

  const store = new StickerStore(dataDir);

  if (cmd === 'stats') {
    console.log(JSON.stringify({ dataDir: store.dataDir, ...store.stats() }, null, 2));
    return;
  }

  if (cmd === 'import-folder') {
    const folder = pos[1];
    if (!folder) throw new Error('Please specify a local folder path');
    const res = importLocalFolder(store, folder, {
      recursive: flags['no-recursive'] ? false : true,
      dedupePerceptual: flags['no-dedupe'] ? false : true,
      limit: Number(flags.limit) || 300,
    });
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  if (cmd === 'import-pack') {
    const zipPath = pos[1];
    if (!zipPath) throw new Error('Please specify a ZIP pack path');
    const res = importStickerPack(store, fs.readFileSync(path.resolve(zipPath)));
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  if (cmd === 'export-pack') {
    const res = exportStickerPack(store, { outPath: flags.out });
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  if (cmd === 'auto-tag') {
    const res = await runByokAutoTag(store, {
      provider: flags.provider || 'gemini',
      apiKey: flags['api-key'],
      baseUrl: flags['base-url'],
      model: flags.model,
      lang: detectSystemLang(lang),
      batchSize: Number(flags['batch-size']) || 16,
      onProgress: (info) => console.log(T.batchProgress(info)),
    });
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error(`[AGY Stickers Error] ${err.message}`);
  process.exit(1);
});
