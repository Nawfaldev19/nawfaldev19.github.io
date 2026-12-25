import { editors, reportPerformance, tixters } from '../content/cases'
import { BeforeAfter } from '../components/BeforeAfter'
import { SeatMap } from '../components/WorkCard'
import { ProductTour, TourWaves, Waves } from '../components/ProductTour'
import {
  AlsoBuilt,
  Facts,
  Faq,
  HomeQuotes,
  HowIWork,
  Jobs,
  Marquee,
  OpenSourceCard,
  Portrait,
  Proof,
} from '../components/HomeParts'
import { ContactCta, HeroCta } from '../components/Contact'
import { LINKS } from '../site'

const moreDemos: [string, string][] = [
  ['Playground', '/playground/'],
  ['Floorplan studio', 'https://nawfaldev19.github.io/svg-floorplan-studio/'],
  ['Inclusive UI', 'https://nawfaldev19.github.io/react-inclusive-ui/'],
  ['All on GitHub', LINKS.github],
]

export function Home() {
  return (
    <main id="main" className="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-glow" aria-hidden="true">
          <div className="glow-pull">
            <span className="glow g1"></span>
            <span className="glow g2"></span>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-top">
            <div className="hero-main">
              <h1 id="hero-h">
                <span className="h1-main">
                  From idea{' '}
                  <span className="h1-beat">
                    to{' '}
                    <em className="h1-hot">
                      production.
                      <svg className="h1-wave" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
                        <linearGradient id="h1-wave-g">
                          <stop style={{ stopColor: 'var(--color-accent-bright)' }} />
                          <stop offset="1" style={{ stopColor: 'var(--color-accent)' }} />
                        </linearGradient>
                        <path d="M2 22C58 4 122 3 184 16S316 31 398 7C322 41 242 38 178 26S62 13 2 22Z" />
                        <path d="M150 37C206 33 262 45 336 31C268 48 208 42 150 37Z" />
                      </svg>
                    </em>
                  </span>
                </span>{' '}
                <span className="h1-sub">
                  Senior full-stack developer. I design, build and ship, then own what I ship.
                </span>
              </h1>
              <p className="lede">
                React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms.
              </p>
              <HeroCta />
              <Proof />
            </div>
            <div className="hero-side">
              <Portrait />
              <Facts />
            </div>
          </div>
        </div>
      </section>

      <section className="h-sec h-first" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h">
            Selected <em>work</em>
          </h2>
          <article className="h-lead" aria-labelledby="work-tixters">
            <TourWaves />
            <header className="h-lead-head">
              <h3 id="work-tixters" style={{ viewTransitionName: `vt-title-${tixters.slug}` }}>
                Tixters runs the <em>show.</em>
              </h3>
              <p>
                A live ticketing platform. I shaped it with the owner, designed the rebuild and built most of the apps
                its staff use.
              </p>
            </header>
            <ProductTour>
              <a className="h-lead-go" href={tixters.path}>
                Read the case study<span className="vh">: Tixters</span>
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </ProductTour>
          </article>
          <div className="h-two">
            <BeforeAfter
              kind="queries"
              slug={reportPerformance.slug}
              path={reportPerformance.path}
              name="Finance report"
              context="DeltaLabs · Field-sales platform"
              title={
                <>
                  A finance report about <em>11× faster</em>
                </>
              }
              text="I found eight kinds of query repeating for every row. Each load went from over 12,000 queries to about 9, with the output unchanged."
              label="Database queries per load"
              before={{
                value: '12,000+',
                note: 'Each dot is one query. The same eight kinds, repeated for every row.',
              }}
              after={{ value: 'about 9', note: 'Each dot is one query, counted from the code. All loaded up front.' }}
            />
            <BeforeAfter
              kind="shapes"
              slug={editors.slug}
              path={editors.path}
              name="Diagram editor"
              context="DeltaLabs · Healthcare platform"
              title={
                <>
                  Large diagrams, from under 10 to <em>40–56 fps</em>
                </>
              }
              text="I removed what made the whole diagram redraw, and moved three codebases to the library's new major version in one coordinated release."
              label="Frames per second"
              before={{ value: 'under 10', note: 'Simplified: moving one shape redrew the whole diagram.' }}
              after={{ value: '40–56', note: 'Simplified: the whole diagram no longer redraws.' }}
            />
          </div>
        </div>
      </section>

      <section className="h-sec" id="demos" aria-labelledby="demos-h">
        <div className="wrap">
          <h2 id="demos-h">
            Try it <em>yourself</em>
          </h2>
          <div className="h-demos">
            <SeatMap />
            <OpenSourceCard />
          </div>
          <ul className="h-more" aria-label="More demos">
            {moreDemos.map(([t, h]) => (
              <li key={h}>
                <a href={h}>{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HomeQuotes />

      <Marquee />

      <section className="h-sec" id="experience" aria-labelledby="xp-h">
        <div className="wrap h-xp">
          <div>
            <h2 id="xp-h">
              <em>Experience</em>
            </h2>
            <Jobs />
          </div>
          <div className="h-about" id="about">
            <AlsoBuilt />
            <h3>Working with me</h3>
            <p>I started out building games in Unity, and I still build small games for fun.</p>
            <Faq />
          </div>
        </div>
      </section>

      <HowIWork />

      <section id="contact" className="contact-band" aria-labelledby="contact-h">
        <Waves once />
        <div className="wrap">
          <div className="contact">
            <h2 id="contact-h">
              Hiring a senior full-stack developer? <em className="hot">Email me.</em>
            </h2>
            <ContactCta />
          </div>
        </div>
      </section>
    </main>
  )
}
