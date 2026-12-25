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

/** Window frame: three dots and a centred label. Used for screenshots and the seat map. */
export function Frame({ label, className, children }: { label: ReactNode; className?: string; children: ReactNode }) {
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

/** Live mini seat map on the home page. The canvas is drawn by src/client/seatmap.ts, loaded when it nears the viewport. */
export function SeatMap() {
  return (
    <Frame
      label={
        <>
          Seat map · 5,760 seats<span className="pill-more"> · live demo, demo data</span>
        </>
      }
      className="frame-seat"
    >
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
