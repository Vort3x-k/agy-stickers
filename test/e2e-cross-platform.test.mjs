import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { GifWriter } from 'omggif';
import { zipSync } from 'fflate';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { hasMacAsarIntegrityFuse } from '../src/desktop/manager.mjs';
import { formatShellNodeCommand } from '../src/core/runtime.mjs';
import { buildTarGz, collectReleaseEntries, splitTarPath, writeOctal } from '../scripts/release.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CLI_ENTRY = path.join(ROOT, 'src', 'cli.mjs');

function makePng(r, g, b, stripe = 0) {
  const png = new PNG({ width: 40, height: 40 });
  for (let y = 0; y < 40; y++) {
    for (let x = 0; x < 40; x++) {
      const i = (y * 40 + x) * 4;
      const hi = stripe && y > 24 && x > 10 && x < 30;
      png.data[i] = hi ? 255 - r : r;
      png.data[i + 1] = hi ? 255 - g : g;
      png.data[i + 2] = hi ? 255 - b : b;
      png.data[i + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

function makeJpg(r, g, b) {
  const data = Buffer.alloc(40 * 40 * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = 255;
  }
  return Buffer.from(jpeg.encode({ data, width: 40, height: 40 }, 88).data);
}

function makeAnimatedGif() {
  const buf = Buffer.alloc(4096);
  const palette = [0x111111, 0xf25c3b, 0x38bdf8, 0xf59e0b];
  const gw = new GifWriter(buf, 24, 24, { loop: 0, palette });
  for (let f = 0; f < 3; f++) {
    const idx = new Uint8Array(24 * 24).fill(0);
    for (let y = 4; y < 20; y++) {
      for (let x = 2 + f * 4; x < 10 + f * 4; x++) {
        idx[y * 24 + x] = (f % 3) + 1;
      }
    }
    gw.addFrame(0, 0, 24, 24, idx, { delay: 12 });
  }
  return buf.subarray(0, gw.end());
}

test('Cross-platform E2E: CLI install, mixed PNG/JPG/GIF import, plain & manifest ZIP, filmstrip tag loop, and clean uninstall', () => {
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-e2e-xplat-'));
  const pluginDir = path.join(sandbox, 'plugins', 'agy-stickers');
  const dataDir = path.join(sandbox, 'data', 'agy-stickers');
  const rawFolder = path.join(sandbox, 'raw-memes');
  fs.mkdirSync(rawFolder, { recursive: true });

  try {
    // 1. Real CLI install (exercises POSIX permissions & starter asset seeding across Linux/macOS/Windows)
    const runCli = (args) =>
      execFileSync(process.execPath, [CLI_ENTRY, ...args], {
        encoding: 'utf8',
        env: { ...process.env, AGY_STICKERS_LANG: 'en' },
      });

    runCli(['install', '--dir', pluginDir, '--data-dir', dataDir]);
    assert.equal(fs.existsSync(path.join(pluginDir, 'plugin.json')), true);
    assert.equal(fs.existsSync(path.join(pluginDir, 'hooks.json')), true);
    assert.equal(fs.existsSync(path.join(pluginDir, 'dist', 'server.mjs')), true);
    const installedReadmeEn = fs.readFileSync(path.join(pluginDir, 'README.md'), 'utf8');
    assert.equal(installedReadmeEn.includes('img.shields.io'), false, 'Installed Overview README must not contain remote shields.io badges');
    assert.equal(/<img\b|\!\[|docs\/banners/i.test(installedReadmeEn), false, 'Installed Overview README must stay image-free for Antigravity Plugins Manager');
    assert.equal(fs.existsSync(path.join(dataDir, 'library.json')), true);
    const seededLib = JSON.parse(fs.readFileSync(path.join(dataDir, 'library.json'), 'utf8'));
    assert.equal(seededLib.stickers.length, 16);
    assert.equal(seededLib.stickers.every((s) => s.isStarter && s.animated && !s.pendingTag), true);
    const starterMediaPath = path.join(dataDir, 'media', `${seededLib.stickers[0].hash}.${seededLib.stickers[0].ext}`);
    assert.equal(fs.existsSync(starterMediaPath), true);

    // 2. Import mixed .png + .jpg + animated .gif folder (plus 1 exact duplicate) -> keeps 16 starter GIFs until 1-click remove!
    const png1 = makePng(230, 70, 70, 1);
    const jpg1 = makeJpg(70, 190, 90);
    const gif1 = makeAnimatedGif();
    fs.writeFileSync(path.join(rawFolder, 'm1.png'), png1);
    fs.writeFileSync(path.join(rawFolder, 'm1_dup.png'), png1);
    fs.writeFileSync(path.join(rawFolder, 'm2.jpg'), jpg1);
    fs.writeFileSync(path.join(rawFolder, 'm3.gif'), gif1);

    const impOut = JSON.parse(runCli(['import-folder', rawFolder, '--data-dir', dataDir]));
    assert.equal(impOut.added, 3);
    assert.equal(impOut.skippedDuplicate, 1);
    const afterFirstImport = JSON.parse(fs.readFileSync(path.join(dataDir, 'library.json'), 'utf8'));
    assert.equal(afterFirstImport.stickers.length, 19);

    // 2.5 One-click remove starter pack via MCP ui_remove_demo_pack deletes ONLY the 16 starters, keeping user's 3 memes
    const { invokeTool: preInvoke } = createMcpHandler({ dataDir, pluginRoot: ROOT, seedStarter: false });
    const rmStarter = preInvoke('ui_remove_demo_pack', {}).structuredContent;
    assert.equal(rmStarter.removedCount, 16);
    const afterRemoveStarter = JSON.parse(fs.readFileSync(path.join(dataDir, 'library.json'), 'utf8'));
    assert.equal(afterRemoveStarter.stickers.length, 3);
    assert.equal(afterRemoveStarter.stickers.some((s) => s.isStarter), false);
    assert.equal(fs.existsSync(starterMediaPath), false);

    // 3. Import plain-image .zip (no manifest.json) containing fresh .png + .jpg
    const png2 = makePng(60, 120, 240, 1);
    const jpg2 = makeJpg(240, 190, 40);
    const plainZipPath = path.join(sandbox, 'plain-images.zip');
    fs.writeFileSync(
      plainZipPath,
      Buffer.from(
        zipSync(
          {
            'z1.png': new Uint8Array(png2.buffer, png2.byteOffset, png2.byteLength),
            'z2.jpg': new Uint8Array(jpg2.buffer, jpg2.byteOffset, jpg2.byteLength),
          },
          { level: 6 },
        ),
      ),
    );
    const zipImpOut = JSON.parse(runCli(['import-pack', plainZipPath, '--data-dir', dataDir]));
    assert.equal(zipImpOut.added, 2);
    assert.equal(zipImpOut.pendingTag, 2);

    // 4. Full MCP zero-key filmstrip contact sheet + batch tagging loop on all 5 untagged memes
    const { invokeTool } = createMcpHandler({ dataDir, pluginRoot: ROOT, seedStarter: false });
    const prep = invokeTool('prepare_tag_batch', { batch_size: 16, lang: 'en' }).structuredContent;
    assert.equal(prep.done, false);
    assert.equal(prep.sheet_items.length, 5);
    assert.equal(fs.existsSync(prep.contact_sheet_path), true);
    assert.equal(prep.sheet_items.some((it) => it.animated), true);

    const tags = prep.sheet_items.map((it, idx) => ({
      id: it.id,
      name: `Fresh Meme ${idx + 1}`,
      category: idx % 2 === 0 ? 'Confused' : 'Approved',
      keywords: `meme${idx + 1} reaction test ${it.animated ? 'gif motion' : 'static'}`,
    }));
    const applied = invokeTool('apply_tag_batch', {
      items: tags,
      cleanup_sheet_path: prep.contact_sheet_path,
    }).structuredContent;
    assert.equal(applied.updated, 5);
    assert.equal(applied.remaining_pending, 0);
    assert.equal(fs.existsSync(prep.contact_sheet_path), false);

    // 5. Export agy-stickers/1 manifest ZIP & re-import into a brand-new store
    const exportedZip = path.join(sandbox, 'exported-pack.zip');
    const expOut = JSON.parse(runCli(['export-pack', '--out', exportedZip, '--data-dir', dataDir]));
    assert.equal(expOut.count, 5); // 5 freshly tagged (starter auto-removed on first import)
    const dataDir2 = path.join(sandbox, 'data2', 'agy-stickers');
    const reImp = JSON.parse(runCli(['import-pack', exportedZip, '--data-dir', dataDir2]));
    assert.equal(reImp.added, 5);

    // 6. Uninstall --keep-data preserves library, then uninstall --purge wipes cleanly (isolated --config)
    const sandboxCfg = path.join(sandbox, 'config.json');
    runCli(['uninstall', '--dir', pluginDir, '--data-dir', dataDir, '--config', sandboxCfg]);
    assert.equal(fs.existsSync(pluginDir), false);
    assert.equal(fs.existsSync(dataDir), true);

    runCli(['uninstall', '--dir', pluginDir, '--data-dir', dataDir, '--config', sandboxCfg, '--purge']);
    assert.equal(fs.existsSync(dataDir), false);
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
});

test('macOS ElectronAsarIntegrity fuse detection safely blocks patching signed bundles', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-mac-fuse-'));
  try {
    const resDir = path.join(tmp, 'Contents', 'Resources');
    fs.mkdirSync(resDir, { recursive: true });
    const asarPath = path.join(resDir, 'app.asar');
    fs.writeFileSync(asarPath, 'dummy');
    const plistPath = path.join(tmp, 'Contents', 'Info.plist');

    fs.writeFileSync(plistPath, '<plist><dict><key>CFBundleName</key><string>Antigravity</string></dict></plist>');
    assert.equal(hasMacAsarIntegrityFuse(asarPath), false);

    fs.writeFileSync(plistPath, '<plist><dict><key>ElectronAsarIntegrity</key><dict/></dict></plist>');
    assert.equal(hasMacAsarIntegrityFuse(asarPath), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Symlinked entrypoints execute normally, installed configs pin Node binary safely, and stats stays read-only', () => {
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-symlink-e2e-'));
  const linkRoot = path.join(sandbox, 'linked-plugin');
  const pluginDir = path.join(sandbox, 'installed', 'agy-stickers');
  const dataDir = path.join(sandbox, 'data', 'agy-stickers');
  const linkDataDir = path.join(sandbox, 'symlink-data');
  const emptyStatsDir = path.join(sandbox, 'never-created-stats-dir');
  const sandboxCfg = path.join(sandbox, 'config.json');

  try {
    // 1. Real OS symlink (junction on Windows requires no admin; dir symlink on POSIX)
    fs.symlinkSync(ROOT, linkRoot, process.platform === 'win32' ? 'junction' : 'dir');

    // 1a. Built dist/hook.mjs MUST NOT silently exit with 0 bytes when invoked via symlink
    const hookOut = execFileSync(process.execPath, [path.join(linkRoot, 'dist', 'hook.mjs')], {
      input: JSON.stringify({
        hookEventName: 'SessionStart',
        conversationId: 'symlink-test',
        artifactDirectoryPath: sandbox,
      }),
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_DATA: linkDataDir, AGY_STICKERS_LANG: 'en' },
    });
    const hookResp = JSON.parse(hookOut.trim());
    assert.ok(Array.isArray(hookResp.injectSteps) && hookResp.injectSteps.length > 0, `symlinked dist/hook.mjs produced empty/invalid output: ${JSON.stringify(hookOut)}`);

    // 1b. Built dist/server.mjs MUST answer initialize JSON-RPC when invoked via symlink
    const initReq = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } },
    });
    const mcpOut = execFileSync(process.execPath, [path.join(linkRoot, 'dist', 'server.mjs'), `--data-dir=${linkDataDir}`], {
      input: `${initReq}\n`,
      encoding: 'utf8',
    });
    const mcpResp = JSON.parse(mcpOut.trim().split(/\r?\n/)[0]);
    assert.equal(mcpResp.id, 1);
    assert.equal(mcpResp.result?.serverInfo?.name, 'agy-stickers');

    // 1c. Built dist/sidecar.mjs --once MUST output JSON when invoked via symlink
    const sidecarOut = execFileSync(process.execPath, [path.join(linkRoot, 'dist', 'sidecar.mjs'), '--once'], {
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_DATA: linkDataDir, AGY_CDP_PORT: '1' },
    });
    const sidecarResp = JSON.parse(sidecarOut.trim());
    assert.equal(typeof sidecarResp.connected, 'boolean');

    // 2. Read-only `cli.mjs stats` MUST NOT create any directory on disk
    const statsOut = JSON.parse(
      execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'stats', '--data-dir', emptyStatsDir], {
        encoding: 'utf8',
      }),
    );
    assert.equal(statsOut.total, 0);
    assert.equal(fs.existsSync(emptyStatsDir), false, 'stats must not create dataDir on disk');

    // 3. Installed configs pin absolute process.execPath (while repo templates remain portable "node")
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', pluginDir, '--data-dir', dataDir], {
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_LANG: 'en' },
    });
    const installedMcp = JSON.parse(fs.readFileSync(path.join(pluginDir, 'mcp_config.json'), 'utf8'));
    assert.equal(installedMcp.mcpServers.agy_stickers.command, process.execPath);

    const installedHooks = JSON.parse(fs.readFileSync(path.join(pluginDir, 'hooks.json'), 'utf8'));
    const hookCmd = installedHooks['agy-stickers-instant-palette'].SessionStart[0].command;
    assert.equal(hookCmd.includes(process.execPath), true);

    // Execute the exact generated hooks.json shell command in pluginDir (verifies space-quoting works live!)
    const shellOut = execSync(hookCmd, {
      cwd: pluginDir,
      input: JSON.stringify({
        hookEventName: 'SessionStart',
        conversationId: 'hook-cmd-test',
        artifactDirectoryPath: sandbox,
      }),
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_DATA: dataDir, AGY_STICKERS_LANG: 'en' },
    });
    const shellResp = JSON.parse(shellOut.trim());
    assert.ok(Array.isArray(shellResp.injectSteps) && shellResp.injectSteps.length > 0, `generated hooks.json shell command failed: ${JSON.stringify(shellOut)}`);

    // Installed plugin dir includes agy-market.json & SECURITY.md
    assert.equal(fs.existsSync(path.join(pluginDir, 'agy-market.json')), true);
    assert.equal(fs.existsSync(path.join(pluginDir, 'SECURITY.md')), true);

    // Sidecar config also pins process.execPath
    execFileSync(
      process.execPath,
      [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-enable', '--dir', pluginDir, '--config', sandboxCfg],
      { encoding: 'utf8' },
    );
    const sidecarFile = path.join(pluginDir, 'sidecars', 'agy_stickers', 'sidecar.json');
    const installedSidecar = JSON.parse(fs.readFileSync(sidecarFile, 'utf8'));
    assert.equal(installedSidecar.command, process.execPath);

    // Repo templates remain untouched portable "node"
    const tplMcp = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'mcp.template.json'), 'utf8'));
    assert.equal(tplMcp.mcpServers.agy_stickers.command, 'node');
    assert.equal(JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'sidecar.template.json'), 'utf8')).command, 'node');
    assert.equal(JSON.parse(fs.readFileSync(path.join(ROOT, 'hooks.json'), 'utf8'))['agy-stickers-instant-palette'].SessionStart[0].command, 'node ./dist/hook.mjs');

    // plugin.json strictly obeys official 15-field Antigravity v1 schema allowlist
    const pluginAllowlist = new Set([
      '$schema', 'name', 'displayName', 'description', 'version', 'logo', 'author',
      'homepage', 'repository', 'suggestedPrompts', 'disabled', 'skills', 'license', 'keywords', 'extensions',
    ]);
    const pluginManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8'));
    for (const key of Object.keys(pluginManifest)) {
      assert.equal(pluginAllowlist.has(key), true, `Unknown plugin.json key: ${key}`);
    }

    // agy-market.json preserves sidecars across upgrades
    const marketMeta = JSON.parse(fs.readFileSync(path.join(ROOT, 'agy-market.json'), 'utf8'));
    assert.deepEqual(marketMeta.preservePaths, ['sidecars']);

    // Quoting unit checks across OSes (POSIX forbids unquoted \; win32 uses @"..." + "^%" for cmd metachars & throws on control chars/quotes)
    assert.equal(formatShellNodeCommand('/opt/homebrew/bin/node', './dist/hook.mjs', 'darwin'), '/opt/homebrew/bin/node ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\Program Files\\nodejs\\node.exe', './dist/hook.mjs', 'win32'), '"C:\\Program Files\\nodejs\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\Program Files (x86)\\nodejs\\node.exe', './dist/hook.mjs', 'win32'), '@"C:\\Program Files (x86)\\nodejs\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\A&B\\node.exe', './dist/hook.mjs', 'win32'), '@"C:\\A&B\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\Caret ^ Dir\\node.exe', './dist/hook.mjs', 'win32'), '@"C:\\Caret ^ Dir\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\Semi;Comma\\node.exe', './dist/hook.mjs', 'win32'), '@"C:\\Semi;Comma\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\%TEMP%\\node.exe', './dist/hook.mjs', 'win32'), '@"C:\\"^%"TEMP"^%"\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand("/opt/my node/o'neil/bin/node", './dist/hook.mjs', 'linux'), "'/opt/my node/o'\\''neil/bin/node' ./dist/hook.mjs");
    assert.equal(formatShellNodeCommand('/opt/a\\b/node', './dist/hook.mjs', 'linux'), "'/opt/a\\b/node' ./dist/hook.mjs");
    assert.throws(() => formatShellNodeCommand('C:\\bad\r\nnode.exe', './dist/hook.mjs', 'win32'), /control characters/);
    assert.throws(() => formatShellNodeCommand('node', './dist/hook.mjs\nwhoami', 'linux'), /control characters/);
    assert.throws(() => formatShellNodeCommand('C:\\bad"node.exe', './dist/hook.mjs', 'win32'), /double quotes/);

    if (process.platform === 'win32') {
      // Live bare cmd.exe /c AND /d /s /c execution with spaces, &, (), ^, @, ;, and %ENV% in node.exe path
      const specialDir = path.join(sandbox, 'A & B (x86) ^ @ ; %AGY_TEST_VAR%');
      fs.symlinkSync(path.dirname(process.execPath), specialDir, 'junction');
      try {
        const specialNode = path.join(specialDir, path.basename(process.execPath));
        const specialCmd = formatShellNodeCommand(specialNode, './dist/hook.mjs', 'win32');
        const payload = JSON.stringify({ hookEventName: 'SessionStart', conversationId: 'win-special', artifactDirectoryPath: sandbox });
        const env = { ...process.env, AGY_TEST_VAR: 'EXPANDED_BAD', AGY_STICKERS_DATA: dataDir, AGY_STICKERS_LANG: 'en' };
        const bareOut = execFileSync(process.env.ComSpec || 'cmd.exe', ['/c', specialCmd], {
          cwd: pluginDir, input: payload, encoding: 'utf8', env, windowsVerbatimArguments: true,
        });
        assert.ok(Array.isArray(JSON.parse(bareOut.trim()).injectSteps));
        const dscOut = execFileSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `"${specialCmd}"`], {
          cwd: pluginDir, input: payload, encoding: 'utf8', env, windowsVerbatimArguments: true,
        });
        assert.ok(Array.isArray(JSON.parse(dscOut.trim()).injectSteps));
      } finally {
        fs.rmdirSync(specialDir);
      }
    }
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
});

