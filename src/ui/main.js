import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps/app-with-deps';

const app = new App({ name: 'AGY Stickers Studio', version: '1.1.0' }, {});

const MOOD_COLORS = {
  开心大笑: '#f59e0b',
  可爱卖萌: '#fb7185',
  疑惑思考: '#38bdf8',
  无语吐槽: '#8b5cf6',
  震惊离谱: '#f97316',
  点赞收到: '#10b981',
  委屈崩溃: '#6366f1',
  调侃阴阳: '#ec4899',
  敷衍摸鱼: '#64748b',
  日常反应: '#14b8a6',
};

const DEFAULT_CAT_EN = {
  开心大笑: 'Laugh',
  可爱卖萌: 'Cute',
  疑惑思考: 'Confused',
  无语吐槽: 'Sarcastic',
  震惊离谱: 'Shocked',
  点赞收到: 'Approved',
  委屈崩溃: 'Panic',
  调侃阴阳: 'Teasing',
  敷衍摸鱼: 'Slacking',
  日常反应: 'Daily',
};

const UI_STRINGS = {
  en: {
    brandTitle: 'AGY Stickers',
    langSwitchLabel: '中文',
    langSwitchTitle: 'Switch to 简体中文',
    loading: 'Loading library...',
    statsLine: (st) => `${st.animated} GIF${st.animated === 1 ? '' : 's'} · ${st.pinned || 0} Pinned · ${st.annotated} Tagged`,
    btnImport: 'Import',
    tipRefresh: 'Refresh & sync library',
    toastSynced: '✓ Library synced',
    tipRandom: "I'm Feeling Lucky: pick a random meme",
    tipTheme: 'Appearance & grid density',
    tipPack: 'Packs & external vision API',
    tipSelectMode: 'Bulk manage & delete memes',
    tipImport: 'Pick multiple images or GIFs to import',
    lblSurface: 'Surface Theme',
    surfaces: { auto: 'Auto Host', glass: 'Liquid Glass', paper: 'Warm Paper', obsidian: 'Obsidian Dark' },
    lblDensity: 'Grid Density',
    densities: { compact: 'Compact', cozy: 'Cozy', large: 'Large' },
    lblPackMenu: 'Packs & Tagging Tools',
    menuByok: 'External Vision API (BYOK)',
    menuImportFolder: 'Import Local Folder',
    menuImportZip: 'Import ZIP Pack',
    menuExportZip: 'Export ZIP Pack',
    menuDemo: 'Load 4 CC0 Demo Stickers',
    menuClearAll: 'Clear Entire Library',
    bulkSelected: (sel, vis) => `${sel} / ${vis} selected`,
    btnBulkSelectAll: 'Select All',
    btnBulkDeselectAll: 'Deselect All',
    btnBulkDelete: (n) => (n > 0 ? `Delete (${n})` : 'Delete Selected'),
    btnBulkDeleteConfirm: (n) => `Click Again to Delete (${n})`,
    btnBulkClearAll: 'Clear All',
    btnBulkClearAllConfirm: (n) => `Click Again to Clear All (${n})`,
    btnBulkDone: 'Done',
    toastBulkDeleted: (n) => `Deleted ${n} sticker${n === 1 ? '' : 's'}`,
    toastClearedAll: (n) => `Cleared all ${n} sticker${n === 1 ? '' : 's'} — ready to re-import!`,
    toastEmptyAlready: 'Library is already empty',
    tagBannerTitle: (n) => `${n} newly imported untagged meme${n === 1 ? '' : 's'}`,
    tagBannerSub: (n) => `Tags ONLY ${n === 1 ? 'this new meme' : `these ${n} new memes`} · Recommended: Antigravity built-in quota on Hydrogen (Low) / lightweight tier · Quick-review GIFs after tagging`,
    btnAutoTag: 'Built-in (Recommended)',
    btnAutoTagCopied: '✓ Copied — Paste in Fresh Chat (Ctrl+V)',
    btnAutoTagSent: '✓ Sent to Chat',
    btnOpenByok: 'External API',
    btnManualQueue: 'Manual Queue',
    guideTitle: (n) => `✓ Prompt copied (tags ONLY ${n === 1 ? 'this 1 new meme' : `these ${n} new memes`})`,
    guideSub: 'Best quota tip: open a fresh empty chat, pick Hydrogen (Low) or a lightweight vision tier, and press Ctrl+V + Enter. Auto-tagging (especially GIFs) is not 100% exact — click ✎ on any card to tweak.',
    guideRecopy: 'Copy Again',
    guideGotIt: 'Got it, stay quiet next time',
    searchPlaceholder: 'Search moods, actions, or cues...',
    clickModes: { attach: 'Attach', send: 'Send', copy: 'Copy' },
    clickModeTip: 'Default action when clicking a sticker card',
    tabs: {
      all: 'All',
      pinned: (n) => (n > 0 ? `Pinned (${n})` : 'Pinned'),
      gif: 'GIFs',
      pending: (n) => (n > 0 ? `Untagged (${n})` : 'Untagged'),
      annotated: 'Annotated',
    },
    allTags: 'All Tags',
    moodTip: (label, cnt) => `${label}: ${cnt} (click to filter)`,
    pinnedShelf: 'Pinned Favorites',
    pinMiniTip: (tok) => `${tok} (click to use)`,
    emptyTitle: 'Your Meme Library Is Empty',
    emptyDesc: 'Drag & drop local images, an entire folder, or a ZIP pack here — supports zero-key built-in vision, zero-disk BYOK APIs, or pure manual tagging.',
    btnEmptyAdd: 'Pick Local Images / GIFs',
    btnLoadDemo: 'Load 4 CC0 Demo Stickers',
    noMatch: 'No matching memes. Try another mood word or switch category.',
    cardPendingTip: 'Untagged',
    cardAnnotatedTip: 'Human-annotated (priority boost)',
    cardPinTip: (p) => (p ? 'Unpin' : 'Pin to favorites'),
    cardEditTip: 'Edit annotation',
    drawerTitle: 'Edit Annotation',
    drawerManualTitle: (rem) => `Manual Queue (${rem} left)`,
    statusPending: 'Untagged',
    statusAnnotated: '✓ Annotated',
    statusAuto: 'Auto-tagged',
    metaGif: 'GIF',
    lblEditName: 'Cue Name',
    phEditName: 'e.g. Confused Dog',
    lblEditCat: 'Category',
    lblEditKw: 'Meaning & Chat Triggers (boosted in search)',
    btnClearKw: 'Clear',
    phEditKw: 'e.g. why wtf huh confused skeptical dog question',
    btnDelete: 'Delete',
    btnSave: 'Save',
    btnSaveNext: 'Save & Next →',
    dropTitle: 'Drop Images, Folders, or ZIP Packs Here',
    dropSub: 'Supports whole folders (recursive), PNG / JPG / GIF / WebP & ZIP packs with 4-stage pixel dedup',
    toastScanningDrop: 'Scanning dropped folder...',
    toastImportingProgress: (done, total, added) => `Importing ${done}/${total} (+${added} added)...`,
    toastNoDropImages: 'No supported images (PNG/JPG/GIF/WebP) or ZIP found in drop',
    toastPinned: (p) => (p ? 'Pinned to favorites' : 'Unpinned'),
    toastSent: (tok) => `Sent ${tok}`,
    toastAttached: (name) => `Attached "${name}" (cue copied)`,
    toastCopied: (tok) => `Copied ${tok}`,
    toastNoRandom: 'No stickers in current view',
    toastSaved: '✓ Annotation saved & synced',
    toastSaveFail: (m) => `Save failed: ${m}`,
    toastImporting: (n) => `Importing ${n} sticker(s)...`,
    toastImported: (a, d) => `Imported ${a}${d ? ` (${d} duplicate skipped)` : ''}`,
    toastImportZip: (n) => `Importing pack ${n}...`,
    toastImportZipOk: (a) => `Pack imported: +${a} sticker(s)`,
    toastImportFail: (m) => `Import failed: ${m}`,
    toastDemoOk: (a) => `Loaded ${a} CC0 demo sticker(s)`,
    toastExportOk: (c, p) => `Exported ${c} stickers (path copied): ${p}`,
    toastExportFail: (m) => `Export failed: ${m}`,
    toastDeleted: 'Removed from library',
    toastDeleteFail: (m) => `Delete failed: ${m}`,
    toastAutoTagSent: 'Sent built-in lightweight tagging request to chat!',
    toastAutoTagCopied: '✓ Prompt copied — paste in chat (Ctrl+V) to tag newly imported memes!',
    toastManualEmpty: 'All stickers are already tagged!',
    autoTagPrompt: (n) =>
      `Follow the agy-stickers skill to tag ONLY the ${n} newly imported untagged sticker${n === 1 ? '' : 's'} (do not modify already-tagged stickers): call prepare_tag_batch(lang="en") and read_file (recommended: fresh chat on Hydrogen Low / lightweight vision tier; avoid reading individual memes unless unreadable), assign natural English cues and chat slang triggers, and save via apply_tag_batch.`,
    apiTitle: 'External Vision API (BYOK)',
    apiTokenBadge: '16× Token Saver',
    apiTrust: '🔒 Direct to your endpoint · Keys stay strictly in session memory and are never written to disk, library.json, or exported packs. Env vars are NEVER used unless you explicitly pick one below.',
    apiEnvMulti: (n) => `✓ Detected ${n} standard env key${n === 1 ? '' : 's'} in memory — pick one under "API Key Source" below, or paste a session key.`,
    apiEnvLocal: '✓ Local loopback endpoint — zero API key sent.',
    lblApiProtocol: 'API Protocol (works with any provider)',
    protoOpenai: 'OpenAI-Compatible (Universal)',
    protoGemini: 'Gemini Native',
    lblApiKeySource: 'API Key Source (explicit choice)',
    optKeyManual: 'Manual Session Key (memory-only, ignores env vars)',
    optKeyNone: 'No Key (Local Ollama / LM Studio)',
    optKeyEnv: (name) => `Local Env Var: ${name}`,
    lblApiModel: 'Multimodal Vision Model',
    phApiModelOpenai: 'Pick from fetched list or type a Vision model ID',
    phApiModelGemini: 'Pick from fetched list or type a Gemini Vision ID',
    phBaseOpenai: 'https://api.openai.com/v1  (or DeepSeek / OpenRouter / SiliconFlow / Ollama)',
    phBaseGemini: 'https://generativelanguage.googleapis.com/v1beta',
    lblApiLang: 'Tag Language',
    lblApiBase: 'Base URL (any compatible endpoint)',
    lblApiKey: 'Session API Key (memory-only; cleared when drawer closes)',
    phApiKeyReq: 'Paste session-only key (never saved to disk)',
    tipFetchModels: 'Fetch live multimodal vision models from endpoint (0 tokens)',
    modelLoading: 'Fetching live multimodal vision models...',
    modelFoundVision: (n) => `✓ Loaded ${n} multimodal vision model${n === 1 ? '' : 's'} (text-only/embedding filtered out; lightweight first).`,
    modelNoVision: (n) => `⚠ No confirmed vision models detected among ${n} models on this endpoint — make sure the chosen model supports images.`,
    modelFetchFail: (m) => `Could not fetch /models (you can still type a Vision model ID): ${m}`,
    btnAskAgent: 'Ask Agent',
    tipAskAgent: 'Let Antigravity interactively help pick a multimodal model and run batch tagging',
    toastAskAgentSent: 'Sent interactive external-API setup request to Antigravity!',
    toastAskAgentCopied: '✓ Copied Agent setup prompt — paste in chat (Ctrl+V) to pick options & run!',
    askAgentPrompt: (n) =>
      `Help me batch-tag ONLY the ${n} newly imported untagged meme${n === 1 ? '' : 's'} in agy-stickers using an external low-cost multimodal vision API (16-in-1 contact sheets via dist/cli.mjs auto-tag). Before running, present a short interactive checklist confirming: (1) which local API key / endpoint to use, (2) a confirmed multimodal vision model (never text-only), and (3) tag language (English or Chinese).`,
    btnCopyCli: 'CLI',
    btnApiStop: 'Stop',
    btnApiRun: 'Tag New Memes (16-in-1)',
    btnApiRunning: 'Tagging...',
    apiNeedModel: 'Please enter a Vision Model ID first.',
    apiNeedPending: 'No untagged stickers pending right now.',
    apiProgress: (done, total, calls, toks) =>
      `Tagged ${done}/${total} · ${calls} API call(s)${toks > 0 ? ` · ${toks.toLocaleString()} tokens` : ''}`,
    apiDoneToast: (n, calls, toks) =>
      `✓ Tagged ${n} new meme(s) in ${calls} call(s)${toks > 0 ? ` (${toks.toLocaleString()} tokens)` : ''} · Quick-review GIFs recommended`,
    apiStoppedToast: 'Stopped external API batch tagging.',
    apiCliCopied: 'Copied CLI command (no raw secret included)!',
  },
  zh: {
    brandTitle: '个人表情库',
    langSwitchLabel: 'EN',
    langSwitchTitle: 'Switch to English / 切换英文界面',
    loading: '正在载入个人表情库…',
    statsLine: (st) => `动图 ${st.animated} · 置顶 ${st.pinned || 0} · 已批注 ${st.annotated}`,
    btnImport: '导入',
    tipRefresh: '刷新同步图库',
    toastSynced: '✓ 图库已同步至最新',
    tipRandom: '手气不错：随机抽一张梗图',
    tipTheme: '切换界面质感与网格密度',
    tipPack: '图包管理与外部视觉 API',
    tipSelectMode: '批量管理 / 删减表情',
    tipImport: '选择多张图片或 GIF 批量导入',
    lblSurface: '界面质感（自动兼容宿主主题）',
    surfaces: { auto: '跟随宿主', glass: '液态毛玻璃', paper: '暖白手账', obsidian: '深空黑曜' },
    lblDensity: '画廊密度',
    densities: { compact: '紧凑', cozy: '舒适', large: '大图' },
    lblPackMenu: '图包与打标工具',
    menuByok: '外部便宜视觉 API (BYOK)',
    menuImportFolder: '导入本地文件夹',
    menuImportZip: '导入 ZIP 图包',
    menuExportZip: '导出个人图包 ZIP',
    menuDemo: '载入 4 张原创 CC0 示例',
    menuClearAll: '清空全部图库',
    bulkSelected: (sel, vis) => `已选 ${sel} / ${vis} 张`,
    btnBulkSelectAll: '全选当前',
    btnBulkDeselectAll: '取消全选',
    btnBulkDelete: (n) => (n > 0 ? `删除所选 (${n})` : '删除所选'),
    btnBulkDeleteConfirm: (n) => `再点一次确认删除 ${n} 张`,
    btnBulkClearAll: '清空全部',
    btnBulkClearAllConfirm: (n) => `再点一次确认清空全部 ${n} 张`,
    btnBulkDone: '完成',
    toastBulkDeleted: (n) => `已批量删除 ${n} 张表情`,
    toastClearedAll: (n) => `已清空全部 ${n} 张表情，可直接拖入重新导入！`,
    toastEmptyAlready: '图库已经是空的了',
    tagBannerTitle: (n) => `有 ${n} 张新导入待打标`,
    tagBannerSub: (n) => `仅识别这 ${n} 张新图（绝不动老图）· 推荐用自身额度切 Hydrogen Low / 轻量档；GIF 与私藏梗建议标完人工过一眼微调`,
    btnAutoTag: '免 Key 打标（推荐）',
    btnAutoTagCopied: '✓ 已复制 · 新开空对话 Ctrl+V 发送',
    btnAutoTagSent: '✓ 已发给 Antigravity',
    btnOpenByok: '外部 API 识图',
    btnManualQueue: '纯手工标注',
    guideTitle: (n) => `✓ 打标指令已复制（仅识别这 ${n} 张新图）`,
    guideSub: '最省额度用法：新开空白对话切到 Hydrogen (Low) 或轻量视觉档位，按 Ctrl+V 粘贴回车发送。注：GIF 与微妙表情自动识别不一定 100% 准，标完点卡片 ✎ 即可 1 秒微调。',
    guideRecopy: '重新复制',
    guideGotIt: '知道了，下次静默复制',
    searchPlaceholder: '搜情绪、动作或暗号名…',
    clickModes: { attach: '附带胶囊', send: '直接发出', copy: '仅复制' },
    clickModeTip: '点击贴纸卡片时的默认动作',
    tabs: {
      all: '全部',
      pinned: (n) => (n > 0 ? `常用置顶 (${n})` : '常用置顶'),
      gif: '真动图',
      pending: (n) => (n > 0 ? `待打标 (${n})` : '待打标'),
      annotated: '已批注',
    },
    allTags: '全部分类',
    moodTip: (label, cnt) => `${label}：${cnt} 张（点击筛选）`,
    pinnedShelf: '顺手常用',
    pinMiniTip: (tok) => `${tok}（点击立即使用）`,
    emptyTitle: '你的私人梗图库还是空的',
    emptyDesc: '直接把图片、整个本地文件夹或 ZIP 图包拖进这里就能自动收录——支持内置免 Key 打标、零落盘外部便宜 API 或纯手工整理。',
    btnEmptyAdd: '选择本地图片 / GIF',
    btnLoadDemo: '载入 4 张原创 CC0 示例',
    noMatch: '没有找到匹配的梗图，试试换个情绪词或切换分类',
    cardPendingTip: '待打标',
    cardAnnotatedTip: '人工已批注（搜索加权优先）',
    cardPinTip: (p) => (p ? '取消置顶' : '置顶到常用'),
    cardEditTip: '批注纠偏',
    drawerTitle: '批注纠偏',
    drawerManualTitle: (rem) => `纯手工队列（剩 ${rem} 张）`,
    statusPending: '待打标',
    statusAnnotated: '✓ 已人工批注',
    statusAuto: '自动识别',
    metaGif: '动图',
    lblEditName: '暗号名称',
    phEditName: '如：白狗歪头问号',
    lblEditCat: '情绪分类',
    lblEditKw: '真实含义与聊天触发词（人工批注自动加权优先）',
    btnClearKw: '清空重写',
    phEditKw: '例如：绷不住 笑嘻了 无奈 捂眼 扶额 破防',
    btnDelete: '删除',
    btnSave: '保存',
    btnSaveNext: '保存并下一张 →',
    dropTitle: '松开鼠标直接收录图片、整个文件夹或 ZIP',
    dropSub: '支持直接拖入整个文件夹（含子目录递归）、PNG / JPG / GIF / WebP 与 ZIP，自动四级去重',
    toastScanningDrop: '正在扫描拖入的文件夹…',
    toastImportingProgress: (done, total, added) => `正在收录：已完成 ${done}/${total} 张（新增 ${added} 张）…`,
    toastNoDropImages: '拖入的内容里未发现支持的图片（PNG/JPG/GIF/WebP）或 ZIP 图包',
    toastPinned: (p) => (p ? '已置顶到常用顺手栏' : '已取消置顶'),
    toastSent: (tok) => `已发出 ${tok}`,
    toastAttached: (name) => `已附带「${name}」胶囊（同时已复制暗号）`,
    toastCopied: (tok) => `已复制暗号 ${tok}`,
    toastNoRandom: '当前列表没有可抽取的表情',
    toastSaved: '✓ 批注已保存并即时同步',
    toastSaveFail: (m) => `保存失败：${m}`,
    toastImporting: (n) => `正在导入 ${n} 张表情…`,
    toastImported: (a, d) => `导入完成：新增 ${a} 张${d ? `，去重跳过 ${d} 张` : ''}`,
    toastImportZip: (n) => `正在导入图包 ${n}…`,
    toastImportZipOk: (a) => `图包导入成功：新增 ${a} 张`,
    toastImportFail: (m) => `导入失败：${m}`,
    toastDemoOk: (a) => `已载入 ${a} 张原创 CC0 示例`,
    toastExportOk: (c, p) => `已导出 ${c} 张，路径已复制：${p}`,
    toastExportFail: (m) => `导出失败：${m}`,
    toastDeleted: '已从图库移除',
    toastDeleteFail: (m) => `删除失败：${m}`,
    toastAutoTagSent: '已直接发给 Antigravity 开始轻量视觉打标！',
    toastAutoTagCopied: '✓ 已复制打标指令，去聊天输入框按 Ctrl+V 发送即可识别新图！',
    toastManualEmpty: '所有梗图均已完成标注！',
    autoTagPrompt: (n) =>
      `请按 agy-stickers 技能流程，仅识别这 ${n} 张新导入的待打标梗图（不要改动已有老图）：调用 prepare_tag_batch(lang="zh") 和 read_file（推荐在新开空白对话下用 Hydrogen Low / 轻量视觉档位最省额度，除非单格极模糊否则不必逐张读原图），自动起名、分类并调用 apply_tag_batch 保存；完成后提醒我对 GIF 动图和抽象梗快速过一眼微调。`,
    apiTitle: '外部视觉 API 识图 (BYOK)',
    apiTokenBadge: '16× 省 Token',
    apiTrust: '🔒 请求直连你填写的端点 · 手填 Key 仅留本次会话内存，绝不写硬盘、不进 library.json、不随图包导出；本地环境变量绝不私自调用，完全由你下方点名选择。',
    apiEnvMulti: (n) => `✓ 检测到本地环境中有 ${n} 个标准 API Key —— 请在下方「密钥来源」自主点名选用，或选「手动粘贴」单独指定。`,
    apiEnvLocal: '✓ 本地回环端点（Ollama / LM Studio）—— 不发送任何 API Key。',
    lblApiProtocol: '接口协议（通吃任意厂商，无需穷举）',
    protoOpenai: 'OpenAI 兼容（通用）',
    protoGemini: 'Gemini 原生',
    lblApiKeySource: '密钥来源（自主点名，绝不私自替选）',
    optKeyManual: '手动粘贴一次性会话 Key（仅存内存，不读环境变量）',
    optKeyNone: '免 Key（本地 Ollama / LM Studio 等回环端点）',
    optKeyEnv: (name) => `使用本地环境变量：${name}`,
    lblApiModel: '多模态视觉模型（支持读图）',
    phApiModelOpenai: '点右侧 ↻ 拉取视觉模型下拉，或手动填写',
    phApiModelGemini: '点右侧 ↻ 拉取 Gemini 视觉模型下拉，或手动填写',
    phBaseOpenai: 'https://api.openai.com/v1 （可改 DeepSeek / 硅基 / 阿里百炼 / OpenRouter / Ollama）',
    phBaseGemini: 'https://generativelanguage.googleapis.com/v1beta',
    lblApiLang: '打标输出语言',
    lblApiBase: 'Base URL（填任意兼容接口地址）',
    lblApiKey: '本次会话 API Key（仅存内存，关闭面板即清）',
    phApiKeyReq: '粘贴一次性会话 Key（绝不落盘）',
    tipFetchModels: '实时拉取该端点支持读图的多模态视觉模型（免费 0 Token）',
    modelLoading: '正在实时拉取该端点的多模态视觉模型…',
    modelFoundVision: (n) => `✓ 已筛出 ${n} 个多模态视觉模型（已过滤纯文本/向量模型，轻量档排最前，点击输入框即可下拉点选）。`,
    modelNoVision: (n) => `⚠ 该端点返回的 ${n} 个模型中未识别出明确的多模态视觉模型，请确认所选模型支持看图（纯文本模型会报错）。`,
    modelFetchFail: (m) => `未能自动拉取 /models（仍可手动填视觉模型 ID）：${m}`,
    btnAskAgent: '让 Agent 帮跑',
    tipAskAgent: '懒得自己查模型？发给 Antigravity 弹选项清单帮你选多模态模型并跑完',
    toastAskAgentSent: '已发给 Antigravity，稍后按选项清单勾选即可开跑！',
    toastAskAgentCopied: '✓ 已复制引导指令 — 去聊天框 Ctrl+V 发送，Antigravity 会弹选项带你选模型并跑完！',
    askAgentPrompt: (n) =>
      `帮我用外部低价多模态视觉 API 给 agy-stickers 里新导入的这 ${n} 张待打标梗图做 16 合 1 省 Token 批量打标（走 dist/cli.mjs auto-tag，绝不动已有老图）。动手前请先给我一个简洁的交互勾选清单确认：① 用哪个本地环境变量 Key / 端点（如 Gemini、硅基、阿里百炼、OpenRouter 或本地 Ollama）；② 确认选用支持读图的多模态轻量模型（严禁选纯文本模型）；③ 打标输出语言（中文 / 英文）。确认后直接帮我跑完。`,
    btnCopyCli: 'CLI',
    btnApiStop: '停止',
    btnApiRun: '识别新导入梗图 (16合1)',
    btnApiRunning: '识别中…',
    apiNeedModel: '请先填写视觉模型 ID。',
    apiNeedPending: '当前没有待打标的新导入梗图。',
    apiProgress: (done, total, calls, toks) =>
      `已完成 ${done}/${total} 张 · ${calls} 次请求${toks > 0 ? ` · 消耗 ${toks.toLocaleString()} tokens` : ''}`,
    apiDoneToast: (n, calls, toks) =>
      `✓ 外部 API 完成 ${n} 张新图打标（${calls} 次请求${toks > 0 ? ` · ${toks.toLocaleString()} tokens` : ''}）· GIF 动图建议顺手复核`,
    apiStoppedToast: '已停止外部 API 批量打标。',
    apiCliCopied: '已复制终端命令（不含真实密钥）！',
  },
};

