// Prints src/content/cv.ts to public/cv/Nawfal-Imran-CV.pdf (A4, real text, live links) and a small
// picture of page 1 for the /cv/ page. Run by hand after changing the CV: node scripts/cv.mjs [extra-dir]
// Needs Google Chrome and pdftoppm. extra-dir also receives the PDF and its HTML and Markdown sources.
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as cv from '../src/content/cv.ts'
import { mainFont, parseTheme } from '../src/theme/parse.ts'
import { EMAIL, JOB_TITLE, LINKS, NAME, SITE_URL } from '../src/site.ts'

const theme = parseTheme(readFileSync(new URL('../src/theme/tokens.css', import.meta.url), 'utf8')).values
const type = mainFont(readFileSync(new URL('../src/theme/fonts.css', import.meta.url), 'utf8'))
const ink = (name) => theme[name]
const root = fileURLToPath(new URL('..', import.meta.url))
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const tmp = mkdtempSync(join(tmpdir(), 'cv-'))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const bare = (u) => u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
const a = (href, label = bare(href)) => `<a href="${href}">${esc(label)}</a>`
const headline = `${JOB_TITLE} · 4+ years · Available for remote work`

const lines = (ls) => `<ul>${ls.map(([l, t]) => `<li><b>${esc(l)}</b> ${esc(t)}</li>`).join('')}</ul>`
const block = (b) =>
  (b.name ? `<div class="bh"><h4>${esc(b.name)}</h4><p class="meta">${esc(b.meta)}</p></div>` : '') + lines(b.lines)
const row = (title, when) => `<div class="row"><h3>${title}</h3><span class="when">${esc(when)}</span></div>`

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${NAME} · ${JOB_TITLE} · CV</title><meta name="author" content="${NAME}">
<style>
@font-face{font-family:'${type.family}';font-weight:${type.weight};src:url(data:font/woff2;base64,${readFileSync(join(root, type.path)).toString('base64')})}
@page{size:A4;margin:11mm 14mm 10mm}
*{box-sizing:border-box;margin:0;padding:0}
body{color:${ink('--color-text')};font:500 9pt/1.45 '${type.family}',sans-serif;font-variant-ligatures:none;word-spacing:.05em}
a{color:inherit;text-decoration:none}
h1{font-size:25pt;font-weight:800;letter-spacing:-.02em;line-height:1}
.role{margin-top:5px;font-size:10.6pt;font-weight:700;color:${ink('--color-accent')}}
.contact{margin-top:5px;color:${ink('--color-text-muted')};font-size:8.3pt}
.contact span{padding:0 5px;color:${ink('--color-line-dark-strong')}}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:12px 0 11px;padding:9px 0;border:solid ${ink('--color-line')};border-width:1px 0}
.stats b{display:block;font-size:13.5pt;font-weight:800;letter-spacing:-.03em;line-height:1.15;color:${ink('--color-accent')}}
.stats p{margin-top:2px;font-size:8pt;line-height:1.35;color:${ink('--color-text-muted')}}
h2{margin:11px 0 5px;font-size:8.2pt;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${ink('--color-accent')};break-after:avoid}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;break-after:avoid}
h3{font-size:10.4pt;font-weight:800;letter-spacing:-.015em}
.when{font-weight:700;white-space:nowrap}
h4{font-size:9.7pt;font-weight:800}
.meta{color:${ink('--color-text-muted')};font-size:8.4pt}
.bh{margin-top:6px;break-inside:avoid;break-after:avoid}
.job+.job{margin-top:9px}
ul{margin-top:2px;list-style:none}
li{position:relative;margin-top:2.4px;padding-left:12px;break-inside:avoid}
li::before{content:'•';position:absolute;left:1px;color:${ink('--color-accent')};font-weight:800}
.skills p{display:grid;grid-template-columns:98px 1fr;gap:8px;margin-top:1.8px}
.keep{break-inside:avoid}
</style></head><body>
<header><h1>${NAME}</h1><p class="role">${headline}</p>
<p class="contact">${[a(`mailto:${EMAIL}`, EMAIL), a(SITE_URL), a(LINKS.linkedin), a(LINKS.github)].join('<span>·</span>')}</p></header>
<section class="stats">${cv.cvStats.map(([v, l]) => `<div><b>${v}</b><p>${esc(l)}</p></div>`).join('')}</section>
<h2 style="margin-top:0">Summary</h2><p><b>${esc(cv.cvSummary.lead)}</b> ${esc(cv.cvSummary.text)}</p>
<h2>Experience</h2>
${cv.cvJobs
  .map(
    (j) =>
      `<section class="job">${row(`${esc(j.role)} · ${esc(j.company)}`, j.when)}<p class="meta">${esc(j.meta)}${j.link ? ` · ${a(j.link[1], j.link[0])}` : ''}</p>${j.blocks.map(block).join('')}</section>`,
  )
  .join('')}
