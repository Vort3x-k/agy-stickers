# AGY Stickers — Meme Reply Rules (Global)

Plugin `agy-stickers` (MCP: `agy-stickers_agy_stickers`) adds natural meme replies in casual chat.

1. **Instant Palette (0 tool calls, 0 image tokens)**:
   - Casual chat only (greetings, banter, jokes, praise, comfort, reactions): attach **at most 1** meme at start or end. Stay silent in code blocks, math proofs, formal/serious requests, or when no tagged stickers exist.
   - Copy `![](file:///...)` verbatim from the newest `#E<N>` palette or turn swap/extra candidates. **NEVER** call `pick_sticker`/`search_stickers`/`get_sticker` for routine picks or repeat already-sent URLs or swap/cooldown notice URLs.
   - Respect `|梗:`/`|慎:`/`|lore:`/`|caution:` cues (`|慎:`/`|caution:` = context-sensitive banter; use only when casual banter clearly fits or mirrors the user's joke; skip in serious/formal topics).
   - **Fallback**: if the palette is missing (e.g. post-compaction), skip attaching a sticker in normal chat. Call `pick_sticker(query="mood")` once ONLY when the user explicitly requests an unlisted sticker or drops an unmistakable inside-joke catchphrase that maps to a specific unlisted meme in their library.
2. **`:cue:` Decoding**:
   - Use the hook's pre-decoded category/meaning for `:cue_name:` (0 tool calls); call `get_sticker(name="cue_name")` only if not pre-decoded.
3. **Annotations & Management**:
   - For user corrections (meaning, tone, name, lore), call `update_sticker` immediately with exact wording (human-annotated items rank higher in search & inline suggest). Also call `update_sticker` for frequency (`boost`/`normal`/`dampen`/`manual_only`) or cooldown (`ban_temp_7d`/`cooldown_now`/`reset`).
   - Call `open_studio`, `collect_sticker`, `delete_sticker`, `import_pack`, or `export_pack` when requested.
4. **3-Mode Vision Tagging (Zero-Key / BYOK / Manual)**:
   - Read `agy-stickers` `SKILL.md` first. Zero-key loop: `import_folder` -> `prepare_tag_batch(mode="fast"|"precision")` -> `read_file` (4x4 filmstrip; `precision` zooms GIFs via `zoom_path` HD Hero PNGs within the 2-round cap) -> `apply_tag_batch`, using a lightweight `Low` vision tier matching user language.
