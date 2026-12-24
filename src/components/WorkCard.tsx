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

/** Dark window chrome: three dots and a centred label pill. Used for screenshots and data panels alike. */
export function Frame({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={className ? `frame ${className}` : 'frame'}>
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="frame-pill">{label}</span>
      </div>
      <div className="frame-body">{children}</div>
    </div>
  )
}

export type WorkRowData = {
  slug: string
  path: string
  /** The headline number and what it measures (optional: rows whose number is already in the hero strip lead with the title). */
  big?: string
  bigNote?: string
  /** Two smaller supporting numbers. */
  stats: [string, string][]
  context: string
  title: string
  /** Label/text pairs, e.g. Problem, Call, Result; folded under "Problem, call and result". */
  rows: [string, string][]
  tags: string[]
  figure: ReactNode
}

/** One selected-work row on the home page: the number leads, the visual sits on the right. */
export function WorkRow({ w }: { w: WorkRowData }) {
  const hid = `work-${w.slug}`
  return (
    <article className="row" aria-labelledby={hid} data-rv>
      <div className="row-txt">
        {w.big ? (
          <p className="row-big" style={{ viewTransitionName: `vt-num-${w.slug}` }}>
            <span className="row-num" data-count="">{w.big}</span>
            <span className="row-note">{w.bigNote}</span>
          </p>
        ) : null}
        <h3 id={hid} style={{ viewTransitionName: `vt-title-${w.slug}` }}>
          {w.title}
        </h3>
        <p className="ctx">{w.context}</p>
        <ul className="row-stats">
          {w.stats.map(([n, t]) => (
            <li key={t}>
              <strong>{n}</strong> {t}
            </li>
          ))}
        </ul>
        <details className="pdr-fold">
          <summary>
            <span className="chev" aria-hidden="true"></span>Problem, call and result
          </summary>
          <dl className="pdr">
            {w.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </details>
        <a className="link read" href={w.path}>
          Read the case study<span className="vh">: {w.title}</span> <span className="arr" aria-hidden="true">→</span>
        </a>
      </div>
      <div className="row-fig" data-play="" style={{ viewTransitionName: `vt-fig-${w.slug}` }}>
        {w.figure}
      </div>
    </article>
  )
}

/** Screenshot in window chrome. */
export function Shot({
  src,
  alt,
  width,
  height,
  label,
}: {
  src: string
  alt: string
  width: number
  height: number
  label: string
}) {
  return (
    <Frame label={label} className="frame-shot">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </Frame>
  )
}

export type Bar = {
  label: string
  value: string
  kind: 'old' | 'new' | 'own'
  /** Start and width as percentages of the track. */
  left: number
  width: number
}

/** Before/after bars on a fixed scale. They grow in when scrolled into view (src/client/main.ts). */
export function Bars({ bars, ticks }: { bars: Bar[]; ticks?: [number, string][] }) {
  return (
    <div className="bars" aria-hidden="true">
      {bars.map((b, i) => (
        <div className="hbar" key={b.label}>
          <span className="hbar-l">{b.label}</span>
          <div className="track">
            <div
              className={`fill ${b.kind}`}
              style={{ left: `${b.left}%`, width: `${b.width}%`, transitionDelay: `${0.1 + i * 0.45}s` }}
            ></div>
            <span
              className="fill-v"
              style={
                b.left + b.width > 72
                  ? { right: `calc(${100 - b.left - b.width}% + 8px)`, transitionDelay: `${0.5 + i * 0.45}s` }
                  : { left: `calc(${b.left + b.width}% + 8px)`, transitionDelay: `${0.5 + i * 0.45}s` }
              }
              data-in={b.left + b.width > 72 ? '' : undefined}
            >
              {b.value}
            </span>
          </div>
        </div>
      ))}
      {ticks ? (
        <div className="axis">
          {ticks.map(([pos, label]) => (
            <span key={label} style={{ left: `${pos}%` }}>
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Frames in one second, drawn as ticks: before (under 10) and after (40, up to 56). The ticks run in left to right. */
export function FrameStrip() {
  // Both strips play over the same real second, so the gap between frames is the actual one.
  const strip = (solid: number, faint: number) =>
    Array.from({ length: solid + faint }, (_, i) => (
      <i
        key={i}
        className={i < solid ? undefined : 'faint'}
        style={{ transitionDelay: `${((i + 1) / (solid + faint)).toFixed(3)}s` }}
      ></i>
    ))
  return (
    <Frame label="Diagram editor · frames per second" className="frame-data">
      <figure className="dpanel">
        <p className="vh">
          Frames drawn in one second while editing a large diagram: under 10 before, 40 to 56 after.
        </p>
        <div className="fstrip" aria-hidden="true">
          <div className="fs-row">
            <span className="hbar-l">Before</span>
            <span className="fs-ticks fs-old">{strip(9, 0)}</span>
            <span className="fs-v">&lt;10</span>
          </div>
          <div className="fs-row">
            <span className="hbar-l">After</span>
            <span className="fs-ticks fs-new">{strip(40, 16)}</span>
            <span className="fs-v">40–56</span>
          </div>
        </div>
        <figcaption className="src">One tick per frame drawn in a second · measured with React Scan, in production</figcaption>
      </figure>
    </Frame>
  )
}

/** The report fix as a picture: eight query shapes repeated for every row, then loaded once. */
export function QueryShapes() {
  const rows = Array.from({ length: 8 }, (_, r) => r)
  return (
    <Frame label="Finance report · queries per load" className="frame-data">
      <figure className="dpanel">
        <p className="vh">
          Before: eight query shapes repeated for every row of the report, 12,000+ queries per load. After: each loaded
          once with preloads, about 9 queries.
        </p>
        <div className="qs" aria-hidden="true">
          <div className="qs-col">
            <p className="qs-h">
              Before <b data-playcount="">12,000+</b>
            </p>
            {rows.map((r) => (
              <span className="qs-line" key={r} style={{ transitionDelay: `${(r * 0.08).toFixed(2)}s` }}>
                <span className="qs-k">q{r + 1}</span>
                <span className="qs-rep"></span>
              </span>
            ))}
          </div>
          <div className="qs-col">
            <p className="qs-h">
              After <b className="lime qs-after">~9</b>
            </p>
            {rows.map((r) => (
              <span className="qs-line" key={r} style={{ transitionDelay: `${(1.15 + r * 0.05).toFixed(2)}s` }}>
                <span className="qs-k">q{r + 1}</span>
                <span className="qs-one"></span>
              </span>
            ))}
          </div>
        </div>
        <figcaption className="src">
          8 query shapes repeated per row, then preloaded · before measured, after counted from the code
        </figcaption>
      </figure>
    </Frame>
  )
}

/** Live mini seat map (home, Tixters row). The canvas is drawn by src/client/seatmap.ts, loaded when it nears the viewport. */
export function SeatMap() {
  return (
    <Frame label="Seat map · 5,760 seats · live demo, demo data" className="frame-seat">
      <figure className="smap" data-seatmap>
        <p className="vh">
          A seat map with 5,760 seats in three sections, drawn on one canvas, with demo sales. A lens shows the seats up
          close; a seat can be held with a click, a second tap or Enter.
        </p>
        <div className="smap-stage">
          <canvas
            hidden
            tabIndex={0}
            aria-label="Seat map demo, 5,760 seats. Arrow keys move the lens, Enter holds a seat."
          ></canvas>
        </div>
        <figcaption className="smap-bar">
          <span className="smap-look" data-sm-look aria-hidden="true">
            5,760 seats on one canvas
          </span>
          <span className="vh" data-sm-live aria-live="polite"></span>
          <span className="smap-key" aria-hidden="true">
            <i className="k-free"></i>free <i className="k-sold"></i>sold <i className="k-held"></i>held
            <span data-sm-free></span>
          </span>
          <a className="smap-full" href="/playground/#seat-map">
            Full demo <span aria-hidden="true">→</span>
          </a>
        </figcaption>
      </figure>
    </Frame>
  )
}
