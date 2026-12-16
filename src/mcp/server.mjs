import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_CATEGORIES,
  MAX_IMAGE_BYTES,
  MAX_PACK_BYTES,
  StickerStore,
  resolveDataDir,
} from '../core/store.mjs';
import { searchStickers } from '../core/search.mjs';
import { buildContactSheet, inspectImage } from '../core/media.mjs';
import {
  buildDedupIndexFromStore,
  exportStickerPack,
  importLocalFolder,
  importStickerPack,
  stageStickerCandidate,
} from '../core/pack.mjs';

export const APP_URI = 'ui://agy-stickers/studio.html';
export const APP_MIME = 'text/html;profile=mcp-app';
export const SERVER_INFO = { name: 'agy-stickers', version: '1.0.0' };
export const PROTOCOL_VERSION = '2025-03-26';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePluginRoot() {
  // Works from both src/mcp/server.mjs and bundled dist/server.mjs
  const candidates = [
    path.resolve(__dirname, '..'),
    path.resolve(__dirname, '..', '..'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'plugin.json'))) return dir;
  }
  return path.resolve(__dirname, '..');
}

function loadStudioHtml(pluginRoot) {
  const override = process.env.AGY_STICKERS_UI_HTML;
  if (override && fs.existsSync(override)) {
    return fs.readFileSync(override, 'utf8');
  }
  const built = path.join(pluginRoot, 'dist', 'studio.html');
  if (fs.existsSync(built)) {
    return fs.readFileSync(built, 'utf8');
  }
  return '<!doctype html><html><body><h3>AGY Stickers Studio 未构建，请运行 npm run build</h3></body></html>';
}

function decodeBase64Limited(b64, maxBytes) {
  const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '').trim();
  const maxChars = Math.ceil((maxBytes * 4) / 3) + 16;
  if (clean.length > maxChars) {
    throw new Error('上传数据超出大小上限');
  }
  return Buffer.from(clean, 'base64');
}

function makeTool(name, description, properties = {}, required = [], meta = undefined) {
  const def = {
    name,
    description,
    inputSchema: {
      type: 'object',
      properties,
      required,
      additionalProperties: false,
    },
  };
  if (meta) def._meta = meta;
  return def;
}

const APP_ONLY = { ui: { visibility: ['app'] } };
const STUDIO_META = {
  ui: { resourceUri: APP_URI },
  'com.google.antigravity/ui': {
    entrypoints: [
      { type: 'aux_pane', title: '个人表情库' },
      { type: 'global', title: '个人表情库' },
    ],
  },
};

