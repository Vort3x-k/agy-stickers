#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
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

function installPlugin(targetDir) {
  const srcRoot = resolveSourceRoot();
  const distServer = path.join(srcRoot, 'dist', 'server.mjs');
  if (!fs.existsSync(distServer)) {
    throw new Error('缺少 dist/server.mjs，请先运行 npm run build 或下载官方 Release 压缩包');
  }
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  if (path.resolve(srcRoot).toLowerCase() === dest.toLowerCase()) {
    console.log(`插件已位于目标目录: ${dest}`);
    return;
  }

  const runtimeItems = [
    'plugin.json',
    'hooks.json',
    'LICENSE',
    'README.md',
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
    throw new Error('缺少 assets/mcp.template.json，无法生成插件 MCP 配置');
  }
  fs.copyFileSync(mcpSrc, path.join(dest, 'mcp_config.json'));

  // Seed friendly 1-sticker starter placeholder ONLY for brand-new users without an existing library
  try {
    const store = new StickerStore();
    if (store.ensureStarterSeeded(dest)) {
      console.log('[AGY Stickers] 已为新用户放入 1 张「快传你的图！」默认引导占位表情（导入个人图后可随时删除）。');
    }
  } catch {}

  console.log(`[AGY Stickers] 核心插件已安装至: ${dest}`);
  console.log('下一步：打开或刷新 Antigravity，在插件管理启用「AGY Stickers 个人表情库」即可开用。');
}

async function promptYesNo(question, defaultYes = true) {
  if (!process.stdin.isTTY) return false;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const ans = (await rl.question(question)).trim().toLowerCase();
    if (!ans) return defaultYes;
    return ans === 'y' || ans === 'yes';
  } finally {
    rl.close();
  }
}

async function runInteractiveInstall({ targetDir, target, dataDir, coreOnly = false } = {}) {
  console.log('\n[1/2] 正在安装官方核心插件（零客户端修改：侧边栏工作台 + AI 零延迟发图 + 免 Key 识图）…');
  installPlugin(targetDir);

  if (coreOnly || !process.stdin.isTTY) return;

  const st = statusDesktop({ target, dataDir });
  if (!st.found || !st.compatible) {
    console.log('\n[2/2] 未检测到可兼容的本地桌面端 app.asar，已保留纯官方核心插件（可正常使用全部核心功能）。');
    return;
  }
  if (process.platform === 'darwin' && hasMacAsarIntegrityFuse(st.target)) {
    console.log('\n[2/2] 检测到当前 macOS 客户端启用了 ElectronAsarIntegrity 签名强校验，已自动跳过桌面修改以保安全，纯官方核心插件已就绪。');
    return;
  }

  console.log('\n[2/2] 可选：桌面 UI 增强（纯 Node.js 本地扩展，随时可由 uninstall 一键按字节无损还原）');
  console.log('  可额外解锁：');
  console.log('  - 输入框微信同款「打字联想表情浮窗」（写代码与打拼音自动静默）');
  console.log('  - 底栏左侧快捷表情入口（Alt+E，紧贴 + 按钮绝不挤占发送键）');
  console.log('  - 自己发出的 :暗号: 在聊天气泡里直接显示原速 GIF 动图');
  console.log('  - AI 回复表情隐藏斜体小字字幕，以 136px 无边框贴图展示');
  if (process.platform === 'win32') {
    console.log('  注意：启用将修改本地 resources/app.asar 并自动重启 Antigravity，请先保存进行中的工作。');
  } else {
    console.log('  注意：启用将修改本地 resources/app.asar，建议先完全退出 Antigravity。');
  }

  const yes = await promptYesNo(
    st.installed
      ? '\n检测到桌面 UI 增强已安装，是否刷新至最新版本？[Y/n]: '
      : '\n是否现在一并启用「桌面 UI 增强」？(回车默认启用，输入 N 跳过仅保留纯官方版) [Y/n]: ',
    true,
  );
  if (!yes) {
    console.log('已跳过桌面 UI 增强，当前为 100% 零侵入纯官方核心插件。日后如需启用，重新运行 install 脚本即可。');
    return;
  }

  const res = applyDesktopAction('install', {
    target,
    dataDir,
    restart: process.platform === 'win32',
  });
  console.log(
    res.changed
      ? `[AGY Stickers] 桌面 UI 增强已写入: ${res.target}`
      : `[AGY Stickers] 桌面 UI 增强已是最新状态: ${res.target}`,
  );
  if (process.platform !== 'win32') {
    console.log('请重新启动 Antigravity 生效。');
  }
}

