import { flagships } from '../content/cases'
import { EMAIL } from '../site'

/** A tiny seat map with one seat missing (drawn as an empty orange outline). Decorative. */
export function MissingSeat() {
  const cols = 7
  const rows = 4
  const gone = [4, 2] // column, row of the missing seat
  const seats = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const missing = c === gone[0] && r === gone[1]
      seats.push(
        <rect
          key={`${c}-${r}`}
          className={missing ? 'seat seat-gone' : 'seat'}
          x={c * 22 + (c >= 4 ? 10 : 0)}
          y={r * 22 + 22}
          width="16"
          height="16"
          rx="4"
        />,
      )
    }
  }
  return (
    <svg className="nf-seats" viewBox="-2 0 166 110" width="166" height="110" aria-hidden="true" focusable="false">
      <rect className="stage" x="30" y="0" width="102" height="8" rx="4" />
      {seats}
    </svg>
  )
}

/** The three projects, as the way out of a dead end. */
export function LostLinks() {
  return (
    <ul className="nf-links">
      {flagships.map((c) => (
        <li key={c.slug}>
          <a href={c.path}>
            <span className="next-num">{c.number}</span>
            <span className="next-t">
              {c.headline ?? c.title} <span className="arr" aria-hidden="true">→</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="nf-main">
      <div className="wrap nf">
        <MissingSeat />
        <p className="label">404</p>
        <h1>This seat doesn't exist</h1>
        <p className="role">
          Nothing lives at <code className="nf-path" data-path>this address</code>. The work is one click away.
        </p>
        <LostLinks />
        <div className="cta">
          <a className="btn primary" href="/">
            Go to the home page
          </a>
          <a className="btn" href={`mailto:${EMAIL}`}>
            Email me
          </a>
        </div>
      </div>
    </main>
  )
}
