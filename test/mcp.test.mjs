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
    const { handleMessage } = createMcpHandler({ dataDir: tmp, pluginRoot: ROOT });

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

    // 1. Import local folder (stages 4 untagged demo stickers)
    const imp = handleMessage({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'import_folder', arguments: { path: DEMO_DIR } },
    });
    assert.equal(imp.result.structuredContent.added, 4);

    // 2. Prepare zero-API-key contact-sheet batch
    const prep = handleMessage({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: { name: 'prepare_tag_batch', arguments: { batch_size: 16 } },
    });
    const prepData = prep.result.structuredContent;
    assert.equal(prepData.done, false);
    assert.equal(prepData.sheet_items.length, 4);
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
    assert.equal(applied.result.structuredContent.updated, 4);
    assert.equal(applied.result.structuredContent.remaining_pending, 0);
    assert.equal(fs.existsSync(prepData.contact_sheet_path), false);

    // 4. Search & get_sticker return clean zero-image-token Markdown reply
    const searchRes = handleMessage({
      jsonrpc: '2.0',
      id: 7,
      method: 'tools/call',
      params: { name: 'search_stickers', arguments: { query: '开心' } },
    });
    assert.equal(searchRes.result.structuredContent.returned, 4);

    const getRes = handleMessage({
      jsonrpc: '2.0',
      id: 8,
      method: 'tools/call',
      params: { name: 'get_sticker', arguments: { name: '测试表情1' } },
    });
    assert.match(getRes.result.structuredContent.reply, /^!\[\]\(file:\/\/\/.*\/media\/[a-f0-9]{64}\.\w+\)$/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
