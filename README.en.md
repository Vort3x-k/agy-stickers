<div align="center">
  <img src="./docs/brand-logo.svg" width="84" height="84" alt="AGY Stickers Logo" />
  <h1>AGY Stickers</h1>
  <p>Local-first personal sticker studio and MCP App plugin for Antigravity. Sends stickers via local file URLs at zero image tokens and tags local folders without external vision API keys.</p>
  <p>
    <a href="./README.md">简体中文</a> · <strong>English</strong>
  </p>
  <p>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F25C3B.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Node.js-18.18%2B-10B981.svg" alt="Node.js 18.18+" />
    <img src="https://img.shields.io/badge/Runtime-Pure%20JS-38BDF8.svg" alt="Pure JS" />
    <img src="https://img.shields.io/badge/Storage-Local%20Only-8B5CF6.svg" alt="Local Only" />
  </p>
</div>

<p align="center">
  <img src="./docs/screenshots/studio-showcase.png" alt="AGY Stickers Studio in Obsidian Dark and Warm Paper themes" width="100%" />
</p>

## Why I built this

When chatting inside Antigravity, uploading personal reaction GIFs as raw image attachments burns multimodal tokens quickly, while tagging hundreds of local stickers usually means setting up Python scripts and paying for an external vision API.

AGY Stickers handles the whole loop in pure Node.js. It splits into an official core plugin (zero client file modifications) and an optional desktop UI enhancement, keeping all images and indexes strictly on your local disk.

## How it works

| Component | What it does | Implementation notes |
| :--- | :--- | :--- |
| Silent Palette Hook (`hooks.json`) | Injects an 18-sticker text mapping on session start and decodes `:token:` messages before invocation | Everyday replies use 0 tool calls, 0 tool cards, and 0 image tokens; rare lookups fall back to single-step `pick_sticker` |
| Zero-Key Vision Tagging (`prepare_tag_batch`) | Packs up to 16 untagged stickers into a numbered 4×4 PNG contact sheet read by Antigravity's built-in vision | Static images keep full cells; animated GIFs expand into a 3-frame peak-motion `GIF 1>2>3` filmstrip so rotating icons are not miscounted |
| 4-Stage Pixel Dedup (`dedup.mjs`) | `SHA-256` exact skip -> 128-bit `dHash` filter -> `16×16` RGB chroma & `4×4` local patch checks -> lazy 3-keyframe GIF check | Catches resized or recompressed duplicates while preserving color variants, text-edited templates, and distinct GIF motions |
| Sidebar Studio (`dist/studio.html`) | Built on `@modelcontextprotocol/ext-apps` with 4 switchable themes, 3 densities, and drag-and-drop import | `mtime` hot cache + bigram inverted index searches in `< 0.05ms`; thumbnails load via batched `ui_media_batch` RPC + LRU cache |
| Optional Desktop UI (`src/desktop/`) | Shadow-DOM isolated overlay and IPC bridge, prompted optionally during install | Adds WeChat-style inline typing suggestions, left-side `Alt+E` picker button, live GIF user bubbles, and caption-free 136px AI stickers |

