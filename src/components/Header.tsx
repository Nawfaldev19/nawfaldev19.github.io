import { EMAIL, NAME, NAV, PROFILES } from '../site'

function NavLinks({ current }: { current?: string }) {
  return (
    <>
      {NAV.map(([href, label]) => (
        <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>
          {label}
        </a>
      ))}
      {PROFILES.map(([href, label]) => (
        <a key={href} className="ext" href={href} rel="me">
          {label}
        </a>
      ))}
    </>
  )
}

/** `current` marks the matching nav link with aria-current. */
export function Header({ current }: { current?: string }) {
  return (
    <header className="site-head">
      <div className="wrap nav">
        <a className="brand" href="/">
          <svg className="mark" viewBox="0 0 22 14" width="22" height="14" aria-hidden="true" focusable="false">
            <rect x="0.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="8.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="16.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="0.5" y="8.5" width="5" height="5" rx="1.4" />
            <rect className="gone" x="8.5" y="8.5" width="5" height="5" rx="1.4" />
            <rect x="16.5" y="8.5" width="5" height="5" rx="1.4" />
          </svg>
          {NAME}
        </a>
        <nav className="links" aria-label="Main">
          <NavLinks current={current} />
        </nav>
        {/* Below 900px the links collapse into a disclosure; it works without JS. */}
        <details className="mnav">
          <summary className="menu-btn">
            <span className="vh">Menu</span>
            <span className="bars" aria-hidden="true"></span>
          </summary>
          <nav aria-label="Main">
            <NavLinks current={current} />
          </nav>
        </details>
        <a className="btn primary head-cta" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </div>
    </header>
  )
}
