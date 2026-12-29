import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_MIME, APP_URI, createMcpHandler } from '../src/mcp/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DEMO_DIR = path.join(ROOT, 'assets', 'demo-pack');

test('MCP server protocol: initialize, studio UI resource, and zero-API-key contact-sheet tagging loop', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-mcp-'));
  try {
    const { handleMessage } = createMcpHandler({ dataDir: tmp, pluginRoot: ROOT, seedStarter: false });

    const init = handleMessage({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
    assert.equal(init.result.serverInfo.name, 'agy-stickers');

    const toolsRes = handleMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
    const names = toolsRes.result.tools.map((t) => t.name);
    assert.ok(names.includes('open_studio'));
    assert.ok(names.includes('prepare_tag_batch'));
    assert.ok(names.includes('apply_tag_batch'));

    const resRead = handleMessage({
      jsonrpc: '2.0',
      id: 3,
      method: 'resources/read',
      params: { uri: APP_URI },
    });
    assert.equal(resRead.result.contents[0].mimeType, APP_MIME);
    assert.ok(resRead.result.contents[0].text.includes('AGY Stickers'));

    // 1. Import local folder (stages 16 untagged starter stickers)
    const imp = handleMessage({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'import_folder', arguments: { path: DEMO_DIR } },
    });
    assert.equal(imp.result.structuredContent.added, 16);

    // 2. Prepare zero-API-key contact-sheet batch
    const prep = handleMessage({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: { name: 'prepare_tag_batch', arguments: { batch_size: 16 } },
    });
    const prepData = prep.result.structuredContent;
    assert.equal(prepData.done, false);
    assert.equal(prepData.sheet_items.length, 16);
    assert.ok(fs.existsSync(prepData.contact_sheet_path));

    // 3. Apply batch tags + auto-cleanup contact sheet
    const tagItems = prepData.sheet_items.map((it, idx) => ({
      id: it.id,
      name: `测试表情${idx + 1}`,
      category: '开心大笑',
      keywords: `开心 测试 场景${idx + 1}`,
    }));
    const applied = handleMessage({
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: {
        name: 'apply_tag_batch',
        arguments: {
          items: tagItems,
          cleanup_sheet_path: prepData.contact_sheet_path,
        },
      },
    });
    assert.equal(applied.result.structuredContent.updated, 16);
    assert.equal(applied.result.structuredContent.remaining_pending, 0);
    assert.equal(fs.existsSync(prepData.contact_sheet_path), false);

    // 4. Search & get_sticker return clean zero-image-token Markdown reply
    const searchRes = handleMessage({
      jsonrpc: '2.0',
      id: 7,
      method: 'tools/call',
      params: { name: 'search_stickers', arguments: { query: '开心', limit: 20 } },
    });
    assert.equal(searchRes.result.structuredContent.returned, 16);

    const getRes = handleMessage({
      jsonrpc: '2.0',
      id: 8,
      method: 'tools/call',
      params: { name: 'get_sticker', arguments: { name: '测试表情1' } },
    });
    assert.match(getRes.result.structuredContent.reply, /^!\[\]\(file:\/\/\/.*\/media\/[a-f0-9]{64}\.\w+\)$/);

    // 5. Bilingual prefs persistence & zero-secret BYOK env probe
    const prevGemKey = process.env.GEMINI_API_KEY;
    const dummyKey = ['example', 'test', 'placeholder', 'token'].join('-');
    process.env.GEMINI_API_KEY = dummyKey;
    try {
      const envRes = handleMessage({
        jsonrpc: '2.0',
        id: 9,
        method: 'tools/call',
        params: { name: 'ui_byok_env', arguments: {} },
      });
      assert.equal(envRes.result.structuredContent.hasGeminiEnvKey, true);
      assert.equal(JSON.stringify(envRes).includes(dummyKey), false);
    } finally {
      if (prevGemKey === undefined) delete process.env.GEMINI_API_KEY;
      else process.env.GEMINI_API_KEY = prevGemKey;
    }

    const prefRes = handleMessage({
      jsonrpc: '2.0',
      id: 10,
      method: 'tools/call',
      params: { name: 'ui_save_prefs', arguments: { lang: 'en', surface: 'obsidian' } },
    });
    assert.equal(prefRes.result.structuredContent.prefs.lang, 'en');
    assert.equal(prefRes.result.structuredContent.prefs.surface, 'obsidian');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('MCP ui_load_demo_pack localizes names & keywords for English users', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-mcp-en-'));
  try {
    const { handleMessage } = createMcpHandler({ dataDir: tmp, pluginRoot: ROOT, seedStarter: false });
    const loaded = handleMessage({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: 'ui_load_demo_pack', arguments: { lang: 'en' } },
    });
    assert.equal(loaded.result.structuredContent.added, 16);
    const listed = handleMessage({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: 'ui_list', arguments: {} },
    });
    const names = listed.result.structuredContent.stickers.map((s) => s.name);
    assert.ok(names.includes('Ice Cube Happy Cheer'));
    assert.ok(names.includes('Ice Cube Confused'));
    assert.ok(names.includes('Ice Cube Thumbs Up'));
    assert.ok(names.includes('Ice Cube Melted'));

    // ui_delete_batch must reject non-boolean clearAll (e.g. string "false") and ambiguous ids+clearAll
    const ids = listed.result.structuredContent.stickers.map((s) => s.id);
    const badStr = handleMessage({
      jsonrpc: '2.0',
      id: 30,
      method: 'tools/call',
      params: { name: 'ui_delete_batch', arguments: { ids: [ids[0]], clearAll: 'false' } },
    });
    assert.equal(badStr.result.isError, true);
    const badBoth = handleMessage({
      jsonrpc: '2.0',
      id: 31,
      method: 'tools/call',
      params: { name: 'ui_delete_batch', arguments: { ids: [ids[0]], clearAll: true } },
    });
    assert.equal(badBoth.result.isError, true);

    // ui_delete_batch removes selected IDs and supports clearAll cleanly
    const partDel = handleMessage({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'ui_delete_batch', arguments: { ids: ids.slice(0, 2) } },
    });
    assert.equal(partDel.result.structuredContent.deletedCount, 2);
    assert.equal(partDel.result.structuredContent.stats.total, 14);

    const clearRes = handleMessage({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'ui_delete_batch', arguments: { clearAll: true } },
    });
    assert.equal(clearRes.result.structuredContent.deletedCount, 14);
    assert.equal(clearRes.result.structuredContent.stats.total, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
