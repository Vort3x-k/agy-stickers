<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/banners/hero-dark-en.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/banners/hero-light-en.png" />
    <img alt="AGY Stickers — Drop your own reaction memes and GIFs straight into Google Antigravity" src="./docs/banners/hero-light-en.png" width="100%" />
  </picture>
  <p>
    <strong>English</strong> · <a href="./README.zh-CN.md"><strong>简体中文（中文文档）</strong></a>
  </p>
  <p>
    <a href="https://github.com/Vort3x-k/agy-stickers/releases/latest"><img src="https://img.shields.io/github/v/release/Vort3x-k/agy-stickers?style=flat-square&color=F25C3B&label=Download%20Latest" alt="Download Latest Release" /></a>
    <a href="https://github.com/Vort3x-k/agy-stickers/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vort3x-k/agy-stickers/ci.yml?branch=main&style=flat-square&label=5-way%20CI" alt="5-way Cross-Platform CI Status" /></a>
    <img src="https://img.shields.io/badge/Tests-127%20suite-10B981?style=flat-square" alt="127 Automated Tests" />
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-20%2B-38BDF8?style=flat-square" alt="Node.js 20+" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6?style=flat-square" alt="Local Only" />
  </p>
  <p>
    <a href="#agy-stickers">Overview</a> ·
    <a href="#30-second-quick-start"><strong>30-Second Install</strong></a> ·
    <a href="#see-it-in-action">Showcase</a> ·
    <a href="#import--tag-your-own-memes">Import &amp; Tag</a> ·
    <a href="#privacy-tested-scope--limitations">Privacy &amp; Limits</a> ·
    <a href="#under-the-hood--development">Technical Details</a>
  </p>
</div>

# AGY Stickers

**AGY Stickers** brings **bidirectional meme & GIF chat** to **Google Antigravity** using your own local collection (MIT, pure Node.js `20+`, 100% local). **AI replies with your personal memes automatically** via a silent hook at **0 image tokens and 0 tool cards** (with dynamic anti-repeat cooldowns, 4 AI frequency levels, and optional `lore` context cues), while **you fire back full-speed animated GIFs** through an optional `Alt+E` popup picker or revived EN/ZH semantic type-to-suggest.

Drop in images, folders, ZIP packs, or multi-sticker **sheets/panels** (pure-Node auto-detection with draggable cut lines & click-to-skip cells) for **4-stage pixel dedup**, **Fast / Precision 16-in-1 no-key vision tagging** (`~66.5` image / `~118.5` input tokens per sticker in Fast mode; plus BYOK, local Ollama, manual queue, and 4 built-in CC0 demos), desktop-style **marquee multi-select**, **right-click detail cards**, and **Newest** sorting. Ships with a **zero-modification official core plugin** decoupled from optional desktop bubbles (**zero-patch Sidecar + CDP** or **SHA-256 reversible ASAR**), `doctor --repair`, **127 automated tests across 5-way Win/Mac/Linux CI**, and live EN/ZH switching.

## 30-Second Quick Start

Prerequisites: Antigravity Desktop (with MCP Apps support) and Node.js `20+`.

### Option 1: Download ZIP & Double-Click (Recommended, No `npm install`)

