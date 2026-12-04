# Software Design: client

A bilingual archive of software design in four collections, read in order:

| # | Collection | Pages | Content folder |
| --- | --- | --- | --- |
| 01 | Design Principles | 15 (SOLID, core ideas, object design) | `src/data/design-principles/` |
| 02 | Design Patterns | 33 (23 Gang of Four + 10 concurrency) | `src/data/{creational,structural,behavioral,concurrency}.ts` |
| 03 | Software Architecture | 21 (styles, DDD, data access) | `src/data/software-architecture/` |
| 04 | System Design | 63 (45 building blocks + 18 case studies) | `src/data/system-design/` |

Every page is built around a Vietnamese example, has a diagram and an illustrated Đông Hồ plate (pins, arrows and a step-by-step walkthrough); most have runnable Python and TypeScript code. Built with React 19, Vite and TypeScript.

Plates live in `src/scenes/`: pattern plates at `src/scenes/<slug>.tsx` (listed in `registry.ts` and `patternPlateSlugs.ts`), topic plates in `src/scenes/{design-principles,software-architecture,system-design}/`. Their rules are in `src/test/scenePlates.test.tsx` and `src/test/topicPlateRules.tsx`; a test fails if a published page has no plate.

Principles, Architecture and System Design share one set of pages (`src/pages/Collection*.tsx`, configured in `src/data/collections.ts`). A topic is published as soon as its article file exists; until then it shows a short placeholder and is kept out of search (`noindex`, not in the sitemap). Content rules (length, translation, links, code) live in `src/test/topicContentRules.ts`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:5173 (client-side rendering only) |
| `npm test` | Unit tests (vitest) |
| `npm run lint` | ESLint |
| `npm run build` | Production build. Needs `VITE_SITE_URL` (see below) |
| `npm run build:local` | The same build, pointing at http://127.0.0.1:4173 for `npm run preview` and e2e tests |
| `npm run og` | Reprints the link-preview images, `favicon.svg` and `apple-touch-icon.png` into `public/` |
| `npm run test:e2e` | Playwright tests against a local build |

## How pages are built (SEO)

- **Language lives in the URL.** Vietnamese is the default, at `/…`; English is at `/en/…`. Each page links to its twin with `hreflang` (`x-default` is the Vietnamese page), and the language button goes to the twin URL.
- **Every page is prerendered.**
  - `npm run build` builds the browser app, then a server bundle from `src/entry-server.tsx`.
  - `scripts/prerender.mjs` then writes one HTML file per URL: `dist/<path>.html`, 310 pages. Each file contains the full article, its title, description, canonical link, hreflang links, Open Graph/Twitter tags and JSON-LD.
  - React hydrates that HTML in the browser.
- **Head tags come from one function.** `src/seo/pageMeta.ts` serves both the prerenderer and client-side navigation. Title and description templates are under `seo.*` in the locale files.
- **The prerenderer also writes** `sitemap.xml`, `robots.txt`, `404.html` (served with a real 404 status) and `_headers` (cache rules).
- **Link previews are committed images.** They live in `public/og/<lang>/…jpg`, one per pattern and topic plate, one card per collection (used by pages without a plate) and a site card. After changing a plate, run `npm run og` (it uses the locally installed Google Chrome; set `OG_BROWSER_CHANNEL=msedge` to use Edge) and commit the results. A unit test fails if an image is missing.

## Deploying to Cloudflare Pages

1. Create a Pages project from this repository with these settings:

   | Setting | Value |
   | --- | --- |
   | Root directory | `client` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

2. Under **Environment variables**, set `VITE_SITE_URL` to the public origin with no trailing slash, e.g. `https://example.com`. The build stops if it is missing, so localhost URLs never go live.
3. If you change the domain later, update `VITE_SITE_URL` and redeploy. Canonical links, the sitemap and preview images all follow it.

Pages are served without a trailing slash (`/design-patterns/creational`), which matches the canonical links.

## After launch

1. Add the site to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters). DNS verification works with Cloudflare.
2. Submit `https://<your-domain>/sitemap.xml` in both.
3. Check a few pages with Google's Rich Results Test (breadcrumbs, article) and a link-preview debugger (Facebook Sharing Debugger, or paste a link into Zalo or Slack).
