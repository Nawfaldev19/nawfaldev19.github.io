import type { ReactNode } from 'react'
import * as si from 'simple-icons'
import { tixtersQuotes } from '../content/quotes'
import { NAME } from '../site'
import { IconPause } from './Icons'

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

const faq = [
  { q: 'Which hours can you work?', a: 'Comfortable working US hours.' },
  { q: 'How do you communicate?', a: 'Written first: tickets, docs and short updates, with calls when they help.' },
  {
    q: 'Can I see your client work?',
    a: "Client names, code and data stay private. I'm happy to walk through the work on a call.",
  },
]

/** The photo in its ring, with two floating badges. */
export function Portrait() {
  return (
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
  )
}

/** Now and Also, under the photo. */
export function Facts() {
  return (
    <dl className="facts-side">
      {facts.slice(0, 2).map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Three results with a drawn tick each. */
export function Proof() {
  return (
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
  )
}

/** Experience in short: when, what, where. */
export function Jobs() {
  return (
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
  )
}

/** Smaller work. Closed on phones, open and without its button on wider screens. */
export function AlsoBuilt() {
  return (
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
  )
}

/** Questions that open in place. */
export function Faq() {
  return (
    <div className="faqs">
      {faq.map((f) => (
        <details className="faq" key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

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

export function Marquee() {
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

const aiWork: [string, string][] = [
  ['AI drafts, I decide.', 'I plan the work and review changes against a spec and tests before they merge.'],
  ['People at the gates.', 'Three approvals per ticket: scope, go and ready. The workflow has handled 50+ tickets.'],
  ['Measured, not claimed.', "I quote a speed-up only where there's a before and an after."],
]

/** How AI is used in the work: three rules on a white band. */
export function HowIWork({ level }: { level?: number }) {
  return (
    <section className="h-ai" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <h2 id="how-h" aria-level={level}>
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
  )
}

/** The owner's quote in full; the developer's first sentence. Both run in full on the Tixters page. */
const quotes = [
  tixtersQuotes[0],
  { ...tixtersQuotes[1], text: tixtersQuotes[1].text.slice(0, tixtersQuotes[1].text.indexOf('. ') + 1) },
]

/** Two quotes set as large text, not boxed. */
export function HomeQuotes() {
  return (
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
  )
}

/** The open-source demo, on the dark card. */
export function OpenSourceCard() {
  return (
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
  )
}
