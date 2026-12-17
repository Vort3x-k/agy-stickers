<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/banners/hero-dark-zh.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/banners/hero-light-zh.png" />
    <img alt="AGY Stickers — 把你的个人表情包，直接塞进 Antigravity 斗图" src="./docs/banners/hero-light-zh.png" width="100%" />
  </picture>
  <p>
    <strong>简体中文</strong> · <a href="./README.en.md">English</a>
  </p>
  <p>
    <a href="https://github.com/Vort3x-k/agy-stickers/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vort3x-k/agy-stickers/ci.yml?branch=main&style=flat-square&label=CI" alt="CI Status" /></a>
    <a href="https://github.com/Vort3x-k/agy-stickers/releases"><img src="https://img.shields.io/github/v/release/Vort3x-k/agy-stickers?style=flat-square&color=F25C3B&label=Release" alt="Latest Release" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-20%2B-10B981?style=flat-square" alt="Node.js 20+" />
    <img src="https://img.shields.io/badge/Runtime-Pure%20JS-38BDF8?style=flat-square" alt="Pure JS" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6?style=flat-square" alt="Local Only" />
  </p>
  <p>
    <a href="#为什么做这个插件">初衷与亮点</a> ·
    <a href="#实机动态演示">实机演示</a> ·
    <a href="#快速安装">快速安装</a> ·
    <a href="#导入个人梗图与三档省-token-打标">导入与打标</a> ·
    <a href="#mcp-工具列表">MCP 工具</a> ·
    <a href="#现状与已知限制">现状与限制</a>
  </p>
</div>

https://github.com/user-attachments/assets/82551db6-1f91-4540-999f-c3793e23be89

## 为什么做这个插件

在当代年轻人日常使用的社交软件里（不管是微信还是抖音），表情包和梗图早已融入生活，成为表达情绪、语气和玩梗默契的重要一环。而对如今的高频开发者来说，每天和 AI Agent 聊代码、改方案的时长，甚至比跟真人聊天还要多。

既然如此，为什么不把自己常用的梗图文化也自然带进与 Agent 的对话里？

直接把梗图当普通附件传进对话框会迅速吃掉大量多模态 Token，而自己写脚本、配外部视觉 API Key 给几百张私藏梗图打标又费钱又折腾。AGY Stickers 用纯 Node.js 把整条链路放在本机跑通：回复走本地文件链接零图片 Token，导入整目录梗图直接借用 Antigravity 内置视觉能力免 Key 打标，架构上清晰拆成「零侵入官方核心插件」和「可选桌面 UI 增强」两层，全部图片与索引都只保存在你自己的硬盘里。

## 实机动态演示

### 16 合 1 与 2×2 电影胶片免 Key 识图

导入本地文件夹后，纯 JS 拼图器会将最多 16 张未打标梗图合成一张高清晰度编号接触表 PNG（仅消耗 `1,064` 图片 Token，比逐张传图省 `12×–16×`），由 Antigravity 内置多模态能力一次读完并入库。静态图完整保留细节，动态 GIF 自动扫描全帧驻留时长并提取 4 个清晰关键帧排成带 `GIF 1>2>3>4` 标识的 `2×2` 电影胶片，避免把旋转或突发动作的单张动图误判；同时支持零落盘外部便宜 API 与纯手工队列：

<p align="center">
  <img src="https://github.com/user-attachments/assets/8dac5637-07ed-4bb6-99f9-c518250490bb" alt="16 合 1 与 2x2 电影胶片免 Key 视觉打标演示" width="92%" />
</p>

### 整文件夹与多格式拖入，重复图自动拦截

将本地文件夹或 `PNG / JPG / GIF / WebP / ZIP` 直接拖进侧边栏工作台即可入库。四级像素交叉去重引擎会当场弹开缩图重压后的重复副本，同时保留同系列换色、改字变体与不同动作的 GIF；首次导入自己的表情包后还会自动清理新手引导占位图：

<p align="center">
  <img src="https://github.com/user-attachments/assets/4d0dfa2a-a212-4b93-a077-0e195c927598" alt="整文件夹与多格式拖入及实时去重演示" width="92%" />
</p>

### 微信同款打字联想与 0 图片 Token 瞬发

