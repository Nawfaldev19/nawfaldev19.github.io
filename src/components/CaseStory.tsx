import type { ReactNode } from 'react'

export type StoryStep = {
  /** Short rail label, e.g. "Idea". */
  label: string
  title: string
  body: ReactNode
  /** The picture that sits in the pinned stage while this step is read. */
  media: ReactNode
}

/**
 * A pinned scroll story: the stage on the right stays put while the steps on the left scroll past.
 * A rail marks the current step and a ribbon line draws itself as the reader goes.
 * setupStory in src/client/main.ts switches the stage; without JS, or with reduced motion, every step shows its own picture inline.
 */
export function CaseStory({ id, title, steps }: { id: string; title: string; steps: StoryStep[] }) {
  return (
    <section className="story" id={id} aria-labelledby={`${id}-h`} data-step="0">
      <h2 id={`${id}-h`}>{title}</h2>
      <div className="story-grid">
        <ol className="story-rail" aria-hidden="true">
          {steps.map((s, i) => (
            <li key={s.label} data-i={i}>
              <span className="rail-dot"></span>
              {s.label}
            </li>
          ))}
        </ol>
        <svg className="story-ribbon" viewBox="0 0 120 1000" preserveAspectRatio="none" aria-hidden="true">
          <clipPath id={`${id}-clip`}>
            <rect x="-60" y="-10" width="240" height="1020" />
          </clipPath>
          <path
            className="ribbon-bg"
            d="M60 0 C 20 80, 100 120, 70 190 S 10 260, 40 300 S 110 330, 80 380 C 60 420, 20 430, 30 470 S 100 520, 64 590 C 40 640, 110 660, 90 720 S 20 780, 50 830 S 100 900, 60 1000"
          />
          <path
            className="ribbon"
            clipPath={`url(#${id}-clip)`}
            d="M60 0 C 20 80, 100 120, 70 190 S 10 260, 40 300 S 110 330, 80 380 C 60 420, 20 430, 30 470 S 100 520, 64 590 C 40 640, 110 660, 90 720 S 20 780, 50 830 S 100 900, 60 1000"
          />
        </svg>
        <div className="story-steps">
          {steps.map((s, i) => (
            <article className="story-step" key={s.label} data-i={i}>
              <p className="step-k">
                <span className="step-n">{String(i + 1).padStart(2, '0')}</span> {s.label}
              </p>
              <h3>{s.title}</h3>
              {s.body}
              <div className="step-media">{s.media}</div>
            </article>
          ))}
        </div>
        <div className="story-stage" aria-hidden="true">
          <div className="stage-inner">
            {steps.map((s, i) => (
              <div className="stage-item" key={s.label} data-i={i}>
                {s.media}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** A small browser-window frame around a screenshot, for the story stage. */
export function StoryShot({
  name,
  alt,
  pill,
  h = 900,
  children,
}: {
  name: string
  alt: string
  pill: string
  h?: number
  children?: ReactNode
}) {
  return (
    <figure className="story-shot">
      <div className="frame">
        <div className="frame-bar" aria-hidden="true">
          <span className="frame-dots">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="frame-pill">{pill}</span>
        </div>
        <img src={`/img/tixters/${name}.jpg`} alt={alt} width={1440} height={h} loading="lazy" decoding="async" />
      </div>
      {children}
    </figure>
  )
}

/** What can still change once an event is live. */
export function LockCard() {
  return (
    <div className="lock-card">
      <p className="lock-h">Live event</p>
      <ul>
        <li className="is-locked">Venue</li>
        <li className="is-locked">Time</li>
        <li className="is-locked">Seating</li>
        <li>Everything else stays editable</li>
      </ul>
      <p className="lock-note">Each locked field says why.</p>
    </div>
  )
}
