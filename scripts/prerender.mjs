// Prerender: render every route of the SSR build to static HTML in dist/, then write
// sitemap.xml and robots.txt. Run after the client and SSR builds.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { mainFont } from '../src/theme/parse.ts'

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
const mainEntry = file('src/client/main.ts')
const css = ['/' + cssEntry.file]
const buildDate = process.env.VITE_BUILD_DATE || new Date().toISOString().slice(0, 10)

// Preload the main font (used by every page's headings).
const font = mainFont(readFileSync(new URL('../src/theme/fonts.css', import.meta.url), 'utf8'))
const displayFont = readdirSync(join(dist, 'assets')).find(font.matches)
if (!displayFont) throw new Error(`No built file for ${font.family} (the first font in src/theme/fonts.css)`)
const preload = ['/assets/' + displayFont]

for (const route of routes) {
  const assets = { css, preload, js: ['/' + mainEntry.file], buildDate }
  const html = render(route, assets)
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

// The manifest and SSR bundle are build intermediates; don't publish them.
rmSync(join(dist, '.vite'), { recursive: true, force: true })
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('wrote sitemap.xml, robots.txt')
