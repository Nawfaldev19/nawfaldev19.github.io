import type { ReactNode } from 'react'
import { editors, reportPerformance, tixters } from '../content/cases'
import { Bars, DataPanel, Shot, WorkRow, type Bar, type WorkRowData } from '../components/WorkCard'
import { ContactCta, HeroCta } from '../components/Contact'
import { LINKS, NAME } from '../site'

const facts: [string, ReactNode][] = [
  ['Now', 'Senior Full Stack Developer at DeltaLabs'],
  ['Also', 'Lead Developer of Tixters, a live ticketing platform'],
  [
    'Start',
    <>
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
    note: 'Measured locally · queries after: counted from the code',
    summary: 'Database queries per load: 12,000+ before, about 9 after.',
    bars: [
      { label: 'Before', value: '12,000+', kind: 'old', left: 0, width: logPos(12000) },
      { label: 'After', value: '~9', kind: 'new', left: 0, width: logPos(9) },
    ],
  },
  {
    big: '500+',
    what: 'merged PRs I contributed to, on a healthcare platform',
    method: '/work/editors/#what-changed',
    note: '350+ of them my own, across four codebases',
    summary: '500+ merged pull requests contributed to, 350+ of them my own.',
    bars: [
      { label: 'All', value: '500+', kind: 'old', left: 0, width: 92 },
      { label: 'Mine', value: '350+', kind: 'own', left: 0, width: 64.4 },
    ],
  },
  {
    big: '40–56 fps',
    what: 'editing large diagrams, up from under 10',
    method: '/work/editors/#what-changed',
    note: 'Measured with React Scan, same diagrams, in production',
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
    bigNote: "of the organiser app's code, by git blame",
    stats: [
      ['98%', 'of the door app'],
      ['104 of 206', 'merged PRs'],
    ],
    context: 'Tixters · live ticketing platform · lead developer',
    title: 'From idea to a live ticketing platform',
    rows: [
      ['Problem', 'Organisers needed one place to create an event, sell tickets, run the door and get paid.'],
      ['Call', 'On a live event, only venue, time and seating lock, and everything else stays editable.'],
      ['Built', "The canvas seat-map engine that became the platform's shared seat-map package."],
    ],
    tags: ['React + Vite', 'Konva', 'Rails GraphQL'],
    figure: (
      <Shot
        src="/img/tixters/02-event-wizard-seating.jpg"
        alt="Tixters event wizard, seating step"
        width={1440}
        height={900}
        label="Event wizard · seating · demo data"
      />
    ),
  },
  {
    slug: reportPerformance.slug,
    path: reportPerformance.path,
    big: '11×',
    bigNote: 'faster finance report, measured locally',
    stats: [
      ['7 of 7', 'slow reports optimised'],
      ['2', 'regressions caught by a JSON comparison'],
    ],
    context: 'Field-sales and installation platform · senior full stack developer',
    title: reportPerformance.title,
    rows: [
      ['Problem', 'The finance report fired more than 12,000 database queries every time it loaded.'],
      ['Call', 'I treated "the output must not change" as the one hard rule, and trusted data, not code review.'],
      ['Result', 'All 7 slow reports optimised in under two weeks of work; a JSON comparison caught 2 regressions.'],
    ],
    tags: ['Rails', 'PostgreSQL', 'AI-assisted'],
    figure: (
      <DataPanel
        label="Finance report · queries per load"
        head={
          <>
            <span data-count>12,000+</span> <span className="to">→</span> <em data-count>~9</em>
          </>
        }
        summary="Before: 12,000+ database queries per load, measured. After: about 9, counted from the code."
        bars={[
          { label: 'Before', value: '12,000+', kind: 'old', left: 0, width: logPos(12000) },
          { label: 'After', value: '~9', kind: 'new', left: 0, width: logPos(9) },
        ]}
        ticks={[
          [0, '1'],
          [20, '10'],
          [40, '100'],
          [60, '1k'],
          [80, '10k'],
          [100, '100k'],
        ]}
        source="Log scale · before measured, after counted from the code"
      />
    ),
  },
  {
    slug: editors.slug,
    path: editors.path,
    big: '40–56 fps',
    bigNote: 'editing large diagrams, up from under 10',
    stats: [
      ['~200', 'files in the React Flow 11→12 upgrade'],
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
      ['Result', '40–56 fps on the same diagrams. The upgrade (about 200 files) shipped in all three codebases on one day.'],
    ],
    tags: ['React Flow', 'TypeScript', 'Performance'],
    figure: (
      <DataPanel
        label="Diagram editor · frames per second"
        head={
          <>
            <span>&lt;10</span> <span className="to">→</span> <em data-count>40–56</em>
          </>
        }
        summary="Before: under 10 frames per second. After: 40–56 frames per second."
        bars={[
          { label: 'Before', value: '<10', kind: 'old', left: 0, width: 15 },
          { label: 'After', value: '40–56', kind: 'new', left: 66.7, width: 26.7 },
        ]}
        ticks={[
          [0, '0'],
          [25, '15'],
          [50, '30'],
          [75, '45'],
          [100, '60'],
        ]}
        source="Measured with React Scan on the same diagrams, in production"
      />
    ),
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
    title: 'Lead Developer',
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

const moreWork: { title: string; text: string; href?: string }[] = [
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
    text: 'Compared 9 mobile stacks, then built a design system and a clickable prototype of every admin screen.',
  },
  {
    title: 'Open-source demos',
    text: 'Ten small public projects with tests. Live Canvas, a multi-user diagram editor, has a live demo.',
    href: LINKS.github,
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
  { q: 'Which hours can you work?', a: 'Flexible hours.' },
  { q: 'How do you communicate?', a: 'Written first: tickets, docs and short updates, with calls when they help.' },
  { q: 'When can you start?', a: 'Now.' },
  {
    q: 'Can I see your client work?',
    a: "Client names, code and data stay private. I'm happy to walk through the work on a call.",
  },
]

function SectionHead({ id, n, title, intro }: { id: string; n: string; title: string; intro?: string }) {
  return (
    <header className="sec-head">
      <p className="sec-n" aria-hidden="true">
        {n}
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

function Readout() {
  return (
    <aside className="readout" aria-label="Measured results" data-rv>
      <div className="frame">
        <div className="frame-bar" aria-hidden="true">
          <span className="frame-dots">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="frame-pill">Measured results · before → after</span>
        </div>
        <ul className="frame-body readout-list">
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
      </div>
    </aside>
  )
}

export function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero-grid">
          <div className="hero-main">
            <div className="who">
              <img
                src="/img/photo.jpg"
                width={104}
                height={104}
                alt={`Portrait of ${NAME}`}
                fetchPriority="high"
              />
              <div>
                <p className="who-name">{NAME}</p>
                <p className="who-line">
                  <span className="dot" aria-hidden="true"></span>Senior Full Stack Developer · 4+ years · Available
                  for remote work
                </p>
              </div>
            </div>
            <h1 id="hero-h">
              Full-stack developer who takes products from idea to production: design, build and{' '}
              <span className="h1-hot">
                ship.
                <svg className="scribble" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="M3 9.5c18-4.6 39-6.4 60-5.6 17 .7 33 2.6 54 1.1" />
                </svg>
              </span>
            </h1>
            <p className="lede">React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.</p>
            <HeroCta />
            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Readout />
        </div>
      </section>

      <section className="sec" id="work" aria-labelledby="work-h">
        <div className="wrap sec-grid">
          <SectionHead id="work-h" n="01" title="Selected work" />
          <div className="work">
            {work.map((w) => (
              <WorkRow key={w.slug} w={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="experience" aria-labelledby="xp-h">
        <div className="wrap sec-grid">
          <SectionHead id="xp-h" n="02" title="Experience" />
          <ol className="xp">
            {jobs.map((j) => (
              <li className="job" key={j.title} data-rv>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="co">{j.co}</p>
                  {j.points ? (
                    <details className="job-more wide">
                      <summary>
                        <span className="chev" aria-hidden="true"></span>Highlights
                      </summary>
                      <ul className="job-pts">
                        {j.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="more-h">
        <div className="wrap sec-grid">
          <SectionHead id="more-h" n="03" title="More work" />
          <Fold label="Four smaller pieces, plus an LLM feature">
            <p className="intro">Smaller pieces. The demos are open source.</p>
            <div className="list2">
              {moreWork.map((w) => (
                <div className="item" key={w.title} data-rv>
                  <h3>{w.href ? <a href={w.href}>{w.title}</a> : w.title}</h3>
                  <p>{w.text}</p>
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
        <div className="wrap sec-grid">
          <SectionHead id="how-h" n="04" title="How I work with AI" />
          <Fold label="Plan, gates, evidence: four rules">
            <p className="intro">Written the way I write tickets: plan, gates, evidence.</p>
            <div className="list2">
              {aiWork.map((w) => (
                <div className="item" key={w.title} data-rv>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </Fold>
        </div>
      </section>

      <section className="sec" aria-labelledby="about-h">
        <div className="wrap sec-grid">
          <SectionHead id="about-h" n="05" title="About" />
          <div className="split">
            <div id="about">
              <p className="about">
                4+ years shipping production software. At DeltaLabs I've worked on a healthcare data platform since
                2023, a field-sales platform from March to May 2026, and a clinic practice-management platform since
                June 2026. I've also led a ticketing product as a side project with a small team. I started out building
                games in Unity, and I still build small games for fun.
              </p>
            </div>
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

      <section id="contact" className="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 id="contact-h">
            Hiring a senior full-stack developer? <span className="hot">Email me.</span>
          </h2>
          <ContactCta />
        </div>
      </section>
    </main>
  )
}
