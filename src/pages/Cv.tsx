import { ContactBand } from '../components/Case'
import { CvJob, CvSheet, CvSkills } from '../components/CvParts'
import { Waves } from '../components/ProductTour'
import { cvEarlier, cvEducation, cvJobs, cvProjects, cvStats, cvSummary } from '../content/cv'
import { EMAIL, JOB_TITLE, LINKS, NAME, PROFILES } from '../site'

const FILE = 'Nawfal-Imran-CV.pdf'

/** /cv/. Same text as the PDF: both come from src/content/cv.ts. */
export function Cv() {
  return (
    <main id="main" className="pg cvp" tabIndex={-1}>
      <article className="wrap" aria-labelledby="cv-h">
        <header className="pg-panel cvp-hero">
          <Waves once />
          <div className="cvp-id">
            <p className="pg-eyebrow">CV · 4+ years · Available for remote work</p>
            <h1 id="cv-h">{NAME}</h1>
            <p className="cvp-role">{JOB_TITLE}</p>
            <div className="cvp-cta">
              <a className="btn primary" href={LINKS.cvPdf} download={FILE}>
                Download PDF
              </a>
              <a className="btn" href={LINKS.cvPdf}>
                Open PDF
              </a>
            </div>
            <p className="cvp-links">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              {PROFILES.map(([href, label]) => (
                <a key={href} href={href} rel="me">
                  {label}
                </a>
              ))}
            </p>
          </div>
          <CvSheet />
        </header>

        <dl className="pg-stats">
          {cvStats.map(([value, label]) => (
            <div key={value}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <section className="pg-sec" aria-labelledby="cv-sum">
          <h2 id="cv-sum">Summary</h2>
          <div>
            <p className="pg-big">{cvSummary.lead}</p>
            <p>{cvSummary.text}</p>
          </div>
        </section>

        <section className="cvp-xp" aria-labelledby="cv-xp">
          <h2 id="cv-xp">
            <em>Experience</em>
          </h2>
          {cvJobs.map((j) => (
            <CvJob job={j} key={j.company} />
          ))}
          <ul className="cvp-early">
            {cvEarlier.map((e) => (
              <li key={e.role}>
                <span className="cvp-when">{e.when}</span>
                <span>
                  <strong>{e.role}</strong>
                  <br />
                  {e.text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pg-sec" aria-labelledby="cv-sk">
          <h2 id="cv-sk">Skills</h2>
          <CvSkills />
        </section>

        <section className="pg-sec" aria-labelledby="cv-pr">
          <h2 id="cv-pr">Projects</h2>
          <div className="pg-cards">
            {cvProjects.map((p) => (
              <div className="pg-card" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                {p.link ? <a href={p.link[1]}>{p.link[0]}</a> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="pg-sec" aria-labelledby="cv-ed">
          <h2 id="cv-ed">Education</h2>
          <div>
            <p className="pg-big">{cvEducation.degree}</p>
            <p>
              {cvEducation.school} · {cvEducation.when}
              <br />
              {cvEducation.text}
            </p>
          </div>
        </section>
      </article>
      <ContactBand id="cv-contact">Hiring a senior full-stack developer?</ContactBand>
    </main>
  )
}
