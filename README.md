<div align="center">
  <img src="./docs/brand-logo.svg" width="92" height="92" alt="AGY Stickers Logo" />
  <h1>AGY Stickers</h1>
  <p>把个人梗图文化带进 Antigravity：0 图片 Token 瞬发、免外部视觉 API Key 批量打标、纯本地运行的 MCP App 表情库插件。</p>
  <p>
    <strong>简体中文</strong> · <a href="./README.en.md">English</a>
  </p>
  <p>
    <a href="https://github.com/Vort3x-k/agy-stickers/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vort3x-k/agy-stickers/ci.yml?branch=main&style=flat-square&label=CI" alt="CI Status" /></a>
    <a href="https://github.com/Vort3x-k/agy-stickers/releases"><img src="https://img.shields.io/github/v/release/Vort3x-k/agy-stickers?style=flat-square&color=F25C3B&label=Release" alt="Latest Release" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-18.18%2B-10B981?style=flat-square" alt="Node.js 18.18+" />
    <img src="https://img.shields.io/badge/Runtime-Pure%20JS-38BDF8?style=flat-square" alt="Pure JS" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6?style=flat-square" alt="Local Only" />
  </p>
  <p>
    <a href="#为什么做这个插件">初衷与亮点</a> ·
    <a href="#实机界面一览">界面展示</a> ·
    <a href="#快速安装">快速安装</a> ·
    <a href="#导入个人梗图与打标">导入与打标</a> ·
    <a href="#mcp-工具列表">MCP 工具</a> ·
    <a href="#现状与已知限制">现状与限制</a>
  </p>
</div>

https://github.com/user-attachments/assets/a00f961a-c809-4985-b6a9-c03c4f0c9bba

## 为什么做这个插件

在当代年轻人日常使用的社交软件里（不管是微信还是抖音），表情包和梗图早已融入生活，成为表达情绪、语气和玩梗默契的重要一环。而对如今的高频开发者来说，每天和 AI Agent 聊代码、改方案的时长，甚至比跟真人聊天还要多。

既然如此，为什么不把自己常用的梗图文化也自然带进与 Agent 的对话里？

直接把梗图当普通附件传进对话框会迅速吃掉大量多模态 Token，而自己写脚本、配外部视觉 API Key 给几百张私藏梗图打标又费钱又折腾。AGY Stickers 用纯 Node.js 把整条链路放在本机跑通：回复走本地文件链接零图片 Token，导入整目录梗图直接借用 Antigravity 内置视觉能力免 Key 打标，架构上清晰拆成「零侵入官方核心插件」和「可选桌面 UI 增强」两层，全部图片与索引都只保存在你自己的硬盘里。

## 实机界面一览

### 双主题个人梗图工作台

侧边栏基于官方 `@modelcontextprotocol/ext-apps` 构建，内置 4 套皮肤（含深空黑曜与暖白手账）、3 档网格密度、常用置顶区、批注抽屉与拖拽导入：

<p align="center">
  <img src="./docs/screenshots/studio-showcase.png" alt="AGY Stickers Studio 深空黑曜与暖白手账双主题展示" width="100%" />
</p>

### 微信同款打字联想与聊天气泡动图

启用可选「桌面 UI 增强」后，输入关键词即可像微信一样原地弹出梗图联想条（`↓` 选图、`Enter` 追加、`Shift+Enter` 直接替换文字发送），聊天气泡原速播放 GIF，同时解锁底栏左侧 `Alt+E` 快捷入口：

<p align="center">
  <img src="./docs/screenshots/inline-suggest.png" alt="微信同款打字联想浮窗与聊天气泡原速梗图展示" width="86%" />
</p>

### 免外部 API Key 的 4×4 胶片条视觉打标

导入本地文件夹后，纯 JS 拼图器会将最多 16 张未打标梗图合成一张高清晰度编号接触表 PNG，由 Antigravity 内置多模态能力一次读完并入库。静态图完整保留细节，动态 GIF（如图中 `#2`、`#4`）自动提取 3 个峰动帧排成带齿孔与 `GIF 1>2>3` 标识的电影胶片条，避免把旋转的单张动图误数成多个物体：

