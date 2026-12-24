import type { ReactNode } from 'react'

export type Side = { value: string; note: string }

type PictureProps = { kind: 'queries' | 'shapes'; name: string; label: string; before: Side; after: Side }

const sidesOf = (before: Side, after: Side) => [
  { id: 'before', tab: 'Before', ...before },
  { id: 'after', tab: 'After', ...after },
]

function Window({ kind, label, before, after, slug }: PictureProps & { slug?: string }) {
  const sides = sidesOf(before, after)
  return (
    <div className="ba-win" style={slug ? { viewTransitionName: `vt-fig-${slug}` } : undefined}>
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
  )
}

function Tabs({ kind, name, before, after }: PictureProps) {
  return (
    <fieldset className="ba-tabs">
      <legend className="vh">{name}: before or after</legend>
      <span className="ba-thumb" aria-hidden="true"></span>
      {sidesOf(before, after).map((s) => (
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
  )
}

/** The live picture and its switch on their own, for a case page's opening panel. */
export function LivePicture(props: PictureProps) {
  return (
    <div className={`ba ba-bare ba-${props.kind}`} data-ba={props.kind}>
      <Window {...props} />
      <Tabs {...props} />
    </div>
  )
}

/** One project panel: a live picture with a Before / After switch. src/client/before-after.ts draws the picture.
 * Plain radio buttons, so the numbers and notes switch without JavaScript. */
export function BeforeAfter({
  slug,
  path,
  context,
  title,
  text,
  ...picture
}: PictureProps & { slug: string; path: string; context: string; title: ReactNode; text: string }) {
  return (
    <article className={`ba ba-${picture.kind}`} data-ba={picture.kind} data-rv>
      <header>
        <p className="ba-ctx">{context}</p>
        <h3 style={{ viewTransitionName: `vt-title-${slug}` }}>{title}</h3>
        <p>{text}</p>
      </header>
      <Window {...picture} slug={slug} />
      <div className="ba-bar">
        <Tabs {...picture} />
        <a className="h-lead-go" href={path}>
          Read the case study<span className="vh">: {picture.name}</span>
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  )
}
