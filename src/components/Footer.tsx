import { LINKS, NAME } from '../site'

export function Footer({ buildDate }: { buildDate: string }) {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <p>
          © 2026 {NAME} · last updated <time dateTime={buildDate}>{buildDate}</time>
        </p>
        <nav className="foot-links" aria-label="Footer">
          <a href={LINKS.cvPdf}>Download CV</a>
          <a href={LINKS.linkedin} rel="me noopener">
            LinkedIn
          </a>
          <a href={LINKS.github} rel="me noopener">
            GitHub
          </a>
          <a href={LINKS.builders}>Builders: the old interactive editor site</a>
        </nav>
      </div>
    </footer>
  )
}