<p align="center">
  <img src="./docs/screenshots/filmstrip-vision.png" alt="4x4 免外部 API Key 视觉打标胶片接触表展示" width="96%" />
</p>

## 核心机制

| 模块 | 做了什么 | 实测细节 |
| :--- | :--- | :--- |
| 静默瞬发 Hook (`hooks.json`) | 会话启动时预注 18 张多情绪文本映射表，并在输入含 `:暗号:` 时提前解码 | 日常配图 0 工具调用、0 工具卡片、0 图片 Token；冷门图由 `pick_sticker` 单步补查 |
| 免 Key 视觉打标 (`prepare_tag_batch`) | 用纯 JS 把最多 16 张未打标梗图拼成 4×4 编号接触表 PNG，交由内置视觉 1 次读完 | 静态图满格渲染；真动图自动挑 3 个峰动帧排成 `GIF 1>2>3` 胶片条，准确识别动作 |
| 四级像素交叉去重 (`dedup.mjs`) | `SHA-256` 秒跳 → 128 位 `dHash` 初筛 → `16×16` RGB 色度与 `4×4` 局部块峰值差 → 动图三关键帧懒校验 | 拦住重压缩或缩放后的重复图，同时保留同系列换色、同模板改字和不同动作的 GIF |
| 侧边栏工作台 (`dist/studio.html`) | 基于 `@modelcontextprotocol/ext-apps` 构建，支持 4 套皮肤、3 档密度、批注抽屉与拖拽导入 | `mtime` 热缓存 + 双字倒排索引查询 `< 0.05ms`，缩略图走 `ui_media_batch` 批量加载与 LRU 缓存 |
| 可选桌面 UI 增强 (`src/desktop/`) | 独立 Shadow DOM 浮窗与客户端桥接，安装时由交互向导明确询问是否启用 | 解锁微信同款打字联想、底栏左侧 `Alt+E` 入口、用户气泡原速 GIF、AI 回复无字幕 136px 贴图 |

## 快速安装

前置环境：已安装支持 MCP Apps 的 Antigravity 桌面端，以及 Node.js `18.18+`（推荐 Node 20 或 22）。

### 方式一：下载 Release 预打包压缩包（推荐，免 `npm install`）

