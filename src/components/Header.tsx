import { EMAIL, NAME } from '../site'

export function Header() {
  return (
    <header className="site-head">
      <div className="wrap nav">
        <a className="brand" href="/">
          <i aria-hidden="true"></i>
          {NAME}
        </a>
        <nav className="links" aria-label="Main">
          <a href="/#work">Work</a>
          <a href="/#how">How I work</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="btn sm primary" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </div>
    </header>
  )
}
