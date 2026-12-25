// The /playground/ page: three interactive demos inside the main site's header, footer and theme.
// The page text is rendered at build time from src/shell.tsx (the shared Header and Footer from
// ../src plus src/Page.tsx) and injected into index.html; the demos mount client-side on demand.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import { mainFont } from '../src/theme/parse.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const shellEntry = fileURLToPath(new URL('./src/shell.tsx', import.meta.url))

function staticShell(): Plugin {
  return {
    name: 'playground-static-shell',
    async transformIndexHtml(html, ctx) {
      const { module } = await runnerImport<{ renderShell: (buildDate: string) => string }>(shellEntry, {
        configFile: false,
        root,
        plugins: [react()],
        logLevel: 'error',
      })
      const buildDate = process.env.VITE_BUILD_DATE || new Date().toISOString().slice(0, 10)
      let out = html.replace('<!--shell-->', module.renderShell(buildDate))
      // Preload the display font (used by every heading), as the prerendered pages do.
      const font = Object.keys(ctx.bundle ?? {}).find(
        mainFont(readFileSync(join(root, '../src/theme/fonts.css'), 'utf8')).matches,
      )
      if (font) {
        out = out.replace(
          '</title>',
          `</title>\n    <link rel="preload" href="/playground/${font}" as="font" type="font/woff2" crossorigin />`,
        )
      }
      return out
    },
  }
}

export default defineConfig({
  root,
  plugins: [react(), staticShell()],
  base: '/playground/',
  publicDir: false,
  build: {
    outDir: '../dist/playground',
    emptyOutDir: true,
    target: 'es2020',
  },
})
