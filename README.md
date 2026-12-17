



<div align="center">
  <img src="./docs/brand-logo.svg" width="84" height="84" alt="AGY Stickers Logo" />
  <h1>AGY Stickers</h1>
  <p>面向 Antigravity 的本地个人表情库与 MCP App 插件：回复走本地文件链接零图片 Token，导入表情免外部视觉 API Key。</p>
  <p>
    <strong>简体中文</strong> · <a href="./README.en.md">English</a>
  </p>
  https://github.com/user-attachments/assets/efae575d-650f-4a4f-8c04-2d2cd7e15ba5
  <p>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-18.18%2B-10B981.svg" alt="Node.js 18.18+" />
    <img src="https://img.shields.io/badge/Runtime-Pure%20JS-38BDF8.svg" alt="Pure JS" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6.svg" alt="Local Only" />
  </p>
</div>

<p align="center">
  <img src="./docs/screenshots/studio-showcase.png" alt="AGY Stickers Studio 深空黑曜与暖白手账主题实机截图" width="100%" />
</p>

## 为什么做这个插件

平时用 Antigravity 聊代码或写文档时，我习惯像微信聊天一样顺手回个自己的猫狗动图。直接把图片发进对话框会吃掉大量多模态 Token，而手动写脚本配外部视觉 API 给几百张私藏表情分类又很折腾。

AGY Stickers 用纯 Node.js 实现了整套本地流转，拆成「官方核心层」和「可选桌面 UI 增强」两部分，全部数据只留在你本机。

## 核心机制

| 模块 | 做了什么 | 实测细节 |
| :--- | :--- | :--- |
| 静默瞬发 Hook (`hooks.json`) | 会话启动时预注 18 张多情绪文本映射表，并在输入含 `:暗号:` 时提前解码 | 日常配图 0 工具调用、0 工具卡片、0 图片 Token；冷门图由 `pick_sticker` 单步补查 |
| 免 Key 视觉打标 (`prepare_tag_batch`) | 用纯 JS 把最多 16 张未打标图拼成 4×4 编号接触表 PNG，交由 Antigravity 内置视觉 1 次读完 | 静态图满格渲染；真动图自动挑 3 个峰动帧排成 `GIF 1>2>3` 胶片条，避免把旋转单图数成 3 个物体 |
| 四级像素交叉去重 (`dedup.mjs`) | `SHA-256` 秒跳 → 128 位 `dHash` 初筛 → `16×16` RGB 色度与 `4×4` 局部块峰值差 → 动图三关键帧懒校验 | 拦住重压缩或缩放后的重复图，同时保留同系列换色、同模板改字和不同动作的 GIF |
| 侧边栏工作台 (`dist/studio.html`) | 基于官方 `@modelcontextprotocol/ext-apps` 构建，支持 4 套皮肤、3 档密度与拖拽导入 | `mtime` 热缓存 + 双字倒排索引查询 `< 0.05ms`，缩略图走 `ui_media_batch` 批量加载与 LRU 缓存 |
| 可选桌面 UI 增强 (`src/desktop/`) | 独立 Shadow DOM 浮窗与客户端桥接，安装时由向导询问是否启用 | 解锁微信式打字联想表情、底栏左侧 `Alt+E` 入口、用户气泡原速 GIF、AI 回复无字幕 136px 贴图 |

<p align="center">
  <img src="./docs/screenshots/filmstrip-vision.png" alt="4x4 免外部 API Key 视觉打标接触表实机输出" width="84%" />
  <br />
  <sub>免 Key 打标生成的接触表实机输出：静态图完整保留细节，动态 GIF（如图中 <code>#2</code>）自动展开为带齿孔与 <code>GIF 1&gt;2&gt;3</code> 标识的三帧胶片条。</sub>
</p>

## 快速安装

前置环境：已安装支持 MCP Apps 的 Antigravity 桌面端，以及 Node.js `18.18+`（推荐 Node 20 或 22）。