1. Download the latest pre-bundled archive directly: **[Download Latest Release (`agy-stickers-v*.zip` / `agy-stickers.tar.gz`)](https://github.com/Vort3x-k/agy-stickers/releases/latest)**
2. Unzip it and run the installer for your OS:
   - **Windows**: double-click `install.bat`
   - **macOS / Linux**: run `./install.sh` (or `sh install.sh`)
3. The wizard installs the **100% zero-modification official core plugin** first, then asks whether to enable the optional inline composer UI (`Alt+E` popup sticker picker + semantic type-to-suggest autocomplete + full-speed animated GIF user bubbles). Enter `Y` for both, or `N` to stay strictly unmodified.
4. Enable **AGY Stickers** in Antigravity's Plugins Manager, open **AGY Stickers** from the sidebar `+` menu, and drag your own meme folder straight in (toggle English / Chinese anytime from the topbar `🌐` button).

### Option 2: Let Antigravity Install It for You

Paste this prompt straight into Antigravity so your agent downloads and installs the plugin for you:

```text
Please install the open-source personal meme & sticker plugin Vort3x-k/agy-stickers from GitHub (download the latest Release ZIP from https://github.com/Vort3x-k/agy-stickers/releases/latest or build from source, and run its installer for Antigravity), then tell me how to open Sticker Studio and import my local meme folder.
```

<details>
<summary>Expand: Build from Source / Clean Uninstall / Advanced CLI (doctor &amp; zero-patch Sidecar)</summary>

**Build from source:**

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

**Clean uninstall:**

Double-click `uninstall.bat` (Windows) or run `./uninstall.sh` (macOS / Linux). The wizard restores `app.asar` byte-for-byte if the optional desktop patch is active, then asks whether to delete `~/.gemini/antigravity/plugin_data/agy-stickers/` (defaults to keeping your local memes on Enter; enter `Y` or pass `--purge` for a full wipe).

**Useful CLI commands (headless install, desktop channels, library repair):**

```bash
node dist/cli.mjs install                                                # Silent core-only install
node dist/cli.mjs desktop install|uninstall|status                       # ASAR local patch channel
node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status  # Zero-patch Sidecar + CDP channel
node dist/cli.mjs doctor [--repair]                                      # Audit & backup-first repair
```

</details>

## See It in Action

### WeChat-Style Inline Suggest & 0-Image-Token Instant Replies

With the optional Desktop UI enhancement enabled, typing keywords opens an inline reaction picker above the composer (`↓` to pick, `Enter` to append, `Shift+Enter` to replace text and send; stays quiet inside code blocks and URLs), user bubbles animate full-speed GIFs, and an `Alt+E` picker sits next to `+`. AI replies render directly from local links via the silent hook with 0 tool cards and 0 image tokens:

<p align="center">
  <img src="https://github.com/user-attachments/assets/437460fb-f3b3-442e-86d8-9ce6c217d88d" alt="WeChat-style inline sticker suggestions and zero-image-token instant replies demo" width="92%" />
</p>

### Key Innovation: Zero-Key 16-in-1 & 2×2 Filmstrip Vision Tagging (16× Fewer Image Tokens)

Drop in an unnamed folder of memes and the pure-JS contact-sheet builder packs up to 16 images onto one numbered 4×4 PNG (`1,064` image tokens total, or `~66.5` image / `~118.5` input tokens per sticker; see [234-meme vision benchmark](./docs/vision-benchmark.md)) for Antigravity's built-in vision to tag in one pass. Animated GIFs sample 4 sharp dwell-weighted keyframes into a `2×2` cinema quad (`GIF 1>2>3>4`) so fast motion isn't misread, with no external API keys required:

<p align="center">
  <img src="https://github.com/user-attachments/assets/471c24e2-a133-4bc4-bfc1-8cd54ee9f9e0" alt="Zero-API-key 16-in-1 and 2x2 filmstrip vision tagging demo" width="92%" />
</p>

### Whole-Folder Drag & Drop with Real-Time Deduplication

Drop an entire directory or mixed `PNG / JPG / GIF / WebP / ZIP` packs straight into Studio. The 4-stage pixel dedup engine catches resized or recompressed duplicates on contact while preserving color swaps, edited captions, and distinct GIF motions, and auto-clears the starter placeholder as soon as your own memes arrive:

<p align="center">
  <img src="https://github.com/user-attachments/assets/87f8cf1e-1e35-4580-8ddd-5641ca8ad93a" alt="Multi-format drag-and-drop import with real-time pixel deduplication demo" width="92%" />
</p>

### Dual-Theme Studio, Sheet Splitter, Marquee Select & Live Bilingual Switch

Built as a sidebar MCP App on `@modelcontextprotocol/ext-apps` with 4 themes (including Obsidian Dark and Warm Paper), 3 grid densities, pinned favorites, **pure-Node sticker-sheet splitting** (light, transparent, and dark-mode panels with draggable cut lines & click-to-skip cells), **default Newest sort** (5 sort modes), **marquee box selection** & centered bulk dock (`Delete` key supported), **right-click tag detail cards**, fused mood spectrum meters inside category chips, inline annotation drawer (with `lore` & 4 AI frequency policies), and a zero-disk External Vision API drawer; auto-detects system locale and switches English / Chinese live via the topbar `🌐` button:

<p align="center">
  <img src="https://github.com/user-attachments/assets/d461560c-a0d9-4688-b94d-7b6e7be66675" alt="Dual-theme Studio, bulk multi-select, and live English/Chinese toggle demo" width="92%" />
</p>

<details>
<summary>Expand: Full End-to-End Video Walkthrough (Click to Play)</summary>

https://github.com/user-attachments/assets/d0a1c88c-85a3-4399-aae1-4cb4a28f0aeb

</details>

## Import & Tag Your Own Memes

Fresh installs seed one starter placeholder (`DROP MEMES!` / `快传你的图!`) that automatically cleans itself up on your first real import; Studio's top-right menu also includes 4 original CC0 demo stickers for quick testing.

**Default recommended workflow (zero extra cost, works for most users):**

1. **Drop your folder in**: Drag your local meme folder straight into the sidebar Studio (or tell Antigravity in chat: `Import D:\MyStickers into agy-stickers and batch-tag them using a lightweight vision tier`).
2. **Click "Built-in (No Key)"**: On Studio's banner, choose **Fast** (1-shot pure vision for pets/daily reactions) or **Precision** (auto-exports full-resolution HD Hero PNG frames for animated GIFs with an optional one-time circle hint for niche faces/fandoms), and start a **fresh empty chat on a lightweight `Low` vision tier** (~77% fewer thinking tokens and ~3× faster than heavy reasoning). Measured usage for **100 memes (7 contact sheets) is ~20k–25k net tokens** (~7 ordinary Q&A turns) at `$0` extra API cost.
3. **10-second touch-up**: Auto-tagging is not 100% exact on fast-cut GIFs or subjective inside jokes. Skim Studio after a batch, edit any card via `✎` (`Ctrl+Enter` saves and advances), or tell Antigravity in chat what `:that-meme:` means so it calls `update_sticker` and boosts that entry permanently.

<details>
<summary>Expand: Advanced Tagging Modes (External Cheap Vision API / Local Ollama / Pure Manual Queue / CLI)</summary>

For very large libraries, conserving built-in quota, or zero-AI setups, switch to either alternative mode from Studio's banner:

| Tagging Mode | Best For | Measured Cost / Quota | Privacy & Mechanics |
| :--- | :--- | :--- | :--- |
| **External Cheap Vision API (BYOK)** | Large libraries, DeepSeek / Qwen / OpenRouter / SiliconFlow / Gemini API, or local Ollama | Uses the same 16-in-1 filmstrip + batched WebP (8/call); measured on 200 memes: ~$0.04 on Flash-Lite, `$0` on local Ollama | Supports **OpenAI-Compatible** and **Gemini Native** protocols with live `GET /models` multimodal filtering; memory-only session keys never touch disk, and local env vars require explicit selection |
| **Pure Manual Queue** | Zero-AI setups and hand-crafted cues | `0` quota / `$0` / `0` AI calls | Click **Manual Queue** to step strictly through untagged items (`Ctrl+Enter` saves and advances) |

**Optional CLI folder import & BYOK batch tagging:**

```bash
# Scan and import with 4-stage deduplication
node dist/cli.mjs import-folder "/path/to/stickers"

# Option A: Gemini API (reads standard GEMINI_API_KEY)
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model <your-vision-model> --lang en

# Option B: Any OpenAI-compatible VLM endpoint
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model <your-vision-model> --lang en

# Option C: Explicitly choose a local env key or keyless local Ollama
node dist/cli.mjs auto-tag --env-key DEEPSEEK_API_KEY --model <your-vision-model> --lang en
node dist/cli.mjs auto-tag --provider openai --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang en
```

</details>

## Privacy, Tested Scope & Limitations

- **Local storage & zero-disk secret policy**: All images, `library.json`, and `fingerprints.json` stay under `~/.gemini/antigravity/plugin_data/agy-stickers/` with no telemetry (images only go to the vision model you choose when you run AI tagging, or stay fully local with Ollama / manual mode). Optional BYOK APIs strictly read allowlisted environment variables or use memory-only session keys — never scanning arbitrary disk files and never persisting keys into `library.json` or exported packs.
- **Explicit two-layer boundary**: The core plugin (`dist/server.mjs`, ~160 KB) never touches client files and spawns zero background daemons. Only when you explicitly opt in to the optional Desktop UI enhancement do you choose between the reversible `app.asar` patch (with `mainFrame` loopback IPC validation and SHA-256 block hashes) or the zero-patch `Sidecar + CDP` channel (random loopback port, 24-byte per-launch token, isolated CDP execution world, exact bound `Origin` allowlist).
- **Tested environment & scope**: The core plugin, `doctor` repair, modular Studio UI, sticker-sheet splitter, marquee selection, ASAR main-frame loopback IPC validation, and non-destructive Shadow DOM 3-tier bubbles have been live-tested on **Windows 11 + Antigravity + Node.js `v22`** (including isolated clean-room archive cold-start E2E covering install -> import/split/tag/search -> `doctor` -> export/import -> uninstall). GitHub Actions runs a 5-way matrix (Ubuntu & Windows on Node 20/22; macOS on Node 22) covering the 127-test suite (`126` passed, `1` POSIX-specific symlink/permission skip on Windows) and `dist/` zero-drift checks. Optional `Sidecar + CDP` mounting is verified via mocked CDP isolated-world tests, and macOS `ElectronAsarIntegrity` handling is verified via `Info.plist` detection unit tests; live multi-OS verification for both is pending.
- **macOS ASAR integrity fuse & client upgrades**: If macOS Antigravity enables `ElectronAsarIntegrity` in `Info.plist`, the installer skips `app.asar` patching so the app stays launchable, and offers the zero-patch `Sidecar + CDP` channel (launched with `--remote-debugging-port=9222`) or pure core mode. If an Antigravity update overwrites `app.asar` while ASAR desktop mode is enabled, re-run `install.bat` or `./install.sh` to re-attach it.
- **WebP contact-sheet fallback**: The pure-JS image decoder stitches `PNG`, `JPEG`, and `GIF` directly into 4×4 sheets. `WebP` memes import and render normally; built-in zero-key tagging reads them via `direct_items`, while external BYOK mode batches up to 8 WebP images per call so none are skipped.

## Under the Hood & Development

<details>
<summary>Expand: Core Architecture (Silent Hook / Filmstrip Sampling / 4-Stage Pixel Dedup / Inverted Index / Dual-Track Desktop)</summary>

| Module | What It Does | Implementation Details |
| :--- | :--- | :--- |
| Silent Palette Hook (`hooks.json`) | Injects an 18-sticker multi-mood text mapping with dynamic weighting, dual-scale cooldowns, and `lore` / caution cues | Everyday replies use 0 tool calls, 0 tool cards, and 0 image tokens; tracks real sends incrementally via `transcript_full.jsonl` into `usage-state.json`, rotates with Gumbel-Top-k stratification, isolates subagents, and falls back to `pick_sticker` only for rare lookups |
| Fast / Precision Vision Tagging (`prepare_tag_batch`) | Packs up to 16 untagged memes into a numbered 4×4 contact sheet PNG (`mode="fast"` or `mode="precision"`) | Static memes render full-frame; GIFs sample dwell-weighted anti-blur keyframes; Precision mode exports HD Hero PNGs (`zoom_path`) with a capped 2-round verification budget and strips format filler words (`gif`/`animated`) |
| 4-Stage Pixel Dedup & Sheet Splitter (`dedup.mjs`, `splitter.mjs`) | `SHA-256` -> 128-bit `dHash` -> RGB chroma & local patch diff -> GIF keyframe check; pure-Node `8×8` sheet detector | Self-heals missing/0-byte media entries on hash match, trims clipped edge half-rows on light/transparent/dark panels, and skips ordinary single memes and comics |
| Sidebar Studio (`dist/studio.html`) | Built on `@modelcontextprotocol/ext-apps` with modular ES sources bundled into a single HTML asset | Marquee box select, right-click detail card, default Newest sort, fused mood spectrum chips, `ui_media_batch` LRU cache, and `prefs.customAliases` EN/ZH inline semantic recall |
| Optional Desktop UI (`src/desktop/` & `src/sidecar/`) | Shadow-DOM isolated overlay with dual mounting (**ASAR local patch** or **zero-patch Sidecar + CDP**) | Adds EN/ZH inline type-to-suggest (with negation/comfort guards & colon-safe timestamp parsing), `Alt+E` picker, non-destructive Shadow DOM 3-tier bubbles (`112px` / `88px` / `48px`, skipping code spans & `~~~` fences), and caption-free `136px` AI stickers |

</details>

<details>
<summary>Expand: All 12 Model-Visible MCP Tools &amp; Parameters (+ 18 Internal ui_* RPC Tools)</summary>

| Tool | Purpose | Key Arguments |
| :--- | :--- | :--- |
| `open_studio` | Open the sidebar or global Sticker Studio UI | None |
| `pick_sticker` | Single-step lookup returning candidates and ready-to-paste `reply` (rare lookups only) | `query`*, `category?`, `limit?` |
| `search_stickers` | Zero-image-token metadata search (up to 15 matches) | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | Look up meaning, local path, and captionless Markdown by name, `:token:`, or ID | `name`* |
| `update_sticker` | Rename, recategorize, refine meaning/`lore`, or adjust AI frequency policy (human-annotated boost) | `name`*, `new_name?`, `category?`, `keywords?`, `lore?`, `ai_policy?` |
| `collect_sticker` | Add a single local image file into your library | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | Delete a sticker by name or ID and clean up orphaned media files | `name`* |
| `import_folder` | Recursively scan a folder, run 4-stage dedup, and queue untagged items | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | Build a 4×4 numbered filmstrip contact sheet PNG (up to 16 items) in Fast or Precision mode | `batch_size?` (1–16), `lang?` (`en`/`zh`), `mode?` (`fast`/`precision`), `context_hint?` |
| `apply_tag_batch` | Save batch tagging results and remove the temporary contact sheet | `items`*, `cleanup_sheet_path?` |
| `export_pack` | Export your library as a portable `agy-stickers/1` ZIP pack | `out_path?` |
| `import_pack` | Import an `agy-stickers/1` pack or plain image ZIP (streaming ZIP-bomb guard) | `path`*, `dedupe_perceptual?` |

</details>

<details>
<summary>Expand: Repository Layout &amp; Local Development / Testing Commands</summary>

```text
agy-stickers/
├── plugin.json, hooks.json                    # Official plugin manifest & silent Hook config
├── rules/AGENTS.md                            # Zero-image-token reply & annotation guidelines
├── skills/agy-stickers/SKILL.md               # Zero-key 4×4 filmstrip vision tagging workflow
├── assets/                                    # Original SVG icon, starter sticker, 4 CC0 demos & MCP template
├── src/
│   ├── core/                                  # Store, inverted index, 4-stage dedup, filmstrip sheet, streaming ZIP guard, matcher, BYOK CLI
│   ├── hook/                                  # Zero-dependency silent hook entrypoint
│   ├── mcp/server.mjs                         # Pure Node.js Stdio MCP server (zero desktop-patching code)
│   ├── ui/                                    # Modular @modelcontextprotocol/ext-apps sidebar Studio
│   ├── desktop/                               # Optional pure Node.js ASAR codec, sender-verified IPC bridge & Shadow DOM overlay
│   ├── sidecar/                               # Optional zero-patch loopback Sidecar + pure-JS RFC 6455 CDP channel
│   └── cli.mjs                                # Unified install/uninstall wizard, doctor diagnostics & CLI
├── scripts/                                   # esbuild bundler and Release .zip / .tar.gz packager
└── test/                                      # Node built-in test runner suite (127 unit, retrieval, splitter & cross-platform E2E tests)
```

```bash
npm install
npm run build        # Build dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/sidecar.mjs, dist/studio.html
npm test             # Run all 127 unit & cross-platform E2E tests
npm run release      # Package dependency-free Release .zip, .tar.gz & SHA256SUMS.txt into release/
```

</details>

Issues and PRs are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md), [SECURITY.md](./SECURITY.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and [CHANGELOG.md](./CHANGELOG.md).

## Credits & License

Inspired by community meme-plugin ideas such as [dsh-meme](https://github.com/yyh-001/dsh-meme) and [agy-meme](https://github.com/Aster-Sirius-gemigemi/agy-meme); the Studio architecture and codebase here are built independently from scratch.

Released under the [MIT License](./LICENSE). Graphics shipped in the runtime distribution (`assets/logo.svg`, starter placeholder, and `assets/demo-pack/`) are original works with no third-party copyrighted images.
