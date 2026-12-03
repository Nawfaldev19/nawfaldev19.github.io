import type { CaseCard } from '../content/cases'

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

export function WorkCard({ c, index }: { c: CaseCard; index: number }) {
  const hid = `card-${c.slug}`
  return (
    <article className="item" aria-labelledby={hid}>
      <div className="item-top">
        <div className="item-txt">
          <p className="label">
            <span className="idx">{String(index + 1).padStart(2, '0')}</span> {c.context}
          </p>
          <h3 id={hid}>
            <a href={c.path}>{c.title}</a>
          </h3>
          <p className="role">
            <span className="status">{c.status}</span> <span className="sep" aria-hidden="true">·</span> {c.role}
          </p>
          <Chips tags={c.tags} />
        </div>
        <p className="item-num">{c.number}</p>
      </div>
      <details className="more">
        <summary>
          <span className="chev" aria-hidden="true"></span>
          <span className="lbl-show">
            Show details<span className="vh">: {c.title}</span>
          </span>
          <span className="lbl-hide">
            Hide details<span className="vh">: {c.title}</span>
          </span>
        </summary>
        <div className="more-body">
          <div>
            <h4>Problem</h4>
            <p>{c.problem}</p>
          </div>
          <div>
            <h4>What I did</h4>
            <ul>
              {c.did.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Judgment call</h4>
            <p>{c.judgment}</p>
          </div>
          <div>
            <h4>What I'd do differently</h4>
            <p>{c.differently}</p>
          </div>
          <p className="read">
            <a href={c.path}>
              Read the case study <span aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </details>
    </article>
  )
}
