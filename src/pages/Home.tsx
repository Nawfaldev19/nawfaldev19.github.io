import type { ReactNode } from 'react'
import { editors, reportPerformance, tixters } from '../content/cases'
import { BeforeAfter } from '../components/BeforeAfter'
import { SeatMap } from '../components/WorkCard'
import { ProductTour, TourWaves, Waves } from '../components/ProductTour'
import { ContactCta, HeroCta } from '../components/Contact'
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

const jobs = [
  {
    when: 'May 2023 – Present',
    title: 'Senior Full Stack Developer',
    co: 'DeltaLabs · full-time',
    text: 'Healthcare, clinic and field-sales platforms. 500+ merged PRs I contributed to on the healthcare one, 350+ of them my own.',
  },
  {
    when: 'Jun 2025 – Present',
    title: 'Lead Frontend & Product Engineer',
    co: 'Tixters · side project with a small team',
    text: 'Shaped the product with the owner and built most of the staff-facing apps.',
  },
  {
    when: '2021 – 2023',
    title: 'Freelance client projects',
    co: 'Part-time',
    text: 'Private client work: game development and web.',
  },
  {
    when: 'Apr 2019 – May 2020',
    title: 'Game Developer (Unity)',
    co: 'vectographic · part-time, plus a 3-month job',
  },
]

const alsoShipped: [string, string][] = [
  [
    'Digital consent',
    'Clients sign without a login, and signed PDFs come from a frozen copy. In production on a clinic platform.',
  ],
  [
    'Clinic data migration',
    'Tools that moved records off a system with no export. A second count caught a data-loss bug.',
  ],
  ['AI for clinical notes', 'Splits dictated notes into SOAP sections and writes summaries. In production.'],
  ['Mobile admin prototype', 'Every admin screen, clickable: 4,834 automated taps, 0 broken.'],
]

const aiWork: [string, string][] = [
  ['AI drafts, I decide.', 'I plan the work and review changes against a spec and tests before they merge.'],
  ['People at the gates.', 'Three approvals per ticket: scope, go and ready. The workflow has handled 50+ tickets.'],
  ['Measured, not claimed.', "I quote a speed-up only where there's a before and an after."],
]

const faq = [
  { q: 'Which hours can you work?', a: 'Comfortable working US hours.' },
  { q: 'How do you communicate?', a: 'Written first: tickets, docs and short updates, with calls when they help.' },
  {
    q: 'Can I see your client work?',
    a: "Client names, code and data stay private. I'm happy to walk through the work on a call.",
  },
]

const moreDemos: [string, string][] = [
  ['Playground', '/playground/'],
  ['Floorplan studio', 'https://nawfaldev19.github.io/svg-floorplan-studio/'],
  ['Inclusive UI', 'https://nawfaldev19.github.io/react-inclusive-ui/'],
  ['All on GitHub', LINKS.github],
]

/** The owner's quote in full; the developer's first sentence. Both run in full on the Tixters page. */
const quotes = [
  tixtersQuotes[0],
  { ...tixtersQuotes[1], text: tixtersQuotes[1].text.slice(0, tixtersQuotes[1].text.indexOf('. ') + 1) },
]

