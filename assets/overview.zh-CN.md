# AGY Stickers · 个人表情库

本地优先的 **Google Antigravity 个人表情包与 GIF 斗图插件**（MIT 开源 · 纯 Node.js `20+` · 数据 100% 存本机）。AI 可通过静默 Hook 零图像 Token 自动用你的私藏梗图回复；你也可以在侧栏 Studio 管理图库，或搭配可选桌面增强在聊天框用 `Alt+E` 与语义联想直接发全速真动图。

## 包含能力

| 模块 | 说明 |
| :--- | :--- |
| **个人表情库 Studio** | 侧栏可视化管理：拖入或 `Ctrl+V` 粘贴单图 / 整文件夹 / 无后缀缓存 / ZIP 导入（四级像素去重）、新装预装 16 张中英双语打标就绪的原创手绘小冰块动态 GIF（支持图库一键清除，不影响个人表情）、外观弹窗切换聊天贴图「小 / 中 / 大」尺寸、默认「最新导入」与 5 档排序、桌面式左键拉框多选、右键原地查看打标与快捷操作、双击批注纠偏 |
| **合集大图切图** | 纯本地自动探测白底、透明底与深色微信面板等合集切线并剥离残半行；支持鼠标自由拖动任意切线与外框、单击格子跳过排除，一键切入待打标队列 |
| **AI 零 Token 静默斗图** | 静默 Hook 自动记录近期发过的图并按情绪轮换防复读，支持 4 档 AI 出镜频率、梗背景备注与分档安全策略，日常聊天 0 工具卡、0 图像 Token |
| **免 Key 视觉打标（双档）** | 16 合 1 胶片拼图极省额度打标，支持**快速模式**（单轮纯视觉直出）与**精准模式**（针对具体真人、动漫/游戏角色、虚拟主播与影视名场面优化，动图自动导出高清主帧并支持受控两轮放大核验与一次性圈子提示），另支持零落盘外部视觉 API (BYOK) 与纯手工队列 |
| **可选桌面增强** | 聊天输入框微信式语义联想、`Alt+E` 悬浮斗图窗与全速 GIF 气泡（支持零修改 Sidecar + CDP 或 SHA-256 可逆 ASAR 双轨；核心插件本身零修改） |

## 常用操作速查

- **打开图库**：在 Antigravity 侧边栏 `+` 菜单打开 **个人表情库**，或在对话里直接说「打开个人表情库」。
- **导入与切图**：直接把图片、本地文件夹或 ZIP 图包拖进 Studio，或直接按 `Ctrl+V` 粘贴剪贴板截图；点顶栏 **✂**、单选底栏或右键卡片可切分合集大图，鼠标拖动任意橙线/外框即可对齐半行半列，点击格子可跳过不要的格。
- **批量整理**：在网格区域（卡片正中、缝隙或上方空白处）**按住左键拖拽拉框多选**，点旁边空白处或按 `Esc` 取消选择，选多张后可点居中底部浮岛、`Delete` 键或右键菜单批量操作；**右键卡片**原地查看关键词与梗注释；**双击卡片**编辑批注、梗出处与 AI 出镜频率。
- **快捷发图** *(启用桌面增强后)*：输入情绪关键词自动弹出联想条（`↓` 选图、`Enter` 追加、`Shift+Enter` 替换发送），或按 `Alt+E` 打开选图窗；输入 `:暗号名:` 可精准发指定表情。

## 直接这样和 Antigravity 说

- *"打开 AGY Stickers 个人表情库"*
- *"帮我把这个本地文件夹里的表情导入并打标"*
- *"把某张表情的含义改成……，并把 AI 出镜频率调成少用或仅我手选"*
- *"帮我导出个人表情包 ZIP 备份"*

## 本地存储与实用命令

所有图片、索引与统计文件均保存在本机 `~/.gemini/antigravity/plugin_data/agy-stickers/`，默认绝不自动上传云端。需要巡检修复图库、切换桌面通道或干净卸载时，可在插件目录运行：

```bash
node dist/cli.mjs doctor --repair         # 体检并先备份再修复异常索引或孤立文件
node dist/cli.mjs doctor --recover        # 将 media/ 里漏掉的有效孤立图捞回待打标队列（含损坏索引重建）
node dist/cli.mjs desktop status          # 查看当前桌面增强状态
node dist/cli.mjs desktop sidecar-enable  # 启用零修改 Sidecar + CDP 通道
```

Windows 双击插件目录下的 `uninstall.bat`（macOS / Linux 运行 `./uninstall.sh`）即可干净卸载，默认保留你的个人图库。

在任意目录（需 Node.js `20+`，0 运行时依赖）也可直接用 `npx agy-stickers` 运行同名命令，例如：`npx agy-stickers install --interactive`、`npx agy-stickers doctor --recover`、`npx agy-stickers uninstall`。

## 相关链接

- [GitHub 仓库（源码与更新日志）](https://github.com/Vort3x-k/agy-stickers)
- [npm 官方包（`agy-stickers`）](https://www.npmjs.com/package/agy-stickers)
- [最新安装包下载（Releases）](https://github.com/Vort3x-k/agy-stickers/releases/latest)
- [中文完整文档（README.zh-CN）](https://github.com/Vort3x-k/agy-stickers/blob/main/README.zh-CN.md)
