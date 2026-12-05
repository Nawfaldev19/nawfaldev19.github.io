import { EMAIL, NAME, NAV } from '../site'

/** `current` marks the matching nav link with aria-current. */
export function Header({ current }: { current?: string }) {
  return (
    <header className="site-head">
      <div className="wrap nav">
        <a className="brand" href="/">
          <i aria-hidden="true"></i>
          {NAME}
        </a>
        <nav className="links" aria-label="Main">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        {/* Below 760px the links collapse into a disclosure; it works without JS. */}
        <details className="mnav">
          <summary className="menu-btn">
            <span className="vh">Menu</span>
            <span className="bars" aria-hidden="true"></span>
          </summary>
          <nav aria-label="Main">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>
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
