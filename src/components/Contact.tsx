import { EMAIL, LINKS } from '../site'

/** Links row used in the hero and the contact section. */
export function ProfileLinks({ withEmail = false }: { withEmail?: boolean }) {
  return (
    <div className="cta">
      {withEmail ? (
        <a className="btn primary" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      ) : null}
      <a className="btn" href={LINKS.cvPdf}>
        Download CV
      </a>
      <a className="btn" href={LINKS.linkedin} rel="me noopener">
        LinkedIn
      </a>
      <a className="btn" href={LINKS.github} rel="me noopener">
        GitHub
      </a>
    </div>
  )
}
