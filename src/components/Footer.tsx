import { LINKS, NAME, NAV_MORE } from '../site'

export function Footer({ buildDate }: { buildDate: string }) {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <p>
          © {buildDate.slice(0, 4)} {NAME} · last updated <time dateTime={buildDate}>{buildDate}</time>
        </p>
        <nav className="foot-links" aria-label="Footer">
          {NAV_MORE.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={LINKS.cvPdf} download="Nawfal-Imran-CV.pdf">Download CV</a>
          <a href={LINKS.linkedin} rel="me">
            LinkedIn
          </a>
          <a href={LINKS.github} rel="me">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}