/** Opening a 2,000-node diagram in the open-source canvas, drawn to scale and played in real time. */
function OpenRace() {
  return (
    <div className="race" data-play="">
      <p className="vh">Time to open a 2,000-node diagram: 2,196 milliseconds before, 161 milliseconds after.</p>
      <div aria-hidden="true">
        <p className="race-l">
          Before <b>2,196 ms</b>
        </p>
        <span className="race-bar race-old"></span>
        <p className="race-l">
          After <b>161 ms</b>
        </p>
        <span className="race-bar race-new"></span>
      </div>
    </div>
  )
}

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
    <main id="main" className="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-glow" aria-hidden="true">
          <div className="glow-pull">
            <span className="glow g1"></span>
            <span className="glow g2"></span>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-top">
            <div className="hero-main">
              <h1 id="hero-h">
                <span className="h1-main">
                  From idea{' '}
                  <span className="h1-beat">
                    to{' '}
                    <em className="h1-hot">
                      production.
                      <svg className="h1-wave" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
                        <linearGradient id="h1-wave-g">
                          <stop style={{ stopColor: 'var(--color-accent-bright)' }} />
                          <stop offset="1" style={{ stopColor: 'var(--color-accent)' }} />
                        </linearGradient>
                        <path d="M2 22C58 4 122 3 184 16S316 31 398 7C322 41 242 38 178 26S62 13 2 22Z" />
                        <path d="M150 37C206 33 262 45 336 31C268 48 208 42 150 37Z" />
                      </svg>
                    </em>
                  </span>
                </span>{' '}
                <span className="h1-sub">
                  Senior full-stack developer. I design, build and ship, then own what I ship.
                </span>
              </h1>
              <p className="lede">
                React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.
              </p>
              <HeroCta />
              <ul className="trust h-proof" aria-label="Results">
                <li>
                  <strong>Live</strong> ticketing platform, used by real organisers
                </li>
                <li>
                  <strong>About 11×</strong> faster finance report, output unchanged
                </li>
                <li>
                  <strong>40–56 fps</strong> on large diagrams, up from under 10
                </li>
              </ul>
            </div>
            <div className="hero-side">
              <figure className="portrait">
                <div className="portrait-ring">
                  <img src="/img/photo.jpg" width={264} height={264} alt={`Portrait of ${NAME}`} fetchPriority="high" />
                  <svg className="ring-draw" viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="49.4" pathLength={1} />
                  </svg>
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
        </div>
      </section>

      <section className="h-sec h-first" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h">
            Selected <em>work</em>
          </h2>
          <article className="h-lead" aria-labelledby="work-tixters">
            <TourWaves />
            <header className="h-lead-head">
              <h3 id="work-tixters" style={{ viewTransitionName: `vt-title-${tixters.slug}` }}>
                Tixters runs the <em>show.</em>
              </h3>
              <p>
                A live ticketing platform. I shaped it with the owner, designed the rebuild and built most of the apps
                its staff use.
              </p>
            </header>
            <ProductTour>
              <a className="h-lead-go" href={tixters.path}>
                Read the case study<span className="vh">: Tixters</span>
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </ProductTour>
          </article>
          <div className="h-two">
            <BeforeAfter
              kind="queries"
              slug={reportPerformance.slug}
              path={reportPerformance.path}
              name="Finance report"
              context="DeltaLabs · Field-sales platform"
              title={
                <>
                  A finance report about <em>11× faster</em>
                </>
              }
              text="I found eight kinds of query repeating for every row. Each load went from over 12,000 queries to about 9, with the output unchanged."
              label="Database queries per load"
              before={{
                value: '12,000+',
                note: 'Each dot is one query. The same eight kinds, repeated for every row.',
              }}
              after={{ value: 'about 9', note: 'Each dot is one query, counted from the code. All loaded up front.' }}
            />
            <BeforeAfter
              kind="shapes"
              slug={editors.slug}
              path={editors.path}
              name="Diagram editor"
              context="DeltaLabs · Healthcare platform"
              title={
                <>
                  Large diagrams, from under 10 to <em>40–56 fps</em>
                </>
              }
              text="I removed what made the whole diagram redraw, and moved three codebases to the library's new major version in one coordinated release."
              label="Frames per second"
              before={{ value: 'under 10', note: 'Simplified: moving one shape redrew the whole diagram.' }}
              after={{ value: '40–56', note: 'Simplified: the whole diagram no longer redraws.' }}
            />
          </div>
        </div>
      </section>

      <section className="h-sec" id="demos" aria-labelledby="demos-h">
        <div className="wrap">
          <h2 id="demos-h">
            Try it <em>yourself</em>
          </h2>
          <div className="h-demos">
            <SeatMap />
            <article className="h-oss" data-rv>
              <h3>A 2,000-node diagram that opens in 161 ms</h3>
              <p>My open-source canvas, where several people edit one diagram at once.</p>
              <OpenRace />
              <p className="h-src">Played in real time. Median of 3 runs on one laptop, headless Chromium.</p>
              <p className="h-oss-links">
                <a className="btn primary" href="https://live-canvas-web.onrender.com">
                  Open the live demo
                </a>
                <a className="btn" href="https://github.com/Nawfaldev19/realtime-reactflow-canvas">
                  Read the code
                </a>
              </p>
            </article>
          </div>
          <ul className="h-more" aria-label="More demos">
            {moreDemos.map(([t, h]) => (
              <li key={h}>
                <a href={h}>{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="h-quotes" aria-label="What the Tixters team says">
        <div className="wrap">
          {quotes.map((q) => (
            <figure key={q.who} data-rv>
              <blockquote>
                <p>{q.text}</p>
              </blockquote>
              <figcaption>{q.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Marquee />

      <section className="h-sec" id="experience" aria-labelledby="xp-h">
        <div className="wrap h-xp">
          <div>
            <h2 id="xp-h">
              <em>Experience</em>
            </h2>
            <ol className="h-jobs">
              {jobs.map((j) => (
                <li key={j.title}>
                  <p className="h-when">{j.when}</p>
                  <div>
                    <h3>{j.title}</h3>
                    <p className="h-co">{j.co}</p>
                    {j.text ? <p className="h-job-t">{j.text}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-about" id="about">
            <details className="m-fold wide h-also">
              <summary>
                <span>Also built</span>
                <span className="chev" aria-hidden="true"></span>
              </summary>
              <h3>Also built</h3>
              <dl>
                {alsoShipped.map(([t, d]) => (
                  <div key={t}>
                    <dt>{t}</dt>
                    <dd>{d}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <h3>Working with me</h3>
            <p>I started out building games in Unity, and I still build small games for fun.</p>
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

      <section className="h-ai" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">
            How I <em>work</em> with AI
          </h2>
          <ul>
            {aiWork.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong> {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="contact-band" aria-labelledby="contact-h">
        <Waves once />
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
