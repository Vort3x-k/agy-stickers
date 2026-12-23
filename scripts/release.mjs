import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';
import { isMainEntry } from '../src/core/runtime.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const INCLUDE = [
  'plugin.json',
  'hooks.json',
  'agy-market.json',
  'LICENSE',
  'SECURITY.md',
  'README.md',
  'README.zh-CN.md',
  'assets',
  'rules',
  'skills',
  'dist',
  'install.bat',
  'install.sh',
  'uninstall.bat',
  'uninstall.sh',
];

const REQUIRED_BUILT_FILES = [
  'dist/server.mjs',
  'dist/cli.mjs',
  'dist/hook.mjs',
  'dist/sidecar.mjs',
  'dist/studio.html',
];

const IGNORED_BASENAME_RE = /^(?:\.ds_store|thumbs\.db|ehthumbs\.db|desktop\.ini)$/i;

export function shouldIgnoreReleaseEntry(entryName) {
  const base = String(entryName || '');
  return IGNORED_BASENAME_RE.test(base) || base.toLowerCase().endsWith('.tmp');
}

export function writeOctal(buf, offset, length, value) {
  const maxDigits = length - 1;
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`Tar octal field must be a non-negative integer, got ${value}`);
  }
  const str = value.toString(8);
  if (str.length > maxDigits) {
    throw new RangeError(`Tar octal field overflow: ${value} (octal "${str}") exceeds ${maxDigits} digits`);
  }
  buf.write(str.padStart(maxDigits, '0'), offset, maxDigits, 'ascii');
  buf[offset + length - 1] = 0;
}

export function splitTarPath(fullPath) {
  if (Buffer.byteLength(fullPath, 'utf8') <= 100) {
    return { name: fullPath, prefix: '' };
  }
  for (let i = fullPath.lastIndexOf('/'); i > 0; i = fullPath.lastIndexOf('/', i - 1)) {
    const prefix = fullPath.slice(0, i);
    const name = fullPath.slice(i + 1);
    if (
      name.length > 0 &&
      Buffer.byteLength(name, 'utf8') <= 100 &&
      Buffer.byteLength(prefix, 'utf8') <= 155
    ) {
      return { name, prefix };
    }
  }
  throw new Error(`Tar entry path exceeds POSIX ustar limit: ${fullPath}`);
}

function makeTarHeader({ fullPath, mode, size, typeflag, mtimeSec }) {
  const { name, prefix } = splitTarPath(fullPath);
  const header = Buffer.alloc(512, 0);
  header.write(name, 0, 100, 'utf8');
  writeOctal(header, 100, 8, mode & 0o777);
  writeOctal(header, 108, 8, 0);
  writeOctal(header, 116, 8, 0);
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, mtimeSec);
  header.fill(0x20, 148, 156);
  header[156] = typeflag;
  header.write('ustar\0', 257, 6, 'ascii');
  header.write('00', 263, 2, 'ascii');
  if (prefix) header.write(prefix, 345, 155, 'utf8');

  let sum = 0;
  for (let i = 0; i < 512; i++) sum += header[i];
  header.write(sum.toString(8).padStart(6, '0'), 148, 6, 'ascii');
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

export function buildTarGz(items, rootPrefix) {
  const cleanRoot = String(rootPrefix || '').replace(/\/+$/, '');
  const chunks = [];
  const mtimeSec = Math.floor(Date.now() / 1000);
  const byLex = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

  const dirSet = new Set();
  if (cleanRoot) dirSet.add(cleanRoot);
  const sortedItems = [...items].sort((a, b) => byLex(a.relPosix, b.relPosix));
  for (const { relPosix } of sortedItems) {
    const parts = relPosix.split('/');
    let cur = cleanRoot;
    for (let i = 0; i < parts.length - 1; i++) {
      cur = cur ? `${cur}/${parts[i]}` : parts[i];
      dirSet.add(cur);
    }
  }

  for (const dir of [...dirSet].sort(byLex)) {
    chunks.push(
      makeTarHeader({
        fullPath: `${dir}/`,
        mode: 0o755,
        size: 0,
        typeflag: 0x35, // '5' directory
        mtimeSec,
      }),
    );
  }

  for (const { relPosix, bytes, mode } of sortedItems) {
    const fullPath = cleanRoot ? `${cleanRoot}/${relPosix}` : relPosix;
    chunks.push(
      makeTarHeader({
        fullPath,
        mode,
        size: bytes.length,
        typeflag: 0x30, // '0' regular file (never symlink/hardlink)
        mtimeSec,
      }),
      bytes,
    );
    const rem = bytes.length % 512;
    if (rem !== 0) chunks.push(Buffer.alloc(512 - rem, 0));
  }
  chunks.push(Buffer.alloc(1024, 0));
  return zlib.gzipSync(Buffer.concat(chunks), { level: 9 });
}