test('In-place install refreshes configs, symlinked uninstall detaches safely, and release tar builder enforces ustar rules', () => {
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-regress-'));
  try {
    // 1. In-place install on non-git plugin dir re-pins hooks.json (while preserving custom ENV= prefix) & sidecar.json and seeds starter
    const nonGitDir = path.join(sandbox, 'nongit', 'agy-stickers');
    const nonGitData = path.join(sandbox, 'nongit-data');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', nonGitDir, '--data-dir', nonGitData], {
      env: { ...process.env, AGY_STICKERS_LANG: 'en' },
    });
    fs.rmSync(nonGitData, { recursive: true, force: true });
    const ngHooksPath = path.join(nonGitDir, 'hooks.json');
    const ngHooks = JSON.parse(fs.readFileSync(ngHooksPath, 'utf8'));
    ngHooks['agy-stickers-instant-palette'].SessionStart[0].command = '@""^%"OLD"^%"\\node.exe" ./dist/hook.mjs';
    ngHooks['agy-stickers-instant-palette'].PreInvocation[0].command = 'AGY_STICKERS_LANG=zh node ./dist/hook.mjs';
    fs.writeFileSync(ngHooksPath, JSON.stringify(ngHooks, null, 2) + '\n', 'utf8');
    const ngSidecarDir = path.join(nonGitDir, 'sidecars', 'agy_stickers');
    fs.mkdirSync(ngSidecarDir, { recursive: true });
    const ngSidecarPath = path.join(ngSidecarDir, 'sidecar.json');
    fs.writeFileSync(ngSidecarPath, JSON.stringify({ name: 'agy_stickers', command: '/old/node', args: ['../../dist/sidecar.mjs'] }, null, 2), 'utf8');
    fs.rmSync(path.join(nonGitDir, 'mcp_config.json'));

    execFileSync(process.execPath, [path.join(nonGitDir, 'dist', 'cli.mjs'), 'install', '--dir', nonGitDir, '--data-dir', nonGitData], {
      env: { ...process.env, AGY_STICKERS_LANG: 'en' },
    });
    assert.equal(JSON.parse(fs.readFileSync(path.join(nonGitDir, 'mcp_config.json'), 'utf8')).mcpServers.agy_stickers.command, process.execPath);
    const repinnedHooks = JSON.parse(fs.readFileSync(ngHooksPath, 'utf8'));
    assert.equal(
      repinnedHooks['agy-stickers-instant-palette'].SessionStart[0].command,
      formatShellNodeCommand(process.execPath, './dist/hook.mjs'),
    );
    assert.equal(
      repinnedHooks['agy-stickers-instant-palette'].PreInvocation[0].command,
      'AGY_STICKERS_LANG=zh node ./dist/hook.mjs',
      'custom leading ENV= prefix must not be clobbered during re-pinning',
    );
    assert.equal(JSON.parse(fs.readFileSync(ngSidecarPath, 'utf8')).command, process.execPath);
    assert.equal(fs.existsSync(path.join(nonGitData, 'library.json')), true);

    // 2. In-place install on git checkout leaves hooks.json untouched while creating mcp_config.json & seeding starter
    const gitDir = path.join(sandbox, 'gitcopy', 'agy-stickers');
    const gitData = path.join(sandbox, 'gitcopy-data');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'install', '--dir', gitDir, '--data-dir', gitData], {
      env: { ...process.env, AGY_STICKERS_LANG: 'en' },
    });
    fs.rmSync(gitData, { recursive: true, force: true });
    fs.rmSync(path.join(gitDir, 'mcp_config.json'));
    fs.writeFileSync(path.join(gitDir, '.git'), 'gitdir: /mock\n', 'utf8');
    const gitHooksPath = path.join(gitDir, 'hooks.json');
    const portableHooks = JSON.stringify({ 'agy-stickers-instant-palette': { enabled: true, SessionStart: [{ type: 'command', command: 'node ./dist/hook.mjs', timeout: 5 }] } }, null, 2) + '\n';
    fs.writeFileSync(gitHooksPath, portableHooks, 'utf8');

    execFileSync(process.execPath, [path.join(gitDir, 'dist', 'cli.mjs'), 'install', '--dir', gitDir, '--data-dir', gitData], {
      env: { ...process.env, AGY_STICKERS_LANG: 'en' },
    });
    assert.equal(fs.readFileSync(gitHooksPath, 'utf8'), portableHooks);
    assert.equal(fs.existsSync(path.join(gitDir, 'mcp_config.json')), true);
    assert.equal(fs.existsSync(path.join(gitData, 'library.json')), true);

    // 3. Uninstall safely detaches dangling symlinks/junctions, symlinks pointing at cwd, handles missing HOME, and blocks parent of HOME
    const deadTarget = path.join(sandbox, 'dead-target');
    fs.mkdirSync(deadTarget);
    const danglingLink = path.join(sandbox, 'dangling-holder', 'agy-stickers');
    fs.mkdirSync(path.dirname(danglingLink), { recursive: true });
    fs.symlinkSync(deadTarget, danglingLink, process.platform === 'win32' ? 'junction' : 'dir');
    fs.rmdirSync(deadTarget);
    const isolatedCfg = path.join(sandbox, 'cfg.json');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', danglingLink, '--config', isolatedCfg]);
    assert.equal(fs.lstatSync(danglingLink, { throwIfNoEntry: false }), undefined);

    const cwdLink = path.join(sandbox, 'cwd-link-holder', 'agy-stickers');
    fs.mkdirSync(path.dirname(cwdLink), { recursive: true });
    fs.symlinkSync(ROOT, cwdLink, process.platform === 'win32' ? 'junction' : 'dir');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', cwdLink, '--config', isolatedCfg], { cwd: ROOT });
    assert.equal(fs.lstatSync(cwdLink, { throwIfNoEntry: false }), undefined);
    assert.equal(fs.existsSync(path.join(ROOT, 'plugin.json')), true);

    // Missing HOME/USERPROFILE must not throw ENOENT during uninstall; parent of HOME must be blocked
    const fakeHome = path.join(sandbox, 'missing-home-parent', 'missing-home');
    const missingPlugin = path.join(sandbox, 'absent-plugin', 'agy-stickers');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', missingPlugin, '--config', isolatedCfg], {
      env: { ...process.env, HOME: fakeHome, USERPROFILE: fakeHome },
    });
    fs.mkdirSync(path.dirname(fakeHome), { recursive: true });
    assert.throws(() => {
      execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall', '--dir', path.dirname(fakeHome), '--config', isolatedCfg], {
        env: { ...process.env, HOME: fakeHome, USERPROFILE: fakeHome },
        stdio: 'pipe',
      });
    });

    // Symlinked default plugin dir clears sidecar config because shouldTouchGlobalConfig runs BEFORE unlinking dest
    const realHome = path.join(sandbox, 'fake-real-home');
    const defaultPlugin = path.join(realHome, '.gemini', 'config', 'plugins', 'agy-stickers');
    const cfgDir = path.join(realHome, '.gemini', 'config');
    fs.mkdirSync(path.dirname(defaultPlugin), { recursive: true });
    fs.mkdirSync(cfgDir, { recursive: true });
    fs.symlinkSync(ROOT, defaultPlugin, process.platform === 'win32' ? 'junction' : 'dir');
    const defaultCfgPath = path.join(cfgDir, 'config.json');
    fs.writeFileSync(defaultCfgPath, JSON.stringify({ sidecars: { 'agy-stickers/agy_stickers': { enabled: true } } }, null, 2), 'utf8');
    execFileSync(process.execPath, [path.join(ROOT, 'dist', 'cli.mjs'), 'uninstall'], {
      env: { ...process.env, HOME: realHome, USERPROFILE: realHome, AGY_STICKERS_DATA: path.join(sandbox, 'never-data') },
    });
    assert.equal(fs.lstatSync(defaultPlugin, { throwIfNoEntry: false }), undefined);
    const updatedCfg = JSON.parse(fs.readFileSync(defaultCfgPath, 'utf8'));
    assert.equal(updatedCfg.sidecars['agy-stickers/agy_stickers'], undefined);

    // 4. Release builder checks: OS junk + .TMP filtered, dangling symlink throws, requireAll catches missing dist, splitTarPath & writeOctal & ustar dir headers
    const relRoot = path.join(sandbox, 'rel-root');
    fs.mkdirSync(path.join(relRoot, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(relRoot, 'assets', 'mcp.template.json'), '{"mcpServers":{}}\n', 'utf8');
    fs.writeFileSync(path.join(relRoot, 'assets', '.DS_Store'), 'junk');
    fs.writeFileSync(path.join(relRoot, 'assets', 'Thumbs.db'), 'junk');
    fs.writeFileSync(path.join(relRoot, 'assets', 'ehthumbs.db'), 'junk');
    fs.writeFileSync(path.join(relRoot, 'assets', 'desktop.ini'), 'junk');
    fs.writeFileSync(path.join(relRoot, 'assets', 'temp.TMP'), 'junk');
    const relEntries = collectReleaseEntries(relRoot);
    assert.equal(relEntries.some((e) => /\.ds_store|thumbs\.db|ehthumbs\.db|desktop\.ini|\.tmp$/i.test(e.relPosix)), false);
    assert.equal(relEntries.some((e) => e.relPosix === 'mcp_config.json'), true);
    assert.throws(() => collectReleaseEntries(relRoot, { requireAll: true }), /Missing required release path/);

    const deadRelTarget = path.join(sandbox, 'rel-dead');
    fs.mkdirSync(deadRelTarget);
    const deadRelLink = path.join(relRoot, 'assets', 'dangling');
    fs.symlinkSync(deadRelTarget, deadRelLink, process.platform === 'win32' ? 'junction' : 'dir');
    fs.rmdirSync(deadRelTarget);
    assert.throws(() => collectReleaseEntries(relRoot), /Refusing to pack symlink/);

    const longFull = `${'a'.repeat(120)}/${'b'.repeat(40)}/${'c'.repeat(20)}.txt`;
    const split = splitTarPath(longFull);
    assert.ok(Buffer.byteLength(split.prefix, 'utf8') <= 155);
    assert.ok(Buffer.byteLength(split.name, 'utf8') <= 100);
    assert.equal(`${split.prefix}/${split.name}`, longFull);

    assert.throws(() => writeOctal(Buffer.alloc(12), 0, 8, 0o10000000), /overflow/);

    const tarBuf = zlib.gunzipSync(buildTarGz([{ relPosix: 'assets/nested/file.txt', bytes: Buffer.from('hi'), mode: 0o100644 }], 'agy-stickers'));
    const headers = [];
    for (let off = 0; off + 512 <= tarBuf.length; ) {
      const hdr = tarBuf.subarray(off, off + 512);
      if (hdr.every((b) => b === 0)) break;
      const name = hdr.subarray(0, 100).toString('utf8').replace(/\0.*$/, '');
      const mode = parseInt(hdr.subarray(100, 108).toString('ascii').replace(/\0.*$/, '').trim(), 8);
      const size = parseInt(hdr.subarray(124, 136).toString('ascii').replace(/\0.*$/, '').trim(), 8);
      const typeflag = String.fromCharCode(hdr[156]);
      headers.push({ name, mode, size, typeflag });
      off += 512 + Math.ceil(size / 512) * 512;
    }
    assert.deepEqual(
      headers.map((h) => ({ name: h.name, mode: h.mode, typeflag: h.typeflag })),
      [
        { name: 'agy-stickers/', mode: 0o755, typeflag: '5' },
        { name: 'agy-stickers/assets/', mode: 0o755, typeflag: '5' },
        { name: 'agy-stickers/assets/nested/', mode: 0o755, typeflag: '5' },
        { name: 'agy-stickers/assets/nested/file.txt', mode: 0o644, typeflag: '0' },
      ],
    );
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
});
