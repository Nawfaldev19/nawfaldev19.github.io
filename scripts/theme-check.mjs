// Keeps the theme honest. Part of `npm run lint`; exits with an error when something bypasses it.
//   1. Colours, fonts, sizes, corners, shadows, easings and layers in components must come from tokens.css.
//   2. Every var() must exist, and every token must be used.
//   3. Screen sizes must be ones the theme documents.
//   4. Text colours must keep their WCAG AA contrast.
// A one-off value that really is a one-off can stay with a reason beside it: /* one-off: why */
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAIRS, contrast, parseTheme } from '../src/theme/parse.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (p) => readFileSync(join(root, p), 'utf8')
const list = (dir, re) =>
  readdirSync(join(root, dir), { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && re.test(e.name))
    .map((e) => relative(root, join(e.parentPath, e.name)))

const tokensCss = read('src/theme/tokens.css')
const theme = parseTheme(tokensCss)
const names = new Set(Object.keys(theme.values))
const css = [...list('src/theme/components', /\.css$/), 'src/theme/theme-page.css', 'playground/src/playground.css']
const drawings = list('playground/src', /fig\d\.css$/) // Demos drawn to scale: only colours and fonts are checked.
// The node-editor demo's colour choices are its content, not the site's theme.
const code = [...list('src', /\.tsx?$/), ...list('playground/src', /\.tsx?$/)].filter(
  (f) => !f.endsWith('fig1/defs.ts'),
)
const problems = []
const report = (file, line, text) => problems.push(`${file}:${line}  ${text}`)

const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/
const SPACE = /^(gap|row-gap|column-gap|padding(-\w+)*|margin(-\w+)*)$/
const SCREENS = new Set([
  '350',
  '380',
  '640',
  '641',
  '720',
  '900',
  '901',
  '1000',
  '1001',
  '1099',
  '1100',
  '1600',
  '480',
  '800',
  '960',
])
const FIXED = {
  'font-size': /\d(px|vw|vh)/,
  'font-weight': /^\d/,
  'letter-spacing': /\dem/,
  'border-radius': /\d(px|%)/,
  'box-shadow': /\d(px).*(rgb|#)/,
  'z-index': /^-?[1-9]/,
}

for (const file of [...css, ...drawings]) {
  const drawing = drawings.includes(file)
  read(file)
    .replace(/\/\*(?! one-off)[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .split('\n')
    .forEach((line, i) => {
      if (/\/\* one-off:/.test(line)) return
      const n = i + 1
      const [, prop = '', value = ''] = /^\s*([\w-]+):\s*(.+?);?\s*$/.exec(line) ?? []
      const media = !drawing && /@media/.test(line) ? [...line.matchAll(/(\d+)px/g)].map((m) => m[1]) : []
      for (const m of media) if (!SCREENS.has(m)) report(file, n, `screen size ${m}px isn't in the theme`)
      if (prop.startsWith('--m-')) return // The node-editor demo previews a page in its own two themes.
      if (COLOUR.test(value.replace(/url\([^)]*\)/g, ''))) report(file, n, `raw colour in "${prop}: ${value}"`)
      if (/cubic-bezier/.test(value)) report(file, n, `raw easing in "${prop}"`)
      if (/^font(-family)?$/.test(prop) && /["']/.test(value)) report(file, n, 'raw font family')
      if (drawing) return
      if (FIXED[prop]?.test(value)) report(file, n, `raw value in "${prop}: ${value}"`)
      if (prop === 'font' && /\d(px|vw)|(^|\s)\d{3}\s/.test(value)) report(file, n, `raw value in "font: ${value}"`)
      if (SPACE.test(prop) && /(?<![\w.-])-?(?!1px)\d+px|vw/.test(value))
        report(file, n, `raw space in "${prop}: ${value}"`)
    })
}
for (const file of code)
  read(file)
    .split('\n')
    .forEach((line, i) => {
      if (/one-off:|^\s*(\/\/|\*)/.test(line)) return
      if (/["'`#(]#[0-9a-fA-F]{6}\b/.test(line) && !/theme-color/.test(line))
        report(file, i + 1, `raw colour: ${line.trim().slice(0, 70)}`)
    })

const everything = [...css, ...drawings, ...code, 'src/theme/tokens.css', 'scripts/cv.mjs'].map((f) => [f, read(f)])
const local = new Set(everything.flatMap(([, s]) => [...s.matchAll(/(--[\w-]+)['"]?\s*[:,]/g)].map((m) => m[1])))
for (const [file, s] of everything)
  for (const m of s.matchAll(/var\((--[\w-]+)/g))
    if (!names.has(m[1]) && !local.has(m[1]))
      report(file, s.slice(0, m.index).split('\n').length, `${m[1]} doesn't exist`)
const used = everything.map(([, s]) => s).join('\n')
for (const n of names)
  if (!new RegExp(`(var\\(|['"\`])${n}(?![\\w-])`).test(used)) report('src/theme/tokens.css', 0, `${n} is never used`)
for (const s of theme.screens)
  for (const t of s.tokens)
    if (!names.has(t.name)) report('src/theme/tokens.css', 0, `${t.name} is set for ${s.name} but has no default`)

for (const [text, surface, least, where] of PAIRS) {
  const ratio = contrast(theme.values[text], theme.values[surface])
  if (ratio < least) report('src/theme/tokens.css', 0, `${where}: contrast ${ratio.toFixed(2)}, needs ${least}`)
}
for (const f of ['src/components/Document.tsx', 'playground/index.html'])
  if (!read(f).toLowerCase().includes(`content="${theme.values['--color-page']}"`))
    report(f, 0, 'theme-color must match --color-page')

if (problems.length) {
  console.error(`Theme check: ${problems.length} problem(s)\n` + problems.join('\n'))
  process.exit(1)
}
console.log(`Theme check passed: ${names.size} tokens, ${css.length + drawings.length} stylesheets.`)
