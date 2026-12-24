import { ContactBand } from '../components/Case'
import { Waves } from '../components/ProductTour'
import {
  cvEarlier,
  cvEducation,
  cvJobs,
  cvProjects,
  cvSkills,
  cvStats,
  cvSummary,
  type Block,
  type Line,
} from '../content/cv'
import { EMAIL, JOB_TITLE, LINKS, NAME, PROFILES } from '../site'

const FILE = 'Nawfal-Imran-CV.pdf'

function Lines({ lines, phoneFrom, phoneOnly }: { lines: Line[]; phoneFrom?: number; phoneOnly?: number }) {
  return (
    <ul>
      {lines.map(([lead, text], i) => (
        <li
          key={lead}
          className={
            phoneFrom !== undefined && i >= phoneFrom
              ? 'd-only'
              : phoneOnly !== undefined && i < phoneOnly
                ? 'm-only'
                : undefined
          }
        >
          <strong>{lead}</strong> {text}
        </li>
      ))}
    </ul>
  )
}

/** One platform: the strongest lines open, the rest one click away. Phones show fewer lines, so the lines
 * between the two counts are in the page twice (d-only, m-only) and only one copy ever shows. */
function Platform({ block, job }: { block: Block; job: string }) {
  const { lines, open, openPhone } = block
  const rest = lines.length - open
  const restPhone = lines.length - openPhone
  return (
    <section className="cvp-block" aria-label={block.name || job}>
      {block.name ? <h4>{block.name}</h4> : null}
      {block.meta ? <p className="cvp-meta">{block.meta}</p> : null}
      <Lines lines={lines.slice(0, open)} phoneFrom={openPhone} />
      {restPhone ? (
        <details className={rest ? undefined : 'm-only'}>
          <summary>
            <span className="cvp-plus" aria-hidden="true"></span>
            <span className="cvp-more">
              <span className="d-only">{rest}</span>
              <span className="m-only">{restPhone}</span> more
            </span>
            <span className="cvp-less">Show less</span>
            <span className="vh"> on {block.name || job}</span>
          </summary>
          <Lines lines={lines.slice(openPhone)} phoneOnly={open - openPhone} />
        </details>
      ) : null}
      {block.study ? (
        <a className="cvp-study" href={block.study}>
          Read the case study<span className="vh">: {block.name || job}</span>
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
      ) : null}
    </section>
  )
}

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
          <a className="cvp-sheet" href={LINKS.cvPdf} tabIndex={-1} aria-hidden="true">
            <img src="/cv/preview.jpg" alt="" width={909} height={1286} decoding="async" />
          </a>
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
            <section className="pg-sec cvp-job" key={j.company} aria-label={`${j.role}, ${j.company}`}>
              <div className="cvp-side">
                <p className="cvp-when">{j.when}</p>
                <h3>{j.role}</h3>
                <p className="cvp-co">{j.company}</p>
                <p className="cvp-meta">
                  {j.meta}
                  {j.link ? (
                    <>
                      <br />
                      <a href={j.link[1]}>{j.link[0]}</a>
                    </>
                  ) : null}
                </p>
              </div>
              <div className="cvp-blocks">
                {j.blocks.map((b) => (
                  <Platform key={b.name} block={b} job={j.company} />
                ))}
              </div>
            </section>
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
          <dl className="cvp-skills">
            {cvSkills.map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  <ul>
                    {items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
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
