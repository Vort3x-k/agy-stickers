# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `1.x` | Actively supported |

---

## Security & Privacy Architecture

AGY Stickers is engineered to be **100% local-first**:

1. **Zero Telemetry & Zero Cloud Uploads**: Your personal sticker images, metadata (`library.json`), and visual fingerprints (`fingerprints.json`) remain strictly inside your local plugin data directory (`~/.gemini/antigravity/plugin_data/agy-stickers/`).
2. **Zero External API Keys Required & Zero-Disk BYOK Policy**: Batch vision tagging runs by default through Antigravity's built-in multimodal session quota (`prepare_tag_batch` + `read_file`) with zero external keys. Optional External Vision API (BYOK) tagging — both in the Studio drawer and CLI (`auto-tag`) — supports universal OpenAI-Compatible and Gemini Native endpoints, reads only allowlisted standard environment variables when explicitly selected by the user (or uses memory-only session keys that clear on close), enforces `https://` for remote endpoints and `redirect: 'error'`, rejects credential echo into `library.json`, and never persists API keys to disk or exported packs.
3. **ZIP, Media & Library Repair Safety**: Portable pack imports enforce strict path-traversal rejection (`..`, drive letters, absolute paths), maximum single-image byte limits (`8 MiB`), archive size limits (`64 MiB`), and streaming decompression bomb guards. `doctor [--repair]` performs zero writes in read-only mode, writes timestamped `library.json.bak.*` backups before any index edit, moves orphan media to timestamped `orphan_media.bak.*` quarantine folders instead of permanent deletion, and refuses starter seeding or media cleanup whenever `library.json` is missing or corrupted.
4. **Explicit Two-Layer Desktop Boundary**:
   - The core plugin (`dist/server.mjs`, step 1 of `install.bat` / `install.sh`) strictly follows official Antigravity Plugin, Hook, and MCP Apps specifications, modifies **zero** client files, and spawns **zero** background daemons.
   - **Optional ASAR Desktop Channel** (explicitly opt-in via step 2 or `node dist/cli.mjs desktop install`): operates transparently in pure Node.js, checks macOS `ElectronAsarIntegrity` before patching `app.asar`, enforces `senderFrame === sender.mainFrame` + loopback origin validation on all Electron IPC handlers, recalculates exact Electron ASAR SHA-256 integrity hashes, and supports lossless byte-exact restoration via `uninstall.bat` / `uninstall.sh`.
   - **Optional Zero-Patch Sidecar + CDP Channel (Experimental)** (`node dist/cli.mjs desktop sidecar-enable`): binds strictly to `127.0.0.1` on an ephemeral port, mounts only inside a CDP isolated execution world (`Page.createIsolatedWorld`), enforces a per-launch 24-byte random `X-Agy-Stickers-Token` (compared with `timingSafeEqual`), an exact bound `Origin` allowlist, `Cache-Control: no-store`, and a fail-closed PID+TTL single-active lease without modifying `app.asar`.

---

## Reporting a Vulnerability

If you discover a security vulnerability (such as path traversal, command injection, unsafe IPC handling, or unintended file access):

1. **Do NOT open a public GitHub issue.**
2. Please use **GitHub Private Vulnerability Reporting** (`Security` tab → `Report a vulnerability` on this repository).
3. Include clear reproduction steps, affected version, OS, and potential impact.

We will acknowledge reports within **72 hours** and coordinate a fix and release advisory promptly.
