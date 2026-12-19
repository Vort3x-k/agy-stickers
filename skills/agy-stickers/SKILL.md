---
name: agy-stickers
description: "Bidirectional local meme & GIF chat MCP App (EN/ZH) for Google Antigravity (AGY Stickers): AI auto-replies with your memes (0 image tokens, 0 tool cards) while you send full-speed GIFs via Alt+E picker or semantic type-to-suggest; folder drag-drop, 4-stage pixel dedup, 4 CC0 demos, 3-mode vision tagging (16-in-1 4x4 PNG contact sheet, zero-disk BYOK, manual), zero-patch core / Sidecar+CDP / reversible ASAR, and doctor --repair."
metadata:
  display-name: "AGY Stickers — Personal Meme Studio & Vision Tagging"
---

# AGY Stickers Operating Guide

## 1. Routine Meme Replies (0 Image Tokens · 0-Tool Instant Path)
1. **Default direct reply (0 tool calls)**: Pick the single best-matching `![](file:///...)` verbatim from the Instant Palette injected by the plugin's silent Hook. Do not fire extra search/pick tool cards for normal chat.
2. **Single-step fallback**: Only when the user asks for a specific rare meme not present in the Instant Palette, call `pick_sticker(query="short mood cue")` once and output its bare `![](file:///...)` Markdown (no alt text, max 1 sticker per reply).

## 2. Three Flexible Vision Tagging Modes
AGY Stickers supports three independent tagging workflows so users on any tier (Pro, Ultra, external API, or zero-AI) stay in full control:

### Mode A · Built-in Zero-Key 4×4 Filmstrip Vision (Recommended Default · Zero External Cost)
When the user provides a local meme folder or clicks **⚡ Fast Tag / 🎯 Precision Tag** in Studio, use Antigravity's built-in vision without needing any external API key or spending extra money:
- **Quota-Saving Best Practices (Important for Pro & Ultra users)**:
  1. **Use `Hydrogen (Low)` or a lightweight vision tier**: Cuts thinking tokens by ~77% and runs ~3× faster than heavy default reasoning while preserving strong animated GIF accuracy.
  2. **Start in a fresh empty chat**: Running batch tagging inside a long coding session re-sends old chat history on every sheet; a fresh chat keeps each 16-meme sheet to ~`1,064` image tokens + ~`1.5k–2.5k` output/thinking tokens (roughly equal to 1 normal Q&A turn).
  3. **Avoid multi-sheet history snowball on large libraries (>48 memes)**: For large imports, delegate chunks of 2–3 sheets to fresh lightweight subagents or advise running in small batches so earlier contact-sheet PNGs do not pile up in context history.
  4. **Fast Mode vs. Precision Mode (Pick the Right Quota Tradeoff)**:
     - **Fast Mode (`mode="fast"`, default for pets / daily / pure emotions)**: Strictly **0 single-cell zooms, 0 `search_web` calls, 1-shot pure vision** using the 400px aspect-aware Hero contact sheet. Lowest latency and quota while keeping solid mainstream recognition.
     - **Precision Mode (`mode="precision"`, for real faces / idols / esports / anime / VTubers / niche lore)**: Expect roughly **1.5–3×** latency & quota for a noticeable **1.3–2×** jump on niche face/character recognition (even sharper when the user supplies a specific group, team, anime, or streamer hint — and works smoothly blank too). `prepare_tag_batch(mode="precision")` automatically exports full-resolution **HD Hero keyframe PNGs** for animated GIFs at `sheet_items[].zoom_path` (static stickers point to their original file). **ALWAYS read `zoom_path` instead of raw `.gif`** (raw `.gif` only shows frame 0). Finish clear sheets in 1 shot; otherwise allow **AT MOST 2 parallel verification rounds** — Round 1: up to `<=6` `read_file(zoom_path)` calls and/or `<=4` concise `search_web` queries; Round 2 (convergence ONLY for clues revealed in Round 1): up to `<=3` `zoom_path` zooms and/or `<=3` `search_web` queries — **NEVER Round 3**. No heavy reasoning tier required; if still unsure after Round 2, describe objectively and omit `lore`.

