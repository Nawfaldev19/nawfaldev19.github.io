import { tixters } from '../content/cases'
import { CaseLayout, Engineers, Pair, Section } from '../components/Case'
import { ProductTour } from '../components/ProductTour'
import { Quotes } from '../components/Quotes'
import { CaseStory, StoryShot } from '../components/CaseStory'
import { tixtersQuotes } from '../content/quotes'

export function Tixters() {
  return (
    <CaseLayout
      c={tixters}
      live
      eyebrow="Tixters · side project with a small team"
      title={
        <>
          From idea to a <em>live</em> ticketing platform
        </>
      }
      stats={[
        ['86%', 'of the organiser app, by git blame'],
        ['104', "of the project's 206 merged pull requests"],
        ['3', 'generations of the seat-map engine'],
        ['5,760', 'seats in the stress-test venue'],
      ]}
      hero={
        <ProductTour>
          <a className="h-lead-go" href="https://tixters.com">
            Visit tixters.com
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </ProductTour>
      }
    >
      <Section title="The problem">
        <p>
          Organisers needed one place to create an event, sell tickets, check people in and get paid. The first version
          had one flat price per event, and the seat map sat outside event creation. It's now live at{' '}
          <a href="https://tixters.com">tixters.com</a>.
        </p>
      </Section>

      <CaseStory
        id="what-i-did"
        title="What I did"
        steps={[
          {
            label: 'Idea',
            title: 'Decide what matters.',
            body: (
              <p>
                I worked directly with the owner and made the product calls. One of them: what can change once an event
                is live? People plan around a venue, a time and a seat, so only those lock.
              </p>
            ),
            media: (
              <div className="lock-card">
                <p className="lock-h">Live event</p>
                <ul>
                  <li className="is-locked">Venue</li>
                  <li className="is-locked">Time</li>
                  <li className="is-locked">Seating</li>
                  <li>Everything else stays editable</li>
                </ul>
                <p className="lock-note">Each locked field says why.</p>
              </div>
            ),
          },
          {
            label: 'Design',
            title: 'Specify the rebuild.',
            body: (
              <p>
                I designed ticket tiers, clear fees and seating inside the event wizard, and wrote the specs with AI. I
                showed the owner a prototype, and the wizard's step and publish rules came from it.
              </p>
            ),
            media: (
              <StoryShot
                name="02-event-wizard-layout"
                h={629}
                pill="Event wizard · seating step"
                alt="The event wizard's seating step, with the layout locked because tickets are already sold."
              />
            ),
          },
          {
            label: 'Build',
            title: 'Build the seat-map engine.',
            body: (
              <>
                <p>
                  Three generations: grid, SVG, then canvas. One engine now runs venue building, organiser seating and
                  the buyer's seat picker. I stress-tested it with a 5,760-seat venue.
                </p>
                <p>
                  <a href="/playground/#seat-map">
                    Try the seat-map demo <span aria-hidden="true">→</span>
                  </a>
                </p>
              </>
            ),
            media: (
              <StoryShot
                name="04-venue-builder-konva"
                h={663}
                pill="Venue builder · canvas"
                alt="The Konva venue builder, showing a seated venue layout being edited."
              />
            ),
          },
          {
            label: 'Ship',
            title: 'Test it, then open the doors.',
            body: (
              <p>
                Before a release I reported 17 bugs and closed the last 4 myself. Now staff scan tickets beside the
                guest list. The separate door app is mine too.
              </p>
            ),
            media: (
              <StoryShot
                name="03-door-check-in"
                pill="Door check-in"
                alt="The door check-in screen, with a QR scanner beside the guest list."
              />
            ),
          },
        ]}
      />

      <Section title="What the team says">
        <Quotes quotes={tixtersQuotes} />
      </Section>

      <Pair
        items={[
          [
            'My role',
            "Lead frontend and product engineer on a small team, since June 2025. I built most of the organiser, door and admin apps and the seat-map engine. Most of the backend, including the money handling, is a teammate's work.",
          ],
          [
            "What I'd do differently",
            "I'd make the 5,760-seat stress test a saved benchmark from the start, so every release is measured against it.",
          ],
        ]}
      />

      <Engineers>
        <ul>
          <li>
            <strong>Who built what:</strong> about 86% of the organiser app, 98% of the door app and about
            three-quarters of the admin app are mine, and 16% of the backend. I wrote 104 of the project's 206 merged
            pull requests and 31 of its 103 test files.
          </li>
          <li>
            <strong>Stack:</strong> three React single-page apps (organiser, admin, door) built with Vite, each talking
            to one Rails 7.2 backend over GraphQL through Apollo Client. MUI 7 for UI.
          </li>
          <li>
            <strong>Why Vite + React:</strong> I scaffolded the organiser app on Vite instead of the Next.js template,
            then moved it from REST to GraphQL while features kept shipping.
          </li>
          <li>
            <strong>Seat-map engine (Konva / react-konva):</strong>
            <ul>
              <li>
                a level-of-detail state machine: sections draw as blocks when zoomed out and as seats when zoomed in,
                with section groups as a coarser tier;
              </li>
              <li>discrete states with hysteresis instead of a continuous zoom crossfade;</li>
              <li>
                the view lives in a ref with imperative layer redraws, so panning doesn't re-render React per seat, and
                only one overlay layer listens for events;
              </li>
              <li>snapshot undo with gesture coalescing, so one drag or paint stroke is one undo step;</li>
              <li>a versioned save format with stable seat ids, reused by row and seat position;</li>
              <li>rendering, editing and viewing in separate modules, with the maths in pure functions;</li>
              <li>a device pixel ratio cap, a warning above 3,000 seats and a 48,000-seat generator cap.</li>
            </ul>
          </li>
          <li>
            <strong>Rebuild method:</strong> I froze the SVG builder as the reference, wrote a 572-line spec of its
            behaviour, and rebuilt it on canvas in logged parity steps.
          </li>
          <li>
            <strong>Tests:</strong> 40 unit tests on the map model (group mutations, id integrity, labels, resize maths,
            serialisation).
          </li>
          <li>
            <strong>Package versions:</strong> I released v0.6.2, v0.6.3 and v0.7.0, and added an install guard that
            fails dev and build when the installed version differs from the pinned one.
          </li>
          <li>
            <strong>Live-event allowlist:</strong> fail-closed, so a new field is locked unless it's added on purpose;
            values are compared, so re-sent unchanged fields pass.
          </li>
          <li>
            <strong>Wizard saves:</strong> every save re-reads the server's answer, and a refused save keeps the wizard
            on screen, so organisers never see a false "Saved".
          </li>
          <li>
            <strong>AI agents:</strong> I wrote the agent guideline files for the organiser, admin and door apps
            (commands, architecture, domain rules, a merge gate). 158 of my 167 commits from June to September 2026
            carry an AI co-author line, built from my written plans. I plan each change, review every diff, test it in
            the browser, and own the bugs.
          </li>
        </ul>
      </Engineers>
    </CaseLayout>
  )
}