<section class="job keep">${cv.cvEarlier.map((e) => `<div class="row"><p><b>${esc(e.role)}.</b> ${esc(e.text)}</p><span class="when">${e.when}</span></div>`).join('')}</section>
<section class="keep"><h2>Projects</h2>${lines(cv.cvProjects.map((p) => [`${p.name}.`, p.text]))}</section>
<section class="skills keep"><h2>Skills</h2>${cv.cvSkills.map(([g, i]) => `<p><b>${g}</b><span>${esc(i.join(', '))}</span></p>`).join('')}</section>
<section class="keep"><h2>Education</h2>${row(`${cv.cvEducation.degree} · ${cv.cvEducation.school}`, cv.cvEducation.when)}<p class="meta">${cv.cvEducation.text}</p></section>
</body></html>`

const md = [
  `# ${NAME}`,
  `**${headline}**`,
  [
    `[${EMAIL}](mailto:${EMAIL})`,
    `[${bare(SITE_URL)}](${SITE_URL})`,
    `[LinkedIn](${LINKS.linkedin})`,
    `[GitHub](${LINKS.github})`,
  ].join(' · '),
  cv.cvStats.map(([v, l]) => `- **${v}** ${l}`).join('\n'),
  '## Summary',
  `${cv.cvSummary.lead} ${cv.cvSummary.text}`,
  '## Experience',
  ...cv.cvJobs.flatMap((j) => [
    `### ${j.role} · ${j.company}`,
    `${j.when} · ${j.meta}`,
    ...j.blocks.flatMap((b) => [
      ...(b.name ? [`#### ${b.name}`, b.meta] : []),
      b.lines.map(([l, t]) => `- **${l}** ${t}`).join('\n'),
    ]),
  ]),
  '### Earlier',
  cv.cvEarlier.map((e) => `- **${e.role}** · ${e.when}: ${e.text}`).join('\n'),
  '## Projects',
  cv.cvProjects.map((p) => `- **${p.name}:** ${p.text}`).join('\n'),
  '## Skills',
  cv.cvSkills.map(([g, i]) => `- **${g}:** ${i.join(', ')}`).join('\n'),
  '## Education',
  `**${cv.cvEducation.degree}**, ${cv.cvEducation.school} · ${cv.cvEducation.when} · ${cv.cvEducation.text}`,
].join('\n\n')

const src = join(tmp, 'cv.html')
const pdf = join(root, 'public/cv/Nawfal-Imran-CV.pdf')
writeFileSync(src, html)
execFileSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${join(tmp, 'p')}`,
    `--print-to-pdf=${pdf}`,
    pathToFileURL(src).href,
  ],
  { stdio: 'ignore', timeout: 60000 },
)
execFileSync('pdftoppm', [
  '-r',
  '110',
  '-f',
  '1',
  '-l',
  '1',
  '-singlefile',
  '-jpeg',
  '-jpegopt',
  'quality=86',
  pdf,
  join(root, 'public/cv/preview'),
])
const extra = process.argv[2]
if (extra) {
  copyFileSync(pdf, join(extra, 'Nawfal-Imran-CV.pdf'))
  writeFileSync(join(extra, 'Nawfal-Imran-CV.html'), html)
  writeFileSync(join(extra, 'cv-content.md'), md + '\n')
}
console.log('CV printed')