启用可选「桌面 UI 增强」后，输入关键词即可像微信一样原地弹出梗图联想条（`↓` 选图、`Enter` 追加、`Shift+Enter` 直接替换文字发送，写代码与输入网址自动静默），聊天气泡原速播放 GIF，同时解锁底栏左侧 `Alt+E` 快捷入口；AI 日常配图通过静默 Hook 本地直出，全程 0 工具卡片、0 图片 Token：

<p align="center">
  <img src="https://github.com/user-attachments/assets/3ff01194-cd86-4f6e-81fb-6d057aea874c" alt="微信同款打字联想与 0 图片 Token 瞬发演示" width="92%" />
</p>

### 双主题工作台、批量管理与双语瞬切

侧边栏基于官方 `@modelcontextprotocol/ext-apps` 构建，内置 4 套皮肤（含深空黑曜与暖白手账）、3 档网格密度、常用置顶区、批量多选清理、批注抽屉与外部视觉 API 面板；自动识别系统语言并在顶栏提供 `🌐 EN / 中文` 一键切换：

<p align="center">
  <img src="https://github.com/user-attachments/assets/4bba1920-1d54-4e4b-90df-c236e50bb9f7" alt="双主题工作台、批量多选与中英双语瞬切演示" width="92%" />
</p>

## 核心机制

| 模块 | 做了什么 | 实测细节 |
| :--- | :--- | :--- |
| 静默瞬发 Hook (`hooks.json`) | 会话启动时预注 18 张多情绪文本映射表、支持跨轮防复读轮换，并在输入含 `:暗号:` 时提前解码 | 日常配图 0 工具调用、0 工具卡片、0 图片 Token；保留最多 4 张常用置顶，其余槽位轮换新图；冷门图由 `pick_sticker` 单步补查 |
| 免 Key 视觉打标 (`prepare_tag_batch`) | 用纯 JS 把最多 16 张未打标梗图拼成 4×4 编号接触表 PNG，交由内置视觉 1 次读完 | 静态图满格渲染；真动图全帧扫描驻留时长防运动模糊，自动排成 2×2 四格 `GIF 1>2>3>4` 电影胶片（0 额外 Token、单帧面积大 ~2.5×） |
| 四级像素交叉去重 (`dedup.mjs`) | `SHA-256` 秒跳 → 128 位 `dHash` 初筛 → `16×16` RGB 色度与 `4×4` 局部块峰值差 → 动图三关键帧懒校验 | 拦住重压缩或缩放后的重复图，同时保留同系列换色、同模板改字和不同动作的 GIF；紧凑持久化 `fingerprints.json` |
| 侧边栏工作台 (`dist/studio.html`) | 基于 `@modelcontextprotocol/ext-apps` 构建，中英双语自适应 + 顶栏 `🌐` 瞬切、4 套皮肤、3 档密度与外部 BYOK 抽屉 | `mtime` 热缓存 + ASCII 词边界/软 IDF 倒排检索（千图平均 `< 0.05ms`），缩略图走 `ui_media_batch` 批量加载与 LRU 缓存 |
| 可选桌面 UI 增强 (`src/desktop/` & `src/sidecar/`) | 独立 Shadow DOM 浮窗，支持 **ASAR 本地补丁** 与 **零改包 Sidecar + CDP** 双轨挂载，随工作台实时同步语言 | 解锁中英文打字联想、`Alt+E` 入口、无损 Shadow DOM 三档气泡（单图 112px / 多图 88px / 混排 48px）与 AI 回复 136px 无字幕贴图 |

## 快速安装

前置环境：已安装支持 MCP Apps 的 Antigravity 桌面端，以及 Node.js `20+`（CI 实测覆盖 Node 20 与 22）。

### 方式一：下载 Release 预打包压缩包（推荐，免 `npm install`）

