// The rules behind theme-check.mjs, kept apart so theme-check.test.mjs can prove each one works.
import postcss from 'postcss'
import { PAIRS, contrast, parseTheme } from '../src/theme/parse.ts'

const NAMED =
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'
const COLOUR = new RegExp(
  `#[0-9a-f]{3,8}\\b|\\b(?:rgba?|hsla?|hwb|lab|lch|oklch|oklab|color)\\(|(?<![\\w-])(?:${NAMED.split(' ').join('|')})(?![\\w-])`,
  'i',
)
const TAKES_COLOUR = /colou?r|background|border|outline|fill|stroke|shadow|filter|decoration|^--/i
const RAW_TOKEN = /var\(\s*--(?:white|black|(?:paper|ink|ember|leaf|cool)-\d+)\b/
const LENGTH = /(?<![\w.-])[-+]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|lh|vw|vh|svh|dvh|vmin|vmax|pt|cm|mm|in)\b/g

const FAMILIES = /^--(color|text|title|font|weight|leading|tracking|space|size|radius|shadow|time|ease|layer)-/
/** Which kinds of token each property may use. */
const ALLOWED = [
  [/^font-size$/, 'text title'],
  [/^font-family$/, 'font'],
  [/^font-weight$/, 'weight'],
  [/^font$/, 'weight text title leading font'],
  [/^line-height$/, 'leading'],
  [/^letter-spacing$/, 'tracking'],
  [/radius$/, 'radius'],
  [/shadow$/, 'shadow color'],
  [/^z-index$/, 'layer'],
  [/^(transition|animation)/, 'time ease'],
  [/^(grid-gap|gap|row-gap|column-gap|(scroll-)?(padding|margin)(-\w+)*)$/, 'space size'],
  [/^((border|outline|background)-)?color$|^(fill|stroke)$/, 'color'],
]

/** Remove every var(...), following nested brackets. */
function withoutVars(value) {
  let out = ''
  for (let i = 0; i < value.length; i++) {
    if (!value.startsWith('var(', i)) {
      out += value[i]
      continue
    }
    for (let depth = 0; i < value.length; i++) {
      if (value[i] === '(') depth++
      if (value[i] === ')' && --depth === 0) break
    }
  }
  return out
}
const kebab = (p) => (p.startsWith('--') ? p : p.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()))

