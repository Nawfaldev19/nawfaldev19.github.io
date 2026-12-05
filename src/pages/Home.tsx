import type { ReactNode } from 'react'
import { editors, reportPerformance, tixters } from '../content/cases'
import { BarChart, Shot, WorkRow, type WorkRowData } from '../components/WorkCard'
import { ContactCta, HeroCta } from '../components/Contact'
import { LINKS, NAME } from '../site'

const sheet: { k: string; v: ReactNode; opt?: boolean }[] = [
  { k: 'Now', v: 'Senior Full Stack Developer at DeltaLabs' },
  { k: 'Experience', v: '4+ years shipping production software' },
  { k: 'Also', v: 'Lead Developer of Tixters, a live ticketing platform' },
  { k: 'Daily stack', v: 'React, TypeScript, Rails, GraphQL, PostgreSQL' },
  { k: 'Works', v: 'Written first: tickets, docs, short updates', opt: true },
  {
    k: 'Start',
    v: (
      <>
        <em>Now</em> · open to remote roles
      </>
    ),
  },
]

const results = [
  { big: '11×', small: 'faster finance report, measured locally; 12,000+ queries per load down to ~9, counted from the code' },
  { big: '500+', small: 'merged PRs I contributed to, 350+ of them my own, on a healthcare platform (1M+ patient lives)' },
  { big: '40–56 fps', small: 'editing large diagrams, up from under 10, measured with React Scan' },
]

// Log scale from 1 to 100k: position = log10(value) / 5.
const logPos = (v: number) => Math.round((Math.log10(v) / 5) * 1000) / 10

const work: WorkRowData[] = [
  {
    slug: tixters.slug,
    path: tixters.path,
    context: 'Tixters · live ticketing platform · lead developer',
    title: 'From idea to a live ticketing platform',
    result: "86% of the organiser app's code, by git blame",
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
      />
    ),
  },
  {
    slug: reportPerformance.slug,
    path: reportPerformance.path,
    context: 'Field-sales and installation platform · senior full stack developer',
    title: reportPerformance.title,
    result: '12,000+ database queries per load down to ~9 (counted from the code)',
    rows: [
      ['Problem', 'The finance report fired more than 12,000 database queries every time it loaded.'],
      ['Call', 'I treated "the output must not change" as the one hard rule, and trusted data, not code review.'],
      ['Result', 'All 7 slow reports optimised in under two weeks of work; a JSON comparison caught 2 regressions.'],
    ],
    tags: ['Rails', 'PostgreSQL', 'AI-assisted'],
    figure: (
      <BarChart
        title="Database queries per report load"
        sub="Log scale · after count from the code"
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
      />
    ),
  },
  {
    slug: editors.slug,
    path: editors.path,
    context: 'Multi-tenant healthcare data platform · in production',
    title: editors.title,
    result: 'Measured with React Scan on the same diagrams, in production',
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
      <BarChart
        title="Editing large diagrams"
        sub="Frames per second, measured with React Scan"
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
    text: "Consent-form builder and per-patient scheduling on a clinic platform. Clients sign without a login; signed PDFs can't change.",
  },
  {
    title: 'A clinic data migration',
    text: 'Records moved off a system with no export: resumable tools and a second independent count that caught a data-loss bug.',
  },
  {
    title: 'Mobile discovery and prototype',
    text: 'Compared 9 mobile stacks, then built a design system and a clickable prototype of every admin screen. Not adopted yet.',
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

function SectionHead({ id, title, intro }: { id: string; title: string; intro: string }) {
  return (
    <>
      <h2 id={id}>{title}</h2>
      <p className="intro">{intro}</p>
    </>
  )
}

export function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero-grid">
          <div>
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
            <h1 id="hero-h">Full-stack developer who takes products from idea to production: design, build and ship.</h1>
            <p className="lede">React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.</p>
            <HeroCta />
          </div>
          <aside className="sheet" aria-label="At a glance">
            <dl>
              {sheet.map((r) => (
                <div key={r.k} className={r.opt ? 'opt' : undefined}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="results" aria-label="Results">
        <ul className="wrap">
          {results.map((r) => (
            <li key={r.big}>
              <span className="big">{r.big}</span>
              <span className="small">{r.small}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <SectionHead
            id="work-h"
            title="Selected work"
            intro="Three projects, each with the problem, the call I made and the measured result."
          />
          <div className="work">
            {work.map((w) => (
              <WorkRow key={w.slug} w={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="experience" aria-labelledby="xp-h">
        <div className="wrap">
          <SectionHead id="xp-h" title="Experience" intro="Roles and dates first, details on the CV." />
          <ol className="xp">
            {jobs.map((j) => (
              <li className="job" key={j.title}>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="co">{j.co}</p>
                  {j.points ? (
                    <ul>
                      {j.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="more-h">
        <div className="wrap">
          <SectionHead id="more-h" title="More work" intro="Smaller pieces. Client work is in production unless noted; the demos are open source." />
          <div className="grid2">
            {moreWork.map((w) => (
              <div className="item" key={w.title}>
                <h3>{w.href ? <a href={w.href}>{w.title}</a> : w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
          <p className="also">
            <em>Also:</em> an LLM step, in production, that splits dictated clinical notes into SOAP sections and writes
            summaries, with retries, an input cap and cleaned-up output.
          </p>
        </div>
      </section>

      <section className="sec" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <SectionHead id="how-h" title="How I work with AI" intro="Written the way I write tickets: plan, gates, evidence." />
          <div className="grid2">
            {aiWork.map((w) => (
              <div className="item" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-label="About and working with me">
        <div className="wrap split">
          <div id="about">
            <h2>About</h2>
            <p className="about">
              4+ years shipping production software. Since 2023 I've worked on a healthcare data platform, a clinic
              practice-management platform and a field-sales platform at DeltaLabs, and I led a ticketing product as a
              side project with a small team. I started out building games in Unity, and I still build small games for
              fun.
            </p>
          </div>
          <div>
            <h2>Working with me</h2>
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
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 id="contact-h">Hiring a senior full-stack developer? Email me.</h2>
          <ContactCta />
        </div>
      </section>
    </main>
  )
}