Workflow:
1. If the user supplied a local folder path, call `import_folder(path="<absolute-folder-path>")` first (4-stage pixel dedup keeps near-duplicate variants with different captions/colors distinct).
2. Loop until `remaining_pending === 0` (for large batches, briefly report progress every 4–5 sheets):
   - Call `prepare_tag_batch(batch_size=16, lang="en"|"zh", mode="fast"|"precision", context_hint="...")` matching the user's chosen mode, optional circle hint, and conversation/Studio language. Up to 16 pending memes are rendered into a high-resolution `#1..#16` 4×4 contact sheet PNG. Animated GIFs use a dark filmstrip cell featuring an **aspect-aware enlarged Hero keyframe** (top for widescreen, left for square/portrait; sharpest non-blank peak frame for clear faces & text) paired with a **chronological `F1 > F2 > F3` motion strip** beside or below it. In `precision` mode, each animated GIF's selected Hero keyframe is also written as an HD PNG at `sheet_items[].zoom_path` and auto-cleaned by `apply_tag_batch`.
   - Inspect `contact_sheet_path` via `read_file` (and inspect any `direct_items`, e.g., WebP files, individually via `read_file`).
   - **Identity-First, Anti-Miscount, Meme Lore & Two-Tier Safety Rules**:
     - **Never miscount GIF Hero+Strip cells**: Any cell with the pink `GIF 1>2>3` or `GIF 1>2` badge shows **the exact same subject**—the gold-bordered Hero panel (top or left) is a magnified view of one frame from the adjacent chronological `F1 → F3` strip. Never count keyframes as multiple subjects; use the Hero panel for faces/details/main text and the strip for motion direction and caption changes.
     - **Identity-First (Never Just Copy Captions)**: Whenever a cell shows a recognizable real person (celebrity, singer, idol, streamer, athlete, esports pro), anime/game character, VTuber, film/TV scene, or known meme archetype, put their accurate name/character/source in `name` or `keywords` even when on-screen captions or show names are present (captions + identity together make both emotion search and fan search work). For textless memes, read gaze, mouth, and posture carefully (`skeptical side-eye` vs `sad puppy`, `holding back laugh` vs `cold sneer`). When live-action players/idols/actors look similar without matching face + jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or lookalike—and **NEVER misidentify a figure or VTuber as a different person or anime character**.
     - **Dual-Boundary `lore` (concise, boundary-first, zero hallucination)**: Only when you recognize a specific internet meme, ironic twist, or sports/esports/anime subculture reference with **high confidence**, fill optional `lore` (**<=18 CJK chars or <=35 EN chars**, putting usage boundary FIRST so Hook palettes never clip warnings, e.g., `禁主动仅接梗；反讽吹捧非真夸` or `mirror-only; ironic praise`). For ordinary reactions/pets or whenever unsure, **omit `lore`** — never invent fake origins.
     - **Two-Tier Black-Humor Safety Valve (`risk`)**:
       - Set `risk: "high"` for hate speech, racism, extremist figures, regional-hate, slurs, or harsh personal attacks -> system auto-protects as `manual_only` (user can still send, AI never initiates).
       - Set `risk: "edgy"` for fandom/hater irony, sharp roasting, or widely deconstructed dark/sports parody memes -> system auto-sets `dampen` (start `lore` with `禁主动仅接梗；` / `mirror-only;`; Hook renders `|慎:` / `|caution:` so AI never brings it up unprompted yet CAN mirror when the user plays the meme).
       - Omit `risk` (defaults to `"safe"`) for ordinary memes. Report `safety_protected` items at the end so the user can relax any item in one click.
     - **Friendly Circle Hint Onboarding, Positive Focus & Anti-Anchoring Guard**:
       - Never expect the user to guess hidden features: if the user runs Fast Mode without a circle hint and some niche faces/characters were tagged generically, politely mention in the closing summary that switching to **Precision Mode** in Studio (optionally naming a specific group, esports team, anime, VTuber agency, or streamer — though blank works too) gives much sharper IDs.
       - If the user provides a circle hint (or `folderHint` clearly indicates one), pass it as a one-time `context_hint` to `prepare_tag_batch` (never persisted to `library.json`). **Actively identify** matching figures, characters, and subculture memes within that circle, while upholding the **Anti-Anchoring Rule** strictly for clearly unrelated or merely lookalike cells (e.g., similar glasses/build or off-topic mixed memes) so wrong identities are never force-fitted.
     - **One-Sentence Batch Recognition**: If a previously tagged batch missed a niche figure (e.g., *"those 'man with glasses' stickers are actually streamer X"*), locate them via `search_stickers`, optionally run 1 quick `search_web` lookup, and update them in one call via `update_sticker(names=[...], lore="...")`.
     - **Mode-Locked Zoom & Search Budget**: In `fast` mode, stay strictly at `0` zooms / `0` searches. In `precision` mode, always inspect `sheet_items[].zoom_path` (HD Hero PNG for GIFs, never raw `.gif`) within the 2-round ceiling (Round 1: `<=6` zooms / `<=4` searches; Round 2 convergence only: `<=3` zooms / `<=3` searches; never Round 3).
   - Generate per-sticker metadata in the target language (`en` or `zh`):
     - `name`: Short catchy cue name (`subject + action/vibe/caption`, 2–5 English words or 3–8 Chinese chars, no colons/punctuation, never mention "3 frames / collage / filmstrip").
     - `category`: Pick 1 from `allowed_categories` (both English and Chinese canonical names are auto-normalized).
     - `keywords`: 8–12 space-separated terms = visual elements (2–3) + action/caption (2) + real casual chat slang triggers (5–7); for famous memes, include 2–4 real reply catchphrases, slang triggers, or iconic quote words people type in chat.
     - `lore` *(optional)*: <=18 CJK chars / <=35 EN chars, safety boundary FIRST (omit for normal memes).
     - `risk` *(optional)*: `"safe"` | `"edgy"` | `"high"` (omit for normal memes).
   - Call `apply_tag_batch(items=[...], cleanup_sheet_path=contact_sheet_path)` to persist the batch and delete the temporary sheet.
