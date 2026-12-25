import type { ReactNode } from 'react'
import type { CaseCard } from '../content/cases'
import { flagships } from '../content/cases'
import { Chips } from './WorkCard'
import { ContactCta } from './Contact'
import { TourWaves, Waves } from './ProductTour'

/** Section anchor id from its heading, e.g. "What I'd do differently" -> "what-id-do-differently". */
const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** A case page: opening panel with the project's picture, key facts, then full-width sections. */
export function CaseLayout({
  c,
  eyebrow,
  title,
  lead = c.number,
  stats,
  hero,
  live = false,
  children,
}: {
  c: CaseCard
  /** Small line above the title; the project's context and status unless given. */
  eyebrow?: string
  title: ReactNode
  /** Line under the title; the case's key number unless given. */
  lead?: ReactNode
  stats: [value: string, label: string][]
  hero: ReactNode
  /** Keep the background moving (Tixters: it answers the screen switcher). Otherwise it settles. */
  live?: boolean
  children: ReactNode
}) {
  const others = flagships.filter((o) => o.slug !== c.slug)
  return (
    <main id="main" className="pg cs" tabIndex={-1}>
      <article className="wrap" aria-labelledby="case-h">
        <header className="pg-panel cs-hero">
          {live ? <TourWaves /> : <Waves once />}
          <p className="cs-back">
            <a href="/#work">
              <span aria-hidden="true">←</span> All work
            </a>
          </p>
          <p className="pg-eyebrow">
            {eyebrow ?? (
              <>
                {c.context}
                <span className="cs-status">
                  <span> · </span>
                  {c.status}
                </span>
              </>
            )}
          </p>
          <h1 id="case-h" style={{ viewTransitionName: `vt-title-${c.slug}` }}>
            {title}
          </h1>
          <p className="cs-lead">{lead}</p>
          <div className="cs-fig">{hero}</div>
        </header>
        <dl className="pg-stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {children}
        <dl className="cs-meta">
          <div>
            <dt>Stack</dt>
            <dd>
              <Chips tags={c.tags} />
            </dd>
          </div>
        </dl>
      </article>
      <aside className="wrap cs-next" aria-labelledby="next-h">
        <h2 id="next-h">
          More <em>work</em>
        </h2>
        <NextWork cases={others} />
      </aside>
      <ContactBand id="cs-contact">Want this on your team?</ContactBand>
    </main>
  )
}

/** Links to the other case studies. */
export function NextWork({ cases }: { cases: CaseCard[] }) {
  return (
    <ul>
      {cases.map((o) => (
        <li key={o.slug}>
          <a href={o.path}>
            <span className="cs-next-t">{o.headline ?? o.title}</span>
            <span className="cs-next-n">{o.number}</span>
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Closing band: one question, then the contact links. */
export function ContactBand({ id, children, level }: { id: string; children: ReactNode; level?: number }) {
  return (
    <section className="contact-band cs-contact" aria-labelledby={id}>
      <Waves once />
      <div className="wrap">
        <div className="contact">
          <h2 id={id} aria-level={level}>
            {children} <em className="hot">Email me.</em>
          </h2>
          <ContactCta />
        </div>
      </div>
    </section>
  )
}

/** Heading on the left, text on the right. */
export function Section({ title, children, level }: { title: string; children: ReactNode; level?: number }) {
  return (
    <section className="pg-sec" id={slug(title)}>
      <h2 aria-level={level}>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

/** Numbered cards: one step or piece of work each. `level` is for pages that nest this under another heading. */
export function Moves({
  title,
  items,
  after,
  level,
}: {
  title: string
  items: [string, ReactNode][]
  after?: ReactNode
  level?: number
}) {
  return (
    <section className="cs-moves" id={slug(title)}>
      <h2 aria-level={level}>{title}</h2>
      <ol data-n={items.length}>
        {items.map(([t, body], i) => (
          <li key={t}>
            <span className="cs-n" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{t}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      {after ? <p className="cs-after">{after}</p> : null}
    </section>
  )
}

/** The decision the project turned on, set large. */
export function Call({ says, children, level }: { says: ReactNode; children: ReactNode; level?: number }) {
  return (
    <section className="cs-call" id="the-judgment-call" aria-labelledby="call-h">
      <h2 id="call-h" aria-level={level}>
        The judgment call
      </h2>
      <p className="cs-says">{says}</p>
      <div>{children}</div>
    </section>
  )
}

/** Two short sections side by side. */
export function Pair({ items, level }: { items: [string, ReactNode][]; level?: number }) {
  return (
    <div className="cs-pair">
      {items.map(([t, body]) => (
        <section key={t} id={slug(t)}>
          <h2 aria-level={level}>{t}</h2>
          <p>{body}</p>
        </section>
      ))}
    </div>
  )
}

export function Engineers({ children, open }: { children: ReactNode; open?: boolean }) {
  return (
    <details className="eng" open={open}>
      <summary>
        <span className="chev" aria-hidden="true"></span>How it works (for engineers)
      </summary>
      <div className="eng-body">{children}</div>
    </details>
  )
}

/** Static inline SVG chart. x positions use percentages so the text keeps its size at any width. */
export function Chart({
  label,
  height,
  legend = true,
  caption,
  children,
}: {
  label: string
  height: number
  /** Show the Before/After colour key (off when the rows are already labelled Before/After). */
  legend?: boolean
  caption: ReactNode
  children: ReactNode
}) {
  return (
    <figure className="chart" data-rv>
      {legend ? (
        <p className="chart-key" aria-hidden="true">
          <span className="key key-b"></span>Before <span className="key key-a"></span>After
        </p>
      ) : null}
      <svg role="img" aria-label={label} width="100%" height={height}>
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
