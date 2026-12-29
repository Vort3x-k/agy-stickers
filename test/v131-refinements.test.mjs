import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { PNG } from 'pngjs';
import { createMcpHandler } from '../src/mcp/server.mjs';
import {
  classifyTransferFiles,
  createDropUploader,
  detectFileMagicFromBytes,
  resolveDroppedFiles,
  sniffFileKind,
} from '../src/ui/drop-upload.js';
import { buildMainBridgeSnippet } from '../src/desktop/bridge.mjs';
import { buildCdpOverlayScript, buildPreloadOverlaySnippet } from '../src/desktop/overlay.mjs';
import { SidecarController } from '../src/sidecar/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function makeBytes(list) {
  return Uint8Array.from(list);
}

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52];
const JPG_MAGIC = [0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46];
const GIF87_MAGIC = [0x47, 0x49, 0x46, 0x38, 0x37, 0x61, 0x01, 0x00, 0x01, 0x00];
const GIF89_MAGIC = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00];
const WEBP_MAGIC = [0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20];
const ZIP_MAGIC = [0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00];

function makeMockSliceFile({ name = '', size = 1024, type = '', bytes = [], useFileReaderOnly = false, throwOnSlice = false, rejectRead = false } = {}) {
  const data = Uint8Array.from(bytes);
  const sliceCalls = [];
  const f = {
    name,
    size,
    type,
    _sliceCalls: sliceCalls,
  };
  if (throwOnSlice) {
    f.slice = () => {
      throw new Error('slice boom');
    };
    return f;
  }
  f.slice = (start = 0, end = data.length) => {
    sliceCalls.push([start, end]);
    const sub = data.slice(start, end);
    if (useFileReaderOnly) {
      return { _bytes: sub };
    }
    return {
      arrayBuffer: async () => {
        if (rejectRead) throw new Error('read boom');
        return sub.buffer.slice(sub.byteOffset, sub.byteOffset + sub.byteLength);
      },
    };
  };
  return f;
}

function withTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-v131-ref-'));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function withTempDirAsync(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-v131-ref-'));
  try {
    return await fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function makeSolidPng(r, g, b, w = 16, h = 16) {
  const png = new PNG({ width: w, height: h });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

// ── Requirement 1: MCP ToolAnnotations ──

test('R1: all 31 MCP tools expose exact standard ToolAnnotations across repeated calls and locale switches', () => {
  const RO_LOCAL = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
  const RO_REMOTE = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };
  const WRITE_IDEM = { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false };
  const WRITE_NONIDEM = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
  const WRITE_REMOTE = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true };
  const DESTRUCTIVE = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false };

  const expected = {
    open_studio: RO_LOCAL,
    pick_sticker: RO_LOCAL,
    search_stickers: RO_LOCAL,
    get_sticker: RO_LOCAL,
    ui_list: RO_LOCAL,
    ui_media: RO_LOCAL,
    ui_media_batch: RO_LOCAL,
    ui_byok_env: RO_LOCAL,
    ui_analyze_sheet: RO_LOCAL,
    ui_byok_models: RO_REMOTE,
    collect_sticker: WRITE_IDEM,
    import_folder: WRITE_NONIDEM,
    apply_tag_batch: WRITE_IDEM,
    import_pack: WRITE_IDEM,
    ui_save_prefs: WRITE_IDEM,
    ui_cooldown_reset: WRITE_IDEM,
    ui_load_demo_pack: WRITE_IDEM,
    update_sticker: WRITE_NONIDEM,
    prepare_tag_batch: WRITE_NONIDEM,
    export_pack: WRITE_NONIDEM,
    ui_upload_files: WRITE_NONIDEM,
    ui_update: WRITE_NONIDEM,
    ui_import_zip: WRITE_NONIDEM,
    ui_export_zip: WRITE_NONIDEM,
    ui_toggle_pin: WRITE_NONIDEM,
    ui_recover_orphans: WRITE_NONIDEM,
    ui_byok_tag: WRITE_REMOTE,
    delete_sticker: DESTRUCTIVE,
    ui_delete: DESTRUCTIVE,
    ui_delete_batch: DESTRUCTIVE,
    ui_remove_demo_pack: DESTRUCTIVE,
    ui_split_sheet: DESTRUCTIVE,
  };

  withTempDir((tmp) => {
    const { handleMessage } = createMcpHandler({ dataDir: tmp, pluginRoot: ROOT, seedStarter: false });
    const list1 = handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/list' }).result.tools;
    assert.equal(list1.length, 32);

    const llmVisible = list1.filter((t) => !t._meta?.ui?.visibility?.includes('app'));
    const appOnly = list1.filter((t) => t._meta?.ui?.visibility?.includes('app'));
    assert.equal(llmVisible.length, 12);
    assert.equal(appOnly.length, 20);

    const seen = new Set();
    for (const tool of list1) {
      assert.ok(Object.hasOwn(expected, tool.name), `Unexpected tool name: ${tool.name}`);
      assert.equal(seen.has(tool.name), false, `Duplicate tool name: ${tool.name}`);
      seen.add(tool.name);
      assert.deepEqual(
        tool.annotations,
        expected[tool.name],
        `Annotations mismatch for ${tool.name}`,
      );
      assert.deepEqual(
        Object.keys(tool.annotations).sort(),
        ['destructiveHint', 'idempotentHint', 'openWorldHint', 'readOnlyHint'],
      );
    }
    assert.equal(seen.size, 32);

    // Switch prefs language and ensure open_studio localization preserves annotations verbatim
    handleMessage({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: 'ui_save_prefs', arguments: { lang: 'zh' } },
    });
    const list2 = handleMessage({ jsonrpc: '2.0', id: 3, method: 'tools/list' }).result.tools;
    const studioZh = list2.find((t) => t.name === 'open_studio');
    assert.equal(studioZh._meta['com.google.antigravity/ui'].entrypoints[0].title, '个人表情库');
    assert.deepEqual(studioZh.annotations, RO_LOCAL);
    assert.equal(list2.find((t) => t.name === 'prepare_tag_batch').annotations.readOnlyHint, false);
    assert.equal(list2.find((t) => t.name === 'ui_split_sheet').annotations.destructiveHint, true);

    // External caller mutation attempt must not corrupt subsequent tools/list results
    try { list1[0].annotations.readOnlyHint = false; } catch {}
    const list3 = handleMessage({ jsonrpc: '2.0', id: 4, method: 'tools/list' }).result.tools;
    assert.equal(list3.find((t) => t.name === list1[0].name).annotations.readOnlyHint, expected[list1[0].name].readOnlyHint);
  });
});

