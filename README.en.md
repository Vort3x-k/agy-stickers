<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/banners/hero-dark-en.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/banners/hero-light-en.png" />
    <img alt="AGY Stickers — Drop your own memes straight into Antigravity" src="./docs/banners/hero-light-en.png" width="100%" />
  </picture>
  <p>
    <a href="./README.md">简体中文</a> · <strong>English</strong>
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
    <a href="#why-i-built-this">Why This Exists</a> ·
    <a href="#live-showcase">Showcase</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#importing--3-mode-token-saving-tagging">Import &amp; Tag</a> ·
    <a href="#mcp-tools-reference">MCP Tools</a> ·
    <a href="#status--limitations">Limitations</a>
  </p>
</div>

https://github.com/user-attachments/assets/d0a1c88c-85a3-4399-aae1-4cb4a28f0aeb

## Why I Built This

Across the social apps young people use every day (such as WeChat and Douyin/TikTok), reaction memes have long stopped being an extra gimmick and become a core part of how people express tone, humor, and emotion. Meanwhile, many heavy developers now spend more hours every day talking to AI Agents than chatting with other people.

That raised a simple question: why not bring personal meme culture naturally into daily conversations with your Agent too?

Uploading reaction memes as raw chat attachments burns multimodal tokens quickly, while wiring up scripts and paying for an external vision API key just to label hundreds of saved memes is tedious. AGY Stickers runs the entire workflow locally in pure Node.js: replies render via local file links at zero image tokens, folder imports tag batches through Antigravity's built-in vision with no extra API key, and the codebase splits cleanly into a zero-modification official core plugin plus an optional desktop UI enhancement, keeping every image and index on your own disk.

## Live Showcase

### Zero-API-Key 16-in-1 & 2×2 Filmstrip Vision Tagging

When importing a local folder, the pure-JS sheet builder packs up to 16 untagged memes into one numbered 4×4 contact sheet PNG (`1,064` image tokens total, `12×–16×` cheaper than sending files individually) so Antigravity's built-in vision reads them in a single pass. Static images keep full cells, while animated GIFs scan all frames with dwell-weighted anti-blur sampling into `2×2` `GIF 1>2>3>4` cinema quads so rotating or fast-cut animations are read accurately — alongside optional zero-disk BYOK API and pure manual modes:

<p align="center">
  <img src="https://github.com/user-attachments/assets/471c24e2-a133-4bc4-bfc1-8cd54ee9f9e0" alt="Zero-API-key 16-in-1 and 2x2 filmstrip vision tagging demo" width="92%" />
</p>

### Multi-Format Drag & Drop with Real-Time Deduplication

Drop an entire folder or mixed `PNG / JPG / GIF / WebP / ZIP` files straight into Studio. The 4-stage pixel dedup engine bounces resized or recompressed duplicates on contact while keeping color swaps, edited captions, and distinct GIF motions, and clears the starter placeholder automatically as soon as your own memes arrive:

<p align="center">
  <img src="https://github.com/user-attachments/assets/87f8cf1e-1e35-4580-8ddd-5641ca8ad93a" alt="Multi-format drag-and-drop import with real-time pixel deduplication demo" width="92%" />
</p>

### WeChat-Style Inline Suggest & 0-Image-Token Replies

With the optional Desktop UI enhancement enabled, typing keywords opens an inline reaction picker above the composer (`↓` to pick, `Enter` to append, `Shift+Enter` to replace text and send; stays quiet inside code blocks and URLs), user bubbles animate full-speed GIFs, and an `Alt+E` picker sits next to `+`. AI replies render directly from local links via the silent hook with 0 tool cards and 0 image tokens:

<p align="center">
  <img src="https://github.com/user-attachments/assets/437460fb-f3b3-442e-86d8-9ce6c217d88d" alt="WeChat-style inline sticker suggestions and zero-image-token instant replies demo" width="92%" />
</p>

### Dual-Theme Studio, Bulk Actions & Live Bilingual Switch

Built as a sidebar MCP App on `@modelcontextprotocol/ext-apps` with 4 themes (including Obsidian Dark and Warm Paper), 3 grid densities, pinned favorites, multi-select bulk cleanup, inline annotation drawer, and a zero-disk External Vision API drawer; auto-detects system locale and switches English / Chinese live from the topbar `🌐` button:

<p align="center">
  <img src="https://github.com/user-attachments/assets/d461560c-a0d9-4688-b94d-7b6e7be66675" alt="Dual-theme Studio, bulk multi-select, and live English/Chinese toggle demo" width="92%" />
</p>

## How It Works