const PROTOCOL_DEFAULTS = {
  openai: 'https://api.openai.com/v1',
  gemini: 'https://generativelanguage.googleapis.com/v1beta',
  local: 'http://127.0.0.1:11434/v1',
};

const SVG_STAR_OUTLINE =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const SVG_STAR_FILLED =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const SVG_PEN =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
const SVG_CHECK =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

// Declarative static locale binding tables
const LOCALE_TEXT = [
  ['brandTitle', 'brandTitle'], ['langBadgeText', 'langSwitchLabel'], ['txtBtnImport', 'btnImport'],
  ['lblSurface', 'lblSurface'], ['lblDensity', 'lblDensity'], ['lblPackMenu', 'lblPackMenu'],
  ['txtMenuByok', 'menuByok'], ['txtMenuImportFolder', 'menuImportFolder'], ['txtMenuImportZip', 'menuImportZip'],
  ['txtMenuExportZip', 'menuExportZip'], ['txtMenuDemo', 'menuDemo'], ['txtMenuClearAll', 'menuClearAll'],
  ['txtPinnedShelf', 'pinnedShelf'], ['txtEmptyTitle', 'emptyTitle'], ['txtEmptyDesc', 'emptyDesc'],
  ['btnEmptyFolder', 'menuImportFolder'], ['btnEmptyAdd', 'btnEmptyAdd'], ['btnLoadDemo', 'btnLoadDemo'],
  ['lblEditName', 'lblEditName'], ['lblEditCat', 'lblEditCat'], ['lblEditKw', 'lblEditKw'],
  ['btnClearKw', 'btnClearKw'], ['btnDelete', 'btnDelete'], ['btnSave', 'btnSave'], ['btnSaveNext', 'btnSaveNext'],
  ['txtDropTitle', 'dropTitle'], ['txtDropSub', 'dropSub'], ['btnAutoTag', 'btnAutoTag'],
  ['btnOpenByok', 'btnOpenByok'], ['btnManualQueue', 'btnManualQueue'], ['autoTagGuideSub', 'guideSub'],
  ['btnAutoTagRecopy', 'guideRecopy'], ['btnAutoTagGotIt', 'guideGotIt'], ['txtApiTitle', 'apiTitle'],
  ['apiTokenBadge', 'apiTokenBadge'], ['apiTrustNote', 'apiTrust'], ['lblApiProtocol', 'lblApiProtocol'],
  ['btnProtoOpenai', 'protoOpenai'], ['btnProtoGemini', 'protoGemini'], ['lblApiKeySource', 'lblApiKeySource'],
  ['lblApiModel', 'lblApiModel'], ['lblApiLang', 'lblApiLang'], ['lblApiBase', 'lblApiBase'],
  ['lblApiKey', 'lblApiKey'], ['btnApiAskAgent', 'btnAskAgent'], ['btnCopyCli', 'btnCopyCli'], ['btnApiStop', 'btnApiStop'],
];
const LOCALE_TITLE = [
  ['btnLangToggle', 'langSwitchTitle'], ['btnRefresh', 'tipRefresh'], ['btnRandom', 'tipRandom'],
  ['btnThemeMenu', 'tipTheme'], ['btnPackMenu', 'tipPack'], ['btnSelectMode', 'tipSelectMode'],
  ['btnAddFiles', 'tipImport'], ['clickModeGroup', 'clickModeTip'], ['btnFetchModels', 'tipFetchModels'],
  ['btnApiAskAgent', 'tipAskAgent'],
];
const LOCALE_PH = [['searchInput', 'searchPlaceholder'], ['editName', 'phEditName'], ['editKeywords', 'phEditKw']];