### 方式一：下载 Release 预打包压缩包（推荐，免 `npm install`）

1. 前往 [Releases](../../releases) 下载最新 `agy-stickers-v*.zip` 并解压。
2. 运行对应平台的一体化安装脚本：
   - **Windows**：双击 `install.bat`
   - **macOS / Linux**：终端执行 `./install.sh`（或 `sh install.sh`）
3. 向导会先装好官方核心插件（不修改客户端任何文件），再询问是否一并启用可选的「桌面 UI 增强」。输入 `Y` 回车即可全套配齐，输入 `N` 则保持 100% 零修改纯官方版。
4. 在 Antigravity 插件管理确认启用 **AGY Stickers 个人表情库**，从侧边栏 `+` 菜单打开 **个人表情库** 即可使用。

> 卸载同理：双击 `uninstall.bat`（或执行 `./uninstall.sh`）。向导会检测是否装过桌面增强并一并按字节无损还原，同时安全保留你在 `~/.gemini/antigravity/plugin_data/agy-stickers/` 里的个人图库。

### 方式二：从源码构建

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

如果只需要在脚本或 CI 中静默安装核心插件（不进入交互询问），直接运行 `node dist/cli.mjs install` 即可；如需单独管理桌面增强，可使用 `node dist/cli.mjs desktop install|uninstall|status`。

## 导入个人表情与打标

首次安装会在空图库里放 1 张引导贴纸（`快传你的图!` `by Vortex`，删除后不会再自动生成），工作台菜单也带了 4 张原创 CC0 示例图供直接试用。

导入自己的图有三种方式：

1. **直接拖拽**：把本地 `PNG / JPG / GIF / WebP` 图片或导出的 `.zip` 图包拖进侧边栏工作台，点顶部提示条的「一键免 Key 打标」，Antigravity 会用自身视觉额度分批起名和归类。
2. **聊天导入整目录**：直接在对话框告诉 Antigravity：
   > 帮我把 `D:\MyStickers` 导入 agy-stickers 并用内置视觉能力批量打标
3. **可选 BYOK 命令行批处理**：如果手头有几百张图且已有 Gemini 或任意 OpenAI 兼容视觉模型 Key（如 SiliconFlow、OpenRouter、本地 Ollama），也可以跑 CLI：

```bash
# 先扫描去重入库
node dist/cli.mjs import-folder "D:\MyStickers"

# 方式 A：Gemini API（模型名可用 GEMINI_MODEL 或 --model 覆盖）
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model gemini-2.5-flash

# 方式 B：任意 OpenAI 兼容接口（含本地 Ollama）
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model your-vlm-model
```

如果某张表情自动识别的意思不够准，可以在工作台点卡片右上角「批注」抽屉直接改名改词（`Ctrl+Enter` 保存并切下一张），或者在聊天里直接说「`:某表情:` 是绷不住了的意思」，AI 会调用 `update_sticker` 写回并在后续搜索中优先加权。

## MCP 工具列表

服务端向模型暴露 12 个零图片 Token 工具；另有 11 个 `ui_*` 工作台内部 RPC 工具通过 `visibility: ["app"]` 隐藏，不占模型上下文。

| 工具名 | 作用 | 主要参数 |
| :--- | :--- | :--- |
| `open_studio` | 打开侧边栏或全局表情库工作台 | 无 |
| `pick_sticker` | 按关键词单步直出候选与 `reply`（仅用于冷门检索） | `query`*, `category?`, `limit?` |
| `search_stickers` | 按关键词或分类检索最多 15 条文本元数据 | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | 按名称、`:暗号:` 或 ID 查释义与本地路径 | `name`* |
| `update_sticker` | 改名、改分类或写入人工纠偏批注 | `name`*, `new_name?`, `category?`, `keywords?` |
| `collect_sticker` | 收藏单张本地图片入库 | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | 按名称或 ID 删除单张表情并清理孤立媒体文件 | `name`* |
| `import_folder` | 递归扫描目录、四级去重入库并排入待打标队列 | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | 生成 4×4 编号接触表 PNG（最多 16 张） | `batch_size?` (1–16) |
| `apply_tag_batch` | 批量写回打标结果并删除临时接触表 | `items`*, `cleanup_sheet_path?` |
| `export_pack` | 导出 `agy-stickers/1` 便携 ZIP 图包 | `out_path?` |
| `import_pack` | 导入 `agy-stickers/1` 图包或纯图片 ZIP | `path`*, `dedupe_perceptual?` |

