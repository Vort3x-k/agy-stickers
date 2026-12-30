<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/banners/hero-dark-zh.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/banners/hero-light-zh.png" />
    <img alt="AGY Stickers — 把你的个人表情包和微信沙雕图，直接塞进 Google Antigravity 斗图" src="./docs/banners/hero-light-zh.png" width="100%" />
  </picture>
  <p>
    <a href="./README.md">English</a> · <strong>简体中文</strong>
  </p>
  <p>
    <a href="https://github.com/Vort3x-k/agy-stickers/releases/latest"><img src="https://img.shields.io/github/v/release/Vort3x-k/agy-stickers?style=flat-square&color=F25C3B&label=%E4%B8%8B%E8%BD%BD%E6%9C%80%E6%96%B0%E7%89%88" alt="下载最新版 Release" /></a>
    <a href="https://www.npmjs.com/package/agy-stickers"><img src="https://img.shields.io/npm/v/agy-stickers?style=flat-square&logo=npm&logoColor=white&color=CB3837&label=npm" alt="npm 最新版本" /></a>
    <a href="https://github.com/Vort3x-k/agy-stickers/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vort3x-k/agy-stickers/ci.yml?branch=main&style=flat-square&label=5-way%20CI" alt="5 路跨平台 CI 状态" /></a>
    <img src="https://img.shields.io/badge/Tests-154%20suite-10B981?style=flat-square" alt="154 项自动化测试" />
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-20%2B-38BDF8?style=flat-square" alt="Node.js 20+" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6?style=flat-square" alt="纯本地存储" />
  </p>
  <p>
    <a href="#agy-stickers">简介</a> ·
    <a href="#30-秒快速安装"><strong>30 秒安装</strong></a> ·
    <a href="#实机效果一眼看懂">实机演示</a> ·
    <a href="#导入你的表情包与识图打标">导入与打标</a> ·
    <a href="#隐私边界与已知限制">隐私与限制</a> ·
    <a href="#技术原理与开发说明">技术细节</a>
  </p>
</div>

# AGY Stickers

**AGY Stickers** 是专为 **Google Antigravity** 打造的纯本地**双向斗图与个人表情包 MCP App**（MIT 开源，纯 Node.js `20+`，0 运行时依赖）。**AI 会按语境自动用你的私藏表情回复你**（静默 Hook 直出，**0 图片 Token、0 工具调用卡**，支持防复读轮换与单图频率控制），**你也可以用 `Alt+E` 弹窗或中英打字语义联想发原速 GIF 回怼**。

直接拖入或 `Ctrl+V` 粘贴本地文件夹、ZIP 图包、无后缀图片缓存或**多格合集大图**，自动完成**合集切图**、**四级像素去重**与**快速 / 精准双档 16 合 1 免 Key 识图**（每图约 `66.5` 图片 / `118.5` 输入 Token，另支持 BYOK / 本地 Ollama / 纯手工，新装即预装 **16 张中英双语打标就绪的原创小冰块动态 GIF** 且支持图库一键清除）。采用**纯官方零改客户端核心**与可选桌面增强解耦设计（支持**零改包 Sidecar + CDP** 或 **SHA-256 可逆 ASAR**，支持聊天贴图小 / 中 / 大尺寸切换），配备 `doctor --repair` / `--recover` 图库自愈与孤立图捞回、**154 项测试 5 路 Win/Mac/Linux CI** 与中英双语实时切换。

## 30 秒快速安装

前置要求：已安装支持 MCP Apps 的 Antigravity 桌面端，以及 Node.js `20+`。

### 方式一：`npx` 一行零依赖安装（推荐，官方 npm）