const state = {
  stickers: [],
  categories: [],
  categoryLabels: { ...DEFAULT_CAT_EN },
  stats: { total: 0, animated: 0, annotated: 0, pendingTag: 0, pinned: 0, categories: {} },
  prefs: { surface: 'auto', density: 'cozy', clickMode: 'attach', lang: 'auto', autoTagGuided: false },
  systemLang: String(navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
  byokEnv: { detectedEnvKeys: [] },
  apiProtocol: 'openai',
  apiKeySourceVal: 'manual',
  apiRunning: false,
  apiAbort: false,
  apiAbortController: null,
  autoTagPulseTimer: null,
  manualQueueMode: false,
  selectMode: false,
  selectedIds: new Set(),
  lastSelectedId: null,
  bulkConfirm: '',
  bulkConfirmTimer: null,
  tab: 'all',
  category: '',
  query: '',
  editingId: null,
  mediaCache: new Map(),
  renderedItems: [],
  canMessage: false,
  canUpdateContext: false,
};

const $ = (id) => document.getElementById(id);
const own = (obj, key) => (obj && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined);
const activeLang = () =>
  state.prefs.lang === 'zh' || state.prefs.lang === 'en'
    ? state.prefs.lang
    : (String(navigator.language || '').toLowerCase() || state.systemLang).startsWith('zh') ? 'zh' : 'en';
const t = () => UI_STRINGS[activeLang()];
const catDisplayName = (catKey) => (activeLang() === 'zh' ? catKey : own(state.categoryLabels, catKey) || own(DEFAULT_CAT_EN, catKey) || catKey);

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'dataset') Object.assign(node.dataset, v);
    else if (v !== undefined) node[k] = v;
  }
  for (const ch of children) if (ch != null) node.append(ch);
  return node;
}

async function callTool(name, args = {}, opts) {
  const res = await app.callServerTool({ name, arguments: args }, opts);
  if (res?.isError) throw new Error(res.content?.[0]?.text || 'Failed');
  return res?.structuredContent;
}

let toastTimer = null;
function showToast(msg, ms = 2500) {
  const node = $('toast');
  node.textContent = msg;
  node.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.add('hidden'), ms);
}