/** What is wrong with one declaration, or null. `drawing`: a demo drawn to scale, checked for colour and fonts only. */
export function checkValue(property, value, drawing = false) {
  const prop = kebab(property)
  const plain = value.replace(/url\([^)]*\)/g, '')
  const rest = withoutVars(plain).trim()
  const lengths = (rest.match(LENGTH) ?? []).filter((l) => parseFloat(l) !== 0)

  if (TAKES_COLOUR.test(prop) && !/mask/.test(prop) && COLOUR.test(plain.replace(/--[\w-]+/g, ''))) return 'raw colour'
  if (/url\("?data:[^)]*%23[0-9a-f]{3,8}/i.test(value) && !/mask/.test(prop)) return 'raw colour in a picture'
  if (prop === 'color')
    for (const [, name] of value.matchAll(/var\(\s*(--color-[\w-]+)/g))
      if (!/^--color-(text|on-|accent$|accent-strong|accent-on-dark|ok-text)/.test(name))
        return `${name} is not a text colour`
  const kinds = ALLOWED.find(([p]) => p.test(prop))?.[1].split(' ')
  for (const [, name] of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
    const kind = FAMILIES.exec(name)?.[1]
    if (kinds && kind && !kinds.includes(kind)) return `${name} is the wrong kind of token`
  }
  if (RAW_TOKEN.test(value)) return 'raw colour token (use a --color-* role)'
  if (prop === 'font-family' && !/^(inherit)?$/.test(rest)) return 'raw font family'
  if (prop === 'font' && !drawing && !/^(italic|inherit|\/|,|\s)*$/.test(rest)) return 'raw value in a font'
  if (drawing) return null
  if (prop === 'font-size' && !/^(inherit)?$/.test(rest)) return 'raw text size'
  if (prop === 'font-weight' && !/^(inherit)?$/.test(rest)) return 'raw weight'
  if (prop === 'line-height' && !/^(inherit|normal)?$/.test(rest)) return 'raw line height'
  if (prop === 'letter-spacing' && !/^(inherit|normal|0)?$/.test(rest)) return 'raw letter spacing'
  if (/^border(-\w+)*-radius$/.test(prop) && !/^(inherit|0|\/|\s)*$/.test(rest)) return 'raw corner'
  if (prop === 'z-index' && !/^(auto|0)?$/.test(rest)) return 'raw layer'
  if (/shadow$|^filter$|^backdrop-filter$/.test(prop) && lengths.some((l) => Math.abs(parseFloat(l)) > 2))
    return 'raw shadow'
  if (/^(transition|animation)/.test(prop)) {
    if (/(?<![\w.-])(?!0m?s)(?:\d*\.)?\d+m?s\b/.test(rest)) return 'raw time'
    if (
      /(?<![\w-])(ease|ease-in|ease-out|ease-in-out|step-start|step-end)(?![\w-])|(cubic-bezier|steps|linear)\(/.test(
        rest,
      )
    )
      return 'raw easing'
    if (prop === 'transition' && value !== 'none' && !/^inherit$/.test(value))
      for (const part of value.split(/,(?![^(]*\))/)) if (!/--ease-|\blinear\b/.test(part)) return 'missing easing'
  }
  if (/^(grid-gap|gap|row-gap|column-gap|text-indent|(scroll-)?(padding|margin)(-\w+)*)$/.test(prop)) {
    if (!/^scroll/.test(prop) && lengths.some((l) => !/^[-+]?1px$/.test(l))) return 'raw space'
  }
  if (prop.startsWith('--') && parseFloat(rest) !== 0 && /^[-+]?(?:\d*\.)?\d+(px|rem|em|ms|s)$/.test(rest))
    return 'raw value kept in a local variable'
  return null
}

/** Problems in one stylesheet: [line, text][]. */
export function checkCss(css, { edges, drawing = false }) {
  const problems = []
  const root = postcss.parse(css)
  root.walkDecls((d) => {
    const next = d.next()
    const beside = next?.type === 'comment' && next.source.start.line === d.source.end.line ? next.text : ''
    const inside = /\/\*\s*(one-off:[^*]*)/.exec(d.raws.value?.raw ?? '')?.[1] ?? ''
    const oneOff = /^one-off:\s*(.*)$/.exec(beside || inside.trim())
    if (oneOff && oneOff[1].length > 7) return
    if (oneOff) problems.push([d.source.start.line, 'a one-off needs its reason'])
    if (d.prop.startsWith('--m-')) return // The node-editor demo previews a page in its own two themes.
    const wrong = checkValue(d.prop, d.value, drawing)
    if (wrong) problems.push([d.source.start.line, `${wrong} in "${d.prop}: ${d.value.replace(/\s+/g, ' ')}"`])
  })
  if (!drawing)
    root.walkAtRules(/^(media|container)$/, (r) => {
      for (const [, name, size] of r.params.matchAll(/([a-z-]+)\s*(?:[:<>]=?|=)\s*((?:\d*\.)?\d+[a-z]+)/g)) {
        const known = /height/.test(name) ? edges.tall : edges.wide
        if (!/px$/.test(size) || !known.has(parseFloat(size)))
          problems.push([r.source.start.line, `${name}: ${size} isn't a screen size in the theme`])
      }
    })
  return problems
}

/** Problems in inline styles and drawing attributes of a .tsx or .ts file. */
export function checkCode(code, drawing = false) {
  const problems = []
  const line = (i) => code.slice(0, i).split('\n').length
  const skip = (i) => /one-off: .{8}/.test(code.split('\n')[line(i) - 1])
  for (const m of code.matchAll(/style=\{\{/g)) {
    let end = m.index + 7
    for (let depth = 1; depth && ++end < code.length;) depth += code[end] === '{' ? 1 : code[end] === '}' ? -1 : 0
    const block = code.slice(m.index + 8, end)
    for (const p of block.matchAll(
      /\b(fontSize|padding\w*|margin\w*|gap|borderRadius|lineHeight|fontWeight|zIndex)\s*:\s*[^,'"}]*\?\s*-?\d/g,
    ))
      if (!skip(m.index)) problems.push([line(m.index + 8 + p.index), `raw values in "${p[1]}"`])
    for (const c of block.matchAll(/(['"`])([^'"`]*)\1/g))
      if (COLOUR.test(c[2].replace(/--[\w-]+/g, '')) && !skip(m.index))
        problems.push([line(m.index + 8 + c.index), `raw colour '${c[2]}'`])
    for (const p of block.matchAll(/([\w'-]+)\s*:\s*(?:(['"`])([^'"`]*)\2|(-?\d+(?:\.\d+)?))/g)) {
      const prop = p[1].replace(/'/g, '')
      const value = p[3] ?? (/weight|height|index|opacity/i.test(prop) ? p[4] : `${p[4]}px`)
      const wrong = checkValue(prop, value.replace(/\$\{[^}]*\}/g, ''), drawing)
      if (wrong && !skip(m.index)) problems.push([line(m.index + 8 + p.index), `${wrong} in "${prop}: ${value}"`])
    }
  }
  // Styles set from a script, or kept in an object before use.
  for (const m of code.matchAll(/\.style\.(\w+)\s*=\s*(['"`])([^'"`]*)\2/g)) {
    const wrong = checkValue(m[1], m[3].replace(/\$\{[^}]*\}/g, ''), drawing)
    if (wrong && !skip(m.index)) problems.push([line(m.index), `${wrong} in "${m[1]}: ${m[3]}"`])
  }
  for (const m of code.matchAll(
    /(?<![\w'"-])(color|background|backgroundColor|borderRadius|boxShadow|fontSize|fontWeight|lineHeight|letterSpacing|zIndex|padding|margin|gap)\s*:\s*(?:(['"`])([^'"`]*)\2|(\d+(?:\.\d+)?)(?=\s*[,}\n]))/g,
  )) {
    const value = m[3] ?? (/weight|height|index/i.test(m[1]) ? m[4] : `${m[4]}px`)
    const wrong = checkValue(m[1], value.replace(/\$\{[^}]*\}/g, ''), drawing)
    const text = `${wrong} in "${m[1]}: ${value}"`
    const at = line(m.index)
    if (wrong && !skip(m.index) && !problems.some(([l, t]) => l === at && t === text)) problems.push([at, text])
  }
  for (const m of code.matchAll(/setProperty\(\s*['"]([a-z-]+)['"],\s*['"]([^'"]*)['"]/g)) {
    const wrong = checkValue(m[1], m[2], drawing)
    if (wrong && !skip(m.index)) problems.push([line(m.index), `${wrong} in "${m[1]}: ${m[2]}"`])
  }
  // Canvas drawings: theme colours, and no text under 12px.
  if (!drawing) {
    for (const m of code.matchAll(/\.(?:fill|stroke)Style\s*=\s*['"]([^'"]*)['"]/g))
      if (COLOUR.test(m[1]) && !skip(m.index)) problems.push([line(m.index), `raw colour '${m[1]}' on a canvas`])
    for (const m of code.matchAll(/\.font\s*=\s*['"`](?:\$\{)?(?:\d{3} )?(\d+(?:\.\d+)?)/g))
      if (+m[1] < 12) problems.push([line(m.index), `canvas text at ${m[1]}px, needs 12`])
    for (const m of code.matchAll(
      /\beasing:\s*['"](ease[\w-]*|cubic-bezier[^'"]*)|animate\([^;]*?\b(?:visualDuration|duration):\s*[\d.]+/g,
    ))
      if (!skip(m.index)) problems.push([line(m.index), `raw motion: ${m[0]}`])
    for (const m of code.matchAll(/\bfontSize=(?:"|\{)[\d.]+/g))
      if (!skip(m.index)) problems.push([line(m.index), `raw text size: ${m[0]}`])
  }
  for (const m of code.matchAll(/(?<![\w-])(fill|stroke|stopColor|color|background)=(?:\{?)(["'`])([^"'`]+)\2/g))
    if (COLOUR.test(m[3].replace(/--[\w-]+/g, '')) && !skip(m.index))
      problems.push([line(m.index), `raw colour in ${m[1]}="${m[3]}"`])
  for (const m of code.matchAll(/["'`(]#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?=["'`)])/g)) {
    if (/(?:href=\{?|to=\{?|[sS]elector(?:All)?\(|closest\(|matches\()$/.test(code.slice(0, m.index))) continue // #add is an address, not a colour.
    const text = code.split('\n')[line(m.index) - 1]
    if (!/theme-color|^\s*(\/\/|\*)/.test(text) && !skip(m.index))
      problems.push([line(m.index), `raw colour: ${text.trim()}`])
  }
  return problems
}

/** Problems inside the theme file itself. */
export function checkTokens(css) {
  const theme = parseTheme(css)
  const problems = []
  for (const g of theme.groups)
    for (const t of g.tokens) {
      const obvious = g.area === 'Raw colours' || g.name === 'Steps' // Their names already say it all.
      if (!obvious && !t.use) problems.push(`${t.name} needs a note saying what it is for`)
      if (g.area === 'Colour roles' && !/^var\(--[\w-]+\)$/.test(t.value))
        problems.push(`${t.name} must point at a raw colour`)
    }
  for (const s of theme.screens) {
    for (const t of s.tokens)
      if (!(t.name in theme.values)) problems.push(`${t.name} is set for ${s.name} but has no default`)
    for (const m of s.query.matchAll(/[a-z-]+:\s*(\d+)px/g))
      if (!(/height/.test(m[0]) ? theme.tall : theme.wide).has(+m[1]))
        problems.push(`${s.name} uses ${m[1]}px, which has no @edge note`)
  }
  for (const t of [...theme.groups, ...theme.screens].flatMap((g) => g.tokens)) {
    if (/^--(text|title)-/.test(t.name) && /rem\b/.test(t.value)) problems.push(`${t.name}: sizes are in px`)
    else if (
      /^--(text|title)-/.test(t.name) &&
      Math.min(...[...t.value.matchAll(/([\d.]+)px/g)].map((m) => +m[1])) < 12
    )
      problems.push(`${t.name}: ${t.value} is smaller than 12px`)
  }
  for (const [text, surface, least, where] of PAIRS) {
    const ratio = contrast(theme.values[text] ?? '', theme.values[surface] ?? '')
    if (!(ratio >= least)) problems.push(`${where}: contrast ${ratio.toFixed(2)}, needs ${least}`)
  }
  return problems
}