// ── Requirement 2A: Magic-byte sniffing, classification, drop collection, upload normalization ──

test('R2A: detectFileMagicFromBytes handles views with non-zero byteOffset, ArrayBuffer, truncations, and false positives', () => {
  assert.equal(detectFileMagicFromBytes(makeBytes(PNG_MAGIC)), 'png');
  assert.equal(detectFileMagicFromBytes(makeBytes(PNG_MAGIC).buffer), 'png');
  assert.equal(detectFileMagicFromBytes(makeBytes(JPG_MAGIC)), 'jpg');
  assert.equal(detectFileMagicFromBytes(makeBytes(GIF87_MAGIC)), 'gif');
  assert.equal(detectFileMagicFromBytes(makeBytes(GIF89_MAGIC)), 'gif');
  assert.equal(detectFileMagicFromBytes(makeBytes(WEBP_MAGIC)), 'webp');
  assert.equal(detectFileMagicFromBytes(makeBytes(ZIP_MAGIC)), 'zip');

  // Non-zero byteOffset subarray must inspect view bytes, not backing buffer offset 0
  const backing = new Uint8Array([...makeBytes(JPG_MAGIC), ...makeBytes(PNG_MAGIC)]);
  const pngView = backing.subarray(JPG_MAGIC.length, JPG_MAGIC.length + PNG_MAGIC.length);
  assert.equal(detectFileMagicFromBytes(pngView), 'png');
  const riffWaveBacking = new Uint8Array([0x00, 0x00, 0x52, 0x49, 0x46, 0x46, 0x24, 0, 0, 0, 0x57, 0x41, 0x56, 0x45]);
  assert.equal(detectFileMagicFromBytes(riffWaveBacking.subarray(2)), null);

  // Truncated / malformed / non-binary inputs
  assert.equal(detectFileMagicFromBytes(makeBytes(PNG_MAGIC.slice(0, 7))), null);
  assert.equal(detectFileMagicFromBytes(makeBytes(JPG_MAGIC.slice(0, 2))), null);
  assert.equal(detectFileMagicFromBytes(makeBytes(GIF89_MAGIC.slice(0, 5))), null);
  assert.equal(detectFileMagicFromBytes(makeBytes(WEBP_MAGIC.slice(0, 11))), null);
  assert.equal(detectFileMagicFromBytes(makeBytes(ZIP_MAGIC.slice(0, 3))), null);
  assert.equal(detectFileMagicFromBytes(makeBytes([0x47, 0x49, 0x46, 0x39, 0x39, 0x61])), null); // GIF99a
  assert.equal(detectFileMagicFromBytes(makeBytes([0x50, 0x4b, 0x05, 0x06, 0, 0])), null); // empty zip EOCD
  assert.equal(detectFileMagicFromBytes(new Uint8Array(0)), null);
  assert.equal(detectFileMagicFromBytes(null), null);
  assert.equal(detectFileMagicFromBytes(undefined), null);
  assert.equal(detectFileMagicFromBytes('PNG'), null);
});

test('R2A: sniffFileKind reads at most 16 bytes, supports FileReader fallback, and fails closed without hanging', async () => {
  const prevFR = globalThis.FileReader;
  try {
    const f = makeMockSliceFile({ name: 'cache', size: 10 * 1024 * 1024, bytes: PNG_MAGIC });
    assert.equal(await sniffFileKind(f), 'png');
    assert.deepEqual(f._sliceCalls, [[0, 16]]);

    // FileReader fallback success
    globalThis.FileReader = class {
      readAsArrayBuffer(blob) {
        this.result = blob._bytes.buffer.slice(blob._bytes.byteOffset, blob._bytes.byteOffset + blob._bytes.byteLength);
        queueMicrotask(() => this.onload?.());
      }
    };
    const fReaderOk = makeMockSliceFile({ name: 'cache', bytes: WEBP_MAGIC, useFileReaderOnly: true });
    assert.equal(await sniffFileKind(fReaderOk), 'webp');

    // FileReader onabort must resolve null rather than hang
    globalThis.FileReader = class {
      readAsArrayBuffer() {
        queueMicrotask(() => this.onabort?.());
      }
    };
    assert.equal(await sniffFileKind(fReaderOk), null);

    // FileReader sync throw must resolve null
    globalThis.FileReader = class {
      readAsArrayBuffer() {
        throw new Error('FR boom');
      }
    };
    assert.equal(await sniffFileKind(fReaderOk), null);

    // Missing slice, slice throw, rejected arrayBuffer
    delete globalThis.FileReader;
    assert.equal(await sniffFileKind({ name: 'light.png', size: 100 }), null);
    assert.equal(await sniffFileKind(makeMockSliceFile({ throwOnSlice: true, bytes: PNG_MAGIC })), null);
    assert.equal(await sniffFileKind(makeMockSliceFile({ rejectRead: true, bytes: PNG_MAGIC })), null);
    assert.equal(await sniffFileKind(null), null);
  } finally {
    globalThis.FileReader = prevFR;
  }
});

