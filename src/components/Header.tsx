import { EMAIL, NAME } from '../site'

const NAV = [
  ['/#work', 'Work'],
  ['/#how', 'How I work'],
  ['/#about', 'About'],
  ['/#contact', 'Contact'],
] as const

export function Header() {
  return (
    <header className="site-head">
      <div className="wrap nav">
        <a className="brand" href="/">
          <i aria-hidden="true"></i>
          {NAME}
        </a>
        <nav className="links" aria-label="Main">
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        {/* Below 760px the links collapse into a disclosure; it works without JS. */}
        <details className="mnav">
          <summary className="btn sm">Menu</summary>
          <nav aria-label="Main">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </details>
        <a className="btn sm primary" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </div>
    </header>
  )
}
