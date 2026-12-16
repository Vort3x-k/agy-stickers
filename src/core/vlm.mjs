import { DEFAULT_CATEGORIES } from './store.mjs';
import { buildContactSheet } from './media.mjs';

function buildPrompt(cells) {
  const catList = DEFAULT_CATEGORIES.join('、');
  const mapLines = cells
    .map((c) => {
      const animHint = c.decoded?.animated
        ? ` [单张GIF动图 · 共${c.decoded.frameCount}帧 · 格内F1>F2>F3是同一主角的3个时间点，严禁数成3个物体！]`
        : ' [单张静态图]';
      return `#${c.cellNumber} -> id="${c.id}"${animHint}`;
    })
    .join('\n');
  return [
    '你是一个精准懂中文互联网梗的资深表情包标注专家。下图是一张带蓝色编号（#1, #2, ...）的表情包接触表。',
    '',
    '【核心识图铁律（严禁犯错）】',
    '1. GIF胶片铁律：带粉色「GIF 1>2>3」角标和深色胶片齿孔边框的格子，里面的 F1 → F2 → F3 是「同一张动图、同一个主角」在 0% / 33% / 67% 三个时间点的连续截图！绝不能把 3 帧里的同一个主角数成“三个问号/三只猫”，必须通过 F1→F2→F3 的姿态变化判断真实动作（如旋转、晃动、点头、眨眼、颤抖、砸锤、闪光）。',
    '2. 文字与微表情铁律：优先逐字读准图内中英文文字；无字图仔细看眼神方向（斜眼审视/翻白眼/瞪眼）、嘴角与手势（扶额捂眼/捂嘴/点赞），准确区分「怀疑质疑 vs 委屈低头」「绷不住/无奈笑嘻了 vs 阴险冷笑」「震惊呆住 vs 开心大笑」。',
    '3. 命名规范（name）：3~8 字顺口中文暗号（主体+动作/情绪/图内文字，如「旋转红问号」「小狗怀疑质疑」「黄脸扶额绷不住」），严禁含冒号标点、严禁写“三帧/拼图/胶片”，同批不重名。',
    `4. 分类（category）：仅从以下 10 类中单选：${catList}。`,
    '5. 关键词（keywords）：8~12 个空格分隔中文词 = 画面主体与颜色（2~3词）+ 动作/图内字（2词）+ 真实聊天口语触发词（5~7词，如 为什么 啥意思 绷不住 笑死 真的假的 稳了）。',
    '',
    '编号与条目 ID 对应关系：',
    mapLines,
    '',
    '请仅输出合法 JSON 数组（不要任何额外解释文字），格式：',
    '[{"id":"stk_xxx","name":"...","category":"...","keywords":"..."}]',
  ].join('\n');
}

function extractJsonArray(text) {
  const trimmed = String(text || '').trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const start = candidate.indexOf('[');
  const end = candidate.lastIndexOf(']');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('模型未返回有效 JSON 数组');
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

async function callGeminiVision({ apiKey, model, prompt, pngBase64, baseUrl }) {
  const root = (baseUrl || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/+$/, '');
  const url = `${root}/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            { inline_data: { mime_type: 'image/png', data: pngBase64 } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini API HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  return extractJsonArray(text);
}

async function callOpenAiCompatibleVision({ apiKey, model, prompt, pngBase64, baseUrl }) {
  const root = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const url = `${root}/chat/completions`;
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: { url: `data:image/png;base64,${pngBase64}` },
            },
          ],
        },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`OpenAI-Compatible API HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content || '';
  return extractJsonArray(text);
}

/**
 * Optional BYOK batch vision tagger using native Node fetch (zero external SDKs).
 * Supports Gemini API and any OpenAI-compatible VLM endpoint (SiliconFlow, OpenRouter, Ollama, etc.).
 */
export async function runByokAutoTag(
  store,
  {
    provider = 'gemini',
    apiKey,
    baseUrl,
    model,
    batchSize = 16,
    onProgress = () => {},
  } = {},
) {
  const pending = store.listAll().filter((s) => s.pendingTag);
  if (pending.length === 0) {
    return { totalPending: 0, updated: 0, skipped: 0, errors: [] };
  }

  const chosenProvider = String(provider || 'gemini').toLowerCase();
  const resolvedKey =
    apiKey ||
    (chosenProvider === 'gemini'
      ? process.env.GEMINI_API_KEY
      : process.env.OPENAI_API_KEY || '');
  const resolvedBase =
    baseUrl ||
    (chosenProvider === 'gemini'
      ? process.env.GEMINI_BASE_URL
      : process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1');
  const resolvedModel =
    model ||
    (chosenProvider === 'gemini'
      ? process.env.GEMINI_MODEL || 'gemini-2.5-flash'
      : process.env.OPENAI_MODEL || 'gpt-4o-mini');

  if (chosenProvider === 'gemini' && !resolvedKey) {
    throw new Error('缺少 GEMINI_API_KEY（或可直接改用免 Key 的 Antigravity 聊天打标模式）');
  }

  let updated = 0;
  let skipped = 0;
  const errors = [];
  const size = Math.max(1, Math.min(16, Number(batchSize) || 16));

  for (let offset = 0; offset < pending.length; offset += size) {
    const slice = pending.slice(offset, offset + size);
    const entries = slice.map((s) => ({
      id: s.id,
      name: s.name,
      buffer: store.readMediaBytes(s),
    }));
    const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, {
      cellSize: 280,
      cols: 4,
    });
    skipped += directItems.length;
    if (!pngBuffer || sheetItems.length === 0) continue;

    const prompt = buildPrompt(sheetItems);
    const pngBase64 = pngBuffer.toString('base64');
    onProgress({
      batch: Math.floor(offset / size) + 1,
      totalBatches: Math.ceil(pending.length / size),
      count: sheetItems.length,
    });

    try {
      const parsed =
        chosenProvider === 'gemini'
          ? await callGeminiVision({
              apiKey: resolvedKey,
              model: resolvedModel,
              prompt,
              pngBase64,
              baseUrl: resolvedBase,
            })
          : await callOpenAiCompatibleVision({
              apiKey: resolvedKey,
              model: resolvedModel,
              prompt,
              pngBase64,
              baseUrl: resolvedBase,
            });
      const res = store.applyBatchTags(parsed, { markAnnotated: false });
      updated += res.updated;
      errors.push(...res.errors);
    } catch (err) {
      errors.push(`批次 ${Math.floor(offset / size) + 1}: ${err.message}`);
    }
  }

  return { totalPending: pending.length, updated, skipped, errors };
}