3. Report final imported count, GIF count, category breakdown, and any auto-protected `safety_protected` items (`manual_only` / `dampen`), and explicitly remind the user: **auto-tagging (especially fast/non-smooth GIFs and subjective/inside-joke memes) is not 100% exact — a quick glance in AGY Stickers Studio (`✎`) lets them fine-tune any cue or lore in 1 second with permanent priority boost.**

### Mode B · External Cheap Vision API (BYOK · Zero Disk Persistence)
For users who want to preserve Antigravity quota or use low-cost external VLMs (Gemini Flash-Lite, OpenAI, OpenRouter, SiliconFlow, Qwen-VL, or local `$0` Ollama):
- **In Studio (Direct GUI)**: Click **External API** on the tagging banner. Pick a universal protocol (`OpenAI-Compatible` or `Gemini Native`), choose an **API Key Source** (manual session key, keyless local Ollama, or a detected local env var), and pick **Fast** (16-in-1, lowest tokens) or **Precision** (8-in-1 larger HD cells + Gemini medium thinking, no web search). Studio auto-fetches live multimodal vision models via `GET /models` (filtering out text-only/embedding/audio models) and supports batched WebP fallback.
- **Agent-Guided Setup ("Ask Agent")**: If the user asks you to configure and run external API tagging on their behalf, present a concise interactive checklist first (`ask_question`) confirming: (1) which local env key / endpoint they want to use (`--env-key` or `--no-key`), (2) a confirmed **multimodal vision model** (NEVER a text-only chat model), and (3) tag language (`en`/`zh`) and optional `--mode precision` / `--context-hint`, then run `node dist/cli.mjs auto-tag ...` strictly on newly imported pending stickers.
- **Via CLI**:
  - Gemini: `GEMINI_API_KEY=... node dist/cli.mjs auto-tag --provider gemini --model <your-vision-model> --lang en [--mode precision] [--context-hint "<specific group/team/anime>"]`
  - Explicit env key or OpenAI-compatible: `node dist/cli.mjs auto-tag --env-key OPENROUTER_API_KEY --model <your-vision-model> --lang en [--mode precision]`
  - Keyless local Ollama: `node dist/cli.mjs auto-tag --provider openai --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang en`

### Mode C · Pure Manual Queue (0 Quota · 0 API · 0 AI)
Users who want zero AI involvement can click **Manual Queue** in Studio's tagging banner to step strictly through untagged memes inside the inline annotation drawer (`Ctrl+Enter` saves and advances to the next untagged sticker).

## 3. Studio, Annotations, Packs & Maintenance
- Open Studio: `open_studio()`
- Fix meaning / rename: `update_sticker(name="...", new_name="...", category="...", keywords="...")`
- Export / Import ZIP pack: `export_pack()` / `import_pack(path="...")`
- Health audit & backup-first repair (CLI): `node dist/cli.mjs doctor` (read-only) or `node dist/cli.mjs doctor --repair` (backs up `library.json` before fixing metadata, moving orphan media into a timestamped `orphan_media.bak.*` folder (never permanent deletion), pruning stale fingerprints, and compacting legacy fingerprint caches; never deletes media if `library.json` is missing or corrupted)
- Optional zero-patch desktop channel (CLI): `node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status`