function spawnConfetti(x, y) {
  const layer = $('fxLayer');
  const colors = ['#f25c3b', '#f59e0b', '#10b981', '#38bdf8', '#fb7185', '#a855f7'];
  for (let i = 0; i < 8; i++) {
    const dot = el('span', { className: 'fx-dot' });
    const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 24 + Math.random() * 24;
    dot.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 10}px;--rot:${Math.round((Math.random() - 0.5) * 240)}deg;`;
    layer.appendChild(dot);
    setTimeout(() => dot.remove(), 580);
  }
}

// Batched media loader: packs up to 12 visible stickers into 1 single MCP RPC
const pendingTargets = new Map();
const inflightTargets = new Map();
let batchFlushTimer = null;
let activeBatches = 0;

function applyMediaUrlToDom(id, url, extraImgs = []) {
  for (const img of extraImgs) {
    if (img.isConnected && (!img.dataset.id || img.dataset.id === id) && img.getAttribute('src') !== url) img.src = url;
  }
  for (const img of document.querySelectorAll('img[data-id]')) {
    if (img.dataset.id === id && img.getAttribute('src') !== url) img.src = url;
  }
}

function enqueueMedia(id, imgEl) {
  imgEl.dataset.id = id;
  if (state.mediaCache.has(id)) return void (imgEl.src = state.mediaCache.get(id));
  if (inflightTargets.has(id)) return void inflightTargets.get(id).add(imgEl);
  if (!pendingTargets.has(id)) pendingTargets.set(id, new Set());
  pendingTargets.get(id).add(imgEl);
  if (!batchFlushTimer) {
    batchFlushTimer = setTimeout(() => {
      batchFlushTimer = null;
      pumpMediaQueue();
    }, 12);
  }
}

function pumpMediaQueue() {
  while (activeBatches < 3 && pendingTargets.size > 0) {
    const ids = [];
    for (const [id, set] of pendingTargets) {
      const alive = new Set([...set].filter((img) => img.isConnected && (!img.dataset.id || img.dataset.id === id)));
      pendingTargets.delete(id);
      if (alive.size === 0) continue;
      if (state.mediaCache.has(id)) {
        applyMediaUrlToDom(id, state.mediaCache.get(id), alive);
        continue;
      }
      if (inflightTargets.has(id)) {
        for (const img of alive) inflightTargets.get(id).add(img);
        continue;
      }
      inflightTargets.set(id, alive);
      ids.push(id);
      if (ids.length >= 12) break;
    }
    if (ids.length === 0) break;

    activeBatches++;
    callTool('ui_media_batch', { ids })
      .then((sc) => {
        const map = sc?.items || {};
        for (const id of ids) {
          if (!map[id]) continue;
          state.mediaCache.set(id, map[id]);
          applyMediaUrlToDom(id, map[id], inflightTargets.get(id) || []);
        }
      })
      .catch(() => {})
      .finally(() => {
        for (const id of ids) inflightTargets.delete(id);
        activeBatches--;
        pumpMediaQueue();
      });
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      observer.unobserve(img);
      if (img.dataset.id) enqueueMedia(img.dataset.id, img);
    }
  },
  { rootMargin: '140px' },
);

function applyStaticLocaleText() {
  const L = t();
  document.documentElement.lang = activeLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = L.brandTitle;

  for (const [id, key] of LOCALE_TEXT) $(id).textContent = L[key];
  for (const [id, key] of LOCALE_TITLE) $(id).title = L[key];
  for (const [id, key] of LOCALE_PH) $(id).placeholder = L[key];

  for (const b of $('surfacePicker').querySelectorAll('.menu-opt')) b.textContent = L.surfaces[b.dataset.surface] || b.dataset.surface;
  for (const b of $('densityPicker').querySelectorAll('.menu-opt')) b.textContent = L.densities[b.dataset.density] || b.dataset.density;
  for (const b of $('clickModeGroup').querySelectorAll('.seg-btn')) b.textContent = L.clickModes[b.dataset.mode] || b.dataset.mode;

  const pending = state.stats.pendingTag || 0;
  $('tagBannerSub').textContent = L.tagBannerSub(pending);
  $('autoTagGuideTitle').textContent = L.guideTitle(pending);
  $('btnApiRun').textContent = state.apiRunning ? L.btnApiRunning : L.btnApiRun;
  rebuildApiKeySourceOptions();
  updateApiDrawerUi();
}

function applyPrefsToDom() {
  document.body.dataset.surface = state.prefs.surface || 'auto';
  document.body.dataset.density = state.prefs.density || 'cozy';
  for (const [groupId, attr, val] of [
    ['surfacePicker', 'surface', state.prefs.surface],
    ['densityPicker', 'density', state.prefs.density],
    ['clickModeGroup', 'mode', state.prefs.clickMode],
  ]) {
    for (const b of $(groupId).querySelectorAll('button')) b.classList.toggle('active', b.dataset[attr] === val);
  }
  applyStaticLocaleText();
}

async function persistPrefs(partial) {
  state.prefs = { ...state.prefs, ...partial };
  applyPrefsToDom();
  renderAll();
  try { await callTool('ui_save_prefs', partial); } catch {}
}

let refreshInFlight = false;
let lastSyncSig = '';
let pendingSyncTimer = null;

function schedulePendingLiveSync() {
  clearTimeout(pendingSyncTimer);
  pendingSyncTimer = null;
  if (!(state.stats.pendingTag > 0)) return;
  pendingSyncTimer = setTimeout(async () => {
    if (!document.hidden && !state.apiRunning && $('drawer').classList.contains('hidden')) {
      try { await refreshLibrary({ silent: true }); } catch {}
    }
    if (state.stats.pendingTag > 0) schedulePendingLiveSync();
  }, 3500);
}

let refreshQueued = false;
async function refreshLibrary({ silent = false } = {}) {
  if (refreshInFlight) {
    if (!silent) refreshQueued = true;
    return false;
  }
  refreshInFlight = true;
  try {
    const sc = await callTool('ui_list');
    if (!sc) return false;
    const nextSig = `${sc.updatedAt || ''}|${(sc.stickers || []).length}|${sc.stats?.pendingTag || 0}|${sc.stats?.annotated || 0}|${sc.prefs?.lang || ''}`;
    if (silent && nextSig === lastSyncSig) return false;
    lastSyncSig = nextSig;
    state.stickers = sc.stickers || [];
    state.stats = sc.stats || state.stats;
    state.categories = sc.categories || [];
    if (sc.systemLang) state.systemLang = sc.systemLang;
    if (Array.isArray(sc.categoryMap)) {
      for (const c of sc.categoryMap) if (c?.key && c?.en) state.categoryLabels[c.key] = c.en;
    }
    if (sc.byokEnv) state.byokEnv = { ...state.byokEnv, ...sc.byokEnv };
    if (sc.prefs) {
      state.prefs = { ...state.prefs, ...sc.prefs };
      if (!state.canUpdateContext && state.prefs.clickMode === 'attach') {
        state.prefs.clickMode = state.canMessage ? 'send' : 'copy';
      }
      applyPrefsToDom();
    }
    if (state.tab === 'pending' && !(state.stats.pendingTag > 0)) state.tab = 'all';
    renderAll();
    schedulePendingLiveSync();
    return true;
  } finally {
    refreshInFlight = false;
    if (refreshQueued) {
      refreshQueued = false;
      refreshLibrary({ silent: false }).catch(() => {});
    }
  }
}

function filteredStickers() {
  const q = state.query.trim().toLowerCase();
  return state.stickers
    .filter((s) => {
      if (state.tab === 'pinned' && !s.pinned) return false;
      if (state.tab === 'gif' && !s.animated) return false;
      if (state.tab === 'pending' && !s.pendingTag) return false;
      if (state.tab === 'annotated' && !s.annotated) return false;
      if (state.category && s.category !== state.category) return false;
      if (q) {
        const hay = `${s.name} ${s.category} ${own(state.categoryLabels, s.category) || ''} ${s.keywords}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (Boolean(b.pinned) !== Boolean(a.pinned) ? (b.pinned ? 1 : -1) : (b.useCount || 0) - (a.useCount || 0)));
}

function renderMoodBar() {
  const bar = $('moodBar');
  const st = state.stats;
  if (!st.total) return void bar.classList.add('hidden');
  bar.classList.remove('hidden');
  bar.innerHTML = '';
  const L = t();
  for (const [cat, cnt] of Object.entries(st.categories || {}).sort((a, b) => b[1] - a[1])) {
    if (!cnt) continue;
    const seg = el('div', {
      className: 'mood-seg',
      title: L.moodTip(catDisplayName(cat), cnt),
      onclick: () => {
        state.category = state.category === cat ? '' : cat;
        renderAll();
      },
    });
    seg.style.flex = String(cnt);
    seg.style.background = own(MOOD_COLORS, cat) || '#94a3b8';
    bar.appendChild(seg);
  }
}

function renderPinnedShelf() {
  const shelf = $('pinnedShelf');
  const strip = $('pinnedStrip');
  const pinned = state.stickers.filter((s) => s.pinned);
  if (state.selectMode || pinned.length === 0 || state.tab === 'pinned' || state.query.trim()) return void shelf.classList.add('hidden');
  shelf.classList.remove('hidden');
  strip.innerHTML = '';
  const L = t();
  for (const s of pinned.slice(0, 14)) {
    const img = el('img', { alt: s.name, dataset: { id: s.id } });
    strip.appendChild(
      el('button', { className: 'pin-mini', title: L.pinMiniTip(s.token), onclick: (e) => onStickerClick(s, e) }, img, el('span', { textContent: s.name })),
    );
    enqueueMedia(s.id, img);
  }
}

function syncCategorySelectOptions() {
  const sel = $('editCat');
  const prev = sel.value;
  sel.innerHTML = '';
  for (const c of state.categories) sel.appendChild(el('option', { value: c, textContent: catDisplayName(c) }));
  if (prev) sel.value = prev;
}

function clearBulkConfirm() {
  state.bulkConfirm = '';
  clearTimeout(state.bulkConfirmTimer);
  state.bulkConfirmTimer = null;
}

function armBulkConfirm(kind) {
  clearBulkConfirm();
  state.bulkConfirm = kind;
  state.bulkConfirmTimer = setTimeout(() => {
    state.bulkConfirm = '';
    renderBulkBar(state.renderedItems);
  }, 5000);
}

function renderBulkBar(visibleItems = state.renderedItems) {
  const bar = $('bulkBar');
  $('btnSelectMode').classList.toggle('active', state.selectMode);
  if (!state.selectMode || state.stickers.length === 0) return void bar.classList.add('hidden');

  const L = t();
  const visibleIds = visibleItems.map((s) => s.id);
  const selCount = state.selectedIds.size;
  const allVisible = visibleIds.length > 0 && visibleIds.every((id) => state.selectedIds.has(id));

  $('bulkCount').textContent = L.bulkSelected(selCount, visibleIds.length);
  $('btnBulkSelectAll').textContent = allVisible ? L.btnBulkDeselectAll : L.btnBulkSelectAll;
  $('btnBulkSelectAll').disabled = visibleIds.length === 0;

  const delBtn = $('btnBulkDelete');
  const armDel = state.bulkConfirm === 'selected' && selCount > 0;
  delBtn.disabled = selCount === 0;
  delBtn.classList.toggle('armed', armDel);
  delBtn.textContent = armDel ? L.btnBulkDeleteConfirm(selCount) : L.btnBulkDelete(selCount);

  const clrBtn = $('btnBulkClearAll');
  const armClr = state.bulkConfirm === 'clear';
  clrBtn.disabled = state.stickers.length === 0;
  clrBtn.classList.toggle('armed', armClr);
  clrBtn.textContent = armClr ? L.btnBulkClearAllConfirm(state.stickers.length) : L.btnBulkClearAll;

  $('btnBulkDone').textContent = L.btnBulkDone;
  bar.classList.remove('hidden');
}