export const TOOLS = [
  makeTool(
    'open_studio',
    '打开 AGY Stickers 个人表情库交互式工作台（支持选图、拖拽导入、动图预览、行内批注纠偏与免 API Key 自动打标入口）。',
    {},
    [],
    STUDIO_META,
  ),
  makeTool(
    'pick_sticker',
    '【推荐单步直出】按情绪/关键词一步检索个人表情并直接返回可直接粘贴的 reply（![](file:///...)），省去二次调用 get_sticker；仅当静默瞬发板里没有合适表情时调用。',
    {
      query: { type: 'string', description: '简短情绪、动作或场景词（如 开心/点赞/绷不住/问号）' },
      category: { type: 'string', description: '可选分类筛选' },
      limit: { type: 'integer', description: '返回候选数（1~10，默认 5）' },
    },
    ['query'],
  ),
  makeTool(
    'search_stickers',
    '零图片 Token 按关键词或分类检索个人表情包，按相关度返回最匹配的至多 15 条文本暗号、含义与 reply（人工批注条目优先）。',
    {
      query: { type: 'string', description: '情绪、动作或场景关键词（可留空查看分类概览）' },
      category: { type: 'string', description: '可选分类筛选' },
      limit: { type: 'integer', description: '返回上限（1~30，默认 15）' },
      include_pending: { type: 'boolean', description: '是否包含尚未打标的条目，默认 false' },
    },
  ),
  makeTool(
    'get_sticker',
    '按名称或 ID 获取表情的文字释义、本机原图路径与可直接用于回复的无字幕 Markdown（![](file:///...)）。',
    {
      name: { type: 'string', description: '表情完整名称、:暗号: 或 id' },
    },
    ['name'],
  ),
  makeTool(
    'update_sticker',
    '修改个人表情的暗号名称、分类或准确含义批注（标记为人工已批注，搜索加权优先）。',
    {
      name: { type: 'string', description: '现有表情名称或 id' },
      new_name: { type: 'string', description: '可选新暗号名称' },
      category: { type: 'string', description: '可选新分类' },
      keywords: { type: 'string', description: '可选新含义与检索关键词' },
    },
    ['name'],
  ),
  makeTool(
    'collect_sticker',
    '将本机单张图片文件收藏进个人表情库。',
    {
      path: { type: 'string', description: '本地图片绝对路径（PNG/JPG/GIF/WebP）' },
      name: { type: 'string', description: '暗号名称（可留空自动生成）' },
      category: { type: 'string', description: '分类，默认 日常反应' },
      keywords: { type: 'string', description: '画面含义与使用场景关键词（留空则进入待打标队列）' },
    },
    ['path'],
  ),
  makeTool(
    'delete_sticker',
    '按完整名称或 ID 删除一张个人表情。',
    {
      name: { type: 'string', description: '要删除的表情名称或 id' },
    },
    ['name'],
  ),
  makeTool(
    'import_folder',
    '批量扫描导入本地文件夹中的表情图片（自动 SHA-256 精确去重 + 可选感知哈希近似去重），新导入图片进入待打标队列供免 API Key 视觉打标。',
    {
      path: { type: 'string', description: '本地表情包文件夹绝对路径' },
      recursive: { type: 'boolean', description: '是否递归扫描子文件夹，默认 true' },
      dedupe_perceptual: { type: 'boolean', description: '是否启用近似图感知哈希去重，默认 true' },
      limit: { type: 'integer', description: '单次最多导入张数，默认 300' },
    },
    ['path'],
  ),
  makeTool(
    'prepare_tag_batch',
    '【免 API Key 视觉打标第一步】取出一批尚未打标的表情，自动拼成一张带蓝色编号（#1..#16）的 4x4 接触表 PNG（动图自动展开为 3 帧缩略条），返回本地路径供 Agent 调用 read_file 一次识别整批。',
    {
      batch_size: { type: 'integer', description: '每批张数（1~16，默认 16）' },
    },
  ),
  makeTool(
    'apply_tag_batch',
    '【免 API Key 视觉打标第二步】批量写回 Agent 识别出的表情名称、分类与关键词，并自动清理临时接触表文件。',
    {
      items: {
        type: 'array',
        description: '打标结果数组',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            category: { type: 'string' },
            keywords: { type: 'string' },
          },
          required: ['id', 'name', 'category', 'keywords'],
        },
      },
      cleanup_sheet_path: { type: 'string', description: '可选：本批临时接触表 PNG 路径，保存后自动删除' },
    },
    ['items'],
  ),
  makeTool(
    'export_pack',
    '将当前个人图库导出为可分享的便携 ZIP 图包（agy-stickers/1 格式），返回本机路径。',
    {
      out_path: { type: 'string', description: '可选自定义输出路径' },
    },
  ),
  makeTool(
    'import_pack',
    '从本机 ZIP 图包导入表情（支持 agy-stickers/1 标准图包与纯图片压缩包）。',
    {
      path: { type: 'string', description: 'ZIP 文件绝对路径' },
      dedupe_perceptual: { type: 'boolean', description: '是否启用近似图去重，默认 false' },
    },
    ['path'],
  ),

  // App-only UI RPC tools (never shown to model context)
  makeTool('ui_list', '工作台读取完整表情元数据与统计', {}, [], APP_ONLY),
  makeTool(
    'ui_media',
    '工作台按需读取指定表情的 Base64 Data URL（支持 GIF 原速播放）',
    { id: { type: 'string' } },
    ['id'],
    APP_ONLY,
  ),
  makeTool(
    'ui_media_batch',
    '工作台单次批量读取多张表情的 Base64 Data URL（大幅降低 RPC 往返延迟）',
    {
      ids: {
        type: 'array',
        items: { type: 'string' },
      },
    },
    ['ids'],
    APP_ONLY,
  ),
  makeTool(
    'ui_upload_files',
    '工作台批量接收前端上传的本地表情图片',
    {
      files: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            filename: { type: 'string' },
            name: { type: 'string' },
            category: { type: 'string' },
            keywords: { type: 'string' },
            data: { type: 'string' },
          },
          required: ['data'],
        },
      },
    },
    ['files'],
    APP_ONLY,
  ),
  makeTool(
    'ui_update',
    '工作台行内保存批注与改名',
    {
      id: { type: 'string' },
      new_name: { type: 'string' },
      category: { type: 'string' },
      keywords: { type: 'string' },
    },
    ['id'],
    APP_ONLY,
  ),
  makeTool('ui_delete', '工作台删除表情', { id: { type: 'string' } }, ['id'], APP_ONLY),
  makeTool(
    'ui_import_zip',
    '工作台通过文件选择器导入 ZIP 图包',
    { data: { type: 'string' } },
    ['data'],
    APP_ONLY,
  ),
  makeTool('ui_export_zip', '工作台一键导出 ZIP 图包', {}, [], APP_ONLY),
  makeTool('ui_toggle_pin', '工作台置顶或取消置顶常用表情', { id: { type: 'string' } }, ['id'], APP_ONLY),
  makeTool(
    'ui_save_prefs',
    '工作台保存外观质感、网格密度与点击模式偏好',
    {
      surface: { type: 'string' },
      density: { type: 'string' },
      clickMode: { type: 'string' },
    },
    [],
    APP_ONLY,
  ),
  makeTool('ui_load_demo_pack', '一键载入 4 张 CC0 原创示例表情（含真动图）供快速体验', {}, [], APP_ONLY),
];

