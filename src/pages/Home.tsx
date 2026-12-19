import type { ReactNode } from 'react'
import { editors, reportPerformance, tixters } from '../content/cases'
import { Bars, FrameStrip, QueryShapes, SeatMap, WorkRow, type Bar, type WorkRowData } from '../components/WorkCard'
import { ContactCta, HeroCta } from '../components/Contact'
import { Quotes } from '../components/Quotes'
import { tixtersQuotes } from '../content/quotes'
import { LINKS, NAME } from '../site'
import * as si from 'simple-icons'
import { IconPause } from '../components/Icons'

const facts: [string, ReactNode][] = [
  ['Now', 'Senior Full Stack Developer at DeltaLabs'],
  ['Also', 'Lead Frontend & Product Engineer at Tixters, a live ticketing platform'],
  [
    'Start',
    <>
      <span className="dot" aria-hidden="true"></span>
      <em>Now</em> · open to remote roles
    </>,
  ],
]

// Log scale from 1 to 100k: position = log10(value) / 5.
const logPos = (v: number) => Math.round((Math.log10(v) / 5) * 1000) / 10

type Metric = {
  big: string
  what: string
  /** Where the method and caveats for this number live. */
  method: string
  note: string
  summary: string
  bars: Bar[]
}

const metrics: Metric[] = [
  {
    big: '11×',
    what: 'faster finance report',
    method: '/work/report-performance/#what-changed',
    note: 'Speed measured locally. Bars: queries per load, log scale; after counted from the code',
    summary: 'Database queries per load: 12,000+ before, about 9 after.',
    bars: [
      {
        label: 'Before',
        value: '12,000+',
        kind: 'old',
        left: 0,
        width: logPos(12000),
      },
      { label: 'After', value: '~9', kind: 'new', left: 0, width: logPos(9) },
    ],
  },
  {
    big: '500+',
    what: 'merged PRs I contributed to, on a healthcare platform',
    method: '/work/editors/#what-changed',
    note: '350+ of them my own',
    summary: '500+ merged pull requests I contributed to, 350+ of them my own.',
    bars: [
      { label: 'Mine', value: '350+', kind: 'new', left: 0, width: 64.4 },
      { label: 'All', value: '500+', kind: 'old', left: 0, width: 92 },
    ],
  },
  {
    big: '40–56 fps',
    what: 'editing large diagrams, up from under 10',
    method: '/work/editors/#what-changed',
    note: 'React Scan, same diagrams, in production',
    summary: 'Frames per second editing large diagrams: under 10 before, 40 to 56 after.',
    bars: [
      { label: 'Before', value: '<10', kind: 'old', left: 0, width: 15 },
      { label: 'After', value: '40–56', kind: 'new', left: 66.7, width: 26.7 },
    ],
  },
]

const work: WorkRowData[] = [
  {
    slug: tixters.slug,
    path: tixters.path,
    big: '86%',
    bigNote: "of the organiser app's code is mine, counted line by line",
    stats: [
      ['98%', 'of the door app'],
      ['104 of 206', 'merged PRs'],
      ['31 of 103', 'test files'],
    ],
    context: 'Tixters · live ticketing platform · lead frontend & product engineer',
    title: 'From idea to a live ticketing platform',
    rows: [
      ['Problem', 'Organisers needed one place to create an event, sell tickets, run the door and get paid.'],
      ['Call', 'On a live event, only venue, time and seating lock, and everything else stays editable.'],
      ['Built', "The canvas seat-map engine that became the platform's shared seat-map package."],
    ],
    tags: ['React + Vite', 'Konva', 'Rails GraphQL'],
    figure: <SeatMap />,
  },
  {
    slug: reportPerformance.slug,
    path: reportPerformance.path,
    stats: [
      ['7 of 7', 'slow reports optimised'],
      ['2', 'bugs caught before commit, output checked value by value'],
    ],
    context: 'Field-sales and installation platform · senior full stack developer',
    title: reportPerformance.title,
    rows: [
      ['Problem', 'The finance report fired more than 12,000 database queries every time it loaded.'],
      [
        'Call',
        'I made "the output must not change" the one hard rule, and checked it against real data before every commit.',
      ],
      [
        'Result',
        'All 7 slow reports optimised in under two weeks of work; a data comparison caught 2 bugs before commit.',
      ],
    ],
    tags: ['Rails', 'PostgreSQL', 'AI-assisted'],
    figure: <QueryShapes />,
  },
  {
    slug: editors.slug,
    path: editors.path,
    stats: [
      ['~200', 'files in a breaking library upgrade (React Flow 11→12)'],
      ['3', 'codebases released on the same day'],
    ],
    context: 'Multi-tenant healthcare data platform · in production',
    title: editors.title,
    rows: [
      [
        'Problem',
        'Large care-pathway diagrams ran below 10 fps, and a breaking library upgrade touched three codebases.',
      ],
      ['Call', 'I removed the causes of re-renders instead of tuning nodes one by one.'],
      [
        'Result',
        '40–56 fps on the same diagrams. The upgrade (about 200 files) shipped in all three codebases on one day.',
      ],
    ],
    tags: ['React Flow', 'TypeScript', 'Performance'],
    figure: <FrameStrip />,
  },
]