/** Zero-rebuild local DOM patch for entering/exiting select mode, single clicks, Shift-range & Select All. */
function syncSelectionDom(visibleItems = state.renderedItems) {
  const grid = $('grid');
  grid.classList.toggle('select-mode', state.selectMode);
  for (const card of grid.children) {
    const id = card.dataset?.id;
    if (!id) continue;
    const isSelected = state.selectMode && state.selectedIds.has(id);
    if (card.classList.contains('is-selected') !== isSelected) {
      card.classList.toggle('is-selected', isSelected);
      const chk = card.querySelector('.card-check');
      if (chk) chk.innerHTML = isSelected ? SVG_CHECK : '';
    }
  }
  renderPinnedShelf();
  renderBulkBar(visibleItems);
}

function exitSelectMode({ syncDom = true } = {}) {
  state.selectMode = false;
  state.selectedIds.clear();
  state.lastSelectedId = null;
  clearBulkConfirm();
  $('btnSelectMode').classList.remove('active');
  $('bulkBar').classList.add('hidden');
  if (syncDom) syncSelectionDom();
}

function renderAll() {
  pendingTargets.clear();
  const validIds = new Set(state.stickers.map((s) => s.id));
  for (const id of Array.from(state.selectedIds)) if (!validIds.has(id)) state.selectedIds.delete(id);
  if (state.stickers.length === 0 && state.selectMode) exitSelectMode({ syncDom: false });

  const L = t();
  const st = state.stats;
  $('totalPill').textContent = String(st.total);
  $('statsLine').textContent = L.statsLine(st);

  renderMoodBar();
  renderPinnedShelf();

  const banner = $('tagBanner');
  if (st.pendingTag > 0) {
    $('tagBannerTitle').textContent = L.tagBannerTitle(st.pendingTag);
    $('tagBannerSub').textContent = L.tagBannerSub(st.pendingTag);
    $('autoTagGuideTitle').textContent = L.guideTitle(st.pendingTag);
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
    $('autoTagGuide').classList.add('hidden');
  }

  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    const tab = btn.dataset.tab;
    btn.classList.toggle('active', tab === state.tab);
    btn.textContent = tab === 'pending' ? L.tabs.pending(st.pendingTag) : tab === 'pinned' ? L.tabs.pinned(st.pinned) : (L.tabs[tab] || tab);
  }

  const catRow = $('catRow');
  catRow.innerHTML = '';
  catRow.appendChild(
    el('button', {
      className: `chip${state.category === '' ? ' active' : ''}`,
      textContent: L.allTags,
      onclick: () => {
        state.category = '';
        renderAll();
      },
    }),
  );
  for (const cat of state.categories) {
    const cnt = st.categories?.[cat] || 0;
    if (cnt === 0 && state.category !== cat) continue;
    catRow.appendChild(
      el('button', {
        className: `chip${state.category === cat ? ' active' : ''}`,
        textContent: `${catDisplayName(cat)} · ${cnt}`,
        onclick: () => {
          state.category = state.category === cat ? '' : cat;
          renderAll();
        },
      }),
    );
  }

  syncCategorySelectOptions();

  const items = filteredStickers();
  state.renderedItems = items;
  renderBulkBar(items);
  const grid = $('grid');
  grid.classList.toggle('select-mode', state.selectMode);

  if (state.stickers.length === 0) {
    $('emptyState').classList.remove('hidden');
    grid.innerHTML = '';
    return;
  }
  $('emptyState').classList.add('hidden');
  grid.innerHTML = '';

  if (items.length === 0) {
    const tip = el('div', { textContent: L.noMatch });
    tip.style.cssText = 'grid-column:1/-1;text-align:center;padding:38px 16px;color:var(--s-sub);';
    grid.appendChild(tip);
    return;
  }

  const frag = document.createDocumentFragment();
  items.forEach((s, idx) => {
    const isSelected = state.selectMode && state.selectedIds.has(s.id);
    const img = el('img', { alt: s.name, dataset: { id: s.id } });
    const chk = el('span', { className: 'card-check', innerHTML: isSelected ? SVG_CHECK : '' });
    const pinBtn = el('button', {
      className: `card-mini-btn${s.pinned ? ' pinned' : ''}`,
      title: L.cardPinTip(s.pinned),
      innerHTML: s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE,
      onclick: async (e) => {
        e.stopPropagation();
        await togglePinSticker(s.id);
      },
    });
    const editBtn = el('button', {
      className: 'card-mini-btn edit-only',
      title: L.cardEditTip,
      innerHTML: SVG_PEN,
      onclick: (e) => {
        e.stopPropagation();
        state.manualQueueMode = false;
        openDrawer(s.id);
      },
    });

    const card = el(
      'div',
      {
        className: `card${s.pinned ? ' is-pinned' : ''}${isSelected ? ' is-selected' : ''}`,
        dataset: { id: s.id },
        title: `${s.token}\n${s.keywords || L.cardPendingTip}`,
      },
      chk,
      s.animated ? el('span', { className: 'badge-gif', textContent: 'GIF' }) : null,
      s.pendingTag
        ? el('span', { className: 'badge-dot pending', title: L.cardPendingTip })
        : s.annotated
          ? el('span', { className: 'badge-dot annotated', title: L.cardAnnotatedTip })
          : null,
      el('div', { className: 'card-thumb' }, img),
      el('div', { className: 'card-name', textContent: s.name }),
      el('div', { className: 'card-tools' }, pinBtn, editBtn),
    );
    card.style.setProperty('--tilt', `${idx % 2 === 0 ? -1.1 : 1.1}deg`);
    card.onclick = (e) => {
      if (state.selectMode) {
        clearBulkConfirm();
        if (e.shiftKey && state.lastSelectedId) {
          const a = state.renderedItems.findIndex((x) => x.id === state.lastSelectedId);
          if (a >= 0) {
            const add = !state.selectedIds.has(s.id);
            for (let k = Math.min(a, idx); k <= Math.max(a, idx); k++) {
              if (add) state.selectedIds.add(state.renderedItems[k].id);
              else state.selectedIds.delete(state.renderedItems[k].id);
            }
          } else if (state.selectedIds.has(s.id)) {
            state.selectedIds.delete(s.id);
          } else {
            state.selectedIds.add(s.id);
          }
        } else if (state.selectedIds.has(s.id)) {
          state.selectedIds.delete(s.id);
        } else {
          state.selectedIds.add(s.id);
        }
        state.lastSelectedId = s.id;
        syncSelectionDom();
        return;
      }
      card.classList.add('stamped');
      setTimeout(() => card.classList.remove('stamped'), 140);
      onStickerClick(s, e);
    };
    frag.appendChild(card);
    if (state.mediaCache.has(s.id)) img.src = state.mediaCache.get(s.id);
    else observer.observe(img);
  });
  grid.appendChild(frag);
}

async function togglePinSticker(id) {
  try {
    const sc = await callTool('ui_toggle_pin', { id });
    await refreshLibrary();
    showToast(t().toastPinned(sc?.sticker?.pinned));
  } catch {}
}

async function copyTextFallback(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = el('textarea', { value: text });
    ta.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }
}

async function sendOrCopyPrompt(prompt, { onSent, onCopied }) {
  if (state.canMessage) {
    try {
      const res = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: prompt }] });
      if (!res?.isError) return void onSent();
    } catch {}
  }
  await copyTextFallback(prompt);
  onCopied();
}

async function onStickerClick(s, evt) {
  if (evt && typeof evt.clientX === 'number' && evt.clientX > 0) spawnConfetti(evt.clientX, evt.clientY);
  const L = t();
  const mode = state.prefs.clickMode;

  if (mode === 'send' && state.canMessage) {
    try {
      const res = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: s.token }] });
      if (!res?.isError) return void showToast(L.toastSent(s.token));
    } catch {}
  }

  if (mode === 'attach' && state.canUpdateContext) {
    try {
      const catLabel = catDisplayName(s.category);
      await app.updateModelContext({
        content: [
          {
            type: 'text',
            text:
              activeLang() === 'zh'
                ? `用户附带了个人表情 ${s.token}（分类：${catLabel}；含义：${s.keywords || s.name}）`
                : `User attached personal sticker ${s.token} (category: ${catLabel}; meaning: ${s.keywords || s.name})`,
            _meta: { 'com.google.antigravity/ui': { label: s.name } },
          },
        ],
      });
      await copyTextFallback(s.token);
      return void showToast(L.toastAttached(s.name));
    } catch {}
  }

  await copyTextFallback(s.token);
  showToast(L.toastCopied(s.token));
}

function rollRandomSticker() {
  const pool = state.renderedItems;
  if (pool.length === 0) return void showToast(t().toastNoRandom);
  const cards = Array.from($('grid').querySelectorAll('.card'));
  let step = 0;
  const totalSteps = Math.min(7, pool.length + 2);
  let lastCard = null;
  const tick = () => {
    lastCard?.classList.remove('dice-hit');
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const card = cards.find((c) => c.dataset.id === pick.id);
    if (card) {
      card.classList.add('dice-hit');
      lastCard = card;
    }
    if (++step < totalSteps) return void setTimeout(tick, 65 + step * 18);
    const rect = card?.getBoundingClientRect();
    if (rect) spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onStickerClick(pick);
    setTimeout(() => card?.classList.remove('dice-hit'), 900);
  };
  tick();
}

function setDrawerOpen(id, open) {
  const node = $(id);
  node.classList.toggle('hidden', !open);
  node.setAttribute('aria-hidden', open ? 'false' : 'true');
}

function openDrawer(id) {
  const s = state.stickers.find((item) => item.id === id);
  if (!s) return;
  const L = t();
  state.editingId = id;
  syncCategorySelectOptions();
  const catVal = s.category || '日常反应';
  const catSel = $('editCat');
  if (!Array.from(catSel.options).some((o) => o.value === catVal)) {
    catSel.appendChild(el('option', { value: catVal, textContent: catDisplayName(catVal) }));
  }
  $('editName').value = s.name;
  catSel.value = catVal;
  $('editKeywords').value = s.keywords || '';

  const pendingLeft = state.stickers.filter((x) => x.pendingTag).length;
  $('txtDrawerTitle').textContent = state.manualQueueMode && pendingLeft > 0 ? L.drawerManualTitle(pendingLeft) : L.drawerTitle;

  const pinBtn = $('btnDrawerPin');
  pinBtn.classList.toggle('active', Boolean(s.pinned));
  pinBtn.innerHTML = s.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;

  const stEl = $('drawerStatus');
  stEl.textContent = s.pendingTag ? L.statusPending : s.annotated ? L.statusAnnotated : L.statusAuto;
  stEl.className = s.pendingTag ? 'status-pill warn' : s.annotated ? 'status-pill ok' : 'status-pill';
  $('drawerMeta').textContent = `${s.ext.toUpperCase()}${s.animated ? ` · ${L.metaGif}` : ''}${s.width ? ` · ${s.width}×${s.height}` : ''}`;

  const img = $('drawerImg');
  img.removeAttribute('src');
  enqueueMedia(s.id, img);
  setDrawerOpen('drawer', true);
}

