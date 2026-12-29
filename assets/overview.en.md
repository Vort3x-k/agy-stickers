# AGY Stickers

Local-first **bidirectional meme & GIF chat plugin** for **Google Antigravity** (MIT · pure Node.js `20+` · 100% local storage). AI replies automatically with your personal memes via a silent hook at **0 image tokens and 0 tool cards**, while you manage your library in Sticker Studio and fire back full-speed animated GIFs via `Alt+E` or semantic type-to-suggest.

## What's Included

| Component | Highlights |
| :--- | :--- |
| **Sticker Studio (Sidebar)** | Drag & drop or `Ctrl+V` paste images, entire folders, extensionless caches, or ZIP packs (4-stage pixel dedup), 16 pre-installed bilingual animated CC0 ice-cube GIFs with 1-click removal (leaves personal memes untouched), Small / Medium / Large chat sticker sizing, default **Newest** sort (+ 4 other sorts), desktop-style marquee box selection, right-click detail card, and double-click inline editing |
| **Sticker Sheet Splitter** | Pure-Node auto-detection for light, transparent, and dark-mode sticker panels (with clipped half-row trimming), freely draggable cut lines & crop borders, and click-to-skip individual cells |
| **0-Token AI Meme Replies** | Silent hook tracks recent sends and rotates across moods to avoid repeats, with 4 AI frequency policies, optional context notes, and balanced safety tiers — zero extra tool cards or image tokens |
| **Dual-Mode Vision Tagging** | 16-in-1 filmstrip contact sheets for low-quota no-key tagging in **Fast** (1-shot pure vision) or **Precision** mode (optimized for specific people, anime/game characters, VTubers, and film/esports scenes with full-res GIF keyframes, controlled 2-round verification, and an optional one-time topic hint), plus zero-disk BYOK external Vision API and manual queue |
| **Optional Desktop Overlay** | WeChat-style EN/ZH semantic type-to-suggest, `Alt+E` popup picker, and full-speed GIF user bubbles via zero-patch Sidecar + CDP or SHA-256 reversible ASAR (core plugin itself stays 100% unmodified) |

## Quick Reference

- **Open Studio**: Launch **AGY Stickers** from the Antigravity sidebar `+` menu, or ask *"Open the AGY Stickers studio"*.
- **Import & Split Sheets**: Drag files, folders, or ZIP packs straight into Studio, or press `Ctrl+V` to paste screenshots and clipboard images. Click the topbar **✂** button, single-select bulk bar, or right-click a card to slice sticker sheets — drag any orange line/border freely to align uneven rows, or click cells to skip them.
- **Organize Fast**: Press and drag inside the gallery (even right over cards or from the top blank area) to **box-select multiple stickers**; click any empty gap or press `Esc` to clear selection; use the centered bulk dock, `Delete` key, or multi-select right-click menu to batch-delete; **right-click** for full tags & quick actions; **double-click** to edit keywords, lore, and AI reply policy.
- **Fast Send** *(with Desktop Overlay)*: Type mood words to trigger inline suggestions (`↓` pick, `Enter` append, `Shift+Enter` replace & send), press `Alt+E` for the full picker, or type `:cue_name:` for an exact match.

## Example Prompts

- *"Open the AGY Stickers studio"*
- *"Import my local meme folder into agy-stickers and batch-tag it"*
- *"Update the meaning of this meme and set its AI frequency to dampen or manual only"*
- *"Export my personal sticker library as a ZIP backup"*

## Local Storage & CLI Tools

All media, index files, and usage stats stay strictly local under `~/.gemini/antigravity/plugin_data/agy-stickers/`. For diagnostics, desktop channel management, or clean uninstall, run inside the plugin folder:

```bash
node dist/cli.mjs doctor --repair         # Audit and backup-first repair
node dist/cli.mjs doctor --recover        # Recover unindexed orphan images in media/ (or rebuild a damaged index)
node dist/cli.mjs desktop status          # Inspect optional desktop overlay status
node dist/cli.mjs desktop sidecar-enable  # Enable zero-patch Sidecar + CDP mode
```

Run `uninstall.bat` (Windows) or `./uninstall.sh` (macOS / Linux) for a clean uninstall (defaults to keeping your personal meme library).

From any directory with Node.js `20+` (0 runtime deps), you can also use `npx agy-stickers` directly (for example: `npx agy-stickers install --interactive`, `npx agy-stickers doctor --recover`, or `npx agy-stickers uninstall`).

## Resources

- [GitHub Repository & Full Documentation](https://github.com/Vort3x-k/agy-stickers)
- [npm Package (`agy-stickers`)](https://www.npmjs.com/package/agy-stickers)
- [Download Latest Release](https://github.com/Vort3x-k/agy-stickers/releases/latest)
- [中文文档 (Simplified Chinese)](https://github.com/Vort3x-k/agy-stickers/blob/main/README.zh-CN.md)