test('R2A: classifyTransferFiles preserves order, snapshots live lists, ignores dotfiles/unsupported exts, and sniffs extensionless caches', async () => {
  const knownZip = { name: 'pack.ZIP', size: 500, type: '' };
  const mimeZip = { name: 'archive', size: 500, type: 'application/x-zip-compressed' };
  const lightImg = { name: 'no_slice.png', size: 100, type: '' };
  const mimeImg = { name: '', size: 100, type: 'image/webp' };
  const extlessPng = makeMockSliceFile({ name: '  cache_abc  ', size: 600, type: 'application/octet-stream', bytes: PNG_MAGIC });
  const extlessZip = makeMockSliceFile({ name: 'cached_pack', size: 900, type: '', bytes: ZIP_MAGIC });
  const unnamedGif = makeMockSliceFile({ name: '   ', size: 300, type: '', bytes: GIF89_MAGIC });
  const extlessGarbage = makeMockSliceFile({ name: 'README', size: 200, type: '', bytes: [0x48, 0x65, 0x6c, 0x6c, 0x6f] });
  const dotfilePng = makeMockSliceFile({ name: '.DS_Store', size: 200, type: '', bytes: PNG_MAGIC });
  const spacedDotfile = makeMockSliceFile({ name: '  .hidden', size: 200, type: '', bytes: PNG_MAGIC });
  const txtPng = makeMockSliceFile({ name: 'fake.txt', size: 200, type: 'text/plain', bytes: PNG_MAGIC });
  const jsonPng = makeMockSliceFile({ name: 'meta.json', size: 200, type: 'application/json', bytes: PNG_MAGIC });
  const pdfFile = makeMockSliceFile({ name: 'doc.pdf', size: 200, type: 'application/pdf', bytes: PNG_MAGIC });
  const mp4File = makeMockSliceFile({ name: 'clip.mp4', size: 200, type: 'video/mp4', bytes: PNG_MAGIC });
  const exeFile = makeMockSliceFile({ name: 'bin.exe', size: 200, type: '', bytes: ZIP_MAGIC });
  const emptyFile = { name: 'zero.png', size: 0, type: 'image/png' };

  const liveList = [
    null,
    emptyFile,
    knownZip,
    lightImg,
    dotfilePng,
    spacedDotfile,
    extlessPng,
    txtPng,
    jsonPng,
    pdfFile,
    mp4File,
    exeFile,
    mimeZip,
    mimeImg,
    extlessGarbage,
    extlessZip,
    unnamedGif,
  ];
  const promise = classifyTransferFiles(liveList);
  liveList.length = 0; // Simulate synchronous list clear
  const { zips, images } = await promise;
  assert.deepEqual(zips, [knownZip, mimeZip, extlessZip]);
  assert.deepEqual(images, [lightImg, extlessPng, mimeImg, unnamedGif]);
});

test('R2A: resolveDroppedFiles collects valid extensionless media from webkitGetAsEntry and FileSystemHandle while skipping non-media & junk files', async () => {
  const makeEntry = (fullPath, name, tag, bytes = null) => ({
    isFile: true,
    isDirectory: false,
    name,
    fullPath,
    file(cb) {
      const f = bytes ? makeMockSliceFile({ name, size: 1024, bytes }) : { name, size: 1024 };
      f._tag = tag;
      cb(f);
    },
  });
  const makeDir = (name, children) => ({
    isFile: false,
    isDirectory: true,
    name,
    createReader() {
      let sent = false;
      return {
        readEntries(cb) {
          if (sent) return cb([]);
          sent = true;
          cb(children);
        },
      };
    },
  });

  const entryRoot = makeDir('wechat_cache', [
    makeEntry('/wechat_cache/abc123', 'abc123', 'extless1', PNG_MAGIC),
    makeEntry('/wechat_cache/plain_cache', 'plain_cache', 'extless_junk', [0x48, 0x45, 0x4c, 0x4c, 0x4f]),
    makeEntry('/wechat_cache/.DS_Store', '.DS_Store', 'dot'),
    makeEntry('/wechat_cache/Thumbs.db', 'Thumbs.db', 'thumbs'),
    makeEntry('/wechat_cache/notes.txt', 'notes.txt', 'txt'),
    makeEntry('/wechat_cache/ok.gif', 'ok.gif', 'gif'),
    makeDir('__MACOSX', [makeEntry('/wechat_cache/__MACOSX/junk', 'junk', 'mac', PNG_MAGIC)]),
  ]);
  const res1 = await resolveDroppedFiles({ dropItems: [{ entry: entryRoot }], fallbackFiles: [] });
  assert.deepEqual(res1.map((f) => f._tag), ['extless1', 'gif']);

  const handleRoot = {
    kind: 'directory',
    name: 'dir',
    async *values() {
      yield {
        kind: 'file',
        name: '无后缀表情',
        async getFile() {
          const f = makeMockSliceFile({ name: '无后缀表情', size: 2048, bytes: WEBP_MAGIC });
          f._tag = 'utf8_extless';
          return f;
        },
      };
      yield { kind: 'file', name: '.env', async getFile() { return { name: '.env', size: 200, _tag: 'dot' }; } };
      yield { kind: 'file', name: 'bad.json', async getFile() { return { name: 'bad.json', size: 200, _tag: 'json' }; } };
    },
  };
  const res2 = await resolveDroppedFiles({ dropItems: [{ handlePromise: Promise.resolve(handleRoot) }], fallbackFiles: [] });
  assert.deepEqual(res2.map((f) => f._tag), ['utf8_extless']);
});

