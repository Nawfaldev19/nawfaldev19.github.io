import type { ReactNode } from 'react'
import type { CaseCard } from '../content/cases'
import { flagships } from '../content/cases'
import { EMAIL } from '../site'
import { Chips } from './WorkCard'

export function CaseLayout({ c, children }: { c: CaseCard; children: ReactNode }) {
  const others = flagships.filter((o) => o.slug !== c.slug)
  return (
    <main id="main" tabIndex={-1}>
      <article className="wrap case" aria-labelledby="case-h">
        <header className="case-head">
          <p className="crumb">
            <a href="/#work">
              <span aria-hidden="true">←</span> All work
            </a>
          </p>
          <p className="label">
            {c.context} · <span className="status">{c.status}</span>
          </p>
          <h1 id="case-h">{c.title}</h1>
          <p className="role">{c.role}</p>
          <p className="item-num case-num">{c.number}</p>
          <Chips tags={c.tags} />
        </header>
        <div className="prose">{children}</div>
      </article>
      <aside className="wrap case-next" aria-label="More case studies">
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <a href={o.path}>
                {o.title} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn primary" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </aside>
    </main>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-sec">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function RoleList({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="rolelist">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

const IMG: Record<string, [number, number]> = {
  '01-organiser-dashboard': [1440, 900],
  '02-event-wizard-seating': [1440, 900],
  '03-door-check-in': [1440, 900],
  '04-venue-builder-konva': [1440, 663],
}

export function Figure({ name, alt, children }: { name: keyof typeof IMG & string; alt: string; children: ReactNode }) {
  const [w, h] = IMG[name]
  return (
    <figure className="fig">
      <img src={`/img/tixters/${name}.jpg`} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{children}</figcaption>
    </figure>
  )
}

export function Engineers({ children }: { children: ReactNode }) {
  return (
    <details className="eng">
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
    <figure className="chart">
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
