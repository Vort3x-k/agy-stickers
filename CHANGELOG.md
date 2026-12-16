# Changelog

All notable changes to **AGY Stickers** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-16

### Added
- **Zero-Tool-Call Instant Palette Hook (`hooks.json` + `dist/hook.mjs`)**: Silently injects a curated 18-sticker multi-mood palette on session start and decodes user `:token:` messages with zero extra LLM round-trips and zero visible tool cards, backed by a 1-step `pick_sticker` MCP fallback.
- **Zero-API-Key Cinema-Filmstrip Vision Tagging (`prepare_tag_batch` / `apply_tag_batch`)**: Pure-JS 4×4 contact-sheet generator with dark filmstrip sprockets, peak-motion 3-frame selection (`F1 > F2 > F3`), neutral transparency checkerboard, auto-collapse of visually static pseudo-GIFs, and optional BYOK Gemini / OpenAI-compatible CLI (`vlm.mjs`).
- **4-Stage Multi-Signal Pixel Cross-Verification Deduplication (`dedup.mjs`)**: Combines SHA-256 instant skip, 128-bit dual-axis area-averaged dHash, `16×16` RGB global/chroma & `4×4` local patch peak divergence, and lazy 3-keyframe GIF motion cross-checking to catch resized/recompressed duplicates while preserving recolors, different captions, and different GIF motions.
- **Official `@modelcontextprotocol/ext-apps` Studio UI (`dist/studio.html`)**: 4 live-switchable surfaces (`auto`, `glass`, `paper`, `obsidian`), 3 gallery densities, mood distribution bar, pinned favorites shelf, random dice picker, drag-and-drop image/ZIP import, and inline annotation drawer (`Ctrl+Enter` save & next).
- **Optional Desktop UI Enhancer (`src/desktop/`)**: Pure Node.js ASAR codec with SHA-256 integrity recalculation, Shadow DOM isolated picker (`Alt+E`), left-side composer trigger (next to `+`), WeChat-style inline type-to-suggest floating dock (IME-safe & anti-code-spam), live animated user bubble GIFs, draft preview strip, caption-free 136px AI stickers, incremental `MutationObserver`, and batch IPC caching.
- **Friendly First-Run Starter Sticker**: Original transparent die-cut `快传你的图!` (`by Vortex`) placeholder sticker auto-seeded once on fresh empty installs and never resurrected once removed.
- **Cross-Platform Pure Node.js Distribution**: Pre-bundled zero-dependency `dist/` artifacts (`server.mjs`, `cli.mjs`, `hook.mjs`, `studio.html`), unified interactive `install`/`uninstall` scripts for Windows & macOS/Linux, and automated cross-platform unit tests across Windows, macOS, and Linux CI.