前置需要 Node.js `20+`，直接从官方 npm 包 [`agy-stickers`](https://www.npmjs.com/package/agy-stickers) 拉起（**0 运行时依赖**，无需手动下载解压）：

```bash
# 交互安装向导（先装纯官方零修改核心，再询问是否开启可选桌面增强）
npx agy-stickers install --interactive

# 静默安装纯核心插件（不改任何客户端文件）
npx agy-stickers install

# 常用维护命令
npx agy-stickers doctor --recover   # 捞回漏掉的孤立图片或重建损坏索引
npx agy-stickers uninstall          # 卸载插件，默认保留本机图库
```

如果启用了可选 ASAR 补丁，卸载时加 `--interactive` 可按向导无损还原；若想连同删除本机图库可加 `--purge`。

### 方式二：下载解压，双击装完（免敲命令）

1. 点这里直接下载最新预打包压缩包（免 `npm install`）：**[前往 Latest Release 下载 `agy-stickers-v*.zip` / `agy-stickers.tar.gz`](https://github.com/Vort3x-k/agy-stickers/releases/latest)**
2. 解压后运行对应系统的一键脚本：
   - **Windows**：直接双击 `install.bat`
   - **macOS / Linux**：终端执行 `./install.sh`（或 `sh install.sh`）
3. 安装向导会先装好 **100% 零修改的官方核心插件**，再询问是否顺带开启可选的输入框交互增强（`Alt+E` 快捷弹窗选图 + 打字语义联想 + 原速 GIF 聊天气泡）：输入 `Y` 回车全套配齐，输入 `N` 保持纯官方零改包。

无论选方式一还是方式二，装完后在 Antigravity 插件管理启用 **AGY Stickers**，从侧边栏 `+` 打开 **AGY Stickers / 个人表情库**，把你的表情包文件夹拖进去即可开始斗图（顶栏 `🌐` 按钮随时切换中文 / English）。

### 方式三：懒人一键法——直接复制发给 Antigravity，让 AI 帮你装

把下面这段话直接发给 Antigravity，它会自动帮你安装：

```text
请帮我安装开源表情包插件 Vort3x-k/agy-stickers（运行 npx agy-stickers install 或从 https://github.com/Vort3x-k/agy-stickers/releases/latest 下载最新压缩包并运行安装脚本安装到本机 Antigravity），装好后告诉我怎么从侧边栏打开并导入我的本地表情包文件夹。
```

<details>
<summary>展开查看：从源码构建 / 彻底卸载 / 进阶命令行（图库体检 doctor 与零改包 Sidecar）</summary>

**从源码构建：**

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

**彻底卸载：**

双击 `uninstall.bat`（Windows）或执行 `./uninstall.sh`（macOS / Linux）。向导会按字节无损还原可选桌面补丁（若已启用），并询问是否连同删除 `~/.gemini/antigravity/plugin_data/agy-stickers/` 里的本机图库（默认直接回车保留个人表情包；想彻底清空零残留请输入 `Y` 或加 `--purge`）。

**进阶命令行（单独开关桌面轨道与图库体检；在任意目录可将 `node dist/cli.mjs` 替换为 `npx agy-stickers`）：**

```bash
node dist/cli.mjs desktop install|uninstall|status                       # ASAR 本地补丁轨道
node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status  # 零改包 Sidecar + CDP 轨道
node dist/cli.mjs doctor [--repair] [--recover]                          # 图库健康体检、备份修复与孤立图捞回
```

</details>

## 实机效果一眼看懂

### v1.4.0 实机高光：零工具秒回、微信联想、合集切图与 60fps 拉框多选

原生 Antigravity 桌面端实拍：AI 零工具秒回猫狗动图、写代码自动静默的微信同款语义联想、`2×3` 合集橙线拖拽一键拆图，以及独立大页 60fps 拉框批量多选：

<p align="center">
  <img src="https://github.com/user-attachments/assets/4853b790-1654-45d5-892e-975850d2af74" alt="AGY Stickers v1.4.0 实机高光演示：零工具秒回、微信联想、合集切图与拉框多选" width="92%" />
</p>

<details>
<summary>展开观看：完整 82 秒 v1.4.0 1080p 有声实机宣传片（点击播放）</summary>

https://github.com/user-attachments/assets/3d46e446-2e22-4a1e-8eff-5cc88b3330c9

</details>

### 微信同款打字联想，AI 聊天 0 图片 Token 秒斗图

启用可选「桌面 UI 增强」后，打字输入关键词就像微信一样原地弹出表情包联想条（`↓` 选图、`Enter` 追加、`Shift+Enter` 直接替换发送，写代码或输入网址自动静默），聊天气泡原速播 GIF，底栏左侧解锁 `Alt+E` 快捷入口；AI 日常配图通过静默 Hook 本地直出，全程 0 工具卡片、0 图片 Token：

<p align="center">
  <img src="https://github.com/user-attachments/assets/3ff01194-cd86-4f6e-81fb-6d057aea874c" alt="微信同款打字联想与 0 图片 Token 瞬发斗图演示" width="92%" />
</p>

### 核心创新：16 图合一 4×4 PNG 与 2×2 电影胶片免 Key 识图（省 16× 图片 Token）

把一整包未命名沙雕图拖进来后，纯 JS 拼图器会自动把最多 16 张图拼成一张高清编号接触表 PNG（整张仅耗 `1,064` 图片 Token，折合每图约 `66.5` 图片 / `118.5` 输入 Token，详见 [234 张真实图库视觉打标实测](./docs/vision-benchmark.md)），交给 Antigravity 内置视觉一次读完并批量起名归类。动态 GIF 会按驻留时长挑出 4 个清晰关键帧排成 `2×2` 电影胶片（`GIF 1>2>3>4`），看清完整动作不误判，省下买外部视觉 API 的麻烦：

<p align="center">
  <img src="https://github.com/user-attachments/assets/8dac5637-07ed-4bb6-99f9-c518250490bb" alt="16 合 1 与 2x2 电影胶片免 Key 视觉打标演示" width="92%" />
</p>

### 整文件夹拖入，缩图重压的重复表情当场拦截

直接把本地文件夹或 `PNG / JPG / GIF / WebP / ZIP` 图包拖进侧边栏工作台即可递归入库。四级像素去重会自动弹开改过尺寸或重压的重复图，同时保留同系列换色、改字变体和不同动作的 GIF，完整保留你原有的图库内容：

<p align="center">
  <img src="https://github.com/user-attachments/assets/4d0dfa2a-a212-4b93-a077-0e195c927598" alt="整文件夹与多格式拖入及实时去重演示" width="92%" />
</p>

### 双主题工作台、合集切图、拉框多选与中英瞬切

侧边栏工作台内置 4 套皮肤（含深空黑曜与暖白手账）、3 档网格密度、5 档排序（默认**最新导入**）、常用置顶、纯本地合集大图切图（支持鼠标拖切线与点格跳过）、拉框多选与居中批量栏、右键原地标签详情浮卡、带情绪占比条的分类胶囊、批注抽屉与零落盘外部 API 面板，并支持顶栏 `🌐 EN / 中文` 一键切换：

<p align="center">
  <img src="https://github.com/user-attachments/assets/4bba1920-1d54-4e4b-90df-c236e50bb9f7" alt="双主题工作台、批量多选与中英双语瞬切演示" width="92%" />
</p>

## 导入你的表情包与识图打标

新用户空库安装后会自动预装 **16 张原创手绘小冰块动态 GIF 示例**（覆盖全部 10 个情绪分类，中英双语关键词已全部打好），不用手动导入也能在首轮聊天与图库里直接看到动图效果。如果不想保留内置示例，随时可以在图库顶部提示条或右上角菜单里**一键移除内置冰块示例**（只删这 16 张示例，完全不动你自己的表情包，日后也能随时重新载入）。

**绝大多数用户直接走这一条默认路线就够了（免 Key、0 额外费用）：**

1. **整包拖入**：把你的微信/QQ 表情包文件夹直接拖进侧边栏工作台（或在聊天里直接说 `帮我把 D:\MyStickers 导入 agy-stickers 并用轻量档批量打标`）。
2. **一键免 Key 轻量打标**：在工作台顶部横幅选 **快速模式**（宠物与日常情绪单轮直出，额度最省）或 **精准模式**（针对具体真人、动漫/游戏角色、虚拟主播、影视/赛事名场面与细分圈梗优化，自动导出动图高清主帧并支持受控两轮放大核验与一次性圈子提示），建议**新开空白对话 + 切到轻量 `Low` 视觉档**（思考 Token 比默认直省约 77%、速度快 3×）；实测整理 **100 张表情包（7 张 4×4 接触表）净增仅约 `20k–25k` Token**，大致相当于 7 次普通问答。
3. **10 秒人工微调**：自动识图对动作突变复杂的 GIF 或私密群聊梗图不可能 100% 精准。跑完后在工作台快速扫一眼，不对的图点右上角 `✎` 改名改词（`Ctrl+Enter` 保存并切下一张），或在聊天里直接说「`:某梗图:` 是某某意思」，AI 会立刻写回并在以后永久优先加权。

<details>
<summary>展开查看：进阶打标模式（外部便宜视觉 API / 本地 Ollama / 纯手工标注队列 / CLI 批处理）</summary>

如果图库很大（几百上千张）、想省内置额度，或完全不想用 AI，也可以在横幅切换另外两种模式：

| 打标模式 | 适用人群 | 实测费用 / 额度 | 安全说明 |
| :--- | :--- | :--- | :--- |
| **外部便宜视觉 API (BYOK)** | 图库超大，或想用 DeepSeek / Qwen / OpenRouter / 硅基 / Gemini API / 本地 Ollama | 同样走 16 合 1 胶片 + WebP 8 张合批；实测 200 张图在 Flash-Lite 档约 `$0.04`，本地 Ollama 为 `$0` | 支持 **OpenAI 兼容** 与 **Gemini 原生** 双通用协议，自动拉取 `/models` 过滤纯文本模型；手填 Key 仅留内存绝不落盘，本地环境变量须由你亲自点名 |
| **纯手工标注队列** | 零 AI 介入、喜欢自己起暗号的用户 | `0` 额度 / `$0` / `0` AI 调用 | 点击「纯手工标注」，抽屉锁定未打标队列，`Ctrl+Enter` 保存并跳下一张 |

**CLI 批量导入与外部 API 命令行：**

```bash
# 扫描并四级去重入库
node dist/cli.mjs import-folder "D:\MyStickers"

# 方式 A：Gemini API（读取标准环境变量 GEMINI_API_KEY）
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model <your-vision-model> --lang zh

# 方式 B：任意 OpenAI 兼容接口
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model <your-vision-model> --lang zh

# 方式 C：显式点名本机已有环境变量，或免 Key 本地 Ollama
node dist/cli.mjs auto-tag --env-key DEEPSEEK_API_KEY --model <your-vision-model> --lang zh
node dist/cli.mjs auto-tag --provider openai --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang zh
```

</details>

## 隐私边界与已知限制

所有表情原图、`library.json` 与 `fingerprints.json` 保存在 `~/.gemini/antigravity/plugin_data/agy-stickers/`，无遥测（仅启用 AI 识图时发往你选定的视觉模型，亦可走本地 Ollama 或纯手工零 AI）。外部 BYOK API 仅读取标准环境变量或使用关闭即清的内存会话 Key，绝不扫描磁盘配置文件，也不写入硬盘或导出包。核心插件（`dist/server.mjs` 约 250 KB）零客户端修改、零常驻后台进程；只有当你明确选择开启可选「桌面 UI 增强」时，才会按需启用 ASAR 隔离补丁（含 `mainFrame` 回环 IPC 校验与 SHA-256 块校验，卸载按字节还原）或零改包 Sidecar + CDP 通道（随机回环端口 + 24 字节随机 Token + 隔离执行世界 + 精确 Origin 绑定）。

- **实测环境与覆盖边界**：核心插件、`doctor --repair` / `--recover` 图库自愈与孤立图捞回、模块化 Studio、合集切图、拉框多选、`Ctrl+V` 粘贴与无后缀魔数嗅探、聊天贴图小 / 中 / 大尺寸切换、预装 16 张双语示例动图与一键清除、ASAR 主框架 IPC 校验与无损 Shadow DOM 三档气泡已在 **Windows 11 + Antigravity + Node.js `v22`** 完成实测验证（含打包产物与 `npm pack` 隔离空目录冷启动全链路 E2E：安装 → 首轮预装动图 Hook/检索 → 导图/切图/打标 → 一键清除内置示例 → `doctor --recover` → 导出/导入 → 卸载零残留）；GitHub Actions 5 路矩阵（Ubuntu / Windows 覆盖 Node 20 与 22，macOS 覆盖 Node 22）运行 154 项自动化测试套件（Windows 下 `153` 项通过、`1` 项 POSIX 权限/符号链接专属用例跳过）并校验 `dist/` 零漂移。可选免改包 `Sidecar + CDP` 通道目前通过模拟 CDP 隔离世界测试验证，macOS 签名场景目前仅覆盖 `Info.plist` `ElectronAsarIntegrity` 标志检测单测，二者均待多端实机补充确认。
- **macOS 签名校验与客户端升级**：若 macOS 版 Antigravity 启用了 `ElectronAsarIntegrity`，安装向导会自动跳过 `app.asar` 修改防闪退，并提示使用零改包 `Sidecar + CDP`（需附带 `--remote-debugging-port=9222` 启动）或纯核心插件；启用 ASAR 轨道时若客户端大版本更新覆盖了 `app.asar`，重新双击 `install.bat` 或运行 `./install.sh` 即可恢复。
- **WebP 接触表回退**：纯 JS 图像解码器原生支持 `PNG / JPEG / GIF` 拼进 4×4 接触表；`WebP` 表情可正常入库与发图，内置免 Key 打标通过 `direct_items` 回退单图读取，外部 BYOK 模式自动每 8 张合批发送，不会漏标。

## 技术原理与开发说明

<details>
<summary>展开查看：核心工程原理（静默 Hook / 电影胶片抽帧 / 四级像素去重 / 倒排检索 / 双轨隔离）</summary>

| 模块 | 做了什么 | 实测细节 |
| :--- | :--- | :--- |
| 静默瞬发 Hook (`hooks.json`) | 预注 18 张多情绪文本映射表，支持防复读轮换、单图频率控制与梗背景/谨慎提示 | 日常配图 0 工具调用、0 工具卡、0 图片 Token；自动记录近期发送防止重复、隔离后台子任务，冷门精确查图回退 `pick_sticker` |
| 双档免 Key 打标 (`prepare_tag_batch`) | 纯 JS 将最多 16 张图拼成 4×4 编号接触表 PNG（`fast` / `precision` 双档） | 静态图满格渲染，动图抽清晰关键帧；精准模式针对真人/角色/VTuber/影视与细分圈梗优化，导出动图高清主帧并限两轮放大核验，自动剔除 `动图`/`gif` 占位词 |
| 四级去重与合集切图 (`dedup.mjs`, `splitter.mjs`) | `SHA-256` → `dHash` → 色度与局部峰值差 → 动图关键帧校验；纯 Node `8×8` 合集识别 | 命中缺失/空文件断链条目时原地补回原图不丢批注；白底、透明底与深色面板自动裁去残半行，放行普通单图与漫画 |
| 侧边栏工作台 (`dist/studio.html`) | 模块化 `@modelcontextprotocol/ext-apps` 打包为单文件 HTML | 倒排检索、缩略图 LRU 缓存、拉框多选、右键详情浮卡、默认最新排序、融合进分类胶囊的情绪占比条与本地自定义同义词 |
| 可选桌面 UI 增强 (`src/desktop/` & `src/sidecar/`) | 独立 Shadow DOM 浮窗，支持 **ASAR 本地补丁** 与 **零改包 Sidecar + CDP** 双轨 | 中英文打字语义联想（含否定/共情防误触与时间戳保护）、`Alt+E` 入口、无损三档气泡与小 / 中 / 大尺寸切换（跳过 `` ` `` 与 `~~~` 围栏代码块）与 AI 无字幕贴图 |

</details>

<details>
<summary>展开查看：全部 12 个模型可见 MCP 工具与参数说明（另含 20 个内部 ui_* RPC 工具）</summary>

| 工具名 | 作用 | 主要参数 |
| :--- | :--- | :--- |
| `open_studio` | 打开侧边栏或全局表情库工作台 | 无 |
| `pick_sticker` | 按关键词单步直出候选与 `reply`（仅用于冷门检索） | `query`*, `category?`, `limit?` |
| `search_stickers` | 按关键词或分类检索最多 15 条文本元数据 | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | 按名称、`:暗号:` 或 ID 查释义、本地路径与无字幕 Markdown | `name`* |
| `update_sticker` | 改名、改分类、补充梗背景备注或调整 AI 出镜频率（人工批注自动加权） | `name`*, `new_name?`, `category?`, `keywords?`, `lore?`, `ai_policy?` |
| `collect_sticker` | 收藏单张本地图片入库 | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | 按名称或 ID 删除单张梗图并清理孤立媒体文件 | `name`* |
| `import_folder` | 递归扫描目录、四级去重入库并排入待打标队列 | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | 生成 4×4 编号胶片条接触表 PNG（最多 16 张），支持快速/精准双档 | `batch_size?` (1–16), `lang?` (`en`/`zh`), `mode?` (`fast`/`precision`), `context_hint?` |
| `apply_tag_batch` | 批量写回打标结果并删除临时接触表 | `items`*, `cleanup_sheet_path?` |
| `export_pack` | 导出 `agy-stickers/1` 便携 ZIP 图包 | `out_path?` |
| `import_pack` | 导入 `agy-stickers/1` 图包或纯图片 ZIP（流式防炸弹校验） | `path`*, `dedupe_perceptual?` |

</details>

<details>
<summary>展开查看：仓库目录结构与本地开发/测试命令</summary>

```text
agy-stickers/
├── plugin.json, hooks.json                    # 官方插件清单与静默 Hook 配置
├── rules/AGENTS.md                            # 零图片 Token 发图与批注规则
├── skills/agy-stickers/SKILL.md               # 免 Key 4×4 胶片条视觉打标流程
├── assets/                                    # 原创 Logo、引导贴纸、16 张原创小冰块动态 GIF 示例与 MCP 模板
├── src/
│   ├── core/                                  # 存储、倒排检索、四级去重、胶片条拼图、流式 ZIP 防护、打字匹配、BYOK CLI
│   ├── hook/                                  # 零依赖毫秒级静默 Hook 入口
│   ├── mcp/server.mjs                         # 纯 Node.js Stdio MCP 服务端（不含任何客户端修改代码）
│   ├── ui/                                    # 模块化 @modelcontextprotocol/ext-apps 侧边栏工作台
│   ├── desktop/                               # 可选纯 Node.js ASAR 编解码器、IPC 源校验桥接与 Shadow DOM 浮窗内核
│   ├── sidecar/                               # 可选零改包回环 Sidecar + 纯 JS RFC 6455 CDP 挂载通道
│   └── cli.mjs                                # 一体化安装/卸载向导、doctor 体检修复与命令行工具
├── scripts/                                   # esbuild 打包脚本与 Release .zip / .tar.gz 生成器
└── test/                                      # Node 内置测试套件（154 项单元、检索黄金集、切图与跨平台端到端测试）
```

```bash
npm install
npm run build        # 构建 dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/sidecar.mjs, dist/studio.html
npm test             # 运行全部 154 项单元与跨平台端到端测试
npm run release      # 打包免依赖 Release .zip、.tar.gz 与 SHA256SUMS.txt 至 release/
```

</details>

欢迎提交 Issue 或 PR，协作约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全披露见 [SECURITY.md](./SECURITY.md)，行为准则见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)，版本变更见 [CHANGELOG.md](./CHANGELOG.md)。

## 致谢与开源协议

创意灵感来自社区开源表情包插件 [dsh-meme](https://github.com/yyh-001/dsh-meme) 与 [agy-meme](https://github.com/Aster-Sirius-gemigemi/agy-meme)，本仓库工作台架构与全部源码均为独立从零实现。

基于 [MIT License](./LICENSE) 开源。插件运行时分发包内附带的矢量图标、首次引导贴纸与 `assets/demo-pack/` 均为原创素材，不含第三方版权图片。
