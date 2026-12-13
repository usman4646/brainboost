# BrainBoost

A fast, static brain-games website built with Astro, React islands, TypeScript and Tailwind CSS. No database, no backend, no paid APIs. Puzzles are JSON files, so adding one never requires touching code.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```
Requires Node 20 or newer (22 recommended).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run validate` | Checks every puzzle file (also runs before every build) |
| `npm test` | Game interaction tests, scoring tests, puzzle answer verification |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Validates, then builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` locally to test the production build |
| `npm run new-puzzle -- "Title" logic easy` | Creates a puzzle file from the template |

## Before you launch (checklist)

1. **Domain:** set the environment variable `SITE_URL` (for example `https://yourdomain.com`). It drives canonical URLs, the sitemap and robots.txt. Until then the placeholder `brainboost.example.com` is used.
2. **Contact:** set `contactEmail` in `src/config/site.ts`. Nothing fake is shown until you do, and the Contact page displays a reminder.
3. **Legal pages:** read `/privacy/`, `/terms/` and `/disclaimer/`. They are templates; have them reviewed for your country and fill in `ownerName` in `site.ts` if you want your name shown.
4. **Content:** keep adding original puzzles (see `docs/ADD-A-PUZZLE.md`). More useful, unique content helps both search ranking and AdSense approval.

## Deploy to Cloudflare Pages

**Git integration (recommended):**
1. Push this folder to GitHub or GitLab.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Build command: `npm run build`. Build output directory: `dist`.
4. Environment variables: `NODE_VERSION=20` and `SITE_URL=https://your-domain`.
5. Deploy. Every push to the main branch publishes automatically.

**Direct upload:** `npm run build && npx wrangler pages deploy dist --project-name brainboost`

`public/_headers` already sets security headers and long caching for hashed assets. Pages are plain HTML files, so there is no server runtime.

## Testing the production build

```bash
npm test && npm run build && npm run preview
```
Then open http://localhost:4321 and check: a puzzle page of each category, the daily challenge, search, the mobile menu (narrow your browser to about 375px), and `/robots.txt`, `/sitemap-index.xml`.

## Google AdSense

The site is prepared but contains **no ad code and no fake IDs** until you configure it.
1. Get approval from Google first (needs real content, privacy and contact pages, and your own domain).
2. Set `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` in Cloudflare and create ad units in AdSense.
3. Paste each ad unit's slot ID into `adsense.slots` in `src/config/site.ts`.
4. Ads appear in three responsive places only: the homepage between sections, category pages after the puzzle list, and puzzle pages **below** the puzzle area, never overlapping buttons. Each is labelled "Advertisement". Never ask visitors to click ads.
5. If you have visitors in the EEA, UK or Switzerland, add a Google-certified consent management platform (CMP) before enabling personalized ads.

During `npm run dev` dashed placeholders show where ads will go. They never appear in production builds.

## How the site is organized

```
src/content/puzzles/*.json   puzzle content (the only thing you edit regularly)
src/data/categories.ts       category names, descriptions and tips
src/config/site.ts           site name, contact, AdSense
src/components/PuzzleGame.tsx  the interactive game (React island)
src/pages/                   routes (home, categories, puzzles, legal pages)
```

URLs: `/puzzles/<category>/` and `/puzzles/<category>/<slug>/`.

## Notes and limits

- **Scores** are stored in the visitor's browser (localStorage), not on a server. There are no accounts or leaderboards.
- **Answers are checked in the browser**, since there is no backend. They are never shown in the page, but a determined visitor can find them in the page source. That is normal for static puzzle sites and fine for casual play.
- **Daily challenge** rotates through the puzzles by date; with 18 puzzles it repeats every 18 days, so keep adding puzzles.
- **Structured data:** only WebSite (home) and BreadcrumbList are used. Fake "Quiz" or "Article" markup is deliberately avoided.
