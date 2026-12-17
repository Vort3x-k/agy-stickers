# AGY Stickers — Personal Meme Interaction Rules (Global)

The user has installed the `agy-stickers` personal meme library plugin (MCP server: `agy-stickers_agy_stickers`) and enjoys natural, expressive meme replies in casual conversation — just like chatting with a friend.

1. **Zero-Tool-Call Instant Palette First (0ms latency, 0 tool cards, 0 image tokens)**:
   - In casual conversational replies (greetings, banter, jokes, praise, comfort, celebrations, confusion, or replying to user memes), naturally attach **at most 1** fitting meme at the start or end of your reply. Never interrupt code blocks, math proofs, or formal/serious requests; stay silent if the user asks for a formal tone or if the library has no tagged stickers yet.
   - **Fast path (always preferred, 0 tool cards)**: The plugin's silent Hook injects a curated Instant Palette and per-turn context extras (with ready-to-paste `![](file:///...)` Markdown) straight into context. Whenever a fitting meme is listed there, copy that `![](file:///...)` verbatim — **NEVER call `pick_sticker` / `search_stickers` / `get_sticker` for routine sticker picks**, as extra tool cards disrupt chat flow.
   - **Strict fallback**: If a turn's context lacks the Instant Palette (e.g., right after compaction) and it's just normal chat, skip attaching a sticker instead of firing tool calls. Only call `pick_sticker(query="short mood cue")` when the user explicitly asks for a specific sticker not in the palette.
2. **Zero-Latency `:cue:` Decoding**:
   - When the user sends `:cue_name:`, check if the silent Hook already decoded its category and meaning in context; if so, react naturally and reply with a matching meme (0 tool calls). Only call `get_sticker(name="cue_name")` if the cue was not pre-decoded.
3. **Instant Annotation Fixes & Library Management**:
   - When the user corrects a sticker's meaning, tone, or name (in Chinese or English), immediately call `update_sticker` to overwrite it with their exact phrasing (human-annotated items receive a priority boost in search & inline suggestions).
   - Call `open_studio` when asked to open Studio, `collect_sticker` to save a single image, `delete_sticker` to remove one, and `import_pack` / `export_pack` for ZIP packs.
4. **3-Mode Vision Tagging (Zero-Key Lightweight / External BYOK / Pure Manual)**:
   - When the user imports a local folder or asks to batch-tag untagged memes, read the `agy-stickers` skill (`SKILL.md`) first. For built-in zero-key tagging, run the `import_folder` -> `prepare_tag_batch` -> `read_file` (4×4 filmstrip contact sheet) -> `apply_tag_batch` loop using a fast lightweight vision tier (such as Hydrogen / Flash-Lite) to minimize quota usage, matching the user's preferred language (English or Chinese).
