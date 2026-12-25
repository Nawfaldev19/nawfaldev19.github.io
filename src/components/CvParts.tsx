import { cvSkills, type cvJobs, type Block, type Line } from '../content/cv'
import { LINKS } from '../site'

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
export function Platform({ block, job }: { block: Block; job: string }) {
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

/** The first page of the PDF, leaning on the panel. */
export function CvSheet() {
  return (
    <a className="cvp-sheet" href={LINKS.cvPdf} tabIndex={-1} aria-hidden="true">
      <img src="/cv/preview.jpg" alt="" width={909} height={1286} decoding="async" />
    </a>
  )
}

/** Skills, grouped by how often they are used. */
export function CvSkills() {
  return (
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
  )
}

/** One job: when and where on the left, the work in cards on the right. */
export function CvJob({ job }: { job: (typeof cvJobs)[number] }) {
  return (
    <section className="pg-sec cvp-job" aria-label={`${job.role}, ${job.company}`}>
      <div className="cvp-side">
        <p className="cvp-when">{job.when}</p>
        <h3>{job.role}</h3>
        <p className="cvp-co">{job.company}</p>
        <p className="cvp-meta">
          {job.meta}
          {job.link ? (
            <>
              <br />
              <a href={job.link[1]}>{job.link[0]}</a>
            </>
          ) : null}
        </p>
      </div>
      <div className="cvp-blocks">
        {job.blocks.map((b) => (
          <Platform key={b.name} block={b} job={job.company} />
        ))}
      </div>
    </section>
  )
}