test('R2A: createDropUploader normalizes extensionless/unnamed filenames, probes sniffed PNG/JPG sheets, and serializes concurrent calls', async () => {
  const prevDoc = globalThis.document;
  const prevFR = globalThis.FileReader;
  const prevImg = globalThis.Image;

  const toastEl = { textContent: '', classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
  globalThis.document = { getElementById: (id) => (id === 'toast' ? toastEl : null) };
  globalThis.FileReader = class {
    readAsDataURL(file) {
      this.result = `data:application/octet-stream;base64,${file._b64 || 'AAAA'}`;
      queueMicrotask(() => this.onload?.());
    }
  };
  globalThis.Image = class {
    set src(url) {
      const isBig = url.includes('SHEET_BIG');
      this.naturalWidth = isBig ? 320 : 120;
      this.naturalHeight = isBig ? 240 : 120;
      queueMicrotask(() => this.onload?.());
    }
  };

  try {
    let activeCalls = 0;
    let maxConcurrent = 0;
    let failOnce = false;
    const uploaded = [];
    const analyzed = [];
    const detected = [];

    const uploader = createDropUploader({
      callTool: async (name, args) => {
        activeCalls++;
        maxConcurrent = Math.max(maxConcurrent, activeCalls);
        await new Promise((r) => setTimeout(r, 15));
        try {
          if (name === 'ui_analyze_sheet') {
            analyzed.push(args.filename);
            return { detected: true, rows: 2, cols: 2, width: 320, height: 240, colCuts: [0, 160, 320], rowCuts: [0, 120, 240] };
          }
          if (name === 'ui_upload_files') {
            if (failOnce) {
              failOnce = false;
              throw new Error('transient rpc fail');
            }
            uploaded.push(...args.files.map((x) => x.filename));
            return { added: args.files.length, duplicates: 0, errors: [] };
          }
          return {};
        } finally {
          activeCalls--;
        }
      },
      refreshLibrary: async () => {},
      onSheetsDetected: (items) => detected.push(...items),
    });

    const extlessSheet = Object.assign(
      makeMockSliceFile({ name: 'cache_sheet', size: 6 * 1024, type: '', bytes: PNG_MAGIC }),
      { _b64: 'SHEET_BIG' },
    );
    const extlessUtf8Jpg = Object.assign(
      makeMockSliceFile({ name: '  微信表情缓存  ', size: 2 * 1024, type: '', bytes: JPG_MAGIC }),
      { _b64: 'SMALL_JPG' },
    );
    const extlessGif = Object.assign(
      makeMockSliceFile({ name: 'anim_cache', size: 8 * 1024, type: '', bytes: GIF89_MAGIC }),
      { _b64: 'SHEET_BIG' },
    );
    const unnamedPng1 = Object.assign(
      makeMockSliceFile({ name: '', size: 2 * 1024, type: 'image/png', bytes: PNG_MAGIC }),
      { _b64: 'PASTE_1' },
    );
    const unnamedPng2 = Object.assign(
      makeMockSliceFile({ name: '', size: 2 * 1024, type: '', bytes: PNG_MAGIC }),
      { _b64: 'PASTE_2' },
    );
    const extlessZip = makeMockSliceFile({ name: 'not_img', size: 8 * 1024, type: '', bytes: ZIP_MAGIC });
    const extlessNoise = makeMockSliceFile({ name: 'junk', size: 8 * 1024, type: '', bytes: [1, 2, 3, 4] });

    // Launch two concurrent uploads; first hits a transient RPC error on upload, second MUST still run strictly sequentially
    failOnce = true;
    const p1 = uploader.uploadImageFiles([extlessSheet, extlessUtf8Jpg, extlessGif, extlessZip, extlessNoise]);
    const p2 = uploader.uploadImageFiles([unnamedPng1, unnamedPng2]);
    const [r1, r2] = await Promise.all([p1, p2]);

    assert.equal(maxConcurrent, 1, 'Concurrent uploadImageFiles calls must serialize');
    assert.deepEqual(analyzed, ['cache_sheet.png'], 'Only sniffed static PNG/JPG >=4KiB >=180px should probe');
    assert.equal(r1.detectedSheets, 1);
    assert.equal(detected.length, 1);
    assert.equal(r2.added, 2);
    assert.match(uploaded[0], /^pasted_\d+\.png$/);
    assert.match(uploaded[1], /^pasted_\d+\.png$/);
    assert.notEqual(uploaded[0], uploaded[1], 'Two unnamed pasted PNGs in same call must receive distinct filenames');
  } finally {
    globalThis.document = prevDoc;
    globalThis.FileReader = prevFR;
    globalThis.Image = prevImg;
  }
});

// ── Requirement 2B: Global Ctrl+V / paste and drop handler in bundled src/ui/main.js ──

test('R2B: Studio window paste handler enforces modal/editable guards, deduplicates items/files, ignores text, and uploads images/ZIPs', async () => {
  const virtualAppMod = `
    export class App {
      constructor() {}
      async connect() {}
      getHostContext() { return null; }
      getHostCapabilities() { return {}; }
      async callServerTool({ name, arguments: args }) {
        return { structuredContent: await __testCallTool(name, args) };
      }
    }
    export function applyDocumentTheme() {}
    export function applyHostStyleVariables() {}
  `;
  const built = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'ui', 'main.js')],
    bundle: true,
    write: false,
    platform: 'browser',
    format: 'esm',
    target: 'es2022',
    plugins: [
      {
        name: 'stub-ext-apps',
        setup(b) {
          b.onResolve({ filter: /^@modelcontextprotocol\/ext-apps/ }, () => ({ path: 'ext-apps', namespace: 'stub' }));
          b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: virtualAppMod, loader: 'js' }));
        },
      },
    ],
  });

  const nodes = new Map();
  const winListeners = new Map();
  const docListeners = new Map();
  const makeEl = (id, tag = 'DIV') => {
    const classes = new Set();
    if (['drawer', 'apiDrawer', 'themePopover', 'packPopover', 'splitDrawer', 'bulkBar', 'dropOverlay', 'autoTagGuide', 'tagPrecisionPanel'].includes(id)) {
      classes.add('hidden');
    }
    const obj = {
      id,
      tagName: tag,
      value: '',
      textContent: '',
      innerHTML: '',
      dataset: {},
      style: {},
      options: [],
      children: [],
      classList: {
        add: (...cs) => cs.forEach((c) => classes.add(c)),
        remove: (...cs) => cs.forEach((c) => classes.delete(c)),
        toggle: (c, force) => {
          const on = force === undefined ? !classes.has(c) : Boolean(force);
          if (on) classes.add(c);
          else classes.delete(c);
          return on;
        },
        contains: (c) => classes.has(c),
      },
      appendChild(c) { this.children.push(c); return c; },
      append(...cs) { this.children.push(...cs); },
      addEventListener() {},
      removeEventListener() {},
      querySelector() { return makeEl(`${id}_q`); },
      querySelectorAll() { return []; },
      setAttribute() {},
      getAttribute() { return ''; },
      focus() {},
      blur() {},
      closest() { return null; },
      getBoundingClientRect() { return { left: 0, top: 0, right: 100, bottom: 100, width: 100, height: 100 }; },
    };
    nodes.set(id, obj);
    return obj;
  };
  const getEl = (id) => nodes.get(id) || makeEl(id);

  const calls = [];
  const doc = {
    documentElement: { lang: 'en' },
    body: { dataset: {}, classList: makeEl('body').classList, appendChild() {} },
    title: '',
    hidden: false,
    activeElement: null,
    getElementById: getEl,
    querySelector: () => makeEl('qs'),
    querySelectorAll: () => [],
    createElement: (tag) => makeEl(`c_${Math.random()}`, tag.toUpperCase()),
    createElementNS: (_ns, tag) => makeEl(`ns_${Math.random()}`, tag.toUpperCase()),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    removeEventListener() {},
  };
  const win = {
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    },
    removeEventListener() {},
    getSelection: () => null,
    matchMedia: () => ({ matches: false }),
  };

  const sandbox = {
    document: doc,
    window: win,
    navigator: { language: 'en-US' },
    localStorage: { getItem: () => null, setItem() {} },
    FileReader: class {
      readAsDataURL(file) {
        this.result = `data:image/png;base64,${file._b64 || 'AAAA'}`;
        queueMicrotask(() => this.onload?.());
      }
    },
    Image: class {
      set src(_u) {
        this.naturalWidth = 100;
        this.naturalHeight = 100;
        queueMicrotask(() => this.onload?.());
      }
    },
    IntersectionObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
    requestAnimationFrame: (cb) => cb(),
    cancelAnimationFrame: () => {},
    setTimeout,
    clearTimeout,
    console,
    Date,
    Array,
    Set,
    Map,
    Promise,
    Uint8Array,
    ArrayBuffer,
    Number,
    String,
    Boolean,
    RegExp,
    Math,
    Object,
    JSON,
    Error,
    __testCallTool: async (name, args) => {
      calls.push({ name, args });
      if (name === 'ui_list') {
        return { stickers: [], stats: { total: 0, animated: 0, pendingTag: 0, annotated: 0 }, prefs: { lang: 'en' }, categories: [] };
      }
      if (name === 'ui_upload_files') return { added: args.files.length, duplicates: 0, errors: [] };
      if (name === 'ui_import_zip') return { added: 1, skippedDuplicate: 0, errors: [] };
      return {};
    },
  };

  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const run = new AsyncFunction(...Object.keys(sandbox), built.outputFiles[0].text);
  await run(...Object.values(sandbox));

  const pasteHandlers = winListeners.get('paste') || [];
  assert.ok(pasteHandlers.length >= 1, 'main.js must bind a window paste listener');
  const firePaste = async (ev) => {
    for (const h of pasteHandlers) await h(ev);
    await new Promise((r) => setTimeout(r, 40));
  };

  const makePasteEvent = ({ items = [], files = [], target = doc.body } = {}) => {
    const ev = {
      target,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; },
      clipboardData: { items, files },
    };
    return ev;
  };

  calls.length = 0;
  // 1. Plain text paste -> no preventDefault, no toast, no upload
  const textToastBefore = getEl('toast').textContent;
  const textEv = makePasteEvent({ items: [{ kind: 'string', getAsFile: () => null }], files: [] });
  await firePaste(textEv);
  assert.equal(textEv.defaultPrevented, false);
  assert.equal(getEl('toast').textContent, textToastBefore);
  assert.equal(calls.length, 0);

  // 2. Modal / drawer / popover open -> never steal paste
  const pngFile = Object.assign(makeMockSliceFile({ name: '', size: 1024, type: 'image/png', bytes: PNG_MAGIC }), { _b64: 'P1' });
  for (const id of ['drawer', 'apiDrawer', 'themePopover', 'packPopover', 'splitDrawer']) {
    getEl(id).classList.remove('hidden');
    const ev = makePasteEvent({ items: [{ kind: 'file', getAsFile: () => pngFile }], files: [pngFile] });
    await firePaste(ev);
    assert.equal(ev.defaultPrevented, false, `Must not steal paste while ${id} is open`);
    getEl(id).classList.add('hidden');
  }

  // 3. Editable target / activeElement -> never steal paste
  const inputTarget = makeEl('inp', 'INPUT');
  const evEditableTarget = makePasteEvent({ items: [{ kind: 'file', getAsFile: () => pngFile }], target: inputTarget });
  await firePaste(evEditableTarget);
  assert.equal(evEditableTarget.defaultPrevented, false);

  const ceTarget = Object.assign(makeEl('ce', 'DIV'), { isContentEditable: true });
  doc.activeElement = ceTarget;
  const evEditableActive = makePasteEvent({ items: [{ kind: 'file', getAsFile: () => pngFile }], target: doc.body });
  await firePaste(evEditableActive);
  assert.equal(evEditableActive.defaultPrevented, false);
  doc.activeElement = null;

  // 4. Unsupported extension paste -> no throw, no upload, no preventDefault
  const txtFile = makeMockSliceFile({ name: 'note.txt', size: 200, type: 'text/plain', bytes: PNG_MAGIC });
  const evTxt = makePasteEvent({ items: [{ kind: 'file', getAsFile: () => txtFile }], files: [txtFile] });
  await firePaste(evTxt);
  assert.equal(evTxt.defaultPrevented, false);
  assert.equal(calls.filter((c) => c.name === 'ui_upload_files' || c.name === 'ui_import_zip').length, 0);

  // 5. Same image populated in BOTH items and files -> uploaded ONCE with pasted_<ts>.png
  const evImg = makePasteEvent({
    items: [{ kind: 'file', getAsFile: () => pngFile }],
    files: [pngFile],
  });
  await firePaste(evImg);
  assert.equal(evImg.defaultPrevented, true);
  const imgUploads = calls.filter((c) => c.name === 'ui_upload_files');
  assert.equal(imgUploads.length, 1);
  assert.equal(imgUploads[0].args.files.length, 1);
  assert.match(imgUploads[0].args.files[0].filename, /^pasted_\d+\.png$/);

  // 6. Extensionless PNG & ZIP fallback via clipboardData.files when items yields nothing
  calls.length = 0;
  const extlessPng = Object.assign(makeMockSliceFile({ name: 'wx_cache', size: 1024, type: '', bytes: PNG_MAGIC }), { _b64: 'P2' });
  const extlessZip = Object.assign(makeMockSliceFile({ name: 'wx_zip', size: 1024, type: '', bytes: ZIP_MAGIC }), { _b64: 'Z1' });
  const evFallback = makePasteEvent({ items: [], files: [extlessZip, extlessPng] });
  await firePaste(evFallback);
  assert.equal(evFallback.defaultPrevented, true);
  assert.equal(calls.filter((c) => c.name === 'ui_import_zip').length, 1);
  const up2 = calls.filter((c) => c.name === 'ui_upload_files');
  assert.equal(up2.length, 1);
  assert.equal(up2[0].args.files[0].filename, 'wx_cache.png');

  // 7. Window drop handler classifies extensionless sniffed PNG via classifyTransferFiles
  const dropHandlers = winListeners.get('drop') || [];
  assert.ok(dropHandlers.length >= 1);
  calls.length = 0;
  const dropEv = {
    preventDefault() {},
    dataTransfer: {
      types: ['Files'],
      items: [{
        kind: 'file',
        webkitGetAsEntry: () => ({
          isFile: true,
          isDirectory: false,
          name: 'cache_drop',
          fullPath: '/cache_drop',
          file: (cb) => cb(Object.assign(makeMockSliceFile({ name: 'cache_drop', size: 1024, type: '', bytes: PNG_MAGIC }), { _b64: 'D1' })),
        }),
      }],
      files: [],
    },
  };
  await dropHandlers[0](dropEv);
  await new Promise((r) => setTimeout(r, 40));
  const dropUploads = calls.filter((c) => c.name === 'ui_upload_files');
  assert.equal(dropUploads.length, 1);
  assert.equal(dropUploads[0].args.files[0].filename, 'cache_drop.png');
});