export function createMcpHandler({ dataDir, pluginRoot, seedStarter = true } = {}) {
  const root = pluginRoot || resolvePluginRoot();
  const store = new StickerStore(resolveDataDir(dataDir));
  if (seedStarter) {
    try {
      store.ensureStarterSeeded(root);
    } catch {}
  }

  function cleanupOldBatches() {
    try {
      const now = Date.now();
      for (const name of fs.readdirSync(store.batchesDir)) {
        const fp = path.join(store.batchesDir, name);
        const st = fs.statSync(fp);
        if (now - st.mtimeMs > 24 * 60 * 60 * 1000) {
          fs.unlinkSync(fp);
        }
      }
    } catch {}
  }

  function invokeTool(toolName, args = {}) {
    switch (toolName) {
      case 'open_studio': {
        const stats = store.stats();
        return {
          structuredContent: {
            stats,
            categories: DEFAULT_CATEGORIES,
            dataDir: store.dataDir,
          },
          text: `已打开 AGY Stickers 个人表情库工作台（共 ${stats.total} 张，其中动图 ${stats.animated} 张，待打标 ${stats.pendingTag} 张）。`,
        };
      }

      case 'pick_sticker': {
        const result = searchStickers(store.listAll(), {
          query: args.query,
          category: args.category,
          limit: Math.max(1, Math.min(10, Number(args.limit) || 5)),
          includePending: false,
          formatReply: (s) => store.formatReply(s),
        });
        if (result.stickers?.[0]) {
          store.recordUsage(result.stickers[0].id, { defer: true });
        }
        return { structuredContent: result, text: JSON.stringify(result) };
      }

      case 'search_stickers': {
        const result = searchStickers(store.listAll(), {
          query: args.query,
          category: args.category,
          limit: args.limit,
          includePending: Boolean(args.include_pending),
          formatReply: (s) => store.formatReply(s),
        });
        return { structuredContent: result, text: JSON.stringify(result) };
      }

      case 'get_sticker': {
        const rec = store.getById(args.name) || store.getByName(args.name);
        if (!rec) throw new Error(`个人表情库中未找到「${args.name}」`);
        store.recordUsage(rec.id, { defer: true });
        const detail = store.toPublicDetail(rec);
        return { structuredContent: detail, text: JSON.stringify(detail) };
      }

      case 'update_sticker': {
        const { oldName, sticker } = store.updateSticker(args.name, {
          newName: args.new_name,
          category: args.category,
          keywords: args.keywords,
          annotated: true,
        });
        const out = {
          updated: true,
          old_name: oldName,
          ...store.toPublicDetail(sticker),
        };
        return { structuredContent: out, text: JSON.stringify(out, null, 2) };
      }

      case 'collect_sticker': {
        const abs = path.resolve(String(args.path || ''));
        if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
          throw new Error(`找不到本地图片文件: ${abs}`);
        }
        const buf = fs.readFileSync(abs);
        const meta = inspectImage(buf);
        const kw = String(args.keywords || '').trim();
        const name = args.name || path.parse(abs).name;
        const res = store.addSticker({
          name,
          category: args.category || '日常反应',
          keywords: kw,
          buffer: buf,
          meta,
          annotated: kw.length > 0,
          pendingTag: kw.length === 0,
          dedupeByHash: true,
          autoRename: true,
        });
        const out = {
          added: res.added,
          duplicate: res.duplicate,
          ...store.toPublicDetail(res.sticker),
        };
        return { structuredContent: out, text: JSON.stringify(out, null, 2) };
      }

      case 'delete_sticker': {
        const removed = store.deleteSticker(args.name);
        const out = { deleted: true, id: removed.id, name: removed.name };
        return { structuredContent: out, text: JSON.stringify(out, null, 2) };
      }

      case 'import_folder': {
        const res = importLocalFolder(store, args.path, {
          recursive: args.recursive !== false,
          dedupePerceptual: args.dedupe_perceptual !== false,
          limit: Number(args.limit) || 300,
        });
        return { structuredContent: res, text: JSON.stringify(res, null, 2) };
      }

      case 'prepare_tag_batch': {
        cleanupOldBatches();
        const size = Math.max(1, Math.min(16, Number(args.batch_size) || 16));
        const pending = store.listAll().filter((s) => s.pendingTag);
        if (pending.length === 0) {
          const out = {
            done: true,
            pending_total: 0,
            message: '所有表情均已完成打标，无需继续处理！',
          };
          return { structuredContent: out, text: JSON.stringify(out, null, 2) };
        }
        const batch = pending.slice(0, size);
        const entries = batch.map((s) => ({
          id: s.id,
          name: s.name,
          animated: Boolean(s.animated),
          mediaPath: store.mediaPathFor(s),
          buffer: store.readMediaBytes(s),
        }));
        const { pngBuffer, sheetItems, directItems } = buildContactSheet(entries, {
          cellSize: 280,
          cols: 4,
        });

        let sheetPath = null;
        if (pngBuffer) {
          sheetPath = path.join(store.batchesDir, `tag_batch_${Date.now()}.png`);
          fs.writeFileSync(sheetPath, pngBuffer);
        }

        const out = {
          done: false,
          pending_total: pending.length,
          batch_count: batch.length,
          remaining_after_batch: Math.max(0, pending.length - batch.length),
          contact_sheet_path: sheetPath,
          sheet_items: sheetItems.map((it) => ({
            cell: it.cellNumber,
            id: it.id,
            current_name: it.name,
            animated: Boolean(it.decoded?.animated),
            has_motion: Boolean(it.hasMotion),
            frame_count: it.decoded?.frameCount || 1,
            shown_frames: it.displayFrames?.length || 1,
            media_path: it.mediaPath,
          })),
          direct_items: directItems.map((it) => ({
            id: it.id,
            current_name: it.name,
            path: it.mediaPath,
          })),
          allowed_categories: DEFAULT_CATEGORIES,
          next_step:
            '请先用 read_file 查看 contact_sheet_path。注意：带粉色「GIF 1>2>3」角标和深色电影胶片齿孔边框的格子，里面的 F1→F2→F3 是同一张动图在 3 个时间点的连续截图，严禁数成“三个物体/三个问号”，必须通过姿态变化判断动作（如旋转/晃动/燃烧）；如遇个别小字看不清可单独 read_file 该条目的 media_path 复核；最后调用 apply_tag_batch 一次性保存。',
        };
        return { structuredContent: out, text: JSON.stringify(out, null, 2) };
      }

      case 'apply_tag_batch': {
        const res = store.applyBatchTags(args.items, { markAnnotated: false });
        if (args.cleanup_sheet_path) {
          const abs = path.resolve(String(args.cleanup_sheet_path));
          const rel = path.relative(store.batchesDir, abs);
          if (rel && !rel.startsWith('..') && !path.isAbsolute(rel) && fs.existsSync(abs)) {
            try {
              fs.unlinkSync(abs);
            } catch {}
          }
        }
        const remaining = store.stats().pendingTag;
        const out = { ...res, remaining_pending: remaining };
        return { structuredContent: out, text: JSON.stringify(out, null, 2) };
      }

      case 'export_pack': {
        const res = exportStickerPack(store, { outPath: args.out_path });
        return { structuredContent: res, text: JSON.stringify(res, null, 2) };
      }

      case 'import_pack': {
        const abs = path.resolve(String(args.path || ''));
        if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
          throw new Error(`找不到图包文件: ${abs}`);
        }
        const buf = fs.readFileSync(abs);
        const res = importStickerPack(store, buf, {
          dedupePerceptual: Boolean(args.dedupe_perceptual),
        });
        return { structuredContent: res, text: JSON.stringify(res, null, 2) };
      }

      // ── App-only UI handlers ──
      case 'ui_list': {
        const stickers = store.listAll().map((s) => store.toPublicDetail(s));
        const stats = store.stats();
        const prefs = store.getPrefs();
        return {
          structuredContent: {
            stickers,
            stats,
            prefs,
            categories: DEFAULT_CATEGORIES,
            dataDir: store.dataDir,
          },
          text: `共 ${stickers.length} 张表情`,
        };
      }

      case 'ui_toggle_pin': {
        const rec = store.togglePin(args.id);
        return {
          structuredContent: { sticker: store.toPublicDetail(rec), stats: store.stats() },
          text: 'ok',
        };
      }

      case 'ui_save_prefs': {
        const prefs = store.savePrefs({
          ...(args.surface ? { surface: args.surface } : {}),
          ...(args.density ? { density: args.density } : {}),
          ...(args.clickMode ? { clickMode: args.clickMode } : {}),
        });
        return { structuredContent: { prefs }, text: 'ok' };
      }

      case 'ui_media': {
        const rec = store.getById(args.id) || store.getByName(args.id);
        if (!rec) throw new Error('未找到该表情');
        const dataUrl = store.readMediaDataUrl(rec);
        return {
          structuredContent: { id: rec.id, dataUrl, animated: Boolean(rec.animated) },
          text: 'ok',
        };
      }

      case 'ui_media_batch': {
        const ids = Array.isArray(args.ids) ? args.ids.slice(0, 24) : [];
        const items = {};
        for (const id of ids) {
          const rec = store.getById(id) || store.getByName(id);
          if (!rec) continue;
          try {
            items[rec.id] = store.readMediaDataUrl(rec);
          } catch {}
        }
        return {
          structuredContent: { items },
          text: 'ok',
        };
      }

      case 'ui_upload_files': {
        const files = Array.isArray(args.files) ? args.files : [];
        const dedup = buildDedupIndexFromStore(store, { includePerceptual: true });
        const staged = [];
        let duplicates = 0;
        const errors = [];
        for (const f of files) {
          try {
            const buf = decodeBase64Limited(f.data, MAX_IMAGE_BYTES);
            const kw = String(f.keywords || '').trim();
            const baseName =
              String(f.name || '').trim() ||
              path.parse(String(f.filename || 'sticker')).name.slice(0, 20) ||
              '新表情';
            const res = stageStickerCandidate(dedup, buf, {
              dedupePerceptual: true,
              name: baseName,
              category: f.category || '日常反应',
              keywords: kw,
              annotated: kw.length > 0,
              pendingTag: kw.length === 0,
            });
            if (res.status === 'ok') staged.push(res.entry);
            else if (res.status === 'exact_dup' || res.status === 'perceptual_dup') duplicates++;
            else errors.push(`${f.filename || 'file'}: 不支持的图片格式或超过体积上限`);
          } catch (err) {
            errors.push(`${f.filename || 'file'}: ${err.message}`);
          }
        }
        const batchRes = store.addStickersBatch(staged);
        duplicates += batchRes.duplicates.length;
        errors.push(...batchRes.errors);
        const out = { added: batchRes.added.length, duplicates, errors, stats: store.stats() };
        return { structuredContent: out, text: JSON.stringify(out) };
      }

      case 'ui_update': {
        const { sticker } = store.updateSticker(args.id, {
          newName: args.new_name,
          category: args.category,
          keywords: args.keywords,
          annotated: true,
        });
        const out = { sticker: store.toPublicDetail(sticker), stats: store.stats() };
        return { structuredContent: out, text: 'ok' };
      }

      case 'ui_delete': {
        const removed = store.deleteSticker(args.id);
        const out = { deleted: removed.id, stats: store.stats() };
        return { structuredContent: out, text: 'ok' };
      }

      case 'ui_import_zip': {
        const buf = decodeBase64Limited(args.data, MAX_PACK_BYTES);
        const res = importStickerPack(store, buf);
        const out = { ...res, stats: store.stats() };
        return { structuredContent: out, text: JSON.stringify(out) };
      }

      case 'ui_export_zip': {
        const res = exportStickerPack(store);
        return { structuredContent: res, text: JSON.stringify(res) };
      }

      case 'ui_load_demo_pack': {
        const demoManifestPath = path.join(root, 'assets', 'demo-pack', 'manifest.json');
        if (!fs.existsSync(demoManifestPath)) {
          throw new Error('未找到内置示例表情目录');
        }
        const doc = JSON.parse(fs.readFileSync(demoManifestPath, 'utf8'));
        const staged = [];
        for (const item of doc.stickers || []) {
          const imgPath = path.join(root, 'assets', 'demo-pack', item.file);
          if (!fs.existsSync(imgPath)) continue;
          const buf = fs.readFileSync(imgPath);
          const meta = inspectImage(buf, { includeFingerprint: true });
          staged.push({
            name: item.name,
            category: item.category,
            keywords: item.keywords,
            buffer: buf,
            meta,
            annotated: false,
            pendingTag: false,
            dedupeByHash: true,
            autoRename: true,
          });
        }
        const batchRes = store.addStickersBatch(staged);
        const out = {
          added: batchRes.added.length,
          duplicates: batchRes.duplicates.length,
          stats: store.stats(),
        };
        return { structuredContent: out, text: JSON.stringify(out) };
      }

      default:
        throw new Error(`未知工具: ${toolName}`);
    }
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return null;
    const { id, method, params = {} } = msg;
    const isNotification = id === undefined || id === null;

    const ok = (result) => (isNotification ? null : { jsonrpc: '2.0', id, result });
    const fail = (code, message) =>
      isNotification ? null : { jsonrpc: '2.0', id, error: { code, message } };

    try {
      if (method === 'initialize') {
        return ok({
          protocolVersion: params.protocolVersion || PROTOCOL_VERSION,
          capabilities: {
            tools: {},
            resources: {},
          },
          serverInfo: SERVER_INFO,
        });
      }
      if (method === 'notifications/initialized' || method === 'ping') {
        return ok({});
      }
      if (method === 'tools/list') {
        return ok({ tools: TOOLS });
      }
      if (method === 'resources/list') {
        return ok({
          resources: [
            {
              uri: APP_URI,
              name: 'AGY Stickers Studio',
              description: 'Interactive personal sticker library, live GIF preview & inline annotation studio.',
              mimeType: APP_MIME,
              _meta: { ui: { prefersBorder: false } },
            },
          ],
        });
      }
      if (method === 'resources/read') {
        if (params.uri !== APP_URI) {
          return fail(-32602, `未知资源 URI: ${params.uri}`);
        }
        return ok({
          contents: [
            {
              uri: APP_URI,
              mimeType: APP_MIME,
              text: loadStudioHtml(root),
              _meta: { ui: { prefersBorder: false } },
            },
          ],
        });
      }
      if (method === 'tools/call') {
        try {
          const out = invokeTool(params.name, params.arguments || {});
          return ok({
            content: [{ type: 'text', text: out.text }],
            structuredContent: out.structuredContent,
          });
        } catch (err) {
          return ok({
            isError: true,
            content: [{ type: 'text', text: `错误：${err.message}` }],
          });
        }
      }
      return fail(-32601, `Method not found: ${method}`);
    } catch (err) {
      return fail(-32603, err.message || String(err));
    }
  }

  return { store, handleMessage, invokeTool };
}

function parseCliDataDir(argv) {
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--data-dir=')) return a.slice('--data-dir='.length);
    if (a === '--data-dir' && argv[i + 1]) return argv[i + 1];
  }
  return undefined;
}

export function startStdioServer(argv = process.argv.slice(2)) {
  const dataDir = parseCliDataDir(argv);
  const root = resolvePluginRoot();
  const { store, handleMessage } = createMcpHandler({ dataDir, pluginRoot: root });

  process.on('beforeExit', () => store.flushPendingUsage());
  process.on('SIGINT', () => {
    store.flushPendingUsage();
    process.exit(0);
  });

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      return;
    }
    const resp = handleMessage(parsed);
    if (resp) {
      process.stdout.write(JSON.stringify(resp) + '\n');
    }
  });
}

// Run when launched directly as entrypoint (both src/mcp/server.mjs and bundled dist/server.mjs)
const isEntry =
  process.argv[1] &&
  (process.platform === 'win32'
    ? path.resolve(process.argv[1]).toLowerCase() === path.resolve(__filename).toLowerCase()
    : path.resolve(process.argv[1]) === path.resolve(__filename));
if (isEntry) {
  startStdioServer();
}
