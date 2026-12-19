import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { StickerStore } from '../src/core/store.mjs';
import {
  categoryLabel,
  detectSystemLang,
  getStandardByokEnvStatus,
  normalizeCategoryKey,
} from '../src/core/i18n.mjs';
import {
  listByokVisionModels,
  resolveByokConfig,
  runByokAutoTag,
  runByokTagBatch,
  sanitizeErrorSnippet,
  validateEndpointBaseUrl,
} from '../src/core/vlm.mjs';
import { createMcpHandler } from '../src/mcp/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const BYOK_ENV_KEYS = [
  'GEMINI_API_KEY',
  'GEMINI_MODEL',
  'GEMINI_BASE_URL',
  'OPENAI_API_KEY',
  'OPENAI_MODEL',
  'OPENAI_BASE_URL',
  'DEEPSEEK_API_KEY',
  'DEEPSEEK_MODEL',
  'DEEPSEEK_BASE_URL',
  'OPENROUTER_API_KEY',
  'OPENROUTER_MODEL',
  'OPENROUTER_BASE_URL',
];

function withCleanByokEnv(overrides, fn) {
  const saved = {};
  for (const k of BYOK_ENV_KEYS) {
    saved[k] = process.env[k];
    delete process.env[k];
  }
  for (const [k, v] of Object.entries(overrides || {})) {
    if (v !== undefined) process.env[k] = v;
  }
  const restore = () => {
    for (const k of BYOK_ENV_KEYS) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  };
  try {
    const out = fn();
    if (out && typeof out.then === 'function') {
      return out.finally(restore);
    }
    restore();
    return out;
  } catch (err) {
    restore();
    throw err;
  }
}

