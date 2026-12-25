// Proves the theme check catches real mistakes and leaves good code alone. Runs with `npm run lint`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parseTheme } from '../src/theme/parse.ts'
import { checkCode, checkCss, checkTokens } from './theme-rules.mjs'

const tokens = readFileSync(new URL('../src/theme/tokens.css', import.meta.url), 'utf8')
const edges = parseTheme(tokens)
const css = (s) => checkCss(s, { edges }).length
const rule = (s) => css(`.x { ${s} }`)

const BAD = [
  'color: #123456;',
  'color: #123;',
  'background: red;',
  'border: 1px solid tomato;',
  'background: linear-gradient(red, blue);',
  'color: lab(50% 40 59);',
  'color: color-mix(in srgb, red 40%, blue);',
  'color: var(--color-text, #123456);',
  'color: var(--ember-700);',
  'box-shadow: 0 4px 9px black;',
  'box-shadow: 0 4px 9px var(--color-text);',
  'box-shadow:\n 0 4px 9px rgb(0 0 0 / 20%),\n 0 1px 2px black;',
  'filter: drop-shadow(0 2px 4px rgb(0 0 0 / 40%));',
  'font-size: 19px;',
  'font-size: 1.3rem;',
  'font-size: 1.3em;',
  'font-size: clamp(1rem, 2vw, 3rem);',
  'font:\n 600 19px/1.2 Arial;',
  'font: 650 var(--text-md) var(--font-sans);',
  'font-family: Georgia, serif;',
  'font-weight: bold;',
  'font-weight: 650;',
  'line-height: 1.37;',
  'letter-spacing: 0.05em;',
  'padding: 13px;',
  'margin:\n 13px\n 17px;',
  'padding: 1.3rem;',
  'padding-inline: 13px;',
  'gap: 0.4em;',
  'border-radius: 13px;',
  'border-top-left-radius: 13px;',
  'z-index: 999;',
  'transition: color 0.37s;',
  'transition: color var(--time-fast) ease-in-out;',
  'transition: color var(--time-fast) cubic-bezier(0.1, 0.2, 0.3, 1);',
  '--my-gap: 13px;',
  'font-size: 19px; /* one-off: */',
  'font-size: var(--space-8);',
  'color: var(--color-line);',
  `background: url("data:image/svg+xml,%3Cpath stroke='%2315803d'/%3E");`,
  'border-radius: var(--space-8);',
  'letter-spacing: var(--text-md);',
  'grid-gap: 13px;',
  'text-indent: 13px;',
  'transition: color var(--time-fast);',
]
const GOOD = [
  'color: var(--color-text); background: transparent; border: 1px solid currentColor;',
  'font: italic var(--weight-normal) var(--text-serif) / var(--leading-serif) var(--font-serif);',
  'margin: 0 auto -1px; padding: calc(-1 * var(--space-8)) 5%;',
  'box-shadow: inset 0 0 0 1px var(--color-line);',
  'transition: transform var(--time-base) var(--ease-out) 0s; animation: spin var(--time-drift) linear infinite;',
  'font-size: 19px; /* one-off: matches the printed form */',
  'mask-image: linear-gradient(black 70%, transparent);',
]
for (const s of BAD) test(`catches ${s.replace(/\s+/g, ' ')}`, () => assert.ok(rule(s) > 0))
for (const s of GOOD) test(`allows ${s}`, () => assert.equal(rule(s), 0))

test('screen sizes must be in the theme', () => {
  for (const q of [
    '(max-width: 777px)',
    '(max-width: 800px)',
    '(width < 48rem)',
    '(min-width: 641px) and\n (max-width: 777px)',
  ])
    assert.equal(css(`@media ${q} { .x { color: inherit; } }`), 1, q)
  assert.equal(css('@container (max-width: 777px) { .x { color: inherit; } }'), 1)
  assert.equal(css('@media (min-width: 641px) and (max-width: 1000px) { .x { color: inherit; } }'), 0)
})

test('inline styles and drawings follow the same rules', () => {
  for (const s of [
    `style={{ color: '#123' }}`,
    `style={{ color: 'red' }}`,
    `style={{ color: 'rgb(1 2 3)' }}`,
    `style={{ fontSize: '19px' }}`,
    `style={{ padding: 13 }}`,
    `style={{ border: '1px solid #123456' }}`,
    `fill="#abcdef"`,
    `fill="tomato"`,
    `style={{ fontSize: big ? 19 : 14 }}`,
    `style={{ marginTop: -13 }}`,
    `fontSize="9"`,
    `style={{ color: x ? '#123' : 'red' }}`,
    `/>; const c = '#abc'; <b`,
    `/>; ctx.font = '11px Arial'; <b`,
    `/>; ctx.fillStyle = 'red'; <b`,
    `/>; el.style.setProperty('padding', '13px'); <b`,
    `/>; const s = { zIndex: 5, lineHeight: 1.37 }; <b`,
    `/>; const s = { color: '#123', padding: 13 }; <b`,
    `/>; el.style.padding = '13px'; <b`,
    `/>; el.animate(k, { duration: 370, easing: 'ease-in' }); <b`,
  ])
    assert.ok(checkCode(`<p ${s}>`).length > 0, s)
  assert.deepEqual(checkCode(`<p style={{ color: 'var(--color-text)', width: 13, zIndex: 0 }} fill="none">`), [])
})

test('ordinary code raises no false alarm', () => {
  for (const s of [
    `<a href="#fade">`,
    `document.querySelector('#add')`,
    `const video = { duration: 12 }`,
    `style={{ opacity: on ? 1 : 0 }}`,
  ])
    assert.deepEqual(checkCode(s), [], s)
})

test('the theme file checks itself', () => {
  assert.deepEqual(checkTokens(tokens), [])
  const broken = {
    contrast: ['--ink-500: #57534e', '--ink-500: #a7a39e'],
    'missing note': [' /* Panels, cards, menus */', ''],
    'role with a raw colour': ['--color-text: var(--ink-900)', '--color-text: #1c1917'],
    'tiny text': ['--title-band: 36px', '--title-band: 9px'],
    'sizes in rem': ['--title-band: 36px', '--title-band: 2rem'],
    'unknown edge': ['@media (max-width: 640px)', '@media (max-width: 777px)'],
  }
  for (const [what, [from, to]] of Object.entries(broken)) {
    assert.ok(tokens.includes(from), from)
    assert.ok(checkTokens(tokens.replace(from, to)).length > 0, what)
  }
})