function closeDrawer() {
  state.editingId = null;
  state.manualQueueMode = false;
  setDrawerOpen('drawer', false);
}

async function saveDrawer(goNext = false) {
  if (!state.editingId) return;
  const L = t();
  const curId = state.editingId;
  const curIdx = state.renderedItems.findIndex((s) => s.id === curId);
  const fallbackNext = curIdx >= 0 && curIdx + 1 < state.renderedItems.length ? state.renderedItems[curIdx + 1] : null;
  try {
    await callTool('ui_update', {
      id: curId,
      new_name: $('editName').value.trim(),
      category: $('editCat').value,
      keywords: $('editKeywords').value.trim(),
    });
    showToast(L.toastSaved);
    await refreshLibrary();
    if (goNext) {
      if (state.manualQueueMode) {
        const nextPending = state.stickers.find((s) => s.pendingTag && s.id !== curId);
        if (nextPending) return openDrawer(nextPending.id);
        closeDrawer();
        return void showToast(L.toastManualEmpty);
      }
      if (fallbackNext) return openDrawer(fallbackNext.id);
    }
    closeDrawer();
  } catch (err) {
    showToast(L.toastSaveFail(err.message), 3200);
  }
}

// ── External Vision API (BYOK) Drawer ──
function isLoopbackUrl(raw) {
  try {
    const h = new URL(String(raw || '').trim()).hostname.toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
  } catch {
    return false;
  }
}

const detectedEnvList = () => (Array.isArray(state.byokEnv.detectedEnvKeys) ? state.byokEnv.detectedEnvKeys : []);

function parseKeySourceValue(val) {
  const s = String(val || 'manual');
  if (s === 'none') return { keySource: 'none', envKeyName: '' };
  if (s.startsWith('env:')) return { keySource: 'env', envKeyName: s.slice(4) };
  return { keySource: 'manual', envKeyName: '' };
}

function getByokForm() {
  const proto = state.apiProtocol;
  const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
  return {
    proto,
    keySource,
    envKeyName,
    baseUrl: $('apiBaseUrl').value.trim() || PROTOCOL_DEFAULTS[proto],
    apiKey: keySource === 'manual' ? $('apiKeyInput').value.trim() : '',
    model: $('apiModel').value.trim(),
    lang: $('apiTagLang').value || activeLang(),
  };
}

function setApiProtocolChips(proto) {
  state.apiProtocol = proto === 'gemini' ? 'gemini' : 'openai';
  for (const b of $('apiProtocolRow').querySelectorAll('.chip')) {
    b.classList.toggle('active', b.dataset.protocol === state.apiProtocol);
  }
}

function rebuildApiKeySourceOptions() {
  const L = t();
  const sel = $('apiKeySource');
  const prev = state.apiKeySourceVal || 'manual';
  sel.innerHTML = '';
  sel.appendChild(el('option', { value: 'manual', textContent: L.optKeyManual }));
  for (const e of detectedEnvList()) sel.appendChild(el('option', { value: `env:${e.envName}`, textContent: L.optKeyEnv(e.envName) }));
  sel.appendChild(el('option', { value: 'none', textContent: L.optKeyNone }));
  const validVals = Array.from(sel.options, (o) => o.value);
  state.apiKeySourceVal = validVals.includes(prev) ? prev : 'manual';
  sel.value = state.apiKeySourceVal;
}

function setApiError(msg = '') {
  const node = $('apiErrorBox');
  node.textContent = String(msg);
  node.classList.toggle('hidden', !msg);
}

function clearModelListUi() {
  $('apiModelList').innerHTML = '';
  const hint = $('apiModelHint');
  hint.textContent = '';
  hint.className = 'model-hint hidden';
}

let modelsReqSeq = 0;
async function fetchAvailableVisionModels({ silent = false } = {}) {
  const L = t();
  const { proto, keySource, envKeyName, baseUrl, apiKey } = getByokForm();
  if (keySource === 'manual' && !apiKey && !isLoopbackUrl(baseUrl)) {
    if (!silent) setApiError(L.phApiKeyReq);
    return;
  }

  const reqSeq = ++modelsReqSeq;
  setApiError();
  const btn = $('btnFetchModels');
  const hint = $('apiModelHint');
  btn.disabled = true;
  hint.textContent = L.modelLoading;
  hint.className = 'model-hint';

  try {
    const sc = (await callTool('ui_byok_models', {
      provider: proto,
      keySource,
      ...(envKeyName ? { envKeyName } : {}),
      ...(apiKey ? { apiKey } : {}),
      baseUrl,
    })) || {};
    if (reqSeq !== modelsReqSeq) return;
    const models = Array.isArray(sc.models) ? sc.models : [];
    const listEl = $('apiModelList');
    listEl.innerHTML = '';
    for (const m of models) listEl.appendChild(el('option', { value: m.id, label: m.vision ? `[Vision] ${m.id}` : m.id }));
    if (sc.visionCount > 0) {
      hint.textContent = L.modelFoundVision(sc.visionCount);
      hint.className = 'model-hint ok';
      if (!$('apiModel').value.trim() && models[0]?.id) $('apiModel').value = models[0].id;
    } else {
      hint.textContent = L.modelNoVision(sc.totalRaw || models.length);
      hint.className = 'model-hint warn';
    }
  } catch (err) {
    if (reqSeq !== modelsReqSeq) return;
    hint.textContent = silent ? '' : L.modelFetchFail(err.message || err);
    hint.className = silent ? 'model-hint hidden' : 'model-hint warn';
  } finally {
    if (reqSeq === modelsReqSeq) btn.disabled = false;
  }
}

function selectApiProtocol(proto, { resetBase = true } = {}) {
  setApiProtocolChips(proto);
  const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
  if (keySource === 'env') {
    const entry = detectedEnvList().find((e) => e.envName === envKeyName);
    if (entry && entry.provider !== state.apiProtocol) {
      state.apiKeySourceVal = 'manual';
      $('apiKeySource').value = 'manual';
      $('apiKeyInput').value = '';
    }
  }
  if (resetBase) {
    $('apiKeyInput').value = '';
    $('apiModel').value = '';
    clearModelListUi();
    setApiError();
    const curMode = parseKeySourceValue(state.apiKeySourceVal);
    $('apiBaseUrl').value = curMode.keySource === 'none' ? PROTOCOL_DEFAULTS.local : PROTOCOL_DEFAULTS[state.apiProtocol];
  }
  updateApiDrawerUi();
}

function onApiKeySourceChange(nextVal) {
  state.apiKeySourceVal = nextVal || 'manual';
  $('apiKeyInput').value = '';
  $('apiModel').value = '';
  clearModelListUi();
  setApiError();
  const { keySource, envKeyName } = parseKeySourceValue(state.apiKeySourceVal);
  if (keySource === 'env') {
    const entry = detectedEnvList().find((e) => e.envName === envKeyName);
    if (entry) {
      setApiProtocolChips(entry.provider);
      $('apiBaseUrl').value = entry.envBaseUrl || entry.defaultBaseUrl;
      $('apiModel').value = entry.envModel || '';
    }
  } else if (keySource === 'none') {
    setApiProtocolChips('openai');
    $('apiBaseUrl').value = PROTOCOL_DEFAULTS.local;
  } else if (isLoopbackUrl($('apiBaseUrl').value)) {
    $('apiBaseUrl').value = PROTOCOL_DEFAULTS[state.apiProtocol];
  }
  updateApiDrawerUi();
  if (keySource === 'env' || keySource === 'none') fetchAvailableVisionModels({ silent: true });
}

function updateApiDrawerUi() {
  const L = t();
  const isGemini = state.apiProtocol === 'gemini';
  const { keySource } = parseKeySourceValue(state.apiKeySourceVal);
  const envs = detectedEnvList();

  $('apiModel').placeholder = isGemini ? L.phApiModelGemini : L.phApiModelOpenai;
  $('apiBaseUrl').placeholder = isGemini ? L.phBaseGemini : L.phBaseOpenai;
  $('apiKeyInput').placeholder = L.phApiKeyReq;
  $('apiKeyField').classList.toggle('hidden', keySource !== 'manual');

  const envEl = $('apiEnvPill');
  const pillText = keySource === 'none' ? L.apiEnvLocal : envs.length > 0 ? L.apiEnvMulti(envs.length) : '';
  envEl.textContent = pillText;
  envEl.classList.toggle('hidden', !pillText);
}

async function openApiDrawer() {
  closeMenus();
  try {
    const sc = await callTool('ui_byok_env');
    if (sc) state.byokEnv = { ...state.byokEnv, ...sc };
  } catch {}
  $('apiTagLang').value = activeLang();
  $('apiKeyInput').value = '';
  rebuildApiKeySourceOptions();
  if (!$('apiBaseUrl').value.trim()) $('apiBaseUrl').value = PROTOCOL_DEFAULTS[state.apiProtocol];
  updateApiDrawerUi();
  setDrawerOpen('apiDrawer', true);
}

function abortActiveApiTagging() {
  state.apiAbort = true;
  try { state.apiAbortController?.abort(); } catch {}
}

function closeApiDrawer() {
  $('apiKeyInput').value = '';
  if (state.apiRunning) abortActiveApiTagging();
  setDrawerOpen('apiDrawer', false);
}

