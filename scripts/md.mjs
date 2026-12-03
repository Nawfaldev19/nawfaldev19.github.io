// Minimal Markdown → HTML for the CV text (public/cv/cv-content.md): headings, paragraphs,
// "- " lists, **bold**, *em* and [links](url). Everything is HTML-escaped first.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function inline(text) {
  return esc(text)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const safe = /^(https?:|mailto:|\/)/.test(href) ? href : '#'
      return `<a href="${safe}">${label}</a>`
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
}

export function markdownToHtml(md, { shiftHeadings = 0 } = {}) {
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
      const lvl = Math.min(6, h[1].length + shiftHeadings)
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`)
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