1. 前往 [Releases](https://github.com/Vort3x-k/agy-stickers/releases) 下载最新 `agy-stickers-v*.zip` 并解压。
2. 运行对应平台的一体化安装脚本：
   - **Windows**：双击 `install.bat`
   - **macOS / Linux**：终端执行 `./install.sh`（或 `sh install.sh`）
3. 向导会先装好官方核心插件（不修改客户端任何文件），再询问是否一并启用可选的「桌面 UI 增强」。输入 `Y` 回车即可全套配齐，输入 `N` 则保持 100% 零修改纯官方版。
4. 在 Antigravity 插件管理确认启用 **AGY Stickers 个人表情库**，从侧边栏 `+` 菜单打开 **个人表情库** 即可使用。

> 卸载同理：双击 `uninstall.bat`（Windows）或执行 `./uninstall.sh`（macOS / Linux）。向导会按字节无损还原可选桌面增强（若已启用），并询问是否连同删除 `~/.gemini/antigravity/plugin_data/agy-stickers/` 里的本地图库与索引（**默认一路回车彻底清空零残留**；如需保留个人图库，在最后一步输入 `N` 即可）。

### 方式二：从源码构建

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

如果只需要在脚本或 CI 中静默安装核心插件（不进入交互询问），直接运行 `node dist/cli.mjs install`；如需单独管理可选桌面增强，可使用 `node dist/cli.mjs desktop install|uninstall|status`。

## 导入个人梗图与打标

首次安装会在空图库里放置 1 张原创引导贴纸（`快传你的图!`，`by Vort3x`，删除后不会再次自动生成），工作台右上角菜单也内置了 4 张原创 CC0 示例图供直接试用。

导入自己的梗图库有三种方式：

1. **拖拽导入**：把本地 `PNG / JPG / GIF / WebP` 图片或导出的 `.zip` 图包直接拖进侧边栏工作台，点顶部提示条的「一键免 Key 打标」，Antigravity 会用自身视觉额度分批起名与分类。
2. **聊天导入整目录**：直接在对话框告诉 Antigravity：
   > 帮我把 `D:\MyStickers` 导入 agy-stickers 并用内置视觉能力批量打标
3. **可选 BYOK 命令行批处理**：如果手头有几百张图且已有 Gemini 或任意 OpenAI 兼容视觉模型 Key（如 SiliconFlow、OpenRouter、本地 Ollama），也可以跑 CLI：

```bash
# 扫描并四级去重入库
node dist/cli.mjs import-folder "D:\MyStickers"

# 方式 A：Gemini API（替换为当前可用的轻量多模态模型，或通过 GEMINI_MODEL 指定）
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model <your-gemini-model>

# 方式 B：任意 OpenAI 兼容接口（含本地 Ollama）
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model your-vlm-model
```

如果某张梗图自动识别的意思不够准，可以在工作台点卡片右上角「批注」抽屉直接改名改词（`Ctrl+Enter` 保存并切下一张），或者在聊天里直接告诉 Antigravity「`:某梗图:` 是绷不住了的意思」，AI 会调用 `update_sticker` 写回并在后续搜索中优先加权。

## MCP 工具列表

服务端向模型暴露 12 个零图片 Token 工具；另有 11 个 `ui_*` 工作台内部 RPC 工具通过 `visibility: ["app"]` 隐藏，不占用模型上下文。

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
| `prepare_tag_batch` | 生成 4×4 编号胶片条接触表 PNG（最多 16 张） | `batch_size?` (1–16) |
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
│   ├── ui/                                    # @modelcontextprotocol/ext-apps 侧边栏工作台
│   ├── desktop/                               # 可选纯 Node.js ASAR 编解码器、IPC 桥接与 Shadow DOM 浮窗
│   └── cli.mjs                                # 一体化安装/卸载向导与命令行工具
├── scripts/                                   # esbuild 打包脚本与 Release ZIP 生成器
└── test/                                      # Node 内置测试套件（14 项单元测试）
```

- **纯本地存储**：全部原图、索引 `library.json` 与视觉指纹 `fingerprints.json` 只保存在 `~/.gemini/antigravity/plugin_data/agy-stickers/`，无遥测、无云端上传。
- **双层安全隔离**：核心插件（`dist/server.mjs` 约 130 KB）不触碰客户端任何文件，也不会后台拉起常驻子进程。只有当你在安装向导里明确同意启用「桌面 UI 增强」时，才会向本地 `resources/app.asar` 写入隔离块并重算 SHA-256 块校验；卸载时按字节完整移除。

## 现状与已知限制

- **实测环境**：已在 Windows 11 + Antigravity `2.41.1` + Node.js `v22` 上完成全功能实机验证；GitHub Actions CI 在 Ubuntu、macOS、Windows 三平台（Node 20 与 22）运行全部 14 项单元测试。
- **macOS 签名校验限制**：若 macOS 版 Antigravity 在 `Info.plist` 中启用了 `ElectronAsarIntegrity`，安装向导会自动检测并跳过桌面 UI 修改以防客户端闪退，此时可正常使用零侵入的官方核心插件全部功能。
- **WebP 接触表回退**：纯 JS 图像解码器目前原生支持 `PNG / JPEG / GIF` 拼进 4×4 接触表；库里的 `WebP` 梗图可正常入库与展示，但在免 Key 打标阶段会通过 `direct_items` 回退为单图读取。
- **客户端大版本升级**：官方核心插件不受影响；如启用了可选桌面 UI 增强且 Antigravity 升级覆盖了 `app.asar`，重新运行一次 `install.bat` 或 `./install.sh` 即可恢复。

## 开发与测试

```bash
npm install
npm run build        # 构建 dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/studio.html
npm test             # 运行全部 14 项单元测试
npm run release      # 打包免依赖 Release ZIP 至 release/
```

欢迎提交 Issue 或 PR，协作约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全披露见 [SECURITY.md](./SECURITY.md)，行为准则见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)，版本变更见 [CHANGELOG.md](./CHANGELOG.md)。

## 开源协议

基于 [MIT License](./LICENSE) 开源。插件运行时分发包内附带的矢量图标、首次引导贴纸与 `assets/demo-pack/` 均为原创素材，不含第三方版权图片。