// ── Requirement 3: bridge.mjs BaseWindow + WebContentsView compatibility ──

test('R3: bridge.mjs supports BaseWindow + WebContentsView, minimal mocks, loopback-only broadcastChange, and remains read-only', async () => {
  await withTempDirAsync(async (tmp) => {
    const snippet = buildMainBridgeSnippet({ dataDir: tmp });
    assert.ok(snippet.includes(';(() => {'), 'bridge snippet must stay ASI-safe');
    assert.equal(snippet.includes('agy-stickers:pin'), false, 'bridge must remain strictly read-only');

    function loadBridge(mockElectron) {
      const handlers = new Map();
      let watchCb = null;
      const fakeElectron = {
        ...mockElectron,
        ipcMain: { handle: (ch, fn) => handlers.set(ch, fn) },
      };
      const fakeFs = {
        ...fs,
        watch: (_dir, cb) => {
          watchCb = cb;
          return { on() {}, close() {} };
        },
        watchFile: () => {},
      };
      const req = (m) => {
        if (m === 'electron') return fakeElectron;
        if (m === 'node:fs') return fakeFs;
        if (m === 'node:os') return os;
        if (m === 'node:path') return path;
        throw new Error(`Unexpected require: ${m}`);
      };
      vm.runInNewContext(snippet, {
        require: req,
        process: { env: {} },
        global: {},
        setTimeout,
        clearTimeout,
      });
      return { handlers, triggerWatch: (evt, fn) => watchCb?.(evt, fn) };
    }

    const makeEvent = (url, { destroyed = false, subframe = false, senderUrl = url } = {}) => {
      const mainFrame = { url };
      const frame = subframe ? { url } : mainFrame;
      return {
        senderFrame: frame,
        sender: {
          mainFrame,
          isDestroyed: () => destroyed,
          getURL: () => senderUrl,
        },
      };
    };

    // Case A: BaseWindow + WebContentsView (BrowserWindow.fromWebContents returns null)
    const liveBaseWin = { isDestroyed: () => false };
    const deadBaseWin = { isDestroyed: () => true };
    const senderLive = makeEvent('http://127.0.0.1:4100/chat');
    const senderDeadWin = makeEvent('http://127.0.0.1:4100/dead');
    const senderOrphan = makeEvent('http://127.0.0.1:4100/orphan');
    const senderRemote = makeEvent('https://evil.example/chat');

    const b1 = loadBridge({
      BrowserWindow: { fromWebContents: () => null },
      BaseWindow: {
        fromWebContents: (wc) =>
          wc === senderDeadWin.sender ? deadBaseWin : wc === senderOrphan.sender ? null : liveBaseWin,
      },
    });
    assert.equal(b1.handlers.has('agy-stickers:pin'), false);
    assert.deepEqual(Array.from(b1.handlers.get('agy-stickers:list')(senderLive)), []);
    assert.equal(b1.handlers.get('agy-stickers:list')(senderDeadWin), null);
    assert.equal(b1.handlers.get('agy-stickers:list')(senderOrphan), null);
    assert.equal(b1.handlers.get('agy-stickers:list')(senderRemote), null);

    // Case B: Minimal mock with neither BrowserWindow.fromWebContents nor BaseWindow.fromWebContents
    const b2 = loadBridge({});
    assert.deepEqual(Array.from(b2.handlers.get('agy-stickers:list')(makeEvent('http://localhost:3000/'))), []);
    assert.equal(b2.handlers.get('agy-stickers:list')(makeEvent('https://example.com/')), null);
    assert.equal(b2.handlers.get('agy-stickers:list')(makeEvent('http://127.0.0.1:3000/', { subframe: true })), null);
    assert.equal(b2.handlers.get('agy-stickers:list')(makeEvent('http://127.0.0.1:3000/', { senderUrl: 'http://127.0.0.1:9999/' })), null);

    // Case C: broadcastChange uses webContents.getAllWebContents, filters non-loopback, isolates throwing send(), and debounces
    const sent = [];
    const wcs = [
      { isDestroyed: () => false, getURL: () => 'http://127.0.0.1:4100/a', send: (ch) => sent.push(['v4', ch]) },
      { isDestroyed: () => false, getURL: () => 'http://localhost:5000/b', send: () => { throw new Error('race destroyed'); } },
      { isDestroyed: () => false, getURL: () => 'http://[::1]:6000/c', send: (ch) => sent.push(['v6', ch]) },
      { isDestroyed: () => false, getURL: () => '', send: (ch) => sent.push(['empty', ch]) },
      { isDestroyed: () => false, getURL: () => 'https://remote.example/', send: (ch) => sent.push(['remote', ch]) },
      { isDestroyed: () => false, getURL: () => 'devtools://devtools/bundled/inspector.html', send: (ch) => sent.push(['devtools', ch]) },
      { isDestroyed: () => true, getURL: () => 'http://127.0.0.1:4100/dead', send: (ch) => sent.push(['dead', ch]) },
    ];
    const b3 = loadBridge({
      webContents: { getAllWebContents: () => wcs },
      BrowserWindow: { getAllWindows: () => [{ isDestroyed: () => false, webContents: { send: () => sent.push(['fallback']) } }] },
    });
    b3.triggerWatch('change', 'library.json');
    b3.triggerWatch('change', 'library.json');
    await new Promise((r) => setTimeout(r, 300));
    assert.deepEqual(sent, [
      ['v4', 'agy-stickers:changed'],
      ['v6', 'agy-stickers:changed'],
      ['empty', 'agy-stickers:changed'],
    ]);

    // Case D: Fallback to BrowserWindow.getAllWindows when webContents.getAllWebContents is absent
    const fbSent = [];
    const b4 = loadBridge({
      BrowserWindow: {
        getAllWindows: () => [
          { isDestroyed: () => false, webContents: { send: (ch) => fbSent.push(['win', ch]) } },
          { isDestroyed: () => true, webContents: { send: (ch) => fbSent.push(['dead', ch]) } },
        ],
      },
    });
    b4.triggerWatch('change', 'library.json');
    await new Promise((r) => setTimeout(r, 300));
    assert.deepEqual(fbSent, [['win', 'agy-stickers:changed']]);
  });
});