## 架构边界与隐私说明

```text
agy-stickers/
├── plugin.json, hooks.json                    # 官方插件清单与静默 Hook 配置
├── rules/AGENTS.md                            # 零图片 Token 发图与批注规则
├── skills/agy-stickers/SKILL.md               # 免 Key 4×4 接触表打标流程
├── assets/                                    # 原创 Logo、首次引导贴纸、4 张 CC0 示例图与 MCP 模板
├── src/
│   ├── core/                                  # 存储、倒排检索、四级去重、胶片条拼图、流式 ZIP 解压、打字匹配、BYOK CLI
│   ├── hook/                                  # 零依赖毫秒级静默 Hook 入口
│   ├── mcp/server.mjs                         # 纯 Node.js Stdio MCP 服务端（不含任何客户端修改代码）
│   ├── ui/                                    # @modelcontextprotocol/ext-apps 侧边栏工作台
│   ├── desktop/                               # 可选纯 Node.js ASAR 编解码器、IPC 桥接与 Shadow DOM 浮窗
│   └── cli.mjs                                # 一体化安装/卸载向导与命令行工具
├── scripts/                                   # esbuild 打包脚本与 Release ZIP 生成器
└── test/                                      # Node 内置测试套件（14 项单元测试）
```

- **纯本地存储**：全部原图、索引 `library.json` 与视觉指纹 `fingerprints.json` 只保存在 `~/.gemini/antigravity/plugin_data/agy-stickers/`，无遥测、无云端上传。
- **双层安全隔离**：核心插件（`dist/server.mjs` 仅 130 KB）完全不触碰客户端文件，也不会后台拉起常驻子进程。只有当你明确在安装向导里同意启用「桌面 UI 增强」时，才会向本地 `resources/app.asar` 写入隔离块并重算 SHA-256 块校验；卸载时按字节完整移除。

## 现状与已知限制

- **实测环境**：已在 Windows 11 + Antigravity `2.41.1` + Node.js `v22` 上完成全功能实机验证；CI 在 Ubuntu、macOS、Windows 三平台跑通全部 14 项单元测试。
- **macOS 签名校验限制**：若 macOS 版 Antigravity 在 `Info.plist` 中启用了 `ElectronAsarIntegrity`，安装向导会自动检测并跳过桌面 UI 修改以防客户端闪退，此时可正常使用零侵入的官方核心插件全部功能。
- **WebP 拼图回退**：纯 JS 图像解码器目前原生支持 `PNG / JPEG / GIF` 拼进 4×4 接触表；库里的 `WebP` 表情能正常入库和展示，但在免 Key 打标阶段会通过 `direct_items` 回退为单图读取。
- **客户端大版本升级**：官方核心插件不受影响；如启用了可选桌面 UI 增强且 Antigravity 升级覆盖了 `app.asar`，重新运行一次 `install.bat` 或 `./install.sh` 即可恢复。

## 开发与测试

```bash
npm install
npm run build        # 构建 dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/studio.html
npm test             # 运行全部 14 项单元测试
npm run release      # 打包免依赖 Release ZIP 至 release/
```

欢迎提交 Issue 或 PR，协作约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全披露见 [SECURITY.md](./SECURITY.md)，版本变更见 [CHANGELOG.md](./CHANGELOG.md)。

## 开源协议

基于 [MIT License](./LICENSE) 开源。仓库内附带的矢量 Logo、首次引导贴纸与 `assets/demo-pack/` 均为原创素材，不含第三方版权图片。