function uninstallPlugin(targetDir, { silentDesktopHint = false } = {}) {
  const dest = path.resolve(targetDir || defaultPluginInstallDir());
  if (!fs.existsSync(dest)) {
    console.log(`未检测到已安装的插件目录: ${dest}`);
    return;
  }
  fs.rmSync(dest, { recursive: true, force: true });
  console.log(`[AGY Stickers] 已卸载插件目录: ${dest}`);
  console.log(`您的个人表情数据已安全保留于: ${resolveDataDir()}`);
  if (!silentDesktopHint && fs.existsSync(path.join(resolveDataDir(), 'desktop-state.json'))) {
    console.log('提示：检测到您此前启用了可选桌面 UI 增强，如需一并移除请运行 node dist/cli.mjs desktop uninstall。');
  }
}

async function runInteractiveUninstall({ targetDir, target, dataDir } = {}) {
  let desktopHandled = false;
  const st = statusDesktop({ target, dataDir });
  if (st.found && st.installed && process.stdin.isTTY) {
    console.log('\n检测到本机已启用可选「桌面 UI 增强」。');
    if (process.platform === 'win32') {
      console.log('注意：无损还原客户端 app.asar 将自动关闭并重启 Antigravity，请先保存进行中的工作。');
    }
    const restore = await promptYesNo('是否一并按字节无损卸载桌面 UI 增强？[Y/n]: ', true);
    if (restore) {
      const res = applyDesktopAction('uninstall', {
        target,
        dataDir,
        restart: process.platform === 'win32',
      });
      console.log(
        res.changed
          ? `[AGY Stickers] 桌面 UI 增强已无损还原: ${res.target}`
          : `[AGY Stickers] 客户端已是原版状态: ${res.target}`,
      );
      desktopHandled = true;
    }
  }
  uninstallPlugin(targetDir, { silentDesktopHint: desktopHandled });
}

function printHelp() {
  console.log(`AGY Stickers CLI v1.0.0 (MIT License)

用法:
  node dist/cli.mjs install [--interactive] [--core-only] [--dir <path>]   安装核心插件（--interactive 一体化向导含可选桌面增强）
  node dist/cli.mjs uninstall [--interactive] [--dir <path>]               卸载插件（保留个人表情数据；--interactive 可一并还原桌面增强）
  node dist/cli.mjs desktop install [--restart] [--target <app.asar>]      单独启用可选桌面 UI 增强
  node dist/cli.mjs desktop uninstall [--restart] [--target <app.asar>]    单独卸载桌面 UI 增强并无损还原
  node dist/cli.mjs desktop status [--target <app.asar>]                   查看桌面增强状态
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]              批量扫描去重导入本地表情文件夹
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]                   导入 ZIP 图包
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]           导出可分享 ZIP 图包
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model ...]      可选 BYOK 批量视觉打标
  node dist/cli.mjs stats [--data-dir <dir>]                               查看当前图库统计
`);
}

async function main() {
  const { pos, flags } = parseFlags(process.argv.slice(2));
  const cmd = pos[0];
  if (!cmd || cmd === 'help' || flags.help) {
    printHelp();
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
      });
    } else {
      installPlugin(flags.dir);
    }
    return;
  }
  if (cmd === 'uninstall') {
    if (flags.interactive) {
      await runInteractiveUninstall({
        targetDir: flags.dir,
        target: flags.target,
        dataDir,
      });
    } else {
      uninstallPlugin(flags.dir);
    }
    return;
  }

  if (cmd === 'desktop') {
    const sub = pos[1];
    const target = flags.target;
    const restart = Boolean(flags.restart);
    if (sub === 'install') {
      const res = applyDesktopAction('install', { target, dataDir, restart });
      console.log(
        res.changed
          ? `[AGY Stickers] 桌面 UI 增强已写入: ${res.target}`
          : `[AGY Stickers] 桌面 UI 增强已是最新状态: ${res.target}`,
      );
      if (!restart) console.log('请重启 Antigravity 生效。');
      return;
    }
    if (sub === 'uninstall') {
      const res = applyDesktopAction('uninstall', { target, dataDir, restart });
      console.log(
        res.changed
          ? `[AGY Stickers] 桌面 UI 增强已无损卸载: ${res.target}`
          : `[AGY Stickers] 桌面端未安装补丁，无需改动: ${res.target}`,
      );
      if (!restart) console.log('请重启 Antigravity 生效。');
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
    throw new Error(`未知 desktop 子命令: ${sub}`);
  }

  const store = new StickerStore(dataDir);

  if (cmd === 'stats') {
    console.log(JSON.stringify({ dataDir: store.dataDir, ...store.stats() }, null, 2));
    return;
  }

  if (cmd === 'import-folder') {
    const folder = pos[1];
    if (!folder) throw new Error('请指定本地文件夹路径');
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
    if (!zipPath) throw new Error('请指定 ZIP 图包路径');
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
      batchSize: Number(flags['batch-size']) || 16,
      onProgress: ({ batch, totalBatches, count }) => {
        console.log(`[auto-tag] 正在识别第 ${batch}/${totalBatches} 批（${count} 张）…`);
      },
    });
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  throw new Error(`未知命令: ${cmd}`);
}

main().catch((err) => {
  console.error(`[AGY Stickers 错误] ${err.message}`);
  process.exit(1);
});
