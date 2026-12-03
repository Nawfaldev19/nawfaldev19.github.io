# nawfaldev19.github.io

Portfolio of Nawfal Imran, Senior Full Stack Developer. A static, multi-page site: React renders every page to HTML at build time, and no React code ships to the browser, except on `/playground/`, where the interactive demos load on demand.

## Routes

| Path | Source |
|---|---|
| `/` | `src/pages/Home.tsx` |
| `/work/tixters/` | `src/pages/Tixters.tsx` |
| `/work/report-performance/` | `src/pages/ReportPerformance.tsx` |
| `/work/editors/` | `src/pages/Editors.tsx` |
| `/cv/` | `src/pages/Cv.tsx` + `public/cv/cv-content.md` (rendered at build) |
| `/404.html` | `src/pages/NotFound.tsx` |
| `/playground/` | `playground/`: three interactive demos, built separately (see below) |
| `/builders/` | `public/builders/index.html`: redirects old links to `/playground/` |

## How it builds

1. `tsc -b` type-checks.
2. `vite build --config scripts/vite.client.config.ts`: the stylesheet (`src/styles/site.css`) and the small vanilla module on every page (`src/client/main.ts`: copy-email button + lazily imported Ink Field canvas, `src/client/ink-field.ts`).
3. `vite build --config scripts/vite.ssr.config.ts`: an SSR bundle of `src/entry-server.tsx` (build-time only).
4. `node scripts/prerender.mjs`: writes `dist/<route>/index.html`, `sitemap.xml` and `robots.txt`, then deletes build intermediates.
5. `vite build --config playground/vite.config.ts`: the playground into `dist/playground/`. A small plugin renders `playground/src/shell.tsx` (the shared header and footer plus `playground/src/Page.tsx`) to static HTML at build time. `playground/src/main.ts` then mounts each demo with a dynamic import when its section comes near the viewport, so React, React Flow (`src/fig1/`) and Konva (`src/fig3/`) load only when needed.

`<details>` handles every "Show details", FAQ item and "How it works (for engineers)", so all text works with no JS.

## Develop

```bash
npm run dev       # node scripts/dev.mjs: renders on each request, http://localhost:4180
npm run build
npm run preview   # serves dist/ on port 4180
npx vite --config playground/vite.config.ts   # playground dev server
```

## Layout

| Path | What |
|---|---|
| `src/site.ts` | Links, email and site URL |
| `src/content/cases.tsx` | The three flagship cards (also used in case-page headers) |
| `src/components/` | Document shell (head, meta, OG, JSON-LD), header, footer, cards, case-page parts |
| `src/client/` | The home page's vanilla module and the Ink Field canvas |
| `src/styles/site.css` | The one stylesheet, including self-hosted latin-subset fonts from `@fontsource-variable` |
| `scripts/` | Vite configs, prerender, dev server, a tiny Markdown renderer for the CV |
| `playground/` | The `/playground/` page: static shell, demo loader and the three demos (`src/fig1` node editor, `src/fig2` re-render cost, `src/fig3` seat map) |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages. `VITE_BUILD_DATE` sets the footer's "last updated" date (defaults to today).
