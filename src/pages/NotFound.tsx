export function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="wrap case">
        <header className="case-head">
          <p className="label">404</p>
          <h1>Page not found</h1>
          <p className="role">This page doesn't exist.</p>
          <div className="cta">
            <a className="btn primary" href="/">
              Go to the home page
            </a>
            <a className="btn" href="/#work">
              See the work
            </a>
          </div>
        </header>
      </div>
    </main>
  )
}