1. 前往 [Releases](https://github.com/Vort3x-k/agy-stickers/releases) 下载最新 `agy-stickers-v*.zip` 并解压。
2. 运行对应平台的一体化安装脚本：
   - **Windows**：双击 `install.bat`
   - **macOS / Linux**：终端执行 `./install.sh`（或 `sh install.sh`）
3. 向导会先装好官方核心插件（不修改客户端任何文件），再询问是否一并启用可选的「桌面 UI 增强」。输入 `Y` 回车即可全套配齐，输入 `N` 则保持 100% 零修改纯官方版。
4. 在 Antigravity 插件管理确认启用 **AGY Stickers**，从侧边栏 `+` 菜单打开 **AGY Stickers** 即可使用（顶栏 `🌐` 按钮随时切换中英文）。

> 卸载同理：双击 `uninstall.bat`（Windows）或执行 `./uninstall.sh`（macOS / Linux）。向导会按字节无损还原可选桌面增强（若已启用），并询问是否连同删除 `~/.gemini/antigravity/plugin_data/agy-stickers/` 里的本地图库与索引（**默认一路回车彻底清空零残留**；如需保留个人图库，在最后一步输入 `N` 即可）。

### 方式二：从源码构建

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

如果只需要在脚本或 CI 中静默安装核心插件（不进入交互询问），直接运行 `node dist/cli.mjs install`；如需单独管理可选桌面增强、免改包 Sidecar 通道或执行图库体检自愈，可使用：

```bash
node dist/cli.mjs desktop install|uninstall|status                  # ASAR 补丁轨道
node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status  # 零改包 Sidecar + CDP 轨道
node dist/cli.mjs doctor [--repair]                               # 图库健康体检与带备份安全修复
```

## 导入个人梗图与三档省 Token 打标

首次安装会在空图库里按系统语言放置 1 张原创引导贴纸（中文 `快传你的图!` / 英文 `DROP MEMES!`，均为 `by Vort3x`），**在你首次导入自己的表情包后会自动索引清理并删掉对应原图文件（无需手动删除，且永不再重新生成）**；工作台右上角菜单也内置了 4 张原创 CC0 双语示例图供直接试用。

拖入图片或导入整目录后，可根据自身额度自由选择三种打标方式：

| 打标模式 | 适用人群 | 额度 / 费用实测估算 | 安全与机制说明 |
| :--- | :--- | :--- | :--- |
| **1. 内置免 Key（首选推荐 · 切 `Hydrogen Low` / 轻量档）** | 绝大多数用户首选：直接用 Antigravity 自身额度、不花一分额外 API 钱、同时兼顾复杂 GIF 准度 | **实测估算**：每 16 张梗图合成 1 张 4×4 胶片接触表，视觉输入精确仅 **`1,064` 图片 Token**（比逐张传图省 **`12×–16×`**）。**强烈建议新开空白对话 + 切到 `Hydrogen (Low)` 或轻量视觉档位**（思考 Token 比默认直省 **~77%**、速度 **3×**），整理 **100 张梗图（7 批）净增仅约 `20k–25k` Token**，大致相当于 7 次日常问答 | 零外部配置、零额外账单；注意**不要在写满代码的超长旧对话里连跑十几批**，避免历史记录滚雪球重复消耗额度 |
| **2. 外部便宜视觉 API（BYOK）** | Pro 额度紧张、图库很大（几百上千张）、想用 DeepSeek / Qwen / OpenRouter / 硅基或本地 Ollama 的用户 | 统一支持 **OpenAI 兼容（通用）** 与 **Gemini 原生** 两大协议（无需穷举厂商），同样走 **16 合 1 胶片接触表 + WebP 8 张合批**；实测 **200 张梗图**在 Flash-Lite 档仅约 **`$0.04`**、在 `Hydrogen (Low)` 档约 **`$0.24`**，本地 Ollama 为 **`$0`** | **绝不写盘、绝不私自替选 Key**：仅在内存中检测白名单标准环境变量名（如 `GEMINI_API_KEY`、`OPENAI_API_KEY`、`DEEPSEEK_API_KEY`、`OPENROUTER_API_KEY`、`DASHSCOPE_API_KEY` 等），由你在面板「密钥来源」下拉框**亲自点名选用哪一个**，或选择「手动粘贴一次性会话 Key（关闭即清，绝不读环境变量）」「本地免 Key」 |
| **3. 纯手工标注队列** | 不想花任何额度、完全零 AI 介入、喜欢自己起暗号的用户 | **0 额度 / `$0` / 0 AI 调用** | 点击横幅「纯手工标注」，抽屉自动锁定未打标队列，填完名称与触发词按 `Ctrl+Enter` 立刻保存并跳转下一张 |

导入并打标自己的梗图库：

1. **拖拽导入 + 工作台三档一键打标**：把本地 `PNG / JPG / GIF / WebP` 图片或 `.zip` 图包直接拖进侧边栏工作台，顶部横幅仅针对**新导入的未打标图**提供三选一：「免 Key 轻量打标（首次清晰指引、后续一键静默复制）」「外部 API 识图（双通用协议 + 多 Key 自选 + `GET /models` 自动筛出多模态视觉模型 + 一键让 Agent 帮跑）」或「纯手工标注」。
2. **聊天导入整目录**：直接在对话框告诉 Antigravity：
   > 帮我把 `D:\MyStickers` 导入 agy-stickers，并用轻量视觉档位批量打标
3. **可选 BYOK 命令行批处理**（同样采用 16 合 1 胶片条 + WebP 合批省 Token 引擎）：

```bash
# 扫描并四级去重入库
node dist/cli.mjs import-folder "D:\MyStickers"

# 方式 A：Gemini API（自动读取标准环境变量 GEMINI_API_KEY，指定当前可用的轻量多模态模型）
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model <your-vision-model> --lang zh

# 方式 B：任意 OpenAI 兼容接口（也可直接通过 --env-key 点名使用已有环境变量，如 DEEPSEEK_API_KEY / OPENROUTER_API_KEY）
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model <your-vision-model> --lang zh

# 方式 C：显式点名本机已有环境变量或免 Key 本地 Ollama
node dist/cli.mjs auto-tag --env-key DEEPSEEK_API_KEY --model <your-vision-model> --lang zh
node dist/cli.mjs auto-tag --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang zh
```

> **温馨提示（务必了解）**：无论是内置模型还是高价外部 API，自动识图结果都**不一定 100% 精准**——尤其是**动作复杂/非平滑突变的 GIF 动图**，以及**带个人群聊语境的微妙表情**，AI 很容易产生理解偏差。建议批量打标完成后，在工作台花 10 秒快速过一眼；发现意思不对的图，点卡片右上角「批注 (`✎`)」改名改词（`Ctrl+Enter` 保存并切下一张），或在聊天里直接告诉 Antigravity「`:某梗图:` 是某某意思」，AI 会调用 `update_sticker` 写回并在后续搜索中永久优先加权。

## MCP 工具列表

服务端向模型暴露 12 个零图片 Token 工具；另有 15 个 `ui_*` 工作台内部 RPC 工具通过 `visibility: ["app"]` 隐藏，不占用模型上下文。

<details>
<summary>展开查看全部 12 个模型可见 MCP 工具与参数说明</summary>

| 工具名 | 作用 | 主要参数 |
| :--- | :--- | :--- |
| `open_studio` | 打开侧边栏或全局表情库工作台 | 无 |
| `pick_sticker` | 按关键词单步直出候选与 `reply`（仅用于冷门检索） | `query`*, `category?`, `limit?` |
| `search_stickers` | 按关键词或分类检索最多 15 条文本元数据 | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | 按名称、`:暗号:` 或 ID 查释义、本地路径与无字幕 Markdown | `name`* |
| `update_sticker` | 改名、改分类或写入人工纠偏批注（自动加权优先） | `name`*, `new_name?`, `category?`, `keywords?` |
| `collect_sticker` | 收藏单张本地图片入库 | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | 按名称或 ID 删除单张梗图并清理孤立媒体文件 | `name`* |
| `import_folder` | 递归扫描目录、四级去重入库并排入待打标队列 | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | 生成 4×4 编号胶片条接触表 PNG（最多 16 张） | `batch_size?` (1–16), `lang?` (`en`/`zh`) |
| `apply_tag_batch` | 批量写回打标结果并删除临时接触表 | `items`*, `cleanup_sheet_path?` |
| `export_pack` | 导出 `agy-stickers/1` 便携 ZIP 图包 | `out_path?` |
| `import_pack` | 导入 `agy-stickers/1` 图包或纯图片 ZIP（流式防炸弹校验） | `path`*, `dedupe_perceptual?` |

</details>

## 架构与隐私边界

```text
agy-stickers/
├── plugin.json, hooks.json                    # 官方插件清单与静默 Hook 配置
├── rules/AGENTS.md                            # 零图片 Token 发图与批注规则
├── skills/agy-stickers/SKILL.md               # 免 Key 4×4 胶片条视觉打标流程
├── assets/                                    # 原创 Logo、引导贴纸、4 张 CC0 示例图与 MCP 模板
├── src/
│   ├── core/                                  # 存储、倒排检索、四级去重、胶片条拼图、流式 ZIP 防护、打字匹配、BYOK CLI
│   ├── hook/                                  # 零依赖毫秒级静默 Hook 入口
│   ├── mcp/server.mjs                         # 纯 Node.js Stdio MCP 服务端（不含任何客户端修改代码）
│   ├── ui/                                    # 模块化 @modelcontextprotocol/ext-apps 侧边栏工作台
│   ├── desktop/                               # 可选纯 Node.js ASAR 编解码器、IPC 源校验桥接与 Shadow DOM 浮窗内核
│   ├── sidecar/                               # 可选零改包回环 Sidecar + 纯 JS RFC 6455 CDP 挂载通道
│   └── cli.mjs                                # 一体化安装/卸载向导、doctor 体检修复与命令行工具
├── scripts/                                   # esbuild 打包脚本与 Release ZIP 生成器
└── test/                                      # Node 内置测试套件（56 项单元、检索黄金集与跨平台端到端测试）
```

- **纯本地存储与零密钥落盘**：全部原图、索引 `library.json` 与视觉指纹 `fingerprints.json` 只保存在 `~/.gemini/antigravity/plugin_data/agy-stickers/`，无遥测、无云端上传。外部 BYOK API 仅读取标准环境变量或使用关闭即清的内存会话 Key，绝不扫描用户磁盘配置文件，也绝不将任何 Key 写入硬盘或导出包。
- **双层安全隔离**：核心插件（`dist/server.mjs` 约 160 KB）不触碰客户端任何文件，也不会后台拉起常驻子进程。只有当你明确同意启用可选桌面 UI 增强时，才会按需选择「ASAR 隔离补丁（含 `mainFrame` 回环 IPC 校验与 SHA-256 块校验，卸载按字节还原）」或「零改包 Sidecar + CDP 通道（随机回环端口 + 24 字节随机 Token + 隔离执行世界 + 精确 Origin 绑定）」。

## 现状与已知限制

- **实测环境与覆盖边界**：核心插件、`doctor` 图库自愈、模块化 Studio、ASAR 主框架 IPC 校验与 `v1.2.0` 无损 Shadow DOM 三档气泡已在 **Windows 11 + Antigravity `2.41.3` + Node.js `v22`** 完成实机验证；GitHub Actions 5 路矩阵（Ubuntu / Windows 覆盖 Node 20 与 22，macOS 覆盖 Node 22）运行全部 56 项自动化测试并校验 `dist/` 零漂移。可选免改包 `Sidecar + CDP` 通道目前通过模拟 CDP 隔离世界测试验证，macOS 签名场景目前仅覆盖 `Info.plist` `ElectronAsarIntegrity` 标志检测单测，二者均待多端实机补充确认。
- **macOS 签名校验与零改包通道**：若 macOS 版 Antigravity 在 `Info.plist` 中启用了 `ElectronAsarIntegrity`，安装向导会自动检测并跳过 `app.asar` 修改以防客户端闪退，并可引导启用零改包 `Sidecar + CDP` 通道（需附带 `--remote-debugging-port=9222` 启动客户端）；不启用桌面增强时，官方核心插件的全部功能同样完整可用。
- **WebP 接触表回退**：纯 JS 图像解码器目前原生支持 `PNG / JPEG / GIF` 拼进 4×4 接触表；库里的 `WebP` 梗图可正常入库与展示，内置免 Key 打标通过 `direct_items` 回退单图读取，外部 BYOK API 模式则自动按每 8 张合批发送，不会漏标。
- **客户端大版本升级**：官方核心插件不受影响；如启用了 ASAR 轨道且 Antigravity 升级覆盖了 `app.asar`，重新运行一次 `install.bat` 或 `./install.sh` 即可恢复（或改用免改包 `Sidecar + CDP` 轨道）。

## 开发与测试

```bash
npm install
npm run build        # 构建 dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/sidecar.mjs, dist/studio.html
npm test             # 运行全部 56 项单元与跨平台端到端测试
npm run release      # 打包免依赖 Release ZIP 至 release/
```

欢迎提交 Issue 或 PR，协作约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全披露见 [SECURITY.md](./SECURITY.md)，行为准则见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)，版本变更见 [CHANGELOG.md](./CHANGELOG.md)。

## 致谢与开源协议

创意灵感来自社区开源表情包插件 [dsh-meme](https://github.com/yyh-001/dsh-meme) 与 [agy-meme](https://github.com/Aster-Sirius-gemigemi/agy-meme)，本仓库工作台架构与全部源码均为独立从零实现。

基于 [MIT License](./LICENSE) 开源。插件运行时分发包内附带的矢量图标、首次引导贴纸与 `assets/demo-pack/` 均为原创素材，不含第三方版权图片。
