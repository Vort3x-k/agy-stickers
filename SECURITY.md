# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `1.x` | ✅ Actively supported |

---

## Security & Privacy Architecture

AGY Stickers is engineered to be **100% local-first**:

1. **Zero Telemetry & Zero Cloud Uploads**: Your personal sticker images, metadata (`library.json`), and visual fingerprints (`fingerprints.json`) remain strictly inside your local plugin data directory (`~/.gemini/antigravity/plugin_data/agy-stickers/`).
2. **Zero External API Keys Required by Default**: Batch vision tagging runs through Antigravity's built-in multimodal session quota (`prepare_tag_batch` + `read_file`). Optional BYOK CLI tagging reads credentials exclusively from environment variables (`GEMINI_API_KEY` / `OPENAI_API_KEY`) and never persists secrets to disk.
3. **ZIP & Path Safety**: Portable pack imports enforce strict path-traversal rejection (`..`, drive letters, absolute paths), maximum single-image byte limits (`8 MiB`), archive size limits (`64 MiB`), and decompression bomb guards.
4. **Optional Desktop UI Enhancer Boundary**:
   - The core plugin (step 1 of `install.bat` / `install.sh`) strictly follows official Antigravity Plugin, Hook, and MCP Apps specifications and modifies **zero** client files.
   - The optional desktop enhancer (explicitly opt-in via step 2 of the installer or `node dist/cli.mjs desktop install`) operates transparently in pure Node.js, checks macOS `ElectronAsarIntegrity` and target compatibility before modifying `app.asar`, recalculates exact Electron ASAR SHA-256 integrity hashes, and supports lossless byte-exact restoration via `uninstall.bat` / `uninstall.sh`.

---

## Reporting a Vulnerability

If you discover a security vulnerability (such as path traversal, command injection, unsafe IPC handling, or unintended file access):

1. **Do NOT open a public GitHub issue.**
2. Please use **GitHub Private Vulnerability Reporting** (`Security` tab → `Report a vulnerability` on this repository).
3. Include clear reproduction steps, affected version, OS, and potential impact.

We will acknowledge reports within **72 hours** and coordinate a fix and release advisory promptly.