const shQuote = (val) => "'" + String(val || '').replace(/'/g, "'\\''") + "'";

function buildByokCliSnippet() {
  const { proto, keySource, envKeyName, baseUrl, model, lang } = getByokForm();
  const m = model || '<your-vision-model>';
  if (keySource === 'none') {
    return `node dist/cli.mjs auto-tag --provider openai --no-key --base-url ${shQuote(baseUrl)} --model ${shQuote(m)} --lang ${shQuote(lang)}`;
  }
  if (keySource === 'env' && envKeyName) {
    return `node dist/cli.mjs auto-tag --provider ${shQuote(proto)} --env-key ${shQuote(envKeyName)} --base-url ${shQuote(baseUrl)} --model ${shQuote(m)} --lang ${shQuote(lang)}`;
  }
  if (proto === 'gemini') {
    const basePrefix = baseUrl !== PROTOCOL_DEFAULTS.gemini ? `GEMINI_BASE_URL=${shQuote(baseUrl)} ` : '';
    return `${basePrefix}GEMINI_API_KEY=<your_key> node dist/cli.mjs auto-tag --provider gemini --model ${shQuote(m)} --lang ${shQuote(lang)}`;
  }
  return `OPENAI_API_KEY=<your_key> OPENAI_BASE_URL=${shQuote(baseUrl)} node dist/cli.mjs auto-tag --provider openai --model ${shQuote(m)} --lang ${shQuote(lang)}`;
}

async function runExternalApiTagging() {
  if (state.apiRunning) return;
  const L = t();
  const { proto, keySource, envKeyName, baseUrl, apiKey, model, lang } = getByokForm();
  if (!model) {
    showToast(L.apiNeedModel, 3000);
    return void $('apiModel').focus();
  }
  const initialPending = state.stats.pendingTag || 0;
  if (initialPending === 0) return void showToast(L.apiNeedPending, 2800);

  setApiError();
  state.apiRunning = true;
  state.apiAbort = false;
  $('btnApiRun').disabled = true;
  $('btnApiRun').textContent = L.btnApiRunning;
  $('btnApiStop').classList.remove('hidden');
  $('apiProgressWrap').classList.remove('hidden');
  $('apiProgressBar').style.width = '4%';
  $('apiProgressText').textContent = L.apiProgress(0, initialPending, 0, 0);

  let totalUpdated = 0;
  let totalCalls = 0;
  let totalTokens = 0;

  try {
    for (let i = 0; i < Math.ceil(initialPending / 16) + 4; i++) {
      if (state.apiAbort) {
        showToast(L.apiStoppedToast);
        break;
      }
      const controller = new AbortController();
      state.apiAbortController = controller;
      const sc = await callTool(
        'ui_byok_tag',
        { provider: proto, keySource, ...(envKeyName ? { envKeyName } : {}), ...(apiKey ? { apiKey } : {}), baseUrl, model, lang, batchSize: 16 },
        { signal: controller.signal },
      );
      state.apiAbortController = null;
      if (state.apiAbort) {
        await refreshLibrary();
        showToast(L.apiStoppedToast);
        break;
      }
      if (!sc) break;
      totalUpdated += sc.updated || 0;
      totalCalls += sc.usage?.apiCalls || 0;
      totalTokens += sc.usage?.totalTokens || 0;

      const pct = Math.min(100, Math.round(((initialPending - (sc.remainingPending || 0)) / initialPending) * 100));
      $('apiProgressBar').style.width = `${Math.max(8, pct)}%`;
      $('apiProgressText').textContent = L.apiProgress(totalUpdated, initialPending, totalCalls, totalTokens);
      await refreshLibrary();

      if (sc.done || sc.remainingPending === 0 || (sc.updated || 0) === 0 || (sc.errors?.length && sc.remainingPending > 0)) {
        if (sc.done || sc.remainingPending === 0) showToast(L.apiDoneToast(totalUpdated, totalCalls, totalTokens), 4200);
        else if (sc.errors?.length) setApiError(sc.errors.join('\n'));
        break;
      }
    }
  } catch (err) {
    if (state.apiAbort || err?.name === 'AbortError' || /cancel/i.test(String(err?.message || ''))) {
      showToast(L.apiStoppedToast);
      await refreshLibrary().catch(() => {});
    } else {
      setApiError(err.message || String(err));
    }
  } finally {
    state.apiRunning = false;
    state.apiAbort = false;
    state.apiAbortController = null;
    $('btnApiRun').disabled = false;
    $('btnApiRun').textContent = t().btnApiRun;
    $('btnApiStop').classList.add('hidden');
  }
}

// ── File Upload & Recursive Folder Drag-Drop ──
const MEDIA_EXT_RE = /\.(png|jpe?g|gif|webp)$/i;
const MEDIA_OR_ZIP_RE = /\.(png|jpe?g|gif|webp|zip)$/i;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

async function uploadImageFiles(fileList) {
  const files = Array.from(fileList || []).filter(
    (f) => f && f.size > 0 && (MEDIA_EXT_RE.test(f.name) || (f.type && f.type.startsWith('image/'))),
  );
  if (files.length === 0) return { added: 0, duplicates: 0 };

  const L = t();
  showToast(L.toastImporting(files.length), 15000);
  let totalAdded = 0;
  let totalDup = 0;
  const failMsgs = [];
  for (let i = 0; i < files.length; i += 8) {
    const slice = files.slice(i, i + 8);
    try {
      const payload = await Promise.all(slice.map(async (f) => ({ filename: f.name, data: await fileToBase64(f) })));
      const sc = await callTool('ui_upload_files', { files: payload });
      if (sc) {
        totalAdded += sc.added || 0;
        totalDup += sc.duplicates || 0;
        if (Array.isArray(sc.errors) && sc.errors.length > 0) failMsgs.push(...sc.errors);
      }
    } catch (err) {
      failMsgs.push(err?.message || String(err));
    }
    const done = Math.min(files.length, i + slice.length);
    if (files.length > 8 && done < files.length) showToast(L.toastImportingProgress(done, files.length, totalAdded), 15000);
  }
  await refreshLibrary();
  if (failMsgs.length > 0 && totalAdded === 0 && totalDup === 0) {
    showToast(L.toastImportFail(failMsgs[0]), 4200);
  } else if (failMsgs.length > 0) {
    showToast(`${L.toastImported(totalAdded, totalDup)} · ${failMsgs.length} failed (${failMsgs[0]})`, 4500);
  } else {
    showToast(L.toastImported(totalAdded, totalDup), 3600);
  }
  return { added: totalAdded, duplicates: totalDup, errors: failMsgs };
}

function readAllDirEntries(dirReader) {
  return new Promise((resolve) => {
    const out = [];
    const step = () =>
      dirReader.readEntries(
        (batch) => {
          if (!batch || batch.length === 0) return resolve(out);
          out.push(...batch);
          step();
        },
        () => resolve(out),
      );
    step();
  });
}

/** Unified recursive walker supporting both webkitGetAsEntry (with >100 paging) and FileSystemHandle. */
async function collectDropNode(node, out, depth = 0, limit = 2000) {
  if (!node || depth > 8 || out.length >= limit) return;
  const name = node.name || '';
  if (name.startsWith('.') || name === 'Thumbs.db' || name === '__MACOSX') return;
  const isFile = Boolean(node.isFile || node.kind === 'file');
  if (isFile) {
    if (!MEDIA_OR_ZIP_RE.test(name)) return;
    try {
      const f = typeof node.getFile === 'function'
        ? await node.getFile()
        : await new Promise((r) => node.file(r, () => r(null)));
      if (f && f.size > 0 && out.length < limit) out.push(f);
    } catch {}
    return;
  }
  if (node.isDirectory && typeof node.createReader === 'function') {
    for (const child of await readAllDirEntries(node.createReader())) {
      if (out.length >= limit) break;
      await collectDropNode(child, out, depth + 1, limit);
    }
  } else if (node.kind === 'directory' && typeof node.values === 'function') {
    try {
      for await (const child of node.values()) {
        if (out.length >= limit) break;
        await collectDropNode(child, out, depth + 1, limit);
      }
    } catch {}
  }
}

function snapshotDropSources(dt) {
  const dropItems = [];
  let hasDir = false;
  for (const it of Array.from(dt?.items || [])) {
    if (it.kind !== 'file') continue;
    let entry = null;
    if (typeof it.webkitGetAsEntry === 'function') {
      try {
        entry = it.webkitGetAsEntry();
        if (entry?.isDirectory) hasDir = true;
      } catch {}
    }
    let handlePromise = null;
    if (typeof it.getAsFileSystemHandle === 'function') {
      try { handlePromise = it.getAsFileSystemHandle().catch(() => null); } catch {}
    }
    if (entry || handlePromise) dropItems.push({ entry, handlePromise });
  }
  return { dropItems, fallbackFiles: Array.from(dt?.files || []).filter((f) => f && f.size > 0), hasDir };
}

async function resolveDroppedFiles(snapshot) {
  const collected = [];
  const seen = new Set();
  const pushUnique = (list) => {
    for (const f of list) {
      const sig = `${f.name}|${f.size}|${f.lastModified || 0}`;
      if (!seen.has(sig)) {
        seen.add(sig);
        collected.push(f);
      }
    }
  };
  for (const item of snapshot.dropItems) {
    const perItem = [];
    if (item.entry) await collectDropNode(item.entry, perItem);
    if (perItem.length === 0 && item.handlePromise) {
      const h = await item.handlePromise;
      if (h) await collectDropNode(h, perItem);
    }
    pushUnique(perItem);
  }
  if (collected.length === 0) pushUnique(snapshot.fallbackFiles);
  return collected;
}

async function uploadZipFile(file) {
  if (!file) return;
  const L = t();
  showToast(L.toastImportZip(file.name), 5000);
  try {
    const sc = await callTool('ui_import_zip', { data: await fileToBase64(file) });
    await refreshLibrary();
    showToast(L.toastImportZipOk(sc?.added || 0));
  } catch (err) {
    showToast(L.toastImportFail(err.message), 3500);
  }
}

async function loadDemoPack() {
  try {
    const sc = await callTool('ui_load_demo_pack', { lang: activeLang() });
    await refreshLibrary();
    showToast(t().toastDemoOk(sc?.added || 0));
  } catch (err) {
    showToast(err.message, 3000);
  }
}

function closeMenus() {
  $('themePopover').classList.add('hidden');
  $('packPopover').classList.add('hidden');
}

async function runBulkDelete(clearAll) {
  const ids = Array.from(state.selectedIds);
  if (!clearAll && ids.length === 0) return;
  if (clearAll && state.stickers.length === 0) return;
  const kind = clearAll ? 'clear' : 'selected';
  if (state.bulkConfirm !== kind) {
    armBulkConfirm(kind);
    return renderBulkBar(state.renderedItems);
  }
  clearBulkConfirm();
  const L = t();
  try {
    const sc = await callTool('ui_delete_batch', clearAll ? { clearAll: true } : { ids });
    if (clearAll) {
      state.mediaCache.clear();
      exitSelectMode({ syncDom: false });
    } else {
      for (const id of sc?.deletedIds || ids) {
        state.mediaCache.delete(id);
        state.selectedIds.delete(id);
      }
      if (state.selectedIds.size === 0) exitSelectMode({ syncDom: false });
    }
    const count = sc?.deletedCount ?? (clearAll ? state.stickers.length : ids.length);
    await refreshLibrary();
    showToast(clearAll ? L.toastClearedAll(count) : L.toastBulkDeleted(count), clearAll ? 3200 : 2600);
  } catch (err) {
    showToast(L.toastDeleteFail(err.message), 3200);
  }
}

function bindEvents() {
  $('btnLangToggle').onclick = () => persistPrefs({ lang: activeLang() === 'zh' ? 'en' : 'zh' });
  $('searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderAll();
  });
  for (const btn of $('tabRow').querySelectorAll('.chip')) {
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      renderAll();
    };
  }
  for (const [groupId, prefKey, attr] of [
    ['clickModeGroup', 'clickMode', 'mode'],
    ['surfacePicker', 'surface', 'surface'],
    ['densityPicker', 'density', 'density'],
  ]) {
    for (const b of $(groupId).querySelectorAll('button')) b.onclick = () => persistPrefs({ [prefKey]: b.dataset[attr] });
  }

  $('btnRefresh').onclick = async () => {
    await refreshLibrary({ silent: false });
    showToast(t().toastSynced, 1800);
  };
  $('btnRandom').onclick = rollRandomSticker;

  for (const [btnId, popId] of [['btnThemeMenu', 'themePopover'], ['btnPackMenu', 'packPopover']]) {
    $(btnId).onclick = (e) => {
      e.stopPropagation();
      const wasHidden = $(popId).classList.contains('hidden');
      closeMenus();
      if (wasHidden) $(popId).classList.remove('hidden');
    };
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.menu-popover, #btnThemeMenu, #btnPackMenu')) closeMenus();
  });

  $('btnAddFiles').onclick = $('btnEmptyAdd').onclick = () => $('fileInput').click();
  $('btnEmptyFolder').onclick = () => $('folderInput').click();
  $('btnImportFolder').onclick = () => { closeMenus(); $('folderInput').click(); };
  $('btnImportZip').onclick = () => { closeMenus(); $('zipInput').click(); };
  $('fileInput').onchange = $('folderInput').onchange = (e) => {
    uploadImageFiles(e.target.files);
    e.target.value = '';
  };
  $('zipInput').onchange = (e) => {
    uploadZipFile(e.target.files?.[0]);
    e.target.value = '';
  };

  $('btnOpenByok').onclick = $('btnOpenByokMenu').onclick = openApiDrawer;
  $('btnApiClose').onclick = $('apiDrawerBackdrop').onclick = closeApiDrawer;
  for (const b of $('apiProtocolRow').querySelectorAll('.chip')) {
    b.onclick = () => selectApiProtocol(b.dataset.protocol, { resetBase: true });
  }
  $('apiKeySource').addEventListener('change', (e) => onApiKeySourceChange(e.target.value));
  $('apiBaseUrl').addEventListener('input', updateApiDrawerUi);
  $('btnFetchModels').onclick = () => fetchAvailableVisionModels({ silent: false });
  $('btnApiRun').onclick = runExternalApiTagging;
  $('btnApiStop').onclick = abortActiveApiTagging;
  $('btnApiAskAgent').onclick = () => {
    const L = t();
    closeApiDrawer();
    sendOrCopyPrompt(L.askAgentPrompt(state.stats.pendingTag || 1), {
      onSent: () => showToast(L.toastAskAgentSent, 3600),
      onCopied: () => showToast(L.toastAskAgentCopied, 4200),
    });
  };
  $('btnCopyCli').onclick = async () => {
    await copyTextFallback(buildByokCliSnippet());
    showToast(t().apiCliCopied, 3000);
  };

  $('btnManualQueue').onclick = () => {
    const firstPending = state.stickers.find((s) => s.pendingTag);
    if (!firstPending) return void showToast(t().toastManualEmpty);
    state.tab = 'pending';
    state.category = '';
    state.query = '';
    $('searchInput').value = '';
    state.manualQueueMode = true;
    renderAll();
    openDrawer(firstPending.id);
  };

  $('btnExportZip').onclick = async () => {
    closeMenus();
    const L = t();
    try {
      const sc = await callTool('ui_export_zip');
      await copyTextFallback(sc?.path || '');
      showToast(L.toastExportOk(sc?.count || 0, sc?.path), 4000);
    } catch (err) {
      showToast(L.toastExportFail(err.message), 3200);
    }
  };
  $('btnLoadDemo').onclick = loadDemoPack;
  $('btnMenuDemo').onclick = () => { closeMenus(); loadDemoPack(); };

  $('btnSelectMode').onclick = () => {
    closeMenus();
    if (state.selectMode) return exitSelectMode();
    if (state.stickers.length === 0) return void showToast(t().toastEmptyAlready, 2200);
    state.selectMode = true;
    clearBulkConfirm();
    syncSelectionDom();
  };
  $('btnClearAllMenu').onclick = () => {
    closeMenus();
    if (state.stickers.length === 0) return void showToast(t().toastEmptyAlready, 2200);
    state.selectMode = true;
    armBulkConfirm('clear');
    syncSelectionDom();
  };
  $('btnBulkSelectAll').onclick = () => {
    clearBulkConfirm();
    const visible = state.renderedItems;
    const allSelected = visible.length > 0 && visible.every((s) => state.selectedIds.has(s.id));
    for (const s of visible) {
      if (allSelected) state.selectedIds.delete(s.id);
      else state.selectedIds.add(s.id);
    }
    syncSelectionDom(visible);
  };
  $('btnBulkDelete').onclick = () => runBulkDelete(false);
  $('btnBulkClearAll').onclick = () => runBulkDelete(true);
  $('btnBulkDone').onclick = () => exitSelectMode();

  function pulseAutoTagButton(label) {
    const btn = $('btnAutoTag');
    btn.textContent = label;
    btn.classList.add('is-copied');
    clearTimeout(state.autoTagPulseTimer);
    state.autoTagPulseTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      btn.textContent = t().btnAutoTag;
    }, 3600);
  }

  $('btnAutoTag').onclick = () => {
    const L = t();
    const pendingCount = state.stats.pendingTag || 1;
    sendOrCopyPrompt(L.autoTagPrompt(pendingCount), {
      onSent: () => {
        pulseAutoTagButton(L.btnAutoTagSent);
        showToast(L.toastAutoTagSent);
      },
      onCopied: () => {
        pulseAutoTagButton(L.btnAutoTagCopied);
        let guided = Boolean(state.prefs.autoTagGuided);
        if (!guided) try { guided = localStorage.getItem('agy-stickers-autotag-guided') === '1'; } catch {}
        if (!guided) {
          $('autoTagGuideTitle').textContent = L.guideTitle(pendingCount);
          $('autoTagGuideSub').textContent = L.guideSub;
          $('autoTagGuide').classList.remove('hidden');
        } else {
          showToast(L.toastAutoTagCopied, 3600);
        }
      },
    });
  };
  $('btnAutoTagRecopy').onclick = async () => {
    const L = t();
    await copyTextFallback(L.autoTagPrompt(state.stats.pendingTag || 1));
    pulseAutoTagButton(L.btnAutoTagCopied);
    showToast(L.toastAutoTagCopied, 2600);
  };
  $('btnAutoTagGotIt').onclick = () => {
    state.prefs.autoTagGuided = true;
    try { localStorage.setItem('agy-stickers-autotag-guided', '1'); } catch {}
    $('autoTagGuide').classList.add('hidden');
    persistPrefs({ autoTagGuided: true });
  };

  $('btnDrawerClose').onclick = $('drawerBackdrop').onclick = closeDrawer;
  $('btnDrawerPin').onclick = async () => {
    if (!state.editingId) return;
    await togglePinSticker(state.editingId);
    const cur = state.stickers.find((x) => x.id === state.editingId);
    if (cur) {
      const pinBtn = $('btnDrawerPin');
      pinBtn.classList.toggle('active', Boolean(cur.pinned));
      pinBtn.innerHTML = cur.pinned ? SVG_STAR_FILLED : SVG_STAR_OUTLINE;
    }
  };
  $('btnClearKw').onclick = () => {
    $('editKeywords').value = '';
    $('editKeywords').focus();
  };
  $('btnSave').onclick = () => saveDrawer(false);
  $('btnSaveNext').onclick = () => saveDrawer(true);
  $('btnDelete').onclick = async () => {
    if (!state.editingId) return;
    const id = state.editingId;
    try {
      await callTool('ui_delete', { id });
      state.mediaCache.delete(id);
      closeDrawer();
      await refreshLibrary();
      showToast(t().toastDeleted);
    } catch (err) {
      showToast(t().toastDeleteFail(err.message), 3000);
    }
  };

  window.addEventListener('keydown', (e) => {
    if (!$('apiDrawer').classList.contains('hidden')) return void (e.key === 'Escape' && closeApiDrawer());
    if (!$('drawer').classList.contains('hidden')) {
      if (e.key === 'Escape') closeDrawer();
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        saveDrawer(true);
      }
      return;
    }
    if (state.selectMode && e.key === 'Escape') exitSelectMode();
  });

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    $('dropOverlay').classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) $('dropOverlay').classList.add('hidden');
  });
  window.addEventListener('drop', async (e) => {
    e.preventDefault();
    dragDepth = 0;
    $('dropOverlay').classList.add('hidden');
    const snapshot = snapshotDropSources(e.dataTransfer);
    const L = t();
    if (snapshot.hasDir || snapshot.dropItems.some((it) => it.handlePromise)) showToast(L.toastScanningDrop, 10000);
    const files = await resolveDroppedFiles(snapshot);
    const zips = files.filter((f) => /\.zip$/i.test(f.name));
    const imgs = files.filter((f) => !/\.zip$/i.test(f.name) && (MEDIA_EXT_RE.test(f.name) || (f.type && f.type.startsWith('image/'))));
    if (zips.length === 0 && imgs.length === 0) return void showToast(L.toastNoDropImages, 3200);
    for (const z of zips) await uploadZipFile(z);
    if (imgs.length > 0) await uploadImageFiles(imgs);
  });
}

function applyThemeFromContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
}

app.onhostcontextchanged = applyThemeFromContext;
app.ontoolresult = () => { refreshLibrary({ silent: true }).catch(() => {}); };

let lastFocusRefresh = 0;
const syncStudioOnResume = () => {
  if (document.hidden || Date.now() - lastFocusRefresh < 1200) return;
  lastFocusRefresh = Date.now();
  refreshLibrary({ silent: true }).catch(() => {});
};
window.addEventListener('focus', syncStudioOnResume);
document.addEventListener('visibilitychange', syncStudioOnResume);

bindEvents();
applyPrefsToDom();

await app.connect();
applyThemeFromContext(app.getHostContext());

const caps = app.getHostCapabilities() || {};
state.canMessage = Boolean(caps.message);
state.canUpdateContext = Boolean(caps.updateModelContext);
if (!state.canUpdateContext && !state.canMessage) {
  state.prefs.clickMode = 'copy';
  $('clickModeGroup').classList.add('hidden');
} else if (!state.canUpdateContext) {
  state.prefs.clickMode = 'send';
  for (const b of $('clickModeGroup').querySelectorAll('.seg-btn')) {
    if (b.dataset.mode === 'attach') b.classList.add('hidden');
  }
}
applyPrefsToDom();

await refreshLibrary();
