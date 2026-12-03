// Prerender: render every route of the SSR build to static HTML in dist/, then write
// sitemap.xml and robots.txt. Run after the client and SSR builds.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { markdownToHtml } from './md.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')
const manifestPath = join(dist, '.vite', 'manifest.json')

const { routes, render } = await import(pathToFileURL(ssrEntry).href)
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const file = (key) => {
  const entry = manifest[key]
  if (!entry) throw new Error(`Missing manifest entry: ${key}`)
  return entry
}

const cssEntry = file('src/styles/site.css')
const homeEntry = file('src/client/home.ts')
const css = ['/' + cssEntry.file]
const buildDate = process.env.VITE_BUILD_DATE || new Date().toISOString().slice(0, 10)

// Preload the display font's latin file (used by every page's headings).
const displayFont = readdirSync(join(dist, 'assets')).find((f) =>
  /^bricolage-grotesque-latin-opsz-normal-.*\.woff2$/.test(f),
)
if (!displayFont) throw new Error('Display font file not found in dist/assets')
const preload = ['/assets/' + displayFont]

// CV text from public/cv/cv-content.md (optional; the page falls back to a PDF link if absent).
const cvMdPath = join(root, 'public', 'cv', 'cv-content.md')
const cvBody = existsSync(cvMdPath) ? markdownToHtml(readFileSync(cvMdPath, 'utf8')) : undefined

for (const route of routes) {
  const assets = { css, preload, js: route.homeScript ? ['/' + homeEntry.file] : [], buildDate }
  const html = render(route, assets, { cvBody })
  const out = join(dist, route.file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log(`prerendered /${route.file}  ${(html.length / 1024).toFixed(1)} KB`)
}

const SITE = 'https://nawfaldev19.github.io'
// Pages built outside the prerender (playground/ has its own Vite build).
const extraPaths = ['/playground/']
const urls = [...routes.filter((r) => r.inSitemap).map((r) => r.meta.path), ...extraPaths]
  .map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
  .join('\n')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
// The CV source text is rendered into /cv/; don't publish the raw Markdown.
rmSync(join(dist, 'cv', 'cv-content.md'), { force: true })

// The manifest and SSR bundle are build intermediates; don't publish them.
rmSync(join(dist, '.vite'), { recursive: true, force: true })
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('wrote sitemap.xml, robots.txt')
