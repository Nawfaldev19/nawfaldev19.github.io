import { tixters } from '../content/cases'
import { CaseLayout, Engineers, Figure, Highlights, RoleList, Section } from '../components/Case'
import { Quotes } from '../components/Quotes'
import { CaseStory, StoryShot } from '../components/CaseStory'
import { tixtersQuotes } from '../content/quotes'

export function Tixters() {
  return (
    <CaseLayout
      c={tixters}
      hero={
        <Figure
          name="04-venue-builder-konva"
          alt="The Konva venue builder, showing a seated venue layout being edited."
          eager
        >
          The canvas venue builder (my seat-map engine). Demo data.
        </Figure>
      }
    >
      <Section title="In one line">
        <p className="lede">
          Our small team took Tixters from idea to a live ticketing platform. I made the product calls, designed and
          specified the rebuild, and built most of the three staff-facing apps.
        </p>
        <p>
          Live at <a href="https://tixters.com">tixters.com</a>.
        </p>
      </Section>

      <Section title="My role">
        <RoleList
          rows={[
            [
              'Title',
              'Lead frontend and product engineer, on a small team (2–4 developers), June 2025 to present. I shaped the product with the owner as their direct contact.',
            ],
            [
              'Mine',
              "the product calls, the rebuild's design and specs, about 86% of the organiser app, 98% of the door app, about three-quarters of the admin app, the seat-map engine, and backend features for my own work (16% of backend lines).",
            ],
            ['Shared', 'manual deploys.'],
            [
              'Not mine',
              "most of the Rails backend, including the money handling and the rebuild's server side, the server setup and the package's build setup.",
            ],
          ]}
        />
      </Section>

      <Section title="The problem">
        <p>
          Organisers needed one place to create an event, sell tickets, check people in and get paid. The first version
          had one flat price per event and a seat map outside event creation. They also needed to fix a live event
          without breaking plans for people who already had tickets.
        </p>
      </Section>

      <CaseStory
        id="what-i-did"
        title="What I did"
        steps={[
          {
            label: 'Idea',
            title: 'My product calls.',
            body: (
              <ul>
                <li>
                  <strong>A live-event lock list</strong> (below).
                </li>
                <li>
                  <strong>"The builder is layout and zones only":</strong> the seat map holds no prices, tiers or
                  capacity.
                </li>
                <li>
                  <strong>All-in or itemised fees,</strong> with an option for the organiser to absorb the fee.
                </li>
                <li>
                  <strong>Hold vs book.</strong> A hold reserves seats for the organiser's own use and creates no
                  ticket. A booking reserves seats for a customer, creates a ticket and sends it to them directly.
                </li>
                <li>
                  <strong>Edit after publish.</strong>
                </li>
                <li>
                  <strong>No discounts</strong> in event creation, to keep the first version simple.
                </li>
                <li>
                  <strong>Vite + React</strong> over the Next.js template.
                </li>
              </ul>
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
            title: 'The June 2026 rebuild.',
            body: (
              <p>
                I designed and specified it: ticket tiers, the fee display, a product spec, a seating-layout spec and a
                QA plan, written with AI. I built a playground prototype and showed it to the owner; the wizard's step
                and publish rules came from it.
              </p>
            ),
            media: (
              <StoryShot
                name="02-event-wizard-seating"
                pill="Event wizard · seating step"
                alt="The event wizard's seating step, with the seat map locked on a live event and a note explaining why."
              />
            ),
          },
          {
            label: 'Build',
            title: 'The seat-map engine.',
            body: (
              <>
                <p>
                  I built the rebuild's organiser side and the seat-map engine, through three generations: grid, SVG,
                  then Konva canvas. It became the shared package behind the admin builder, organiser seating and the
                  buyer seat picker. I stress-tested it with a 5,760-seat venue and wrote 40 unit tests for its map
                  model.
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
              >
                <p className="gens" aria-label="Three generations">
                  <span>Grid</span>
                  <span>SVG</span>
                  <span>Konva canvas</span>
                </p>
              </StoryShot>
            ),
          },
          {
            label: 'Ship',
            title: 'Shipped.',
            body: (
              <p>
                I authored 104 of the project's 206 merged pull requests and created 31 of its 103 test files. Before a
                release I reported 17 bugs; the backend developer closed 12 and I closed the last 4.
              </p>
            ),
            media: (
              <StoryShot
                name="01-organiser-dashboard"
                pill="Organiser dashboard · my redesign"
                alt="The organiser dashboard, showing a list of demo events with filters."
              >
                <p className="shot-stat">
                  <strong>104</strong> of 206 merged PRs
                </p>
              </StoryShot>
            ),
          },
          {
            label: 'Live',
            title: 'Live with real organisers.',
            body: (
              <p>
                Live at <a href="https://tixters.com">tixters.com</a>. Door check-in is my app: the scanner sits beside
                the guest list.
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

      <Section title="The judgment call">
        <p>
          Ticket holders plan around a venue, a time and a seat. The server first froze the whole event on publish. That
          blocked fixing a typo or adding a tier. My call: only venue, time and seating lock; everything else stays
          editable, and each locked field says why. I turned the existing full freeze into a field-level allowlist, with
          a rules test.
        </p>
        <Figure
          name="02-event-wizard-seating"
          alt="The event wizard's seating step, with the seat map locked on a live event and a note explaining why."
        >
          Figure 2. The wizard's seating step on a live event, locked with its reason. Demo data.
        </Figure>
      </Section>

      <Section title="What changed">
        <ul>
          <li>
            <strong>Pricing:</strong> before, one flat price per event. Now, ticket tiers with all-in or itemised fees.
          </li>
          <li>
            <strong>Seating:</strong> before, outside event creation. Now a step in the event wizard.
          </li>
          <li>
            <strong>Live events:</strong> before, fully frozen. Now only venue, time and seating lock.
          </li>
          <li>
            <strong>One engine:</strong> venue building, organiser seating and the buyer seat picker share one seat-map
            engine.
          </li>
          <li>
            <strong>Status:</strong> live at tixters.com with real organisers.
          </li>
        </ul>
        <Figure name="03-door-check-in" alt="The door check-in screen, with a QR scanner beside the guest list.">
          Figure 3. Door check-in (my app): scanner beside the guest list. Demo data.
        </Figure>
      </Section>

      <Section title="What the team says">
        <Quotes quotes={tixtersQuotes} />
      </Section>

      <Section title="What I'd do differently">
        <p>
          I'd make the 5,760-seat stress test a saved, repeatable benchmark from the start, so every release is measured
          against it.
        </p>
      </Section>

      <Highlights
        items={[
          [
            'Level of detail on a canvas',
            "Sections draw as blocks when zoomed out and as seats when zoomed in, as discrete states with hysteresis. The view lives in a ref with imperative layer redraws, so panning doesn't re-render React per seat.",
          ],
          [
            'A fail-closed live-event allowlist',
            "A new field is locked unless it's added on purpose. Values are compared, so re-sent unchanged fields pass.",
          ],
          [
            'Rebuilt in logged parity steps',
            'I froze the SVG builder as the reference, wrote a 572-line spec of its behaviour, and rebuilt it on canvas in logged parity steps.',
          ],
        ]}
      />
      <Engineers>
        <ul>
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

      <Section title="Confidentiality note">
        <p className="note">
          Screens use demo data only, taken from my own product documentation and demo video. Usage and business figures
          stay private. Teammates appear by role only.
        </p>
      </Section>
    </CaseLayout>
  )
}
