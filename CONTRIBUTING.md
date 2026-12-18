# Contributing to AGY Stickers

感谢你关注并愿意参与 **AGY Stickers** 的共建！无论你是修 Bug、适配新版 Antigravity、设计新皮肤，还是改进文档与翻译，都非常欢迎。

Thank you for your interest in contributing to **AGY Stickers**! Bug fixes, Antigravity compatibility updates, new Studio skins, tests, and documentation improvements are all welcome.

---

## Local Development / 本地开发

### Prerequisites
- **Node.js 20+** (CI-tested on Node 20 and 22)
- **Git**

### Setup & Test
```bash
git clone https://github.com/Vort3x-k/agy-stickers.git
cd agy-stickers
npm install
npm run build   # Builds dist/server.mjs, dist/cli.mjs, dist/hook.mjs, dist/sidecar.mjs, dist/studio.html
npm test        # Runs all unit tests (must pass 100%)
```

> **Why `dist/` is committed to `main`**: Pre-bundled zero-dependency `dist/` artifacts are intentionally tracked so users can clone the repository or download a snapshot and install immediately without running `npm install` or a build toolchain. GitHub Actions enforces `npm run build` followed by `git diff --exit-code dist/` on every push and PR so committed bundles can never drift from `src/`.

### Architecture Overview
| Directory | Responsibility |
| :--- | :--- |
| `src/core/` | Atomic store, inverted-index search, 4-stage pixel cross-verification dedup, contact-sheet PNG/GIF renderer, ZIP pack codec, inline suggestion matcher, optional BYOK VLM |
| `src/mcp/` | Zero-dependency Stdio MCP server & SEP-1865 MCP Apps resource bridge |
| `src/hook/` | Silent `SessionStart` / `PreInvocation` zero-tool-call palette hook |
| `src/ui/` | Official `@modelcontextprotocol/ext-apps` Studio interface |
| `src/desktop/` | Optional pure Node.js ASAR enhancer, `fs.watch` IPC bridge, Shadow DOM overlay |
| `src/sidecar/` | Optional zero-patch loopback Sidecar + pure-JS RFC 6455 CDP isolated-world channel |
| `test/` | Node built-in test runner suite (`node --test`) |

---

## Pull Request Checklist / 提交规范

1. **Keep it Pure Node.js & Self-Contained**: Avoid introducing Python, native C++ addons, or third-party proprietary code.
2. **Stock-First Compatibility**: Any desktop overlay DOM/CSS selector must target **stock Antigravity** elements with zero hard dependency on third-party beautification plugins, and stay isolated via Shadow DOM.
3. **Privacy & Copyright Hygiene**: Never commit personal paths, API keys, `.env` files, personal `library.json` databases, or copyrighted third-party images.
4. **Tests & Build**: Run `npm run build && npm test` locally before opening a PR, and add unit tests for new matching, dedup, or protocol behavior.
5. **Conventional Commits**: Prefer clear prefixes such as `feat:`, `fix:`, `perf:`, `docs:`, `test:`, `chore:`.

---

## Reporting Issues / 提交问题
- Use the structured **Bug Report** or **Feature Request** templates under `.github/ISSUE_TEMPLATE/`.
- For desktop enhancer issues, always include the output of `node dist/cli.mjs desktop status`.
- For security vulnerabilities, please follow [SECURITY.md](./SECURITY.md) instead of opening a public issue.
