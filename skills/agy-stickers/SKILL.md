---
name: agy-stickers
description: "Bidirectional local meme & GIF chat MCP App (EN/ZH) for Google Antigravity (AGY Stickers): AI auto-replies with your memes (0 image tokens, 0 tool cards) while you send full-speed GIFs via Alt+E picker or semantic type-to-suggest; folder drag-drop, 4-stage pixel dedup, 16 pre-installed bilingual animated CC0 ice-cube GIFs with 1-click removal, 3-mode vision tagging (16-in-1 4x4 PNG contact sheet, zero-disk BYOK, manual), chat size presets, zero-patch core / Sidecar+CDP / reversible ASAR, and doctor --repair/--recover."
metadata:
  display-name: "AGY Stickers — Personal Meme Studio & Vision Tagging"
---

# AGY Stickers Operating Guide

## 1. Routine Meme Replies (0 Image Tokens · 0-Tool Instant Path)
1. **Default direct reply (0 tool calls)**: Pick the single best-matching `![](file:///...)` verbatim from the Instant Palette injected by the plugin's silent Hook. Never fire extra search/pick tool cards for normal chat.
2. **Single-step fallback**: Only when the user asks for a specific rare meme not in the palette, call `pick_sticker(query="short mood cue")` once and output its bare `![](file:///...)` Markdown (no alt text, max 1 sticker per reply).

## 2. Three Flexible Vision Tagging Modes

### Mode A · Built-in Zero-Key 4×4 Filmstrip Vision (Recommended Default)
Use Antigravity's built-in vision with zero external API keys:
- **Quota & Model Tier Guide**:
  1. **Model tier**: Use a lightweight `Low` vision tier for lowest quota and fastest speed; for ultra-hard niche faces, switch to a **flagship vision tier at `Low` reasoning** — avoid raising a lightweight tier to `Medium`/`High` (doubles thinking tokens without expanding face memory).
  2. **Fresh chat & small chunks**: Start in a fresh chat; for libraries >48 memes, split into 2–3 sheet chunks via fresh lightweight subagents so earlier PNGs do not snowball in history.
  3. **Fast (`mode="fast"`) vs. Precision (`mode="precision"`)**:
     - **Fast (default for pets / daily / pure emotions)**: Strictly **0 zooms, 0 `search_web`, 1-shot pure vision** on the 400px Hero contact sheet.
     - **Precision (for real faces / idols / esports / anime / VTubers / niche lore)**: Expect ~1.5–3× latency & quota for a major jump in niche recognition (even sharper with a specific group/team/anime hint, and works blank too). `prepare_tag_batch(mode="precision")` auto-exports full-res **HD Hero keyframe PNGs** for animated/single-frame GIFs at `sheet_items[].zoom_path` (static stickers point to their original file). **ALWAYS read `zoom_path` (never raw `.gif`, which only shows frame 0).**

