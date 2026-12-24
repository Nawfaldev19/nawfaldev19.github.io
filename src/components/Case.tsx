import { Children, isValidElement, type ReactNode } from 'react'
import type { CaseCard } from '../content/cases'
import { flagships } from '../content/cases'
import { EMAIL } from '../site'
import { Chips } from './WorkCard'
import { CaseStory } from './CaseStory'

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
    isValidElement<{ title?: string }>(ch) && (ch.type === Section || ch.type === CaseStory) && ch.props.title
      ? [ch.props.title]
      : [],
  )
}

export function CaseLayout({ c, hero, children }: { c: CaseCard; hero?: ReactNode; children: ReactNode }) {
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
          <h1 id="case-h" style={{ viewTransitionName: `vt-title-${c.slug}` }}>
            {c.headline ?? c.title}
          </h1>
          {c.subtitle ? <p className="case-sub">{c.subtitle}</p> : null}
          <p className="item-num case-num" style={{ viewTransitionName: `vt-num-${c.slug}` }}>
            {c.number}
          </p>
          {hero ? <div className="case-hero" style={{ viewTransitionName: `vt-fig-${c.slug}` }}>{hero}</div> : null}
        </header>
        <aside className="case-side" aria-label="Case summary">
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
                <span className="next-num">{o.number}</span>
                <span className="next-t">
                  {o.title}{' '}
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </span>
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

export function Figure({
  name,
  alt,
  eager,
  children,
}: {
  name: keyof typeof IMG & string
  alt: string
  /** Load at once (for a figure in the first screen). */
  eager?: boolean
  children: ReactNode
}) {
  const [w, h] = IMG[name]
  const src = `/img/tixters/${name}.jpg`
  return (
    <figure className="fig">
      {/* Dark window frame around the light screenshot. The link opens the full image; with JS,
          src/client/lightbox.ts shows it in a dialog instead. */}
      <div className="frame fig-frame">
        <div className="frame-bar" aria-hidden="true">
          <span className="frame-dots">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="frame-pill">Tixters · demo data</span>
        </div>
        <a className="zoom" href={src} data-lightbox>
          <img src={src} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
          <span className="vh"> (open full size)</span>
        </a>
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}

/** The strongest engineering points, shown open, ahead of the full collapsed list. */
export function Highlights({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="hl">
      <p className="hl-h">Engineering highlights</p>
      <ol className="hl-list">
        {items.map(([t, body], i) => (
          <li key={t} data-rv>
            <span className="hl-n" aria-hidden="true">
              0{i + 1}
            </span>
            <h3>{t}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </div>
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