// ── Requirement 4: overlay.mjs & sidecar/server.mjs cleanups ──

test('R4: overlay.mjs allows H1-H6 manual shadow slots (excluding non-spec LI) and removes dead ipc: prefix guard across overlay & sidecar', async () => {
  const preload = buildPreloadOverlaySnippet();
  const cdp = buildCdpOverlayScript({ baseUrl: 'http://127.0.0.1:1', token: 'tok', instanceId: 'i1' });
  const sidecarSrc = fs.readFileSync(path.join(ROOT, 'src', 'sidecar', 'server.mjs'), 'utf8');

  assert.equal(preload.includes("startsWith('ipc:')"), false);
  assert.equal(cdp.includes("startsWith('ipc:')"), false);
  assert.equal(sidecarSrc.includes("startsWith('ipc:')"), false);

  const shadowSetMatch = preload.match(/SHADOW_ALLOWED_TAGS\s*=\s*new Set\(\[([^\]]+)\]\)/);
  assert.ok(shadowSetMatch, 'SHADOW_ALLOWED_TAGS declaration must exist');
  for (const tag of ['H1', 'H2', 'H3', 'H4', 'H5', 'H6']) {
    assert.match(shadowSetMatch[1], new RegExp(`'${tag}'`), `SHADOW_ALLOWED_TAGS must include ${tag}`);
  }
  assert.doesNotMatch(shadowSetMatch[1], /'LI'/, 'SHADOW_ALLOWED_TAGS must not include non-WHATWG shadow host LI');

  // Sidecar syncOnce: 'ipc' stays alreadyMounted, 'ipc:legacy' is NOT treated as IPC owner and gets mounted
  await withTempDirAsync(async (tmp) => {
    const pages = {
      p_ipc: { url: 'http://127.0.0.1:4100/a', domTag: 'ipc', mounted: 0 },
      p_legacy: { url: 'http://127.0.0.1:4100/b', domTag: 'ipc:legacy', mounted: 0 },
    };
    const portFile = path.join(tmp, 'DevToolsActivePort');
    fs.writeFileSync(portFile, '9222\n/devtools/browser/test\n');
    const ctrl = new SidecarController({
      dataDir: tmp,
      portFile,
      listTargets: async () => Object.entries(pages).map(([id, p]) => ({ id, type: 'page', url: p.url, webSocketDebuggerUrl: `ws://127.0.0.1/${id}` })),
      cdpSession: async (wsUrl, fn) => {
        const id = wsUrl.split('/').pop();
        const p = pages[id];
        return fn(async (method, params = {}) => {
          if (method === 'Page.getFrameTree') return { frameTree: { frame: { id: `f_${id}`, url: p.url } } };
          if (method === 'Page.createIsolatedWorld') return { executionContextId: 7 };
          if (method === 'Runtime.evaluate') {
            if (params.expression.includes('isAntigravity')) {
              return { result: { value: { domTag: p.domTag, domReady: true, origin: 'http://127.0.0.1:4100', isAntigravity: true } } };
            }
            p.mounted++;
            return { result: { value: true } };
          }
          return {};
        });
      },
    });
    const res = await ctrl.syncOnce();
    await ctrl.stop();
    assert.equal(res.alreadyMounted, 1);
    assert.equal(res.mountedNow, 1);
    assert.equal(pages.p_ipc.mounted, 0);
    assert.equal(pages.p_legacy.mounted, 1);
  });

  // IPC overlay bootstrap guard: 'ipc:legacy' must NOT block init; 'ipc' MUST block init
  const runOverlayGuard = (initialTag) => {
    const attrs = new Map([['data-agy-stickers-overlay', initialTag]]);
    let booted = false;
    const doc = {
      readyState: 'loading',
      documentElement: {
        getAttribute: (k) => attrs.get(k) || '',
        setAttribute: (k, v) => attrs.set(k, v),
      },
      dispatchEvent() {},
    };
    const sandbox = {
      require: () => ({ ipcRenderer: { invoke: async () => null, on() {} } }),
      document: doc,
      window: { addEventListener: (ev) => { if (ev === 'DOMContentLoaded') booted = true; } },
      globalThis: {},
      Event: class {},
      navigator: { language: 'en' },
      localStorage: { getItem: () => null },
    };
    vm.runInNewContext(preload, sandbox);
    return { booted, tag: attrs.get('data-agy-stickers-overlay') };
  };
  assert.equal(runOverlayGuard('ipc').booted, false);
  assert.equal(runOverlayGuard('ipc:legacy').booted, true);
  assert.equal(runOverlayGuard('ipc:legacy').tag, 'ipc');
});

