# Vision Tagging Benchmark (234 Real Memes · 7 Gemini API Configurations)

**Date**: 2026-12-18 · **Dataset**: 234 real personal memes (`95` animated GIFs + `139` static PNG/JPG), deterministically packed via AGY Stickers' production `buildContactSheet(cellSize=280, cols=4)` into **15 fixed 4×4 PNG contact sheets** (`14×16 + 10`, `10.11 MB` total) using the same production prompt across all 7 runs.

**Completion**: `105/105` API requests succeeded on the first attempt (`0` retries, `0` truncated responses, `0` malformed JSON outputs; `1,638/1,638` valid sticker records).

## Token Compression Breakdown

| Metric | Measured Value | Notes |
| :--- | :---: | :--- |
| Single raw meme image input | `1,089` image tokens | Baseline single-image API call |
| Full 16-meme 4×4 PNG sheet image input | `1,064` image tokens | `66.5` image tokens/meme (`16.38×` compression, `-93.89%`) |
| Total input tokens across 234 memes (15 sheets + prompt) | `27,729` tokens | `118.5` total input tokens/meme (fixed across all 7 runs) |
| Request count reduction | `15` vs `234` calls | `15.6×` fewer round-trips |

## 7-Run Comparison (Same 15 Contact Sheets · Same Prompt)

Two unbiased signals were computed without relying on older auto-tags:
- **LOO Consensus**: agreement with a `>= 4/6` majority of the *other* 6 model runs (measures cross-model consistency).
- **Zero-Support Outliers**: classifications supported by `0/6` other runs.

| Model & Thinking Level | Avg / P95 Latency | 15-Sheet Serial Time | Thinking Tokens (Total / Sheet) | Output Tokens (Total / Sheet) | Total Cost (`234` / per `200`) | Duplicate Names | LOO Consensus (All / GIF / Static) | Zero-Support Outliers |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `gemini-helium [MINIMAL]` | `3.83s` / `5.56s` | `57.5s` | `0` (`0`) | `15,044` (`1,003`) | `$0.154` / `$0.132` | `4` | `78.4%` (`74.4%` / `81.0%`) | `28` (`12.0%`) |
| **`gemini-helium [LOW]`** | **`7.22s`** / `10.07s` | **`108.2s`** | `20,308` (`1,354`) | `14,267` (`951`) | **`$0.301` / `$0.257`** | `4` | **`87.1%`** (`86.4%` / `87.5%`) | `10` (`4.3%`) |
| `gemini-helium [MEDIUM]` | `11.45s` / `15.73s` | `171.7s` | `40,351` (`2,690`) | `16,046` (`1,070`) | `$0.465` / `$0.397` | `4` | `84.5%` (`82.7%` / `85.6%`) | `13` (`5.6%`) |
| **`gemini-helium [HIGH]`** | `17.87s` / `22.97s` | `268.1s` | `70,123` (`4,675`) | `14,478` (`965`) | **`$0.676` / `$0.578`** | **`2`** | **`91.2%`** (`88.8%` / **`92.7%`**) | **`4` (`1.7%`)** |
| `gemini-helium [XHIGH]` | `49.01s` / `87.63s` | `735.2s` | **`198,014`** (`13,201`) | `13,645` (`910`) | `$1.629` / `$1.392` | `3` | **`87.4%`** (`85.4%` / `88.8%`) | **`12` (`5.1%`)** |
| `gemini-4-hydrogen [LOW]` | `11.75s` / `13.91s` | `176.3s` | `26,546` (`1,770`) | `17,256` (`1,150`) | `$0.370` / `$0.316` | `6` | `89.7%` (**`91.3%`** / `88.7%`) | `8` (`3.4%`) |
| `gemini-4-neon [LOW]` | `21.94s` / `28.23s` | `329.1s` | `31,025` (`2,068`) | `17,310` (`1,154`) | `$0.808` / `$0.691` | `5` | `87.0%` (`87.2%` / `86.9%`) | `12` (`5.1%`) |

*(In a separate 12-meme high-difficulty GIF blind test, zero-thinking `gemini-3.5-flash-lite` cost `~$0.043` per 200 memes, but scored lower on dark/fast animated GIFs than reasoning tiers.)*

## Key Takeaways

1. **Higher reasoning budgets reversed consistency (`HIGH` -> `XHIGH`)**: Moving `gemini-helium` from `HIGH` to `XHIGH` increased thinking tokens `2.82×` (`70,123` -> `198,014`, peaking at `23,426` thinking tokens / `87.6s` on one sheet), slowed latency `2.74×`, and raised cost `2.41×` — while LOO consensus fell `-3.8pp` (`91.2%` -> `87.4%`) and zero-support outliers tripled (`4` -> `12`). Manual inspection of those 12 outliers showed long reasoning chains second-guessing clear moods (celebration confetti, slacking in bed, thank-you cards) and retreating into the generic `Daily Reaction` fallback.
2. **Practical tier defaults**:
   - **Everyday default**: `LOW` thinking tier (`~$0.26` per 200 memes on API, or `$0` extra API cost via built-in Antigravity vision).
   - **Maximum consistency on mixed GIF libraries**: `HIGH` (`91.2%` LOO consensus, `1.7%` outliers, faster and cheaper than `gemini-4-neon [LOW]`).
   - **Bulk initial pass**: `MINIMAL` (`0` thinking tokens, `57.5s` for 234 memes, `$0.13` per 200 memes) followed by 1-click inline edits in Studio (`✎`).
3. **Private context still belongs to the user**: Subjective inside jokes cannot be solved by raw model size alone — quick inline edits (`update_sticker` with permanent search boost) handle them faster than over-spending on reasoning tokens.
