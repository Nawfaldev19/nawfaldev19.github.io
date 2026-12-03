import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The original blueprint site, kept as it is and served at /builders/.
export default defineConfig({
  root: __dirname,
  plugins: [react()],
  base: '/builders/',
  build: { outDir: '../dist/builders', emptyOutDir: true },
})