// ── Requirement 5: Compact rules/AGENTS.md ──

test('R5: rules/AGENTS.md is compact (<=2400 chars), preserves all functional rules, and has no leaks', () => {
  const txt = fs.readFileSync(path.join(ROOT, 'rules', 'AGENTS.md'), 'utf8');
  assert.ok(txt.length <= 2400, `AGENTS.md length ${txt.length} exceeds 2400`);
  assert.ok(txt.length >= 800, `AGENTS.md length ${txt.length} is unexpectedly short`);

  const requiredTokens = [
    'agy-stickers',
    'agy-stickers_agy_stickers',
    '![](file:///',
    '#E<N>',
    'pick_sticker',
    'search_stickers',
    'get_sticker',
    'update_sticker',
    'open_studio',
    'collect_sticker',
    'delete_sticker',
    'import_pack',
    'export_pack',
    ':cue_name:',
    '|梗:',
    '|慎:',
    '|lore:',
    '|caution:',
    'boost',
    'normal',
    'dampen',
    'manual_only',
    'ban_temp_7d',
    'cooldown_now',
    'reset',
    'SKILL.md',
    'import_folder',
    'prepare_tag_batch',
    'fast',
    'precision',
    'read_file',
    'zoom_path',
    'apply_tag_batch',
    'Low',
  ];
  for (const tok of requiredTokens) {
    assert.ok(txt.includes(tok), `AGENTS.md missing required token: ${tok}`);
  }

  // Zero private paths, model versions, or internal council jargon
  assert.doesNotMatch(txt, /C:\\Users\\|\/Users\/|D:\\|gemini-\d|gpt-\d|claude-\d/i);
  assert.doesNotMatch(txt, /\bred-?team\b|\bcouncil\b|\bsubagent\b/i);
});