| Module | What It Does | Implementation Details |
| :--- | :--- | :--- |
| Silent Palette Hook (`hooks.json`) | Injects an 18-sticker multi-mood text mapping with anti-repeat rotation and decodes `:token:` cues before invocation | Everyday replies use 0 tool calls, 0 tool cards, and 0 image tokens; anchors up to 4 pinned favorites while rotating fresh moods; rare lookups fall back to single-step `pick_sticker` |
| Zero-Key Vision Tagging (`prepare_tag_batch`) | Packs up to 16 untagged memes into a numbered 4×4 contact sheet PNG read in one pass by built-in vision | Static memes render full-frame; animated GIFs scan 100% of frames with dwell-weighted anti-blur sampling into a 2×2 `GIF 1>2>3>4` cinema quad (~2.5× larger frame area, 0 extra tokens) |
| 4-Stage Pixel Dedup (`dedup.mjs`) | `SHA-256` exact skip -> 128-bit `dHash` filter -> `16×16` RGB chroma & `4×4` local patch peak diff -> lazy 3-keyframe GIF check | Blocks resized or recompressed duplicates while preserving color variants, text-edited templates, and distinct GIF motions; compact `fingerprints.json` storage |
| Sidebar Studio (`dist/studio.html`) | Built on `@modelcontextprotocol/ext-apps` with auto-detected EN/ZH UI + topbar `🌐` switcher, 4 themes, 3 densities, and BYOK vision drawer | `mtime` hot cache + ASCII-boundary & soft-IDF inverted index (`< 0.05ms` avg on 1,000 stickers); thumbnails stream via batched `ui_media_batch` RPC + LRU cache |
| Optional Desktop UI (`src/desktop/` & `src/sidecar/`) | Shadow-DOM isolated overlay with dual mounting (**ASAR local patch** or **zero-patch Sidecar + CDP**), syncing live with Studio's language preference | Adds EN/ZH inline type-to-suggest, left-side `Alt+E` picker, non-destructive Shadow DOM 3-tier bubbles (`112px` / `88px` / `48px`), and caption-free `136px` AI stickers |

## Quick Start

Prerequisites: Antigravity Desktop (with MCP Apps support) and Node.js `20+` (CI-tested on Node 20 and 22).

### Option A: Pre-bundled Release ZIP (recommended, no `npm install`)