const jobs: { when: string; title: string; co: string; points?: string[] }[] = [
  {
    when: 'May 2023 – Present',
    title: 'Senior Full Stack Developer',
    co: 'DeltaLabs · full-time · an engineering studio building products for clients',
    points: [
      'Healthcare data platform: lead earlier, then reviewer and lead over the diagram editor. 500+ merged PRs I contributed to, 350+ of them my own, across four codebases.',
      'Clinic practice-management platform: digital consent end to end and clinical charting, in production.',
      'Field-sales platform: a finance report about 11× faster.',
    ],
  },
  {
    when: 'Jun 2025 – Present',
    title: 'Lead Frontend & Product Engineer',
    co: 'Tixters · a live ticketing platform, side project with a small team',
    points: [
      'Shaped the product with the owner as their direct contact, specified the June 2026 rebuild, built most of the staff-facing apps.',
    ],
  },
  {
    when: '2021 – 2023',
    title: 'Freelance client projects',
    co: 'Part-time · private client work: game development and web',
  },
  {
    when: 'Apr 2019 – May 2020',
    title: 'Game Developer (Unity)',
    co: 'vectographic · about a year part-time, plus a 3-month job',
  },
]

const moreWork: {
  title: string
  text: string
  href?: string
  links?: [string, string][]
}[] = [
  {
    title: 'Digital consent, end to end',
    text: "Consent-form builder and per-patient scheduling on a clinic platform, in production. Clients sign without a login; signed PDFs can't change.",
  },
  {
    title: 'A clinic data migration',
    text: 'Records moved off a system with no export: resumable tools and a second independent count that caught a data-loss bug.',
  },
  {
    title: 'Mobile discovery and prototype',
    text: 'Compared 9 mobile stacks, then built a design system and a clickable prototype of every admin screen: 0 broken interactions in 4,834 automated taps.',
  },
  {
    title: 'Open-source demos',
    text: 'Ten small public projects with tests. Live demos:',
    href: LINKS.github,
    links: [
      ['Live Canvas', 'https://live-canvas-web.onrender.com'],
      ['SVG Floorplan Studio', 'https://nawfaldev19.github.io/svg-floorplan-studio/'],
      ['React Inclusive UI', 'https://nawfaldev19.github.io/react-inclusive-ui/'],
    ],
  },
]

const aiWork = [
  {
    title: 'AI drafts, I decide',
    text: 'I plan the work. Agents implement it, and I review changes against a spec and tests before they merge.',
  },
  {
    title: 'Humans at the gates',
    text: 'Six roles per ticket and three approval gates: scope, go and ready. It has handled 50+ tickets.',
  },
  {
    title: 'Rules the agents follow',
    text: 'Agent guidelines for the codebases I work in: conventions, architecture, tests and what never to touch.',
  },
  {
    title: 'Measured, not claimed',
    text: "I quote speed-ups only where there's a before and after, like the 11× report.",
  },
]

const faq = [
  { q: 'Which hours can you work?', a: 'Comfortable working US hours.' },
  {
    q: 'How do you communicate?',
    a: 'Written first: tickets, docs and short updates, with calls when they help.',
  },
  {
    q: 'Can I see your client work?',
    a: "Client names, code and data stay private. I'm happy to walk through the work on a call.",
  },
]

