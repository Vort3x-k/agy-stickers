import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

const INCLUDE = [
  'plugin.json',
  'hooks.json',
  'LICENSE',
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

const files = {};
const prefix = `agy-stickers-v${pkg.version}`;

function addPath(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return;
  const st = fs.statSync(abs);
  if (st.isDirectory()) {
    for (const entry of fs.readdirSync(abs)) {
      addPath(path.posix.join(rel.replace(/\\/g, '/'), entry));
    }
  } else {
    const zipKey = path.posix.join(prefix, rel.replace(/\\/g, '/'));
    const bytes = fs.readFileSync(abs);
    const u8 = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const mode = zipKey.endsWith('.sh') ? 0o100755 : 0o100644;
    files[zipKey] = [u8, { os: 3, attrs: mode << 16 }];
  }
}

for (const item of INCLUDE) addPath(item);

const mcpTemplate = path.join(ROOT, 'assets', 'mcp.template.json');
if (fs.existsSync(mcpTemplate)) {
  const bytes = fs.readFileSync(mcpTemplate);
  const u8 = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  files[path.posix.join(prefix, 'mcp_config.json')] = [u8, { os: 3, attrs: 0o100644 << 16 }];
}

const outDir = path.join(ROOT, 'release');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${prefix}.zip`);
const zipped = Buffer.from(zipSync(files, { level: 9 }));
fs.writeFileSync(outFile, zipped);
console.log(`[release] Packed ${Object.keys(files).length} files -> ${outFile} (${(zipped.length / 1024).toFixed(1)} KB)`);
