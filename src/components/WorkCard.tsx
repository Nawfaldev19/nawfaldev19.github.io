import type { ReactNode } from 'react'

export function Chips({ tags }: { tags: string[] }) {
  return (
    <ul className="chips">
      {tags.map((t) => (
        <li className="chip" key={t}>
          {t}
        </li>
      ))}
    </ul>
  )
}

export type WorkRowData = {
  slug: string
  path: string
  context: string
  title: string
  result: string
  /** Label/text pairs, e.g. Problem, Call, Result. */
  rows: [string, string][]
  tags: string[]
  figure: ReactNode
}

/** One selected-work row on the home page: text on one side, a figure on the other. */
export function WorkRow({ w }: { w: WorkRowData }) {
  const hid = `work-${w.slug}`
  return (
    <article className="row" aria-labelledby={hid}>
      <div className="row-txt">
        <p className="ctx">{w.context}</p>
        <h3 id={hid}>{w.title}</h3>
        <p className="res">{w.result}</p>
        <dl className="pdr">
          {w.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <Chips tags={w.tags} />
        <a className="link read" href={w.path}>
          Read the case study<span className="vh">: {w.title}</span> <span aria-hidden="true">→</span>
        </a>
      </div>
      {w.figure}
    </article>
  )
}

/** Screenshot in a dark mat. A WebP source can be added here later with <picture>. */
export function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <figure className="row-fig mat">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </figure>
  )
}

type Bar = { label: string; value: string; kind: 'old' | 'new'; left: number; width: number }

/**
 * Horizontal before/after bars on a fixed scale. `left`/`width` and tick positions are
 * percentages of the track; ticks are [position, label].
 */
export function BarChart({
  title,
  sub,
  summary,
  bars,
  ticks,
}: {
  title: string
  sub: string
  /** Text alternative for the bars, read by screen readers instead of the drawing. */
  summary: string
  bars: Bar[]
  ticks: [number, string][]
}) {
  return (
    <figure className="row-fig mat hchart">
      <figcaption>
        <span className="hchart-t">{title}</span>
        <span className="hchart-s">{sub}</span>
      </figcaption>
      <p className="vh">{summary}</p>
      <div aria-hidden="true">
        {bars.map((b) => (
          <div className="hbar" key={b.label}>
            <span className="hbar-l">{b.label}</span>
            <div className="track">
              <div className={`fill ${b.kind}`} style={{ left: `${b.left}%`, width: `${b.width}%` }}>
                {b.value}
              </div>
            </div>
          </div>
        ))}
        <div className="axis">
          {ticks.map(([pos, label]) => (
            <span key={label} style={{ left: `${pos}%` }}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </figure>
  )
}