1. Download the latest `agy-stickers-v*.zip` from [Releases](https://github.com/Vort3x-k/agy-stickers/releases) and unzip it.
2. Run the unified installer for your OS:
   - **Windows**: double-click `install.bat`
   - **macOS / Linux**: run `./install.sh` (or `sh install.sh`)
3. The wizard installs the official core plugin first (zero edits to Antigravity files), then asks whether to enable the optional Desktop UI enhancement. Press `Y` to enable both, or `N` to stay on the 100% unmodified official core plugin.
4. Confirm **AGY Stickers** is enabled in Antigravity's Plugins Manager and open **AGY Stickers** from the sidebar `+` menu (toggle English / Chinese anytime via the topbar `🌐` button).

> Uninstalling works the same way: double-click `uninstall.bat` (Windows) or run `./uninstall.sh` (macOS / Linux). The wizard restores `app.asar` byte-for-byte if the optional desktop enhancement is active, then asks whether to remove `~/.gemini/antigravity/plugin_data/agy-stickers/` (**defaults to a clean wipe when pressing Enter** so no leftover files remain; enter `N` to keep your personal memes).

### Option B: Build from Source

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

For non-interactive installs in scripts or CI, run `node dist/cli.mjs install`. To manage optional desktop mounting or run library health diagnostics independently:

```bash
node dist/cli.mjs desktop install|uninstall|status                       # ASAR local patch mode
node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status  # Zero-patch Sidecar + CDP mode
node dist/cli.mjs doctor [--repair]                                      # Audit & backup-first repair
```

## Importing & 3-Mode Token-Saving Tagging

Fresh empty installs place one locale-matched original starter sticker (`DROP MEMES!` for English or `快传你的图!` for Chinese, both `by Vort3x`) which **automatically removes itself and cleans up its media file as soon as you import your first memes** (never resurrected afterward). The Studio top-right menu also includes 4 original bilingual CC0 demo stickers for testing right away.

Once memes are imported, choose whichever tagging workflow fits your quota and privacy preference:

| Tagging Mode | Best For | Quota / Cost Estimate | Privacy & Mechanics |
| :--- | :--- | :--- | :--- |
| **1. Built-in Zero-Key (Recommended · `Hydrogen Low` / Lightweight Tier)** | Default choice for most users: uses your existing Antigravity quota with `$0` extra API spend and strong GIF accuracy | **Measured usage**: Each 16-meme 4×4 contact sheet uses just **`1,064` image tokens** (**`12×–16×`** fewer than sending memes individually). **Open a fresh empty chat and switch to `Hydrogen (Low)` or a lightweight vision tier** (~77% fewer thinking tokens and ~3× faster than heavy default reasoning): **100 memes (7 sheets) ≈ 20k–25k net tokens** (~7 ordinary Q&A turns) | Zero API keys, zero extra cost; avoid running 10+ batches inside a huge ongoing coding chat so past history doesn't snowball across turns |
| **2. External Cheap Vision API (BYOK)** | Pro users conserving built-in quota, large libraries, DeepSeek / Qwen / OpenRouter / SiliconFlow, or local Ollama users | Supports two universal protocols (**OpenAI-Compatible** and **Gemini Native** — works with any provider without fixed vendor lists) using the same **16-in-1 filmstrip sheets + batched WebP (8/call)**; measured on **200 memes**: ~**`$0.04`** on Flash-Lite, ~**`$0.24`** on `Hydrogen (Low)`, or **`$0`** on local Ollama | **Zero disk persistence & explicit key choice**: detects only allowlisted standard env var names in memory (e.g., `GEMINI_API_KEY`, `OPENAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`, `DASHSCOPE_API_KEY`) and lets you **explicitly choose** which one to use in Studio's "API Key Source" dropdown — or choose **Manual Session Key** (memory-only, ignores env vars) or **Local No-Key** |
| **3. Pure Manual Queue** | Users who want zero AI involvement and full hand-crafted cues | **0 quota / `$0` / 0 AI calls** | Click **Manual Queue** on the banner to step strictly through untagged memes inside the inline drawer (`Ctrl+Enter` saves and advances) |

Three ways to import and tag your library:

1. **Drag & Drop + 3-Mode Studio Banner**: Drop local `PNG / JPG / GIF / WebP` files or `.zip` packs straight into the sidebar Studio. The banner strictly targets **newly imported untagged memes** and lets you choose **Built-in (No Key)** (clear first-time paste guide, quiet button pulse afterward), **External API** (universal 2-protocol + explicit multi-key picker + live `GET /models` multimodal vision filtering + 1-click **Ask Agent**), or **Manual Queue**.
2. **Import a local folder via chat**: Tell Antigravity directly in any conversation:
   > Import `D:\MyStickers` into agy-stickers and batch-tag them using a lightweight vision tier.
3. **Optional BYOK CLI batch tagging** (uses the same 16-in-1 filmstrip + batched WebP token-saving engine):

```bash
# Scan and import with 4-stage deduplication
node dist/cli.mjs import-folder "/path/to/stickers"

# Option A: Gemini API (reads standard GEMINI_API_KEY; pass your preferred low-cost multimodal model)
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model <your-vision-model> --lang en

# Option B: Any OpenAI-compatible VLM endpoint (or pick a specific local env var with --env-key)
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model <your-vision-model> --lang en

# Option C: Explicitly choose a specific local env key or keyless local Ollama
node dist/cli.mjs auto-tag --env-key DEEPSEEK_API_KEY --model <your-vision-model> --lang en
node dist/cli.mjs auto-tag --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang en
```

> **Honest note on accuracy**: Auto-tagging — whether built-in or via expensive external APIs — is **not 100% exact**. Fast or non-smooth animated **GIFs** and **subjective inside-joke expressions** are especially prone to misinterpretation. After a batch finishes, take 10 seconds to skim the gallery in Studio; open the inline annotation drawer on any card (`Ctrl+Enter` saves and advances), or tell Antigravity in chat what `:that-meme:` actually means so it calls `update_sticker` and permanently boosts that entry in future lookups.

## MCP Tools Reference

The server exposes 12 zero-image-token model tools plus 15 internal `ui_*` RPC tools hidden from LLM context via `visibility: ["app"]`.

<details>
<summary>Expand all 12 model-visible MCP tools and parameters</summary>

| Tool | Purpose | Key Arguments |
| :--- | :--- | :--- |
| `open_studio` | Open the sidebar or global Sticker Studio UI | None |
| `pick_sticker` | Single-step lookup returning candidates and ready-to-paste `reply` (rare lookups only) | `query`*, `category?`, `limit?` |
| `search_stickers` | Zero-image-token metadata search (up to 15 matches) | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | Look up meaning, local path, and captionless Markdown by name, `:token:`, or ID | `name`* |
| `update_sticker` | Rename, recategorize, or refine meaning (marks human-annotated with priority boost) | `name`*, `new_name?`, `category?`, `keywords?` |
| `collect_sticker` | Add a single local image file into your library | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | Delete a sticker by name or ID and clean up orphaned media files | `name`* |
| `import_folder` | Recursively scan a folder, run 4-stage dedup, and queue untagged items | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | Build a 4×4 numbered filmstrip contact sheet PNG (up to 16 items) | `batch_size?` (1–16), `lang?` (`en`/`zh`) |
| `apply_tag_batch` | Save batch tagging results and remove the temporary contact sheet | `items`*, `cleanup_sheet_path?` |
| `export_pack` | Export your library as a portable `agy-stickers/1` ZIP pack | `out_path?` |
| `import_pack` | Import an `agy-stickers/1` pack or plain image ZIP (streaming ZIP-bomb guard) | `path`*, `dedupe_perceptual?` |

</details>

## Architecture & Privacy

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
├── scripts/                                   # esbuild bundler and Release ZIP packager
└── test/                                      # Node built-in test runner suite (56 unit, retrieval benchmark & cross-platform E2E tests)
```

- **Local-only storage & zero-disk secret policy**: All images, `library.json`, and `fingerprints.json` stay strictly under `~/.gemini/antigravity/plugin_data/agy-stickers/` with no telemetry and no cloud uploads. Optional BYOK APIs strictly read standard environment variables (`GEMINI_API_KEY` / `OPENAI_API_KEY`) or use memory-only session keys in Studio — never scanning arbitrary files on disk and never persisting keys into `library.json` or exported packs.
- **Explicit two-layer boundary**: The core plugin (`dist/server.mjs`, ~160 KB) never touches client files and spawns no background daemons. Only when you explicitly opt in to the optional Desktop UI enhancement do you choose between the reversible `app.asar` patch (with `mainFrame` loopback IPC sender validation and SHA-256 block integrity hashes) or the zero-patch `Sidecar + CDP` channel (random loopback port, 24-byte per-launch token, isolated CDP execution world, exact bound `Origin` allowlist).

## Status & Limitations

- **Tested environment & scope**: The `v1.2.0` core plugin, `doctor` repair, modular Studio UI, ASAR main-frame loopback IPC validation, and non-destructive Shadow DOM 3-tier bubbles have been live-tested end-to-end on **Windows 11 + Antigravity `2.41.3` + Node.js `v22`**. GitHub Actions runs a 5-way matrix (Ubuntu & Windows on Node 20/22; macOS on Node 22) covering all 56 automated tests and `dist/` zero-drift checks. Optional `Sidecar + CDP` mounting is verified via mocked CDP isolated-world tests, and macOS `ElectronAsarIntegrity` handling is verified via `Info.plist` detection unit tests; live multi-OS verification for both is pending.
- **macOS ASAR integrity fuse & zero-patch option**: If Antigravity on macOS enables `ElectronAsarIntegrity` in `Info.plist`, the installer detects it automatically, skips `app.asar` patching so the app stays launchable, and offers the zero-patch `Sidecar + CDP` option (when Antigravity is launched with `--remote-debugging-port=9222`). The zero-modification official core plugin also works in full without desktop enhancement.
- **WebP contact-sheet fallback**: The pure-JS image decoder stitches `PNG`, `JPEG`, and `GIF` directly into 4×4 sheets. `WebP` memes import and render normally; built-in zero-key tagging reads them via `direct_items`, while external BYOK API mode batches up to 8 WebP images per call so none are skipped.
- **Major desktop upgrades**: The official core plugin survives client upgrades untouched. If an Antigravity update overwrites `app.asar` while the ASAR desktop mode is enabled, re-run `install.bat` or `./install.sh` to re-attach it (or switch to the zero-patch `Sidecar + CDP` channel).

## Development & Testing

```bash
npm install
npm run build        # Build dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/sidecar.mjs, dist/studio.html
npm test             # Run all 56 unit & cross-platform E2E tests
npm run release      # Package dependency-free Release ZIP into release/
```

Issues and PRs are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md), [SECURITY.md](./SECURITY.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and [CHANGELOG.md](./CHANGELOG.md).

## Credits & License

Inspired by community meme-plugin ideas such as [dsh-meme](https://github.com/yyh-001/dsh-meme) and [agy-meme](https://github.com/Aster-Sirius-gemigemi/agy-meme); the Studio architecture and codebase here are built independently from scratch.

Released under the [MIT License](./LICENSE). Graphics shipped in the runtime distribution (`assets/logo.svg`, starter placeholder, and `assets/demo-pack/`) are original works with no third-party copyrighted images.
