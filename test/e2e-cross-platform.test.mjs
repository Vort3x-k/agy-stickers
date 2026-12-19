import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { GifWriter } from 'omggif';
import { zipSync } from 'fflate';
import { createMcpHandler } from '../src/mcp/server.mjs';
import { hasMacAsarIntegrityFuse } from '../src/desktop/manager.mjs';
import { formatShellNodeCommand } from '../src/core/runtime.mjs';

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
    assert.equal(fs.existsSync(path.join(dataDir, 'library.json')), true);
    const seededLib = JSON.parse(fs.readFileSync(path.join(dataDir, 'library.json'), 'utf8'));
    assert.equal(seededLib.stickers.length, 1);
    assert.equal(seededLib.stickers[0].isStarter, true);
    const starterMediaPath = path.join(dataDir, 'media', `${seededLib.stickers[0].hash}.${seededLib.stickers[0].ext}`);
    assert.equal(fs.existsSync(starterMediaPath), true);

    // 2. Import mixed .png + .jpg + animated .gif folder (plus 1 exact duplicate) -> auto-removes starter!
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
    assert.equal(afterFirstImport.stickers.length, 3);
    assert.equal(afterFirstImport.stickers.some((s) => s.isStarter), false);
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
      input: JSON.stringify({ event: 'SessionStart', conversation_id: 'symlink-test' }),
      encoding: 'utf8',
      env: { ...process.env, AGY_STICKERS_DATA_DIR: linkDataDir, AGY_STICKERS_LANG: 'en' },
    });
    assert.ok(hookOut.trim().startsWith('{'), `symlinked dist/hook.mjs produced empty/invalid output: ${JSON.stringify(hookOut)}`);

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
      env: { ...process.env, AGY_STICKERS_DATA_DIR: linkDataDir, AGY_CDP_PORT: '1' },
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
    const shellOut = execFileSync(
      process.platform === 'win32' ? 'cmd.exe' : 'sh',
      process.platform === 'win32' ? ['/c', hookCmd] : ['-c', hookCmd],
      {
        cwd: pluginDir,
        input: JSON.stringify({ event: 'SessionStart', conversation_id: 'hook-cmd-test' }),
        encoding: 'utf8',
        env: { ...process.env, AGY_STICKERS_DATA_DIR: dataDir, AGY_STICKERS_LANG: 'en' },
      },
    );
    assert.ok(shellOut.trim().startsWith('{'), `generated hooks.json shell command failed: ${JSON.stringify(shellOut)}`);

    // Sidecar config also pins process.execPath
    execFileSync(
      process.execPath,
      [path.join(ROOT, 'dist', 'cli.mjs'), 'desktop', 'sidecar-enable', '--dir', pluginDir, '--config', sandboxCfg],
      { encoding: 'utf8' },
    );
    const installedSidecar = JSON.parse(fs.readFileSync(path.join(pluginDir, 'sidecars', 'agy_stickers', 'sidecar.json'), 'utf8'));
    assert.equal(installedSidecar.command, process.execPath);

    // Repo templates remain untouched portable "node"
    assert.equal(JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'mcp.template.json'), 'utf8')).mcpServers.agy_stickers.command, 'node');
    assert.equal(JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'sidecar.template.json'), 'utf8')).command, 'node');
    assert.equal(JSON.parse(fs.readFileSync(path.join(ROOT, 'hooks.json'), 'utf8'))['agy-stickers-instant-palette'].SessionStart[0].command, 'node ./dist/hook.mjs');

    // Quoting unit checks across OSes
    assert.equal(formatShellNodeCommand('/opt/homebrew/bin/node', './dist/hook.mjs', 'darwin'), '/opt/homebrew/bin/node ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand('C:\\Program Files\\nodejs\\node.exe', './dist/hook.mjs', 'win32'), '"C:\\Program Files\\nodejs\\node.exe" ./dist/hook.mjs');
    assert.equal(formatShellNodeCommand("/opt/my node/o'neil/bin/node", './dist/hook.mjs', 'linux'), "'/opt/my node/o'\\''neil/bin/node' ./dist/hook.mjs");
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
});
