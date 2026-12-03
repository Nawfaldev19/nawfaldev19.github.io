// Client build: the shared stylesheet plus the home page's small vanilla module
// (copy button + lazily imported Ink Field). No React reaches the browser.
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))

export default defineConfig({
  root,
  base: '/',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    manifest: true,
    modulePreload: false,
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      input: {
        site: 'src/styles/site.css',
        home: 'src/client/home.ts',
      },
    },
  },
})
