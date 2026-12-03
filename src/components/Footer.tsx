import { LINKS, NAME } from '../site'

export function Footer({ buildDate }: { buildDate: string }) {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <p>
          © {buildDate.slice(0, 4)} {NAME} · last updated <time dateTime={buildDate}>{buildDate}</time>
        </p>
        <nav className="foot-links" aria-label="Footer">
          <a href={LINKS.cvPdf}>Download CV</a>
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
