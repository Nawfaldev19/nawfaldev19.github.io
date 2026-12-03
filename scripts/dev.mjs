// Dev server: renders each route on request with Vite's SSR loader, so edits to src/ show on reload.
// Usage: node scripts/dev.mjs [--port 4180]
import { existsSync, readFileSync } from 'node:fs'
import { createServer as createHttpServer } from 'node:http'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { createServer } from 'vite'
import { markdownToHtml } from './md.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const portArg = process.argv.indexOf('--port')
const port = portArg > 0 ? Number(process.argv[portArg + 1]) : 4180

const vite = await createServer({ root, plugins: [react()], server: { middlewareMode: true }, appType: 'custom' })

const server = createHttpServer((req, res) => {
  vite.middlewares(req, res, async () => {
    try {
      const { routes, render } = await vite.ssrLoadModule('/src/entry-server.tsx')
      const url = new URL(req.url ?? '/', 'http://localhost').pathname
      const route = routes.find((r) => r.meta.path === url) ?? routes.find((r) => r.file === '404.html')
      const cvMd = join(root, 'public', 'cv', 'cv-content.md')
      const cvBody = existsSync(cvMd) ? markdownToHtml(readFileSync(cvMd, 'utf8')) : undefined
      const assets = {
        css: ['/src/styles/site.css'],
        preload: [],
        js: route.homeScript ? ['/@vite/client', '/src/client/home.ts'] : ['/@vite/client'],
        buildDate: new Date().toISOString().slice(0, 10),
      }
      res.statusCode = route.file === '404.html' && url !== '/404.html' ? 404 : 200
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(render(route, assets, { cvBody }))
    } catch (e) {
      vite.ssrFixStacktrace(e)
      res.statusCode = 500
      res.end(String(e.stack))
    }
  })
})
server.listen(port, () => console.log(`dev: http://localhost:${port}/`))
