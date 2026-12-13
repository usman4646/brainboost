# Add a new puzzle in under five minutes

You never edit React or Astro code. One puzzle = one JSON file in `src/content/puzzles/`.

## Option A: ask Claude (recommended)

1. Open `templates/puzzle-template.json` and copy its contents.
2. Paste this prompt into Claude, filling in the brackets:

> Create ONE original puzzle for my brain games website. Category: [category]. Difficulty: [easy/medium/hard]. Use exactly this JSON format (below). Rules: the puzzle must be original; exactly one option is correct and the "answer" text must match that option exactly; show your verification of the answer before the JSON; hints must never state the answer; explanation must be step by step and say why the other options are wrong; seoTitle max 70 characters; seoDescription 50-160 characters and no spoilers. Return only the final JSON after your verification. [paste template]

3. Save Claude's JSON as `src/content/puzzles/<slug>.json` (the file name must equal the `slug`).
4. Run `npm run validate`. It lists any mistake in plain English.
5. Run `npm run dev` and play the puzzle. Always solve it yourself once.
6. Commit and push. Cloudflare Pages publishes it automatically.

## Option B: generate the file

```
npm run new-puzzle -- "My Puzzle Title" logic medium
```
This creates the file with a fresh ID. Open it and replace the sample text.

## Fields

| Field | Notes |
|---|---|
| `id` | Unique. Pattern: `hn-`, `hl-`, `lg-`, `mem-`, `sd-`, `bt-` plus a number |
| `slug` | Lowercase letters, numbers, hyphens. Becomes the URL. Same as file name |
| `category` | `hidden-number`, `hidden-letter`, `logic`, `memory`, `spot-the-difference`, `brain-teasers` |
| `difficulty` | `easy` (10 pts), `medium` (20), `hard` (30). Each hint costs 3 points |
| `publishedDate` | `YYYY-MM-DD`. Newest dates appear under "Latest challenges" |
| `featured` | `true` shows it under "Popular challenges" |
| `intro` | Spoiler-free text shown above the puzzle (good for SEO) |
| `options` / `answer` | 2 to 6 options. `answer` must be identical to one option. Vary the answer's position |
| `hints` | 1 to 3, from gentle to strong |
| `explanation` | Shown only after the player submits |

## Optional visuals (use only what the puzzle needs)

- `sequence`: `["3","6","12","?"]` shows number tiles.
- `grid`: `[["8","8"],["3","8"]]` shows a grid of characters. Rows must be equal length.
- `grid` + `gridB`: two grids side by side as "Picture A" and "Picture B". For the `spot-the-difference` category the `answer` must equal the number of differing cells (the validator checks this).
- `memorize`: `{ "items": ["Apple","River"], "seconds": 6 }` shows items, hides them, then asks the question. Required for `memory` puzzles.
- `svg`: an inline `<svg>` string. `image`: path such as `/puzzles/my.svg` (put the file in `public/puzzles/`) plus `imageAlt`.

## Checklist before publishing

- Solve it yourself. Is exactly one option correct, even for a clever player?
- Is it original (not copied or lightly reworded from another site)?
- Does `npm run validate` pass?
