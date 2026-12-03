import { LINKS, NAME, JOB_TITLE } from '../site'

/** /cv/. `body` is the CV text (public/cv/cv-content.md, rendered to HTML at build time). */
export function Cv({ body }: { body?: string }) {
  const download = (
    <div className="cta">
      <a className="btn primary" href={LINKS.cvPdf}>
        Download PDF
      </a>
    </div>
  )
  if (body) {
    return (
      <main id="main" tabIndex={-1}>
        <article className="wrap case cv">
          <div className="cv-bar">
            <p className="label">CV</p>
            {download}
          </div>
          <div className="prose cv-body" dangerouslySetInnerHTML={{ __html: body }} />
        </article>
      </main>
    )
  }
  return (
    <main id="main" tabIndex={-1}>
      <article className="wrap case" aria-labelledby="cv-h">
        <header className="case-head">
          <p className="label">CV</p>
          <h1 id="cv-h">
            {NAME} · {JOB_TITLE}
          </h1>
          {download}
        </header>
        <div className="prose">
          <p>
            The full CV is in the PDF: <a href={LINKS.cvPdf}>Download PDF</a>.
          </p>
        </div>
      </article>
    </main>
  )
}