<p align="center">
  <img src="./docs/screenshots/filmstrip-vision.png" alt="4x4 cinema-filmstrip contact sheet output for zero-API-key vision tagging" width="84%" />
  <br />
  <sub>Actual contact-sheet output from <code>prepare_tag_batch</code>: static stickers render full-frame while animated GIFs (such as <code>#2</code>) expand into labeled <code>GIF 1&gt;2&gt;3</code> filmstrips.</sub>
</p>

## Quick Start

Prerequisites: Antigravity Desktop (with MCP Apps support) and Node.js `18.18+` (Node 20 or 22 recommended).

### Option A: Pre-bundled Release ZIP (no `npm install` required)

1. Download the latest `agy-stickers-v*.zip` from [Releases](../../releases) and unzip it.
2. Run the unified installer for your OS:
   - **Windows**: double-click `install.bat`
   - **macOS / Linux**: run `./install.sh` (or `sh install.sh`)
3. The wizard installs the official core plugin first (zero edits to Antigravity files), then asks whether to enable the optional Desktop UI enhancement. Press `Y` to enable both, or `N` to stay on the pure official core plugin.
4. Confirm **AGY Stickers** is enabled in Antigravity's Plugins Manager and open **个人表情库** from the sidebar `+` menu.

To uninstall, run `uninstall.bat` (Windows) or `./uninstall.sh` (macOS/Linux). If the optional desktop UI enhancement is active, the uninstaller offers to restore `app.asar` byte-for-byte while preserving your personal sticker library in `~/.gemini/antigravity/plugin_data/agy-stickers/`.

### Option B: Build from Source

```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build
node dist/cli.mjs install --interactive
```

For non-interactive installs (for example in scripts), run `node dist/cli.mjs install`. Power users can manage the optional desktop module directly via `node dist/cli.mjs desktop install|uninstall|status`.

## Importing & Tagging Stickers

Fresh empty installs seed one original starter placeholder sticker (`by Vortex`, never resurrected once deleted), and the Studio menu includes 4 procedural CC0 demo stickers for testing.

Three ways to import your own collection:

1. **Drag & Drop**: Drop `PNG / JPG / GIF / WebP` files or `.zip` packs into the sidebar Studio, then click the zero-key tagging button in the top banner.
2. **Import a local folder via chat**: Ask Antigravity directly:
   > Import `D:\MyStickers` into agy-stickers and batch-tag them using your built-in vision.
3. **Optional BYOK CLI**: If you have hundreds of images and already hold a Gemini or OpenAI-compatible VLM key (such as SiliconFlow, OpenRouter, or local Ollama):

```bash
node dist/cli.mjs import-folder "/path/to/stickers"

# Gemini API (override model with GEMINI_MODEL or --model)
GEMINI_API_KEY=your_key node dist/cli.mjs auto-tag --provider gemini --model gemini-2.5-flash

# OpenAI-compatible VLM endpoint (including Ollama)
OPENAI_API_KEY=your_key OPENAI_BASE_URL=https://api.example.com/v1 \
  node dist/cli.mjs auto-tag --provider openai --model your-vlm-model
```

To fix any inaccurate tag, open the inline annotation drawer on any card (`Ctrl+Enter` saves and advances), or tell Antigravity in chat what the sticker means so it calls `update_sticker` and boosts that entry in future searches.

## MCP Tools Reference

The server exposes 12 zero-image-token model tools plus 11 `app`-only `ui_*` RPC tools hidden from LLM context via `visibility: ["app"]`.

| Tool | Purpose | Key Arguments |
| :--- | :--- | :--- |
| `open_studio` | Open the interactive Sticker Studio UI | None |
| `pick_sticker` | Single-step lookup returning ready-to-paste `reply` for rare stickers | `query`*, `category?`, `limit?` |
| `search_stickers` | Zero-image-token metadata search (up to 15 matches) | `query?`, `category?`, `limit?`, `include_pending?` |
| `get_sticker` | Retrieve meaning, local path, and captionless Markdown for one sticker | `name`* |
| `update_sticker` | Rename, recategorize, or refine meaning (marks human-annotated) | `name`*, `new_name?`, `category?`, `keywords?` |
| `collect_sticker` | Add a single local image file into your library | `path`*, `name?`, `category?`, `keywords?` |
| `delete_sticker` | Delete a sticker by name or ID and remove orphaned media files | `name`* |
| `import_folder` | Scan a local folder with 4-stage dedup and queue untagged items | `path`*, `recursive?`, `dedupe_perceptual?`, `limit?` |
| `prepare_tag_batch` | Build a 4×4 numbered filmstrip contact sheet PNG (up to 16) | `batch_size?` (1–16) |
| `apply_tag_batch` | Save batch tagging results and delete the temp contact sheet | `items`*, `cleanup_sheet_path?` |
| `export_pack` | Export your library as a portable `agy-stickers/1` ZIP pack | `out_path?` |
| `import_pack` | Import an `agy-stickers/1` pack or plain image ZIP | `path`*, `dedupe_perceptual?` |

## Architecture & Privacy

```text
agy-stickers/
├── plugin.json, hooks.json                    # Official plugin manifest & silent Hook config
├── rules/AGENTS.md                            # Zero-image-token reply & annotation guidelines
├── skills/agy-stickers/SKILL.md               # Zero-key 4×4 filmstrip vision tagging workflow
├── assets/                                    # Original SVG logo, starter sticker, 4 CC0 demo stickers & MCP template
├── src/
│   ├── core/                                  # Store, inverted index, 4-stage dedup, filmstrip sheet, streaming ZIP guard, matcher, BYOK CLI
│   ├── hook/                                  # Zero-dependency silent hook entrypoint
│   ├── mcp/server.mjs                         # Pure Node.js Stdio MCP server (zero desktop-patching code)
│   ├── ui/                                    # @modelcontextprotocol/ext-apps Studio interface
│   ├── desktop/                               # Optional pure Node.js ASAR codec, IPC bridge & Shadow DOM overlay
│   └── cli.mjs                                # Unified install/uninstall wizard and CLI
├── scripts/                                   # esbuild bundler and Release ZIP packager
└── test/                                      # Node built-in test runner suite (14 unit tests)
```

- **Local-only data**: Images, `library.json`, and `fingerprints.json` stay strictly under `~/.gemini/antigravity/plugin_data/agy-stickers/` with no telemetry or cloud uploads.
- **Explicit boundary**: The core plugin (`dist/server.mjs`, 130 KB) never touches client files and spawns no background daemons. The optional desktop UI enhancement modifies `resources/app.asar` only when explicitly confirmed during install, recomputes Electron SHA-256 block integrity hashes, and removes its injected block cleanly on uninstall.

## Status & Limitations

- **Tested environment**: Live-tested end-to-end on Windows 11 with Antigravity `2.41.1` and Node.js `v22`. Automated CI runs all 14 unit tests on Ubuntu, macOS, and Windows.
- **macOS ASAR integrity fuse**: If Antigravity on macOS enables `ElectronAsarIntegrity` in `Info.plist`, the installer automatically detects it and skips desktop patching so the app stays launchable. The core plugin works in full without it.
- **WebP contact sheets**: The pure-JS decoder stitches `PNG`, `JPEG`, and `GIF` directly into 4×4 sheets. `WebP` stickers import and render normally, and fall back to individual `direct_items` reads during zero-key tagging.
- **Major desktop upgrades**: The core plugin survives upgrades untouched. If an Antigravity update overwrites `app.asar` while the optional desktop UI enhancement is enabled, re-run `install.bat` or `./install.sh` to re-attach it.

## Development & Testing

```bash
npm install
npm run build        # Build dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/studio.html
npm test             # Run all 14 unit tests
npm run release      # Package lean dependency-free Release ZIP into release/
```

See [CONTRIBUTING.md](./CONTRIBUTING.md), [SECURITY.md](./SECURITY.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and [CHANGELOG.md](./CHANGELOG.md).

## License

Released under the [MIT License](./LICENSE). Bundled graphics (`assets/logo.svg`, starter placeholder, and `assets/demo-pack/`) are original works with no third-party copyrighted images.