export function collectReleaseEntries(rootDir = ROOT, { requireAll = false } = {}) {
  const entries = [];
  const collectPath = (rel, isTopLevel = false) => {
    const abs = path.join(rootDir, rel);
    const st = fs.lstatSync(abs, { throwIfNoEntry: false });
    if (!st) {
      if (requireAll && isTopLevel) {
        throw new Error(`Missing required release path: ${rel}`);
      }
      return;
    }
    if (st.isSymbolicLink()) {
      throw new Error(`Refusing to pack symlink into release archive: ${rel}`);
    }
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(abs).sort()) {
        if (shouldIgnoreReleaseEntry(entry)) continue;
        collectPath(path.posix.join(rel.replace(/\\/g, '/'), entry), false);
      }
      return;
    }
    const relPosix = rel.replace(/\\/g, '/');
    if (shouldIgnoreReleaseEntry(path.posix.basename(relPosix))) return;
    const bytes = fs.readFileSync(abs);
    const mode = relPosix.endsWith('.sh') ? 0o100755 : 0o100644;
    entries.push({ relPosix, bytes, mode });
  };

  for (const item of INCLUDE) collectPath(item, true);

  if (requireAll) {
    const packed = new Set(entries.map((e) => e.relPosix));
    for (const req of REQUIRED_BUILT_FILES) {
      if (!packed.has(req)) {
        throw new Error(`Missing required build artifact "${req}". Run "npm run build" first.`);
      }
    }
  }

  // mcp_config.json stays out of Git; generate it inside release archives from assets/mcp.template.json.
  if (!entries.some((e) => e.relPosix === 'mcp_config.json')) {
    const mcpTemplate = path.join(rootDir, 'assets', 'mcp.template.json');
    if (!fs.existsSync(mcpTemplate)) {
      throw new Error('Missing assets/mcp.template.json; cannot generate mcp_config.json for release archives.');
    }
    entries.push({ relPosix: 'mcp_config.json', bytes: fs.readFileSync(mcpTemplate), mode: 0o100644 });
  }
  return entries;
}

export function buildMarketTarEntries(entries, rootDir = ROOT) {
  const overviewEntry = entries.find((e) => e.relPosix === 'assets/overview.en.md');
  const overviewPath = path.join(rootDir, 'assets', 'overview.en.md');
  const overviewBytes = overviewEntry
    ? overviewEntry.bytes
    : fs.existsSync(overviewPath)
      ? fs.readFileSync(overviewPath)
      : null;
  const out = [];
  let replacedReadme = false;
  for (const entry of entries) {
    if (entry.relPosix === 'README.zh-CN.md' || entry.relPosix === 'README.en.md') continue;
    if (entry.relPosix === 'README.md') {
      replacedReadme = true;
      out.push(overviewBytes ? { ...entry, bytes: overviewBytes } : entry);
      continue;
    }
    out.push(entry);
  }
  if (!replacedReadme && overviewBytes) {
    out.push({ relPosix: 'README.md', bytes: overviewBytes, mode: 0o100644 });
  }
  return out;
}

function main() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const entries = collectReleaseEntries(ROOT, { requireAll: true });

  const zipFiles = {};
  const zipPrefix = `agy-stickers-v${pkg.version}`;
  for (const { relPosix, bytes, mode } of entries) {
    const u8 = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    zipFiles[path.posix.join(zipPrefix, relPosix)] = [u8, { os: 3, attrs: mode << 16 }];
  }

  const outDir = path.join(ROOT, 'release');
  fs.mkdirSync(outDir, { recursive: true });
  // Remove stale versioned release zips so release/*.zip globs never mix old versions
  for (const name of fs.readdirSync(outDir)) {
    if (/^agy-stickers-v.+\.zip$/i.test(name)) {
      fs.rmSync(path.join(outDir, name), { force: true });
    }
  }

  const zipName = `${zipPrefix}.zip`;
  const zipPath = path.join(outDir, zipName);
  const zipped = Buffer.from(zipSync(zipFiles, { level: 9 }));
  fs.writeFileSync(zipPath, zipped);

  const tarEntries = buildMarketTarEntries(entries, ROOT);
  const tarName = 'agy-stickers.tar.gz';
  const tarPath = path.join(outDir, tarName);
  const targz = buildTarGz(tarEntries, 'agy-stickers');
  fs.writeFileSync(tarPath, targz);

  const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
  const sumsPath = path.join(outDir, 'SHA256SUMS.txt');
  fs.writeFileSync(
    sumsPath,
    `${sha256(zipped)}  ${zipName}\n${sha256(targz)}  ${tarName}\n`,
    'utf8',
  );

  console.log(`[release] Packed ${entries.length} files -> ${zipPath} (${(zipped.length / 1024).toFixed(1)} KB)`);
  console.log(`[release] Packed ${tarEntries.length} files -> ${tarPath} (${(targz.length / 1024).toFixed(1)} KB)`);
  console.log(`[release] Wrote checksums -> ${sumsPath}`);
}

if (isMainEntry(import.meta.url)) main();
