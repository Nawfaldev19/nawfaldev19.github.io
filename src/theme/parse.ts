// Reads tokens.css into data. The /theme/ page, the CV printer and the lint check all use this,
// so none of them can disagree with the stylesheet.

export type Token = {
  name: string
  value: string
  /** Final value, with every var() followed. */ final: string
  use: string
}
export type Group = { area: string; name: string; note: string; tokens: Token[] }
export type Screen = { name: string; range: string; query: string; tokens: Token[] }
/** A width or height where layouts may change. */
export type Edge = { size: number; side: string; note: string }
export type Theme = {
  groups: Group[]
  screens: Screen[]
  edges: Edge[]
  /** Widths and heights a media query may use: each edge, and the pixel on either side. */
  wide: Set<number>
  tall: Set<number>
  values: Record<string, string>
}

// A group or screen marker, an @media line, or a value (which may run over several lines) with its note.
const PART =
  /\/\*\s*@group\s+(.+?)\s*\*\/|\/\*\s*@screen\s+(.+?)\s*\*\/|@media\s+(.+?)\s*\{|(--[\w-]+):\s*([^;]+);[ \t]*(?:\/\*\s*(.*?)\s*\*\/)?/gs

export function parseTheme(css: string): Theme {
  const groups: Group[] = []
  const screens: Screen[] = []
  const values: Record<string, string> = {}
  const edges = [...css.matchAll(/@edge\s+(\d+)px (wide|tall)\s*\|\s*(.+)/g)].map(([, size, side, note]) => ({
    size: +size,
    side,
    note: note.trim(),
  }))
  const near = (side: string) =>
    new Set(edges.filter((e) => e.side === side).flatMap((e) => [e.size - 1, e.size, e.size + 1]))
  let target: Token[] | null = null
  // The introduction at the top of the file mentions the markers, so start after it.
  for (const [, group, size, media, name, value, use = ''] of css.slice(css.indexOf(':root')).matchAll(PART)) {
    const screen = screens[screens.length - 1]
    if (group) {
      const [title, note = ''] = group.split(/\s*\|\s*/)
      const [area, label = area] = title.split(/:\s*/)
      groups.push({ area, name: label, note, tokens: [] })
      target = groups[groups.length - 1].tokens
    } else if (size) {
      const [label, range = ''] = size.split(/\s*\|\s*/)
      screens.push({ name: label, range, query: '', tokens: [] })
      target = screens[screens.length - 1].tokens
    } else if (media && screen) screen.query = media
    else if (name && target) {
      const v = value.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')')
      target.push({ name, value: v, final: v, use })
      if (!screen) values[name] = v
    }
  }
  const follow = (v: string): string =>
    v.includes('var(') ? follow(v.replace(/var\((--[\w-]+)\)/g, (_, n: string) => values[n] ?? 'missing')) : v
  for (const { tokens } of [...groups, ...screens]) for (const t of tokens) t.final = follow(t.value)
  for (const n of Object.keys(values)) values[n] = follow(values[n])
  return { groups, screens, edges, wide: near('wide'), tall: near('tall'), values }
}

/** WCAG contrast ratio of two hex colours. */
export function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [x, y] = [light(a), light(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

/** Text and surface pairs the site relies on, with the least contrast each needs (4.5 text, 3 large text and marks). */
export const PAIRS: [text: string, surface: string, least: number, where: string][] = [
  ['--color-text', '--color-page', 4.5, 'Headings on the page'],
  ['--color-text-body', '--color-page', 4.5, 'Reading text on the page'],
  ['--color-text-muted', '--color-page', 4.5, 'Supporting text on the page'],
  ['--color-text-muted', '--color-surface', 4.5, 'Supporting text on cards'],
  ['--color-text-muted', '--color-inset', 4.5, 'Notes under live pictures'],
  ['--color-text-muted', '--color-raised', 4.5, 'Tags and labels'],
  ['--color-accent', '--color-page', 4.5, 'Accent word on the page'],
  ['--color-accent', '--color-surface', 4.5, 'Accent word and links on cards'],
  ['--color-accent', '--color-inset', 4.5, 'Live numbers'],
  ['--color-accent-strong', '--color-surface', 4.5, 'Hovered accent links'],
  ['--color-ok-text', '--color-surface', 4.5, 'Green labels'],
  ['--color-on-accent', '--color-dark', 4.5, 'Chosen tab'],
  ['--color-on-dark', '--color-dark', 4.5, 'Headings on dark, primary button'],
  ['--color-on-dark-body', '--color-dark', 4.5, 'Text on dark'],
  ['--color-on-dark-muted', '--color-dark', 4.5, 'Supporting text on dark'],
  ['--color-on-dark-body', '--color-dark-raised', 4.5, 'Buttons on dark'],
  ['--color-accent-on-dark', '--color-dark', 4.5, 'Accent word on dark'],
  ['--color-ok', '--color-surface', 3, 'Live dot'],
]

/** The main font: the first @font-face in fonts.css. */
export function mainFont(css: string) {
  const face = css.slice(css.indexOf('@font-face'))
  const family = /font-family:\s*['"]?([^'";]+)/.exec(face)?.[1] ?? ''
  const weight = /font-weight:\s*([^;]+);/.exec(face)?.[1] ?? '400'
  const path = /url\(['"]?(?:\.\.\/)*([^'")]+)/.exec(face)?.[1] ?? ''
  const stem =
    path
      .split('/')
      .pop()
      ?.replace(/\.\w+$/, '') ?? ''
  return {
    family,
    weight,
    /** From the project folder. */ path,
    /** Whether a built file, which carries a hash, is this font. */
    matches: (file: string) => (file.split('/').pop() ?? '').startsWith(`${stem}-`) && file.endsWith('.woff2'),
  }
}