- **Workflow**:
  1. If given a folder path, call `import_folder(path="<abs-path>")` first (4-stage pixel dedup keeps near-duplicate caption/color variants distinct).
  2. Loop until `remaining_pending === 0` (brief progress update every 4–5 sheets on large batches):
     - Call `prepare_tag_batch(batch_size=16, lang="en"|"zh", mode="fast"|"precision", context_hint="...")` and read `contact_sheet_path` (+ any `direct_items`, e.g., WebP) via `read_file`.
     - **Core Tagging Rules**:
       - **Never miscount GIF Hero+Strip cells**: Pink `GIF 1>2>3` / `GIF 1>2` cells pair a gold-bordered enlarged Hero frame (top or left) with a chronological `F1 → F3` strip of the **exact same single sticker**. Never count keyframes as multiple subjects.
       - **Identity-First & Iconic-Scene vs. Generic-Roster Guard**: For recognizable real people (celebrities, idols, streamers, athletes, esports pros), anime/game characters, VTubers, film/TV scenes, or known memes, include their accurate name/character/source in `name` or `keywords` (never stop at only captions or show names). For multi-person/group frames, focus `name` on the lead subject or group and cover key co-stars + group/title in `keywords`. Jersey logos, chest/shoulder sponsor text, captions, and distinctive meme actions/poses can be searched via `search_web` to identify the exact person/meme; however, for generic match/portrait photos where a text-only search only returns a multi-member team/cast roster (no photos) and you cannot visually recognize the face, **NEVER guess a teammate name from the roster** — output `<team/show> + objective appearance` instead, and NEVER misidentify a VTuber as another anime character.
       - **Precision Verification Budget (Strict 2-Round Cap)**:
         - Plain pets, emojis, text-only memes, or cells whose exact person/character/meme name you already know with high confidence need **0 zooms and 0 searches** (NEVER fire redundant `search_web` checks for already-named cells; finish in 1 shot if the whole batch is named).
         - For real faces, anime/VTuber characters, or film/esports frames that are small, blurry, lookalike-prone, or only recognized by appearance/team so far — **do NOT rush a 1-shot guess even when `context_hint` is provided**: merge Round 1 breadth-first (`<=6` `read_file(zoom_path)` + `<=5` `search_web` for visible lines/clues, max 1 search/cell) in parallel; allow at most Round 2 targeted follow-up (`<=3` `zoom_path` + `<=2` `search_web` ONLY for new zoom text/logo/sponsor clues or EN↔ZH language switch; never repeat/reorder failed Round 1 appearance queries; max 2 searches/cell total); **NEVER Round 3**.
         - Query discipline: wrap only exact verbatim on-screen dialogue in `""` (never hard-quote appearance/obscure clues); match ZH/EN to image context (for textless 3D/cartoon memes in Chinese libraries, prefer Chinese queries or switch EN→ZH in Round 2); include recognized logos/sponsors/titles.
       - **Pragmatic `lore` & Safety Valve (`risk`, Never Over-Block)**:
         - Fill optional `lore` ONLY for high-confidence known memes/subtext (**<=18 CJK / <=35 EN chars**, concise context cue); omit for ordinary reactions/pets or when unsure.
         - Keep **self-deprecating dark humor, exaggerated roasting/venting, absurd/edgy banter, and ordinary parody** as default (`safe` / normal — AI may use them naturally when banter fits).
         - `risk: "high"` (strictly real hate speech, racism, extremism, regional-hate, slurs, or malicious personal attacks) -> auto `manual_only` (AI never initiates).
         - `risk: "edgy"` (ONLY sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor) -> auto `dampen` (brief context cue in `lore`, e.g., `熟人调侃·看场合` / `banter only`).
         - Omit `risk` for ordinary memes; report `safety_protected` items at the end.
       - **Circle Hint, Anti-Anchoring & Reference-Photo Batch Recognition**:
         - Pass user-supplied circle hints as one-time `context_hint` (never persisted). Actively identify matching in-circle figures/memes while keeping clearly unrelated or merely lookalike cells objective with no `lore`; when a hint lists multiple groups/teams/titles, never force-fit a partially similar member. If Fast Mode left niche faces generic, politely mention Precision Mode in the closing summary.
         - **One-Sentence & Reference-Photo Batch Recognition**: When refining tagged stickers (especially with a user reference photo or target sticker among teammates/lookalikes), locate candidates via `search_stickers`, **ALWAYS visually inspect the reference photo alongside each candidate's full-res image via `read_file` to compare facial geometry** (brows/eyes, nose, lips, jawline — ignoring jersey/lighting/hair/beard changes), and update ONLY confirmed matches via `update_sticker(names=[...], lore="...")` — NEVER blindly bulk-rename every same-team or lookalike sticker.
     - **Output fields (`apply_tag_batch`)**:
       - `name`: Short catchy cue (2–5 EN words or 3–8 ZH chars, no colons/punctuation, never mention frames/collage).
       - `category`: 1 from `allowed_categories`.
       - `keywords`: 8–12 space-separated terms = visual (2–3) + action/caption (2) + real chat triggers (5–7; include 2–4 catchphrases for famous memes; **NEVER put format filler words like `动图`/`gif`/`animated`**, as animation is tracked automatically).
       - Optional `lore` / `risk`; pass `cleanup_sheet_path=contact_sheet_path`.
  3. Summarize total imported, GIF count, category breakdown, any `safety_protected` items, and remind the user they can fine-tune any cue/lore in 1 second inside AGY Stickers Studio (`✎`) with permanent priority boost.

### Mode B · External Cheap Vision API (BYOK · Zero Disk Persistence)
For preserving Antigravity quota via external VLMs (Gemini Flash-Lite, OpenAI, OpenRouter, SiliconFlow, Qwen-VL, or local `$0` Ollama):
- **In Studio**: Click **External API**, choose protocol (`OpenAI-Compatible` or `Gemini Native`), key source (session key, keyless Ollama, or detected env var), and **Fast** (16-in-1) or **Precision** (8-in-1 480px HD + Gemini medium thinking, no web search). Live multimodal models auto-fetch via `GET /models`.
- **Agent-Guided Setup ("Ask Agent")**: Confirm via `ask_question`: (1) env key/endpoint (`--env-key` or `--no-key`), (2) confirmed multimodal vision model, (3) tag language (`en`/`zh`) and optional `--mode precision` / `--context-hint`, then run `node dist/cli.mjs auto-tag ...`.
- **CLI**:
  - Gemini: `GEMINI_API_KEY=... node dist/cli.mjs auto-tag --provider gemini --model <vision-model> --lang en [--mode precision] [--context-hint "<specific group/team/anime>"]`
  - OpenAI-compatible: `node dist/cli.mjs auto-tag --env-key OPENROUTER_API_KEY --model <vision-model> --lang en [--mode precision]`
  - Keyless Ollama: `node dist/cli.mjs auto-tag --provider openai --no-key --base-url http://127.0.0.1:11434/v1 --model <ollama-vlm> --lang en`

### Mode C · Pure Manual Queue (0 Quota · 0 API · 0 AI)
Click **Manual Queue** in Studio's tagging banner to step strictly through untagged memes inline (`Ctrl+Enter` saves and advances).

## 3. Studio, Annotations, Packs & Maintenance
- `open_studio()` | `update_sticker(name, new_name, category, keywords, lore)` | `export_pack()` / `import_pack(path)`
- Health audit, repair & orphan recovery: `node dist/cli.mjs doctor`, `--repair` (backs up `library.json`, quarantines orphan media into `orphan_media.bak.*` instead of deleting), or `--recover` (re-indexes valid orphan images in `media/` into the untagged queue and backs up + rebuilds a missing/corrupted index).
- Optional zero-patch desktop channel: `node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status`
