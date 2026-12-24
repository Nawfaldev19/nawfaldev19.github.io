import type { ReactNode } from 'react'

type Side = { value: string; note: string }

/** One project panel: a live picture with a Before / After switch. src/client/before-after.ts draws the picture.
 * Plain radio buttons, so the numbers and notes switch without JavaScript. */
export function BeforeAfter({
  kind,
  slug,
  path,
  name,
  context,
  title,
  text,
  label,
  before,
  after,
}: {
  kind: 'queries' | 'shapes'
  slug: string
  path: string
  name: string
  context: string
  title: ReactNode
  text: string
  label: string
  before: Side
  after: Side
}) {
  const sides = [
    { id: 'before', tab: 'Before', ...before },
    { id: 'after', tab: 'After', ...after },
  ]
  return (
    <article className={`ba ba-${kind}`} data-ba={kind} data-rv>
      <header>
        <p className="ba-ctx">{context}</p>
        <h3 style={{ viewTransitionName: `vt-title-${slug}` }}>{title}</h3>
        <p>{text}</p>
      </header>
      <div className="ba-win" style={{ viewTransitionName: `vt-fig-${slug}` }}>
        <div className="ba-read">
          <span>{label}</span>
          <div className="ba-swap">
            {sides.map((s) => (
              <b key={s.id}>{s.value}</b>
            ))}
          </div>
        </div>
        <canvas aria-hidden="true"></canvas>
        <div className="ba-swap ba-notes">
          {sides.map((s) => (
            <p key={s.id} id={`ba-${kind}-${s.id}`}>
              {s.note}
            </p>
          ))}
        </div>
      </div>
      <div className="ba-bar">
        <fieldset className="ba-tabs">
          <legend className="vh">{name}: before or after</legend>
          <span className="ba-thumb" aria-hidden="true"></span>
          {sides.map((s) => (
            <label key={s.id}>
              <input
                type="radio"
                name={`ba-${kind}`}
                value={s.id}
                defaultChecked={s.id === 'after'}
                aria-describedby={`ba-${kind}-${s.id}`}
              />
              {s.tab}
            </label>
          ))}
        </fieldset>
        <a className="h-lead-go" href={path}>
          Read the case study<span className="vh">: {name}</span>
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  )
}
