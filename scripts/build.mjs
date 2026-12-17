import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PKG_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
const VERSION_DEFINE = { __APP_VERSION__: JSON.stringify(PKG_VERSION) };

fs.mkdirSync(DIST, { recursive: true });

// CJS shim banner so bundled CJS libraries (pngjs, jpeg-js, omggif) work smoothly inside ESM output
const ESM_CJS_BANNER = `import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);`;

// 1. Bundle self-contained MCP server -> dist/server.mjs
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'mcp', 'server.mjs')],
  outfile: path.join(DIST, 'server.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  minify: true,
  treeShaking: true,
  define: VERSION_DEFINE,
  banner: { js: ESM_CJS_BANNER },
});

// 2. Bundle self-contained CLI -> dist/cli.mjs
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'cli.mjs')],
  outfile: path.join(DIST, 'cli.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  minify: true,
  treeShaking: true,
  define: VERSION_DEFINE,
  banner: { js: ESM_CJS_BANNER },
});

// 2.5 Bundle ultra-fast zero-tool-call Hook -> dist/hook.mjs (minified for minimal cold start!)
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'hook', 'pre-invocation.mjs')],
  outfile: path.join(DIST, 'hook.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  minify: true,
});

// 2.7 Bundle optional zero-patch Sidecar + CDP desktop bridge -> dist/sidecar.mjs
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'sidecar', 'server.mjs')],
  outfile: path.join(DIST, 'sidecar.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  minify: true,
  treeShaking: true,
  define: VERSION_DEFINE,
  banner: { js: ESM_CJS_BANNER },
});

// 3. Bundle official @modelcontextprotocol/ext-apps Studio UI into single self-contained HTML -> dist/studio.html
const uiJsResult = await esbuild.build({
  entryPoints: [path.join(ROOT, 'src', 'ui', 'main.js')],
  bundle: true,
  write: false,
  platform: 'browser',
  format: 'esm',
  target: 'es2022',
  minify: true,
  define: VERSION_DEFINE,
});

const bundledJs = uiJsResult.outputFiles[0].text;
const css = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'styles.css'), 'utf8');
const htmlTemplate = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'index.html'), 'utf8');

const finalHtml = htmlTemplate
  .replace('/* __INLINE_CSS__ */', () => css)
  .replace('/* __INLINE_JS__ */', () => bundledJs);

fs.writeFileSync(path.join(DIST, 'studio.html'), finalHtml, 'utf8');

const sizes = ['server.mjs', 'cli.mjs', 'hook.mjs', 'sidecar.mjs', 'studio.html'].map((name) => {
  const kb = (fs.statSync(path.join(DIST, name)).size / 1024).toFixed(1);
  return `${name} (${kb} KB)`;
});
console.log('[build] Done:', sizes.join(' · '));
