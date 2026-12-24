import { EMAIL, LINKS, PROFILES } from '../site'
import { IconFile } from './Icons'

/** The email address with a Copy button. The button stays hidden until main.ts enables it. */
export function EmailCopy() {
  return (
    <span className="mail">
      <a className="addr" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <button className="copy" type="button" data-copy={EMAIL} hidden>
        Copy
      </button>
      <span className="copied vh" role="status" aria-live="polite"></span>
    </span>
  )
}

/** Hero call-to-action row: email and CV (profile icons live in the header). */
export function HeroCta() {
  return (
    <div className="cta">
      <a className="btn primary btn-go" href={`mailto:${EMAIL}`}>
        Email me
        <span className="go" aria-hidden="true">
          →
        </span>
      </a>
      <a className="btn" href={LINKS.cvPdf} download="Nawfal-Imran-CV.pdf">
        <IconFile size={16} />
        Download CV
      </a>
    </div>
  )
}

/** Closing call-to-action row in the contact section: email, CV and profile links. */
export function ContactCta() {
  return (
    <div className="cta">
      <a className="btn primary" href={`mailto:${EMAIL}`}>
        Email me
      </a>
      <EmailCopy />
      <span className="cta-links">
        <a className="link" href={LINKS.cvPdf} download="Nawfal-Imran-CV.pdf">
          Download CV
        </a>
        {PROFILES.map(([href, label]) => (
          <a key={href} className="link quiet" href={href} rel="me">
            {label}
          </a>
        ))}
      </span>
    </div>
  )
}
