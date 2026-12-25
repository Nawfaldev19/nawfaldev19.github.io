// Keeps the theme honest. Part of `npm run lint`; fails when something bypasses it. The rules are in theme-rules.mjs.
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseTheme } from '../src/theme/parse.ts'
import { checkCode, checkCss, checkTokens } from './theme-rules.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (p) => readFileSync(join(root, p), 'utf8')
const list = (dir, re) =>
  readdirSync(join(root, dir), { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && re.test(e.name))
    .map((e) => relative(root, join(e.parentPath, e.name)))

const TOKENS = 'src/theme/tokens.css'
const theme = parseTheme(read(TOKENS))
const names = new Set(Object.keys(theme.values))
const styles = [...list('src', /\.css$/), ...list('playground/src', /\.css$/)].filter(
  (f) => f !== TOKENS && !f.endsWith('theme/fonts.css'),
)
const isDrawing = (f) => /playground\/src\/fig\d\/fig\d\.css$/.test(f) // Demos drawn to scale: only colours and fonts are checked.
const css = styles.filter((f) => !isDrawing(f))
const drawings = styles.filter(isDrawing)
// The node-editor demo's colour choices are its content, not the site's theme.
const code = [...list('src', /\.tsx?$/), ...list('playground/src', /\.tsx?$/)].filter(
  (f) => !f.endsWith('fig1/defs.ts'),
)
const problems = []
const report = (file, line, text) => problems.push(`${file}:${line}  ${text}`)

for (const f of css) for (const p of checkCss(read(f), { edges: theme })) report(f, ...p)
for (const f of drawings) for (const p of checkCss(read(f), { edges: theme, drawing: true })) report(f, ...p)
for (const f of code) for (const p of checkCode(read(f), f.startsWith('playground/'))) report(f, ...p)
const imports = read('src/styles/site.css')
for (const f of list('src/theme/components', /\.css$/))
  if (!imports.includes(f.replace('src/', '../')))
    report(f, 1, "isn't listed in src/styles/site.css, so it never loads")
for (const p of checkTokens(read(TOKENS))) report(TOKENS, 1, p)

// Every var() must exist, and every token must be used.
const everything = [...css, ...drawings, ...code, TOKENS, 'scripts/cv.mjs'].map((f) => [f, read(f)])
// Names a component sets for itself: `--x: …` in CSS, a quoted '--x' in a script.
const local = new Set(
  everything.flatMap(([f, s]) =>
    [...s.matchAll(f.endsWith('.css') ? /(?<![\w(-])(--[\w-]+)\s*:/g : /['"](--[\w-]+)['"]\s*[\]:,]/g)].map(
      (m) => m[1],
    ),
  ),
)
for (const [file, s] of everything)
  for (const m of s.matchAll(/var\((--[\w-]+)/g))
    if (!names.has(m[1]) && !local.has(m[1]))
      report(file, s.slice(0, m.index).split('\n').length, `${m[1]} doesn't exist`)
const used = everything
  .filter(([f]) => f !== 'src/pages/Theme.tsx') // Being shown on the theme page isn't being used.
  .map(([, s]) => s)
  .join('\n')
for (const n of names)
  if (!new RegExp(`(var\\(|['"\`])${n}(?![\\w-])`).test(used)) report(TOKENS, 1, `${n} is never used`)

for (const f of ['src/components/Document.tsx', 'playground/index.html'])
  if (!read(f).toLowerCase().includes(`content="${theme.values['--color-page']}"`))
    report(f, 1, 'theme-color must match --color-page')

if (problems.length) {
  console.error(`Theme check: ${problems.length} problem(s)\n` + problems.join('\n'))
  process.exit(1)
}
console.log(`Theme check passed: ${names.size} tokens, ${css.length + drawings.length} stylesheets.`)