function makePng(rgb) {
  const png = new PNG({ width: 32, height: 32 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = rgb[0];
    png.data[i + 1] = rgb[1];
    png.data[i + 2] = rgb[2];
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

// Minimal valid RIFF/WEBP VP8X header buffer for testing WebP multi-image fallback
function makeFakeWebp(seed = 1) {
  const buf = Buffer.alloc(36);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(28, 4);
  buf.write('WEBP', 8, 'ascii');
  buf.write('VP8X', 12, 'ascii');
  buf.writeUInt32LE(10, 16);
  buf[20] = 0;
  buf.writeUIntLE(63, 24, 3);
  buf.writeUIntLE(63, 27, 3);
  buf[35] = seed;
  return buf;
}

test('i18n helpers normalize EN/ZH categories, ship both starter assets, and strip unsafe URLs/keys from env probe', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'starter', 'welcome_sticker.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'starter', 'welcome_sticker_en.png')), true);

  assert.equal(normalizeCategoryKey('Confused'), '疑惑思考');
  assert.equal(normalizeCategoryKey('lgtm'), '点赞收到');
  assert.equal(normalizeCategoryKey('无语吐槽'), '无语吐槽');
  assert.equal(normalizeCategoryKey('My\nCustom\tPack'), 'My Custom Pack');

  assert.equal(categoryLabel('疑惑思考', 'en'), 'Confused');
  assert.equal(categoryLabel('疑惑思考', 'zh'), '疑惑思考');
  assert.equal(categoryLabel('CustomCat', 'en'), 'CustomCat');

  assert.equal(detectSystemLang('en-US'), 'en');
  assert.equal(detectSystemLang('zh-CN'), 'zh');

  const dummyGem = ['example', 'gem', 'placeholder'].join('-');
  const dummyOai = ['example', 'oai', 'placeholder'].join('-');
  withCleanByokEnv(
    {
      GEMINI_API_KEY: dummyGem,
      GEMINI_BASE_URL: 'https://api.example.com/v1?key=leaked',
      OPENAI_API_KEY: dummyOai,
      OPENAI_BASE_URL: 'http://remote.insecure.example/v1',
    },
    () => {
      const status = getStandardByokEnvStatus();
      assert.equal(status.hasGeminiEnvKey, true);
      assert.equal(status.hasOpenAiEnvKey, true);
      // Query-string and remote HTTP base URLs must be stripped before reaching Studio UI
      assert.equal(status.geminiEnvBaseUrl, '');
      assert.equal(status.openAiEnvBaseUrl, '');
      const dumped = JSON.stringify(status);
      assert.equal(dumped.includes(dummyGem), false);
      assert.equal(dumped.includes(dummyOai), false);
      assert.equal(dumped.includes('leaked'), false);
    },
  );
});

test('BYOK config blocks cross-provider key leakage, remote cleartext HTTP, embedded creds, and stale default models', () => {
  assert.throws(() => validateEndpointBaseUrl('file:///etc/passwd'), /Unsupported Base URL/);
  assert.throws(() => validateEndpointBaseUrl('http://api.remote-host.com/v1'), /Remote endpoints must use https/);
  assert.throws(() => validateEndpointBaseUrl('https://user:pass@api.openai.com/v1'), /must not embed credentials/);
  assert.throws(() => validateEndpointBaseUrl('https://api.openai.com/v1?key=123'), /must not contain query/);
  assert.equal(validateEndpointBaseUrl('https://api.example.com/v1/'), 'https://api.example.com/v1');
  assert.equal(validateEndpointBaseUrl('http://127.0.0.1:11434/v1/'), 'http://127.0.0.1:11434/v1');

  const dummyOaiOnly = ['example', 'openai', 'only', 'placeholder'].join('-');
  withCleanByokEnv({ OPENAI_API_KEY: dummyOaiOnly }, () => {
    // 1. No stale hardcoded model default
    assert.throws(() => resolveByokConfig({ provider: 'gemini', apiKey: 'example-key' }), /Model ID is required/);
    // 2. Local Ollama NEVER inherits cloud OPENAI_API_KEY
    const localCfg = resolveByokConfig({
      provider: 'openai',
      baseUrl: 'http://127.0.0.1:11434/v1',
      model: 'qwen2.5vl:7b',
      lang: 'en',
    });
    assert.equal(localCfg.apiKey, '');
    // 3. Unrelated third-party host (OpenRouter) NEVER silently inherits OPENAI_API_KEY
    assert.throws(
      () =>
        resolveByokConfig({
          provider: 'openai',
          baseUrl: 'https://openrouter.ai/api/v1',
          model: 'google/gemini-flash-lite',
        }),
      /Missing API key/,
    );
    // 4. Default OpenAI endpoint DOES inherit OPENAI_API_KEY
    const oaiCfg = resolveByokConfig({
      provider: 'openai',
      model: 'test-vlm',
    });
    assert.equal(oaiCfg.apiKey, dummyOaiOnly);
  });

  // Error redaction runs BEFORE truncation and catches short keys + straddling keys
  const longWithKey = 'x'.repeat(315) + 'sk-straddle-secret-999';
  const redacted = sanitizeErrorSnippet(longWithKey, 'sk-straddle-secret-999');
  assert.equal(redacted.includes('sk-straddle'), false);
  assert.equal(sanitizeErrorSnippet('bad key abc', 'abc'), 'bad key [REDACTED]');
});

test('runByokTagBatch enforces redirect:error, blocks key echo into disk, protects concurrent edits, and preserves partial progress', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-vlm-'));
  try {
    const store = new StickerStore(tmp);
    const added = store.addStickersBatch([
      { name: 'u1', buffer: makePng([240, 80, 80]), pendingTag: true },
      { name: 'u2', buffer: makePng([80, 240, 80]), pendingTag: true },
      { name: 'u3', buffer: makePng([80, 80, 240]), pendingTag: true },
      { name: 'u4_webp', buffer: makeFakeWebp(7), pendingTag: true },
    ]);
    const [s1, s2, s3, s4] = added.added;

    const calls = [];
    const mockFetch = async (url, init) => {
      assert.equal(init.redirect, 'error');
      const body = JSON.parse(init.body);
      calls.push({ url, headers: init.headers, partsCount: body.contents[0].parts.length });
      if (calls.length === 1) {
        // Simulate concurrent human edit to s3 while API call is in flight!
        store.updateSticker(s3.id, { newName: 'Human Override', keywords: 'manual vip', annotated: true });
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        text: JSON.stringify([
                          { id: s1.id, name: 'Red Shock', category: 'Shocked', keywords: 'red shock wtf omg' },
                          // Echoes secret key -> MUST be rejected before disk write!
                          { id: s2.id, name: 'Leak Attempt', category: 'Daily', keywords: 'bad secret-live-key-999999' },
                          // Stale response for human-edited s3 -> MUST NOT overwrite!
                          { id: s3.id, name: 'Stale Bot Name', category: 'Sarcastic', keywords: 'stale' },
                          // Out-of-batch unknown ID -> ignored
                          { id: 'stk_out_of_batch', name: 'Injected', category: 'Daily', keywords: 'nope' },
                        ]),
                      },
                    ],
                  },
                },
              ],
              usageMetadata: { promptTokenCount: 1120, candidatesTokenCount: 140, totalTokenCount: 1260 },
            });
          },
        };
      }
      // Second call (WebP) fails with 403 -> partial contact-sheet progress MUST be preserved!
      return {
        ok: false,
        status: 403,
        async text() {
          return 'Forbidden for secret-live-key-999999';
        },
      };
    };

    const res = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'secret-live-key-999999',
      model: 'mock-flash-lite',
      lang: 'en',
      fetchImpl: mockFetch,
    });

    assert.equal(calls.length, 2);
    assert.equal(calls[0].headers['x-goog-api-key'], 'secret-live-key-999999');
    assert.equal(res.updated, 1); // Only s1 updated cleanly!
    assert.equal(res.usage.apiCalls, 1); // Contact sheet call counted
    assert.equal(res.usage.totalTokens, 1260);
    assert.ok(res.errors.some((e) => /credential material/.test(e)));
    assert.ok(res.errors.some((e) => /HTTP 403/.test(e) && e.includes('[REDACTED]')));

    // Verify library.json on disk contains ZERO secret key and preserves Human Override!
    const rawDisk = fs.readFileSync(path.join(tmp, 'library.json'), 'utf8');
    assert.equal(rawDisk.includes('secret-live-key-999999'), false);
    const all = store.listAll();
    assert.equal(all.find((x) => x.id === s1.id).name, 'Red Shock');
    assert.equal(all.find((x) => x.id === s2.id).pendingTag, true);
    assert.equal(all.find((x) => x.id === s3.id).name, 'Human Override');
    assert.equal(all.find((x) => x.id === s4.id).pendingTag, true);

    // HTTP 200 invalid JSON echoing key MUST redact key cleanly
    await assert.rejects(
      () =>
        runByokTagBatch(store, {
          provider: 'openai',
          apiKey: 'sk-invalid-json-key',
          model: 'mock-vlm',
          fetchImpl: async () => ({
            ok: true,
            async text() {
              return '<html>error sk-invalid-json-key</html>';
            },
          }),
        }),
      (err) => {
        assert.match(err.message, /\[REDACTED\]/);
        assert.equal(err.message.includes('sk-invalid-json-key'), false);
        return true;
      },
    );

    // MCP notifications/cancelled aborts active ui_byok_tag request!
    let abortedSeen = false;
    const mcp = createMcpHandler({
      dataDir: tmp,
      pluginRoot: ROOT,
      fetchImpl: (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => {
            abortedSeen = true;
            const e = new Error('Aborted');
            e.name = 'AbortError';
            reject(e);
          });
        }),
    });
    const pendingRpc = mcp.handleMessage({
      jsonrpc: '2.0',
      id: 77,
      method: 'tools/call',
      params: {
        name: 'ui_byok_tag',
        arguments: { provider: 'openai', apiKey: 'sk-cancel-test', model: 'mock-vlm', batchSize: 16 },
      },
    });
    mcp.handleMessage({ jsonrpc: '2.0', method: 'notifications/cancelled', params: { requestId: 77 } });
    const cancelResp = await pendingRpc;
    assert.equal(abortedSeen, true);
    assert.equal(cancelResp.result.isError, true);
    assert.match(cancelResp.result.content[0].text, /cancelled/i);

    // Non-progressing loop protection in runByokAutoTag (1 batch only: 1 sheet call + 1 WebP call)
    let batchesRun = 0;
    let attempts = 0;
    const loopGuard = await runByokAutoTag(store, {
      provider: 'openai',
      apiKey: 'sk-loop-test-123456',
      model: 'mock-vlm',
      onProgress: () => { batchesRun++; },
      fetchImpl: async () => {
        attempts++;
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              choices: [{ message: { content: '```json\n[{"id":"nonexistent","name":"X","category":"Daily","keywords":"x"}]\n```' } }],
              usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120 },
            });
          },
        };
      },
    });
    assert.equal(batchesRun, 1);
    assert.equal(attempts, 2);
    assert.equal(loopGuard.updated, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('CLI uninstall refuses to recursively delete protected or unrecognized directories', () => {
  const randomDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-unrelated-dir-'));
  const sentinel = path.join(randomDir, 'important.txt');
  fs.writeFileSync(sentinel, 'do-not-delete', 'utf8');
  try {
    assert.throws(() => {
      execFileSync(process.execPath, [path.join(ROOT, 'src', 'cli.mjs'), 'uninstall', '--dir', randomDir], {
        stdio: 'pipe',
      });
    });
    assert.equal(fs.existsSync(sentinel), true);

    assert.throws(() => {
      execFileSync(
        process.execPath,
        [path.join(ROOT, 'src', 'cli.mjs'), 'uninstall', '--dir', path.join(randomDir, 'nonexistent'), '--purge', '--data-dir', randomDir],
        { stdio: 'pipe' },
      );
    });
    assert.equal(fs.existsSync(sentinel), true);
  } finally {
    fs.rmSync(randomDir, { recursive: true, force: true });
  }
});

test('Multi-env-key explicit selection supports DeepSeek/OpenRouter/manual isolation and rejects non-allowlisted env vars', () => {
  const dummyDs = ['example', 'deepseek', 'placeholder'].join('-');
  const dummyGem = ['example', 'gemini', 'placeholder'].join('-');
  withCleanByokEnv({ DEEPSEEK_API_KEY: dummyDs, GEMINI_API_KEY: dummyGem }, () => {
    const status = getStandardByokEnvStatus();
    const envNames = status.detectedEnvKeys.map((e) => e.envName);
    assert.ok(envNames.includes('DEEPSEEK_API_KEY'));
    assert.ok(envNames.includes('GEMINI_API_KEY'));
    assert.equal(JSON.stringify(status).includes(dummyDs), false);

    // Explicit env selection binds strictly to matching provider host
    const dsCfg = resolveByokConfig({
      provider: 'openai',
      keySource: 'env',
      envKeyName: 'DEEPSEEK_API_KEY',
      model: 'deepseek-vl2',
    });
    assert.equal(dsCfg.apiKey, dummyDs);
    assert.equal(dsCfg.baseUrl, 'https://api.deepseek.com/v1');

    // Sending DEEPSEEK_API_KEY to a different host MUST fail!
    assert.throws(
      () =>
        resolveByokConfig({
          provider: 'openai',
          keySource: 'env',
          envKeyName: 'DEEPSEEK_API_KEY',
          baseUrl: 'https://openrouter.ai/api/v1',
          model: 'deepseek-vl2',
        }),
      /Refusing to send DEEPSEEK_API_KEY/,
    );

    // Arbitrary non-allowlisted env var (e.g. PATH) MUST fail!
    assert.throws(
      () =>
        resolveByokConfig({
          provider: 'openai',
          keySource: 'env',
          envKeyName: 'PATH',
          model: 'test-vlm',
        }),
      /Unsupported environment variable/,
    );

    // Explicit manual mode MUST NOT fall back to env vars even if host matches
    assert.throws(
      () =>
        resolveByokConfig({
          provider: 'gemini',
          keySource: 'manual',
          apiKey: '',
          model: 'test-vlm',
        }),
      /Please paste a session API key/,
    );

    // Keyless mode rejects remote endpoints and succeeds on loopback
    assert.throws(
      () =>
        resolveByokConfig({
          provider: 'openai',
          keySource: 'none',
          baseUrl: 'https://api.openai.com/v1',
          model: 'test-vlm',
        }),
      /Keyless mode is only allowed for local loopback/,
    );
    const localNone = resolveByokConfig({
      provider: 'openai',
      keySource: 'none',
      baseUrl: 'http://127.0.0.1:11434/v1',
      model: 'qwen2.5vl:7b',
    });
    assert.equal(localNone.apiKey, '');
  });
});

test('listByokVisionModels filters out pure text/embedding/audio models and ranks lightweight multimodal vision models first', async () => {
  // 1. Gemini /models filtering
  const gemRes = await listByokVisionModels({
    provider: 'gemini',
    keySource: 'manual',
    apiKey: 'example-gemini-key',
    fetchImpl: async (url, init) => {
      assert.equal(init.method, 'GET');
      assert.equal(init.redirect, 'error');
      assert.equal(init.headers['x-goog-api-key'], 'example-gemini-key');
      assert.match(url, /\/models\?pageSize=100$/);
      return {
        ok: true,
        async text() {
          return JSON.stringify({
            models: [
              { name: 'models/text-embedding-004', supportedGenerationMethods: ['embedContent'] },
              { name: 'models/imagen-3.0-generate', supportedGenerationMethods: ['predict'] },
              { name: 'models/gemini-pro-latest', supportedGenerationMethods: ['generateContent'] },
              { name: 'models/gemini-flash-latest', supportedGenerationMethods: ['generateContent'] },
              { name: 'models/gemini-flash-lite-latest', supportedGenerationMethods: ['generateContent'] },
            ],
          });
        },
      };
    },
  });
  assert.equal(gemRes.visionCount, 3);
  assert.equal(gemRes.models[0].id, 'gemini-flash-lite-latest');
  assert.equal(gemRes.models.some((m) => /embedding|imagen/.test(m.id)), false);

  // 2. OpenAI-compatible /models filtering (explicit modalities + text-only DeepSeek exclusion)
  const oaiRes = await listByokVisionModels({
    provider: 'openai',
    keySource: 'manual',
    apiKey: 'example-oai-key',
    baseUrl: 'https://openrouter.ai/api/v1',
    fetchImpl: async () => ({
      ok: true,
      async text() {
        return JSON.stringify({
          data: [
            { id: 'deepseek-chat' },
            { id: 'deepseek-reasoner' },
            { id: 'text-embedding-3-small' },
            { id: 'openai/whisper-1' },
            { id: 'pure-text-explicit', architecture: { input_modalities: ['text'] } },
            { id: 'custom-mm', architecture: { input_modalities: ['text', 'image'] } },
            { id: 'qwen/qwen2.5-vl-7b-instruct' },
          ],
        });
      },
    }),
  });
  assert.equal(oaiRes.visionCount, 2);
  assert.equal(oaiRes.models[0].id, 'qwen/qwen2.5-vl-7b-instruct');
  assert.equal(oaiRes.models.some((m) => m.id === 'custom-mm'), true);
  assert.equal(oaiRes.models.some((m) => /deepseek-chat|pure-text-explicit|embedding|whisper/.test(m.id)), false);
});

test('Gemini thinking vision models default to thinkingLevel LOW and gracefully fallback + cache on HTTP 400', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-think-'));
  try {
    const store = new StickerStore(tmp);
    const added = store.addStickersBatch([
      { name: 't1', buffer: makePng([240, 120, 40]), pendingTag: true },
      { name: 't2', buffer: makePng([40, 120, 240]), pendingTag: true },
    ]);
    const [s1, s2] = added.added;

    // 1. Model supporting thinkingConfig receives thinkingLevel: 'LOW'
    const seenBodies1 = [];
    const okRes = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-3-flash-ok-test',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies1.push(JSON.parse(init.body));
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s1.id, name: 'Warm Glow', category: 'Daily', keywords: 'warm orange ok' }]) }] } }],
              usageMetadata: { promptTokenCount: 200, candidatesTokenCount: 30, thoughtsTokenCount: 15, totalTokenCount: 245 },
            });
          },
        };
      },
    });
    assert.equal(okRes.updated, 1);
    assert.equal(seenBodies1.length, 1);
    assert.deepEqual(seenBodies1[0].generationConfig.thinkingConfig, { thinkingLevel: 'LOW' });
    assert.equal(okRes.usage.outputTokens, 45);

    // 2. Model returning HTTP 400 on thinkingConfig falls back once AND caches skip on subsequent calls
    const seenBodies2 = [];
    const fallbackFetch = async (_url, init) => {
      const parsed = JSON.parse(init.body);
      seenBodies2.push(parsed);
      if (parsed.generationConfig?.thinkingConfig) {
        return { ok: false, status: 400, async text() { return 'Unknown name "thinkingConfig" in generationConfig'; } };
      }
      return {
        ok: true,
        async text() {
          return JSON.stringify({
            candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s2.id, name: 'Cool Blue', category: 'Daily', keywords: 'cool blue ok' }]) }] } }],
            usageMetadata: { promptTokenCount: 180, candidatesTokenCount: 25, totalTokenCount: 205 },
          });
        },
      };
    };
    const fb1 = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-3-flash-400-fallback-test',
      batchSize: 1,
      lang: 'en',
      fetchImpl: fallbackFetch,
    });
    assert.equal(fb1.updated, 1);
    assert.equal(seenBodies2.length, 2);
    assert.ok(seenBodies2[0].generationConfig.thinkingConfig);
    assert.equal(seenBodies2[1].generationConfig.thinkingConfig, undefined);

    // Add 3rd sticker -> cached fallback skips thinkingConfig on first try (only 1 call!)
    const s3 = store.addSticker({ name: 't3', buffer: makePng([120, 240, 120]), pendingTag: true }).sticker;
    const seenBodies3 = [];
    const fb2 = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-3-flash-400-fallback-test',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies3.push(JSON.parse(init.body));
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s3.id, name: 'Fresh Green', category: 'Daily', keywords: 'green fresh ok' }]) }] } }],
              usageMetadata: { promptTokenCount: 170, candidatesTokenCount: 20, totalTokenCount: 190 },
            });
          },
        };
      },
    });
    assert.equal(fb2.updated, 1);
    assert.equal(seenBodies3.length, 1);
    assert.equal(seenBodies3[0].generationConfig.thinkingConfig, undefined);

    // 4. Un-numbered Gemini models (e.g. element/latest aliases) also default to thinkingLevel: 'LOW'
    const s4 = store.addSticker({ name: 't4', buffer: makePng([200, 200, 40]), pendingTag: true }).sticker;
    const seenBodies4 = [];
    const okUnnumbered = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-helium',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies4.push(JSON.parse(init.body));
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s4.id, name: 'Bright Yellow', category: 'Daily', keywords: 'yellow sun bright' }]) }] } }],
              usageMetadata: { promptTokenCount: 160, candidatesTokenCount: 22, thoughtsTokenCount: 12, totalTokenCount: 194 },
            });
          },
        };
      },
    });
    assert.equal(okUnnumbered.updated, 1);
    assert.deepEqual(seenBodies4[0].generationConfig.thinkingConfig, { thinkingLevel: 'LOW' });

    // 5. Legacy Gemini 2.0 / 2.5 models skip thinkingLevel cleanly with zero 400 retry
    const s5 = store.addSticker({ name: 't5', buffer: makePng([160, 40, 200]), pendingTag: true }).sticker;
    const seenBodies5 = [];
    const okLegacy = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-2.0-flash',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies5.push(JSON.parse(init.body));
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s5.id, name: 'Royal Purple', category: 'Daily', keywords: 'purple glow ok' }]) }] } }],
              usageMetadata: { promptTokenCount: 150, candidatesTokenCount: 20, totalTokenCount: 170 },
            });
          },
        };
      },
    });
    assert.equal(okLegacy.updated, 1);
    assert.equal(seenBodies5.length, 1);
    assert.equal(seenBodies5[0].generationConfig.thinkingConfig, undefined);

    // 6. Live /models metadata (thinking: false) skips thinkingConfig on first call AND ranks lightweight aliases ahead of pro
    const listed = await listByokVisionModels({
      provider: 'gemini',
      keySource: 'manual',
      apiKey: 'example-think-key',
      fetchImpl: async () => ({
        ok: true,
        async text() {
          return JSON.stringify({
            models: [
              { name: 'models/gemini-pro-latest', supportedGenerationMethods: ['generateContent'], thinking: true },
              { name: 'models/gemini-helium', supportedGenerationMethods: ['generateContent'], thinking: true },
              { name: 'models/gemini-nothink-meta-test', supportedGenerationMethods: ['generateContent'], thinking: false },
            ],
          });
        },
      }),
    });
    assert.equal(listed.models[0].id, 'gemini-helium');

    const s6 = store.addSticker({ name: 't6', buffer: makePng([40, 200, 200]), pendingTag: true }).sticker;
    const seenBodies6 = [];
    const okMetaSkip = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-think-key',
      model: 'gemini-nothink-meta-test',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies6.push(JSON.parse(init.body));
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [{ content: { parts: [{ text: JSON.stringify([{ id: s6.id, name: 'Cyan Splash', category: 'Daily', keywords: 'cyan aqua ok' }]) }] } }],
              usageMetadata: { promptTokenCount: 150, candidatesTokenCount: 20, totalTokenCount: 170 },
            });
          },
        };
      },
    });
    assert.equal(okMetaSkip.updated, 1);
    assert.equal(seenBodies6.length, 1);
    assert.equal(seenBodies6[0].generationConfig.thinkingConfig, undefined);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Gemini vision strips models/ prefix in URL, preserves negative thinking cache, and scopes cache by baseUrl path', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-vlm-regress-'));
  try {
    const store = new StickerStore(tmp);
    const makeOkResp = (id, name) => ({
      ok: true,
      async text() {
        return JSON.stringify({
          candidates: [{ content: { parts: [{ text: JSON.stringify([{ id, name, category: 'Daily', keywords: 'ok test' }]) }] } }],
          usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 10, totalTokenCount: 20 },
        });
      },
    });

    // 1. models/ prefix must be stripped before building :generateContent URL
    const s1 = store.addSticker({ name: 'm1', buffer: makePng([250, 10, 10]), pendingTag: true }).sticker;
    const seenUrls1 = [];
    const seenBodies1 = [];
    await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://example.test/v1beta',
      model: 'models/gemini-3-flash-prefix-regress',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (url, init) => {
        seenUrls1.push(url);
        const body = JSON.parse(init.body);
        seenBodies1.push(body);
        if (body.generationConfig?.thinkingConfig) {
          return { ok: false, status: 400, async text() { return 'Unknown name "thinkingConfig"'; } };
        }
        return makeOkResp(s1.id, 'Prefix Clean');
      },
    });
    assert.equal(seenUrls1[0], 'https://example.test/v1beta/models/gemini-3-flash-prefix-regress:generateContent');
    assert.equal(seenBodies1.length, 2);

    // 2. Subsequent listByokVisionModels reporting thinking: true must NOT overwrite the 400 negative cache
    await listByokVisionModels({
      provider: 'gemini',
      keySource: 'manual',
      apiKey: 'example-key',
      baseUrl: 'https://example.test/v1beta',
      fetchImpl: async () => ({
        ok: true,
        async text() {
          return JSON.stringify({
            models: [{ name: 'MODELS/gemini-3-flash-prefix-regress', supportedGenerationMethods: ['generateContent'], thinking: true }],
          });
        },
      }),
    });
    const s2 = store.addSticker({ name: 'm2', buffer: makePng([10, 250, 10]), pendingTag: true }).sticker;
    const seenBodies2 = [];
    await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://example.test/v1beta',
      model: 'gemini-3-flash-prefix-regress',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies2.push(JSON.parse(init.body));
        return makeOkResp(s2.id, 'Cache Preserved');
      },
    });
    assert.equal(seenBodies2.length, 1);
    assert.equal(seenBodies2[0].generationConfig.thinkingConfig, undefined);

    // 3. Same host with a different baseUrl path (/v1 vs /v1beta) must NOT share the negative cache
    const s3 = store.addSticker({ name: 'm3', buffer: makePng([10, 10, 250]), pendingTag: true }).sticker;
    const seenBodies3 = [];
    await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://example.test/v1',
      model: 'gemini-3-flash-prefix-regress',
      batchSize: 1,
      lang: 'en',
      fetchImpl: async (_url, init) => {
        seenBodies3.push(JSON.parse(init.body));
        return makeOkResp(s3.id, 'Scoped BaseUrl');
      },
    });
    assert.equal(seenBodies3.length, 1);
    assert.deepEqual(seenBodies3[0].generationConfig.thinkingConfig, { thinkingLevel: 'LOW' });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('BYOK precision mode defaults to 8-in-1 larger HD cells (480px) and Gemini MEDIUM thinking without claiming web search', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-byok-prec-'));
  try {
    const fastCfg = resolveByokConfig({ provider: 'gemini', apiKey: 'example-key', model: 'gemini-3-flash-prec-test' });
    assert.equal(fastCfg.tagMode, 'fast');
    assert.equal(fastCfg.batchSize, 16);

    const precCfg = resolveByokConfig({
      provider: 'gemini',
      apiKey: 'example-key',
      model: 'gemini-3-flash-prec-test',
      mode: 'precision',
    });
    assert.equal(precCfg.tagMode, 'precision');
    assert.equal(precCfg.batchSize, 8);

    const store = new StickerStore(tmp);
    const items = [];
    for (let i = 0; i < 10; i++) {
      items.push({ name: `p_${i}`, buffer: makePng([(i * 23) & 255, (i * 59) & 255, (i * 97) & 255]), pendingTag: true });
    }
    store.addStickersBatch(items);

    let capturedBody = null;
    const res = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://prec-test.example/v1beta',
      model: 'gemini-3-flash-prec-test',
      mode: 'precision',
      lang: 'zh',
      fetchImpl: async (_url, init) => {
        capturedBody = JSON.parse(init.body);
        const promptText = capturedBody.contents[0].parts[0].text;
        const ids = Array.from(promptText.matchAll(/id="(stk_[a-f0-9]+)"/g), (m) => m[1]);
        return {
          ok: true,
          async text() {
            return JSON.stringify({
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        text: JSON.stringify(
                          ids.map((id, idx) => ({ id, name: `精标图${idx + 1}`, category: '日常反应', keywords: '测试 精准 高清' })),
                        ),
                      },
                    ],
                  },
                },
              ],
              usageMetadata: { promptTokenCount: 1500, candidatesTokenCount: 200, totalTokenCount: 1700 },
            });
          },
        };
      },
    });

    assert.equal(res.mode, 'precision');
    assert.equal(res.processed, 8);
    assert.equal(res.updated, 8);
    assert.equal(res.remainingPending, 2);
    assert.deepEqual(capturedBody.generationConfig.thinkingConfig, { thinkingLevel: 'MEDIUM' });
    const promptText = capturedBody.contents[0].parts[0].text;
    assert.match(promptText, /\[精准模式\]/);
    assert.doesNotMatch(promptText, /search_web/);
    const imgB64 = capturedBody.contents[0].parts[1].inline_data.data;
    const sheetPng = PNG.sync.read(Buffer.from(imgB64, 'base64'));
    // 4 cols × 480px cell + 5 × 16px pad = 2000px (vs 1680px in fast 400px mode)
    assert.equal(sheetPng.width, 2000);

    // Batch-size integer & invalid boundary normalization
    assert.equal(resolveByokConfig({ provider: 'gemini', apiKey: 'k', model: 'm', mode: 'precision', batchSize: 3.7 }).batchSize, 3);
    assert.equal(resolveByokConfig({ provider: 'gemini', apiKey: 'k', model: 'm', mode: 'precision', batchSize: 0 }).batchSize, 8);
    assert.equal(resolveByokConfig({ provider: 'gemini', apiKey: 'k', model: 'm', mode: 'precision', batchSize: -5 }).batchSize, 8);
    assert.equal(resolveByokConfig({ provider: 'gemini', apiKey: 'k', model: 'm', mode: 'precision', batchSize: true }).batchSize, 8);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Gemini precision MEDIUM 400 degrades to LOW without poisoning Fast mode, and CLI auto-tag rejects invalid --mode / --batch-size', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-stk-med-low-'));
  try {
    const store = new StickerStore(tmp);
    const [s1, s2] = store.addStickersBatch([
      { name: 'm1', buffer: makePng([180, 40, 40]), pendingTag: true },
      { name: 'm2', buffer: makePng([40, 180, 40]), pendingTag: true },
    ]).added;

    const sentLevels = [];
    const mockFetch = async (_url, init) => {
      const body = JSON.parse(init.body);
      const lvl = body.generationConfig?.thinkingConfig?.thinkingLevel ?? null;
      sentLevels.push(lvl);
      if (lvl === 'MEDIUM') {
        return { ok: false, status: 400, async text() { return 'Invalid thinkingLevel: MEDIUM is not supported on this model'; } };
      }
      const promptText = body.contents[0].parts[0].text;
      const ids = Array.from(promptText.matchAll(/id="(stk_[a-f0-9]+)"/g), (m) => m[1]);
      return {
        ok: true,
        async text() {
          return JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    { text: JSON.stringify(ids.map((id) => ({ id, name: `OK_${id.slice(-4)}`, category: 'Daily', keywords: 'ok test' }))) },
                  ],
                },
              },
            ],
            usageMetadata: { promptTokenCount: 500, candidatesTokenCount: 60, totalTokenCount: 560 },
          });
        },
      };
    };

    // 1. Precision batch on LOW/HIGH-only model tries MEDIUM -> 400 -> degrades gracefully to LOW (NOT dropping thinkingConfig)
    const r1 = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://med-fallback.example/v1beta',
      model: 'gemini-3-pro-only-low-high',
      mode: 'precision',
      batchSize: 1,
      lang: 'en',
      fetchImpl: mockFetch,
    });
    assert.equal(r1.updated, 1);
    assert.deepEqual(sentLevels, ['MEDIUM', 'LOW']);

    // 2. Subsequent Fast batch on the SAME model MUST still send thinkingLevel: LOW (cache not poisoned!)
    const r2 = await runByokTagBatch(store, {
      provider: 'gemini',
      apiKey: 'example-key',
      baseUrl: 'https://med-fallback.example/v1beta',
      model: 'gemini-3-pro-only-low-high',
      mode: 'fast',
      batchSize: 1,
      lang: 'en',
      fetchImpl: mockFetch,
    });
    assert.equal(r2.updated, 1);
    assert.deepEqual(sentLevels, ['MEDIUM', 'LOW', 'LOW']);

    // 3. CLI auto-tag rejects typo --mode and missing/non-integer --batch-size instead of silently burning 16x tokens
    const cliPath = path.join(ROOT, 'src', 'cli.mjs');
    assert.throws(
      () => execFileSync(process.execPath, [cliPath, 'auto-tag', '--data-dir', tmp, '--mode', 'precison'], { stdio: 'pipe' }),
      /Invalid --mode value/,
    );
    assert.throws(
      () => execFileSync(process.execPath, [cliPath, 'auto-tag', '--data-dir', tmp, '--batch-size'], { stdio: 'pipe' }),
      /Invalid --batch-size value/,
    );
    assert.throws(
      () => execFileSync(process.execPath, [cliPath, 'auto-tag', '--data-dir', tmp, '--batch-size', '2.5'], { stdio: 'pipe' }),
      /Invalid --batch-size value/,
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
