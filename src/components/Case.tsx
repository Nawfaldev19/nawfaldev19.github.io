import { Children, isValidElement, type ReactNode } from 'react'
import type { CaseCard } from '../content/cases'
import { flagships } from '../content/cases'
import { EMAIL } from '../site'
import { Chips } from './WorkCard'

/** Section anchor id from its heading, e.g. "What I'd do differently" -> "what-id-do-differently". */
const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Headings of the page's top-level <Section>s, for the "On this page" list. */
function sectionTitles(children: ReactNode): string[] {
  return Children.toArray(children).flatMap((ch) =>
    isValidElement<{ title?: string }>(ch) && ch.type === Section && ch.props.title ? [ch.props.title] : [],
  )
}

export function CaseLayout({ c, children }: { c: CaseCard; children: ReactNode }) {
  const others = flagships.filter((o) => o.slug !== c.slug)
  const toc = sectionTitles(children)
  return (
    <main id="main" tabIndex={-1}>
      <article className="wrap case case-grid" aria-labelledby="case-h">
        <header className="case-head">
          <p className="crumb">
            <a href="/#work">
              <span aria-hidden="true">←</span> All work
            </a>
          </p>
          <p className="case-ctx">
            {c.context} <span className="status">{c.status}</span>
          </p>
          <h1 id="case-h">{c.headline ?? c.title}</h1>
          {c.subtitle ? <p className="case-sub">{c.subtitle}</p> : null}
        </header>
        <aside className="case-side" aria-label="Case summary">
          <p className="item-num case-num">{c.number}</p>
          <div className="side-block">
            <p className="side-h">Role</p>
            <p className="role">{c.role}</p>
          </div>
          <div className="side-block">
            <p className="side-h">Stack</p>
            <Chips tags={c.tags} />
          </div>
          {toc.length ? (
            <nav className="side-toc" aria-label="On this page">
              <p className="label">On this page</p>
              <ul>
                {toc.map((t) => (
                  <li key={t}>
                    <a href={`#${slug(t)}`}>{t}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </aside>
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
    <section className="case-sec" id={slug(title)}>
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
  const src = `/img/tixters/${name}.jpg`
  return (
    <figure className="fig">
      {/* Dark window frame around the light screenshot. The link opens the full image; with JS,
          src/client/lightbox.ts shows it in a dialog instead. */}
      <div className="fig-frame">
        <span className="fig-bar" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <a className="zoom" href={src} data-lightbox>
          <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
          <span className="vh"> (open full size)</span>
        </a>
      </div>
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
