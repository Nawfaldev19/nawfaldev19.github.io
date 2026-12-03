import { flagships } from '../content/cases'
import { Chips, WorkCard } from '../components/WorkCard'
import { ProfileLinks } from '../components/Contact'
import { EMAIL, LINKS, NAME } from '../site'

// Copy from home.md (v2, 2026-12-03).

const proof = [
  { big: 'About 11× faster', small: 'A finance report: 12,000+ database queries down to about 9' },
  { big: '500+ merged PRs', small: 'containing my work, on a healthcare platform serving 1M+ patient lives' },
  {
    big: '3 human approval gates',
    small: 'scope, go and ready, in the AI delivery workflow I designed and run; 50+ tickets so far',
  },
]

const moreWork: { title: string; text: string; tags: string[]; href?: string }[] = [
  {
    title: 'Digital consent, end to end.',
    text: "On a practice-management platform for aesthetic and wellness clinics, in production: I built the consent-form builder and per-patient consent scheduling. Each form repeats on its own cadence (once, every 6 months, yearly or lifetime), worked out at runtime. Clients sign without a login, and signed PDFs can't change.",
    tags: ['Rails', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Mobile discovery and prototype.',
    text: "At the company's request I compared 9 mobile stacks, narrowed 122 design variations to 44, built a 56-component design system and a clickable prototype of every admin screen, then checked it with a 29-rule release gate: 0 broken interactions in 4,834 automated taps. Not adopted yet.",
    tags: ['Mobile UX', 'design systems', 'Playwright'],
  },
  {
    title: 'A clinic data migration.',
    text: "Moved a clinic's clinical records off a system with no export: resumable extraction tools, a second independent count that caught a data-loss bug, a same-day schema change, and production backfill scripts. The team ran the final import.",
    tags: ['Data migration', 'Rails', 'scripting'],
  },
  {
    title: 'Open-source demos.',
    text: 'Ten small public projects with tests. Live Canvas, a multi-user diagram editor, has a live demo.',
    href: LINKS.github,
    tags: ['React Flow', 'Rails', 'GraphQL'],
  },
]

const aiWork = [
  {
    title: 'AI drafts, I decide.',
    text: 'I plan the work. Agents implement it, and I review changes against a spec and tests before they merge.',
  },
  {
    title: 'Humans at the gates.',
    text: "My workflow runs six roles per ticket and stops for human approval at three gates: scope, go (before any code is written) and ready (before I push). It has handled 50+ tickets, and the company's principal engineer approved it for use.",
  },
  {
    title: 'Rules the agents follow.',
    text: 'I write agent guidelines for the codebases I work in: conventions, architecture, tests, and what never to touch.',
  },
  {
    title: 'Measured, not claimed.',
    text: "I quote speed-ups only where there's a before and after, like the 11× report.",
  },
]

const faq = [
  {
    q: 'How much experience do you have?',
    a: '4+ years of development, most of it on web products, and at DeltaLabs since 2023.',
  },
  { q: 'Which hours can you work?', a: 'Flexible hours.' },
  { q: 'How do you communicate?', a: 'Written first: tickets, docs and short updates, with calls when they help.' },
  { q: 'When can you start?', a: 'Now.' },
  {
    q: 'Can I see your client work?',
    a: "Client names, code and data stay private. I'm happy to walk through the work on a call.",
  },
]

function SectionHead({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="shead">
      <p className="label">{label}</p>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

export function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero-band" id="top" aria-labelledby="hero-h" data-ink>
        <canvas className="ink" aria-hidden="true"></canvas>
        <div className="wrap hero">
          <div className="hero-main">
            <div className="who">
              <img
                className="photo"
                src="/img/photo.jpg"
                width={320}
                height={320}
                alt={`Portrait of ${NAME}`}
                fetchPriority="high"
              />
              <div>
                <p className="who-name">{NAME}</p>
                <p className="who-line">
                  <span className="dot" aria-hidden="true"></span>Senior Full Stack Developer · 4+ years · Available
                  for remote work
                </p>
              </div>
            </div>
            <h1 id="hero-h">Full-stack developer who takes products from idea to production: design, build and ship.</h1>
            <p className="lede">React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.</p>
            <p className="now">
              <strong>Now:</strong> Senior Full Stack Developer at DeltaLabs. Open to remote roles.
            </p>
            <ProfileLinks withEmail />
          </div>
          <ul className="proof" aria-label="Proof">
            {proof.map((p) => (
              <li className="tile" key={p.big}>
                <span className="tile-big">{p.big}</span>
                <span className="tile-small">{p.small}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap">
        <section id="work" aria-labelledby="work-h">
          <SectionHead id="work-h" label="Work" title="Selected work" />
          <div className="work">
            {flagships.map((c, i) => (
              <WorkCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        </section>

        <section aria-labelledby="more-h">
          <SectionHead id="more-h" label="Work" title="More work" />
          <div className="more-grid">
            {moreWork.map((w) => (
              <article className="mini" key={w.title}>
                <h3>{w.href ? <a href={w.href}>{w.title}</a> : w.title}</h3>
                <p>{w.text}</p>
                <Chips tags={w.tags} />
              </article>
            ))}
          </div>
          <p className="also">
            <em>Also:</em> an LLM step, in production, that splits dictated clinical notes into SOAP sections and writes
            summaries, with retries, an input cap and cleaned-up output.
          </p>
        </section>

        <section id="how" aria-labelledby="how-h">
          <SectionHead id="how-h" label="How I work" title="How I work with AI" />
          <div className="how">
            {aiWork.map((w) => (
              <div key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cols" aria-label="About and working with me">
          <div className="l" id="about">
            <h2>About</h2>
            <p className="about">
              I started out building games in Unity, then moved to web products. Since 2023 I've worked on a healthcare
              data platform, a clinic practice-management platform and a field-sales platform at DeltaLabs, and I led a
              ticketing product as a side project with a small team. I still build small games for fun.
            </p>
          </div>
          <div className="r">
            <h2 id="with-h">Working with me</h2>
            <div className="faqs">
              {faq.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-h">
          <p className="label">Contact</p>
          <h2 id="contact-h">Hiring a senior full-stack developer? Email me.</h2>
          <div className="mailrow">
            <a id="addr" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button className="btn sm" type="button" id="copy" hidden>
              Copy
            </button>
            <span className="copied" role="status" aria-live="polite"></span>
          </div>
          <ProfileLinks />
        </section>
      </div>
    </main>
  )
}