function SectionHead({
  id,
  n,
  label,
  title,
  intro,
}: {
  id: string
  n: string
  label: string
  title: ReactNode
  intro?: string
}) {
  return (
    <header className="sec-head">
      <p className="sec-n" aria-hidden="true">
        {n} / {label}
      </p>
      <h2 id={id}>{title}</h2>
      {intro ? <p className="intro">{intro}</p> : null}
    </header>
  )
}

/** Below 641px this folds into a disclosure; on wider screens main.ts opens it and the summary is hidden. */
function Fold({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="m-fold wide">
      <summary>
        <span>{label}</span>
        <span className="chev" aria-hidden="true"></span>
      </summary>
      <div className="m-fold-body">{children}</div>
    </details>
  )
}

/** The three measured results as one strip under the hero: number, label, bars, caveat. */
function Proof() {
  return (
    <section className="proof" aria-label="Measured results" data-rv>
      <ul className="proof-list">
        {metrics.map((m, i) => (
          <li key={m.big}>
            <p className="ro-top">
              <span className="ro-big" data-count>
                {m.big}
              </span>
              <span className="ro-what">
                {m.what}
                <a className="fn" href={m.method}>
                  <sup aria-hidden="true">{i + 1}</sup>
                  <span className="vh"> (how this was measured)</span>
                </a>
              </span>
            </p>
            <p className="vh">{m.summary}</p>
            <Bars bars={m.bars} />
            <p className="src">{m.note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const [leadWork, ...otherWork] = work
const highlights = jobs.filter((j) => j.points)

// Skills strip: the CV's Skills section. Daily tools are bold wordmarks; others are icon pills.
const DAILY = ['React', 'TypeScript', 'React Flow', 'Ruby on Rails', 'GraphQL', 'PostgreSQL', 'MySQL', 'Git']
const OTHER: [string, { path: string } | null][] = [
  ['Next.js', si.siNextdotjs],
  ['Docker', si.siDocker],
  ['Sidekiq', si.siSidekiq],
  ['Stripe', si.siStripe],
  ['Supabase', si.siSupabase],
  ['Vercel', si.siVercel],
  ['Cloudflare', si.siCloudflare],
  ['Playwright', null],
]

function Marquee() {
  const items: { name: string; daily: boolean; icon: { path: string } | null }[] = []
  DAILY.forEach((name, i) => {
    items.push({ name, daily: true, icon: null })
    const o = OTHER[i]
    if (o) items.push({ name: o[0], daily: false, icon: o[1] })
  })
  return (
    <section className="marquee" aria-labelledby="mq-h" data-marquee>
      <p className="mq-label" id="mq-h">
        Skills · daily in bold
      </p>
      <div className="mq-view">
        <div className="mq-track">
          <ul className="mq-set" aria-labelledby="mq-h">
            {items.map((it) => (
              <li key={it.name} className={it.daily ? 'mq-word' : 'mq-pill'}>
                {it.icon ? (
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <path d={it.icon.path} />
                  </svg>
                ) : null}
                {it.name}
                {it.daily ? <span className="vh"> (daily)</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button className="mq-pause" type="button" aria-pressed="false" aria-label="Pause skills strip" hidden>
        <IconPause size={14} />
      </button>
    </section>
  )
}

export function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-top">
            <div className="hero-main">
              <h1 id="hero-h">
                <span className="h1-main">
                  Design, build and <em className="h1-hot">ship.</em>
                </span>{' '}
                <span className="h1-sub">Full-stack developer who takes products from idea to production.</span>
              </h1>
              <p className="lede">
                React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.
              </p>
              <HeroCta />
              <a className="hero-proof" href="/work/report-performance/">
                <span className="hp-k">Fast &amp; safe</span>
                <span>7 slow reports optimised in under 2 weeks; data checks caught 2 bugs first.</span>
                <span className="hp-go" aria-hidden="true">
                  →
                </span>
              </a>
              <ul className="trust" aria-label="How I work">
                <li>
                  <strong>Tested</strong> 40 unit tests on the seat-map engine, stress-tested at 5,760 seats
                </li>
                <li>
                  <strong>Checked</strong> output compared value by value before every commit
                </li>
                <li>
                  <strong>Owned</strong> I review every diff, test in the browser, and own the bugs
                </li>
              </ul>
            </div>
            <div className="hero-side">
              <figure className="portrait">
                <div className="portrait-ring">
                  <img src="/img/photo.jpg" width={264} height={264} alt={`Portrait of ${NAME}`} fetchPriority="high" />
                </div>
                <p className="float float-tr">
                  <span className="float-k">{facts[2][0]}</span>
                  <span className="float-v">{facts[2][1]}</span>
                </p>
                <p className="float float-bl">
                  <strong>4+</strong>
                  <span>years</span>
                </p>
              </figure>
              <dl className="facts-side">
                {facts.slice(0, 2).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <Proof />
        </div>
      </section>

      <Marquee />

      <section className="sec" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <SectionHead
            id="work-h"
            n="01"
            label="Work"
            title={
              <>
                Selected <em>work</em>
              </>
            }
          />
          <div className="work">
            <WorkRow w={leadWork} />
            {otherWork.map((w) => (
              <WorkRow key={w.slug} w={w} />
            ))}
            <Quotes quotes={tixtersQuotes} />
          </div>
        </div>
      </section>

      <section className="sec band" id="experience" aria-labelledby="xp-h">
        <div className="wrap">
          <SectionHead id="xp-h" n="02" label="Experience" title={<em>Experience</em>} />
          <ol className="xp" data-rv>
            {jobs.map((j) => (
              <li className="job" key={j.title}>
                <p className="when">{j.when}</p>
                <h3>{j.title}</h3>
                <p className="co">{j.co}</p>
              </li>
            ))}
          </ol>
          <details className="xp-more">
            <summary>
              <span className="chev" aria-hidden="true"></span>Highlights
            </summary>
            <div className="xp-hl">
              {highlights.map((j) => (
                <div key={j.title}>
                  <h3>{j.title}</h3>
                  <ul>
                    {j.points!.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      <section className="sec" aria-labelledby="more-h">
        <div className="wrap">
          <SectionHead
            id="more-h"
            n="03"
            label="More work"
            title={
              <>
                <em>More</em> work
              </>
            }
            intro="More shipped work. The demos are open source."
          />
          <Fold label="Four more pieces of shipped work, plus an LLM feature">
            <div className="cards" data-rv>
              {moreWork.map((w) => (
                <div className="item" key={w.title}>
                  <h3>{w.href ? <a href={w.href}>{w.title}</a> : w.title}</h3>
                  <p>{w.text}</p>
                  {w.links ? (
                    <ul className="demo-links">
                      {w.links.map(([t, h]) => (
                        <li key={h}>
                          <a href={h}>
                            {t} <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
            <p className="also">
              <em>Also:</em> an LLM step, in production, that splits dictated clinical notes into SOAP sections and
              writes summaries, with retries, an input cap and cleaned-up output.
            </p>
          </Fold>
        </div>
      </section>

      <section className="sec" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <SectionHead
            id="how-h"
            n="04"
            label="How I work"
            title={
              <>
                How I <em>work</em> with AI
              </>
            }
            intro="Written the way I write tickets: plan, gates, evidence."
          />
          <div className="cards" data-rv>
            {aiWork.map((w) => (
              <div className="item" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec closing" aria-labelledby="about-h">
        <div className="wrap">
          <SectionHead id="about-h" n="05" label="About" title={<em>About</em>} />
          <div className="split" data-rv>
            <p className="about" id="about">
              4+ years shipping production software. At DeltaLabs I've worked on a healthcare data platform since 2023,
              a field-sales platform from March to May 2026, and a clinic practice-management platform since June 2026.
              I've also led a ticketing product as a side project with a small team. I started out building games in
              Unity, and I still build small games for fun.
            </p>
            <div>
              <h3 className="faq-h">Working with me</h3>
              <div className="faqs">
                {faq.map((f) => (
                  <details className="faq" key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-band" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="contact">
            <h2 id="contact-h">
              Hiring a senior full-stack developer? <em className="hot">Email me.</em>
            </h2>
            <ContactCta />
          </div>
        </div>
      </section>
    </main>
  )
}
