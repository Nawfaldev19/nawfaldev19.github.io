// Minimal Markdown → HTML for the CV text (public/cv/cv-content.md): headings, paragraphs,
// "- " lists, **bold**, *em* and [links](url). Everything is HTML-escaped first.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Allowed link targets: http(s), mailto and site-relative paths (not protocol-relative "//host").
const SAFE_HREF = /^(https?:|mailto:|\/(?!\/))/
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

const emphasis = (s) =>
  s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')

// Emphasis applies to plain text and link labels only, never inside an href.
function inline(text) {
  const src = esc(text)
  let out = ''
  let last = 0
  for (const m of src.matchAll(LINK)) {
    out += emphasis(src.slice(last, m.index))
    const href = SAFE_HREF.test(m[2]) ? m[2] : '#'
    out += `<a href="${href}">${emphasis(m[1])}</a>`
    last = m.index + m[0].length
  }
  return out + emphasis(src.slice(last))
}

export function markdownToHtml(md) {
  const out = []
  let para = []
  let list = null
  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`)
    para = []
  }
  const flushList = () => {
    if (list) out.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join('')}</ul>`)
    list = null
  }
  for (const raw of md.replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    const line = raw.trimEnd()
    const h = /^(#{1,6})\s+(.*)$/.exec(line)
    if (h) {
      flushPara()
      flushList()
      const lvl = h[1].length
      // Section headings get an id so the CV page can link to them.
      const id = lvl === 2 ? ` id="${h[2].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}"` : ''
      out.push(`<h${lvl}${id}>${inline(h[2])}</h${lvl}>`)
    } else if (/^\s*[-*]\s+/.test(line)) {
      flushPara()
      ;(list ??= []).push(line.replace(/^\s*[-*]\s+/, ''))
    } else if (!line.trim()) {
      flushPara()
      flushList()
    } else if (list) {
      list[list.length - 1] += ' ' + line.trim()
    } else {
      para.push(line.trim())
    }
  }
  flushPara()
  flushList()
  return out.join('\n')
}