// Ensure helper stays unused-free sanity check for real PNG buffers
test('R2A sanity: real PNG buffer magic detection matches pngjs output and cross-realm ArrayBuffer', () => {
  const pngBuf = makeSolidPng(10, 20, 30, 8, 8);
  assert.equal(detectFileMagicFromBytes(pngBuf), 'png');
  const crossRealmAb = vm.runInNewContext(`Uint8Array.from([${PNG_MAGIC.join(',')}]).buffer`);
  assert.equal(detectFileMagicFromBytes(crossRealmAb), 'png');
});

test('R2A/R2B structural hardening: batch FIFO ordering, partial-read resilience, refresh error isolation, extensionless quota filter & split-modal filename', async () => {
  // 1. Extensionless non-image blobs MUST NOT starve real images out of the 2000-entry drop cap
  const junkNodes = Array.from({ length: 2005 }, (_, i) => ({
    isFile: true,
    name: `cache_${i}`,
    fullPath: `/dir/cache_${i}`,
    file: (ok) => ok(makeMockSliceFile({ name: `cache_${i}`, size: 64, type: '', bytes: [0x01, 0x02, 0x03, 0x04] })),
  }));
  const realPngNode = {
    isFile: true,
    name: 'real_after_junk.png',
    fullPath: '/dir/real_after_junk.png',
    file: (ok) => ok(makeMockSliceFile({ name: 'real_after_junk.png', size: 128, type: 'image/png', bytes: PNG_MAGIC })),
  };
  const allEntries = [...junkNodes, realPngNode];
  let readDone = false;
  const dropped = await resolveDroppedFiles({
    dropItems: [{
      entry: {
        isDirectory: true,
        name: 'dir',
        fullPath: '/dir',
        createReader: () => ({
          readEntries: (cb) => {
            if (readDone) return cb([]);
            readDone = true;
            cb(allEntries);
          },
        }),
      },
      handlePromise: null,
    }],
    fallbackFiles: [],
    hasDir: true,
  });
  assert.deepEqual(dropped.map((f) => f.name), ['real_after_junk.png']);

  const prevDoc = globalThis.document;
  const prevFR = globalThis.FileReader;
  const prevImg = globalThis.Image;
  const toastEl = { textContent: '', classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
  globalThis.document = { getElementById: (id) => (id === 'toast' ? toastEl : null) };
  globalThis.FileReader = class {
    readAsDataURL(file) {
      if (file._failRead) {
        queueMicrotask(() => this.onerror?.());
        return;
      }
      this.result = `data:image/png;base64,${file._b64 || 'AAAA'}`;
      queueMicrotask(() => this.onload?.());
    }
  };
  globalThis.Image = class {
    set src(url) {
      this.naturalWidth = url.includes('SHEET') ? 320 : 100;
      this.naturalHeight = url.includes('SHEET') ? 320 : 100;
      queueMicrotask(() => this.onload?.());
    }
  };

  try {
    // 2. uploadTransferBatch keeps [zipA, zipB] contiguous before subsequent [img1] (no interleaving)
    const order = [];
    let releaseZipA;
    const zipAGate = new Promise((r) => { releaseZipA = r; });
    const uploader1 = createDropUploader({
      callTool: async (name, args) => {
        if (name === 'ui_import_zip') {
          const tag = args.data.includes('ZIP_A') ? 'zipA' : 'zipB';
          order.push(`start:${tag}`);
          if (tag === 'zipA') await zipAGate;
          order.push(`end:${tag}`);
          return { added: 1, skippedDuplicate: 0, errors: [] };
        }
        if (name === 'ui_upload_files') {
          order.push(`img:${args.files.map((f) => f.filename).join(',')}`);
          return { added: args.files.length, duplicates: 0, errors: [] };
        }
        return {};
      },
      refreshLibrary: async () => {},
    });
    const batch1 = uploader1.uploadTransferBatch([
      { name: 'a.zip', size: 100, type: 'application/zip', _b64: 'ZIP_A' },
      { name: 'b.zip', size: 100, type: 'application/zip', _b64: 'ZIP_B' },
    ]);
    const batch2 = uploader1.uploadTransferBatch([
      { name: 'solo.png', size: 100, type: 'image/png', _b64: 'SOLO' },
    ]);
    await new Promise((r) => setTimeout(r, 20));
    releaseZipA();
    await Promise.all([batch1, batch2]);
    assert.deepEqual(order, ['start:zipA', 'end:zipA', 'start:zipB', 'end:zipB', 'img:solo.png']);

    // 3. Partial read failure (1 bad + 2 good) still uploads the 2 healthy files, AND refreshLibrary() throw still triggers onSheetsDetected
    const uploadedNames = [];
    const sheets = [];
    const uploader2 = createDropUploader({
      callTool: async (name, args) => {
        if (name === 'ui_analyze_sheet') {
          return { canSplit: true, detected: true, width: 320, height: 320, rows: 2, cols: 2, colCuts: [0, 160, 320], rowCuts: [0, 160, 320] };
        }
        if (name === 'ui_upload_files') {
          uploadedNames.push(...args.files.map((f) => f.filename));
          return { added: args.files.length, duplicates: 0, errors: [] };
        }
        return {};
      },
      refreshLibrary: async () => { throw new Error('transient refresh failure'); },
      onSheetsDetected: (list) => sheets.push(...list),
    });
    const res2 = await uploader2.uploadImageFiles([
      { name: 'good1.png', size: 1024, type: 'image/png', _b64: 'G1' },
      { name: 'broken.png', size: 1024, type: 'image/png', _failRead: true },
      { name: 'good2.png', size: 1024, type: 'image/png', _b64: 'G2' },
      { name: '', size: 8192, type: 'image/png', _b64: 'SHEET' },
    ]);
    assert.deepEqual(uploadedNames, ['good1.png', 'good2.png']);
    assert.equal(res2.added, 2);
    assert.equal(res2.errors.length, 1);
    assert.equal(sheets.length, 1);
    assert.match(sheets[0].filename, /^pasted_\d+\.png$/);

    // 4. split-modal.js preserves normalized it.filename over empty it.file.name
    const splitModalSrc = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'split-modal.js'), 'utf8');
    assert.match(splitModalSrc, /filename:\s*it\.filename\s*\|\|\s*it\.file\?\.name\s*\|\|\s*'sheet'/);
  } finally {
    globalThis.document = prevDoc;
    globalThis.FileReader = prevFR;
    globalThis.Image = prevImg;
  }
});
