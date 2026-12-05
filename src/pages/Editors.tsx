import { editors } from '../content/cases'
import { CaseLayout, Chart, Engineers, Figure, Highlights, RoleList, Section } from '../components/Case'

export function Editors() {
  return (
    <CaseLayout
      c={editors}
      hero={
            <Chart
              legend={false}
              label="Frames per second when editing large diagrams, measured with React Scan. Before: under 10. After: 40 to 56."
              height={124}
              caption="Frames per second on large diagrams, measured with React Scan. Before: under 10 fps (bar drawn to 10). After: 40–56 fps (the lighter segment is the range)."
            >
              <line className="grid" x1="0" x2="0" y1="18" y2="96" />
              <text className="tick" x="0" y="116" textAnchor="start">
                0
              </text>
              <line className="grid" x1="26.7%" x2="26.7%" y1="18" y2="96" />
              <text className="tick" x="26.7%" y="116" textAnchor="middle">
                20
              </text>
              <line className="grid" x1="53.3%" x2="53.3%" y1="18" y2="96" />
              <text className="tick" x="53.3%" y="116" textAnchor="middle">
                40
              </text>
              <line className="grid" x1="80.0%" x2="80.0%" y1="18" y2="96" />
              <text className="tick" x="80.0%" y="116" textAnchor="middle">
                60 fps
              </text>
              <text className="lab" x="0" y="14">
                Before
              </text>
              <rect className="bar-b" x="0" y="22" width="13.3%" height="18" rx="2" />
              <text x="13.3%" dx="8" y="35">
                under 10
              </text>
              <text className="lab" x="0" y="64">
                After
              </text>
              <rect className="bar-a" x="0" y="72" width="53.3%" height="18" rx="2" />
              <rect className="bar-r" x="53.3%" y="72" width="21.3%" height="18" />
              <text x="74.7%" dx="8" y="85">
                40–56
              </text>
            </Chart>
      }
    >
      <Section title="In one line">
        <p className="lede">
          I took large-diagram editing in a production editor from under 10 to 40–56 fps, measured with React Scan, and
          shipped its major library upgrade across three codebases in one release.
        </p>
      </Section>

      <Section title="My role">
        <RoleList
          rows={[
            [
              'Title',
              "Senior Full Stack Developer at DeltaLabs, May 2023 to present, full-time. I was the platform's lead earlier, and I still review frontend and backend pull requests.",
            ],
            ['Team', 'a core team of 6–10 engineers.'],
            ['Oct 2025 to May 2026', 'I was reviewer and lead over the editor area.'],
            [
              'Mine',
              "the fps changes: memoised node parts across all 17 node types, narrowed selectors and isolated alignment guides; the upgrade plan and the upgrade; 10+ of the editor's 17 custom React Flow node types, built and extended; connectors, alignment guides and drawing tools; 17 refactors that split up the editor; a version-restore fix; link-based access and a search-leak fix.",
            ],
            [
              'Shared',
              "the editor's per-node state, debounced drag and lazy loading, which I worked on; undo/redo, which I directed and reviewed (a developer I supervised built it); version history and PDF export, which I extended.",
            ],
            ['Not mine', "the editor's original design (it pre-dated me) and the platform's multi-tenant API."],
          ]}
        />
      </Section>

      <Section title="The problem">
        <p>
          The platform turns medical guidelines into visual decision support. Authors build pathways in the editor, and
          clinicians read them in the web app, through share links and in a read-only viewer inside the hospital EHR
          (Epic).
        </p>
        <p>
          Two things were in the way. Editing large diagrams dropped below 10 fps. And the diagram library had a breaking
          major release that the app, the shared component library and the EHR viewer all depended on.
        </p>
      </Section>

      <Section title="What I did">
        <ul>
          <li>
            <strong>The upgrade.</strong> I planned it, moved about 200 files to immutable state updates and new types,
            and prepared all three codebases together. All three released on the same day (late 2024). I fixed the viewer
            follow-ups after.
          </li>
          <li>
            <strong>Speed.</strong> I profiled with React Scan. I memoised all 17 node types, narrowed selectors and
            isolated the alignment guides, and worked on the editor's per-node state, debounced drag and lazy loading.
          </li>
          <li>
            <strong>Editor features.</strong> I built and extended 10+ of the editor's 17 custom React Flow node types. I
            built editable connectors that became the editor's default connector, then
            right-angle and floating connectors. I added freehand drawing, layers and rotation for line shapes, and rebuilt
            the alignment guides.
          </li>
          <li>
            <strong>Clean-up.</strong> I split the largest editor components into containers, hooks and small views in 17
            refactors that kept behaviour the same (Feb–May 2026). A colleague is co-credited on three.
          </li>
          <li>
            <strong>Fixes and access.</strong> I fixed restoring old versions (May 2026). I designed and built link-based
            access, shipped across four codebases in five days, and closed a search leak that showed other organisations'
            content.
          </li>
          <li>
            <strong>Accessibility.</strong> I did an accessibility and keyboard pass on the editor.
          </li>
        </ul>
      </Section>

      <Section title="The judgment call">
        <p>
          I chose the upgrade style by how far a break would spread. The library's types run through all three codebases,
          so a gradual move would have left them out of step. One coordinated release was the safer cut.
        </p>
        <p>For speed, I removed the causes of re-renders instead of tuning nodes one by one.</p>
      </Section>

      <Section title="What changed">
        <ul>
          <li>
            Large-diagram editing went from under 10 fps to 40–56 fps on the same diagrams, measured with React Scan on
            the production editor.
          </li>
          <li>Three codebases moved to React Flow 12 in one release, with no long freeze.</li>
          <li>500+ merged PRs I contributed to on this platform, 350+ of them my own, across four codebases.</li>
          <li>
            <strong>Platform scale (the platform's figures, not my results):</strong> 1M+ patient lives, 30–45 physician
            organisations, about 760k lines of code, 450+ database tables, 1,000+ releases.
          </li>
        </ul>
        <p>
          <a href="/playground/">
            Try the demos <span aria-hidden="true">→</span>
          </a>
        </p>
      </Section>

      <Section title="What I'd do differently">
        <p>I'd save the React Scan recordings before and after as a repeatable check.</p>
      </Section>

      <Highlights
        items={[
          [
            'Narrow selectors, memoised nodes',
            'Narrowed Zustand store selectors so a selection or a drag no longer re-renders the whole diagram, and memoised node parts across all 17 node types.',
          ],
          [
            'Viewport-only alignment guides',
            'Rebuilt on a sorted per-axis index that only scans nodes inside the viewport, in their own component, out of the main render path.',
          ],
          [
            'One cut-over for three codebases',
            "The app, the shared library and the EHR viewer share the library's types, so about 200 files moved to immutable updates and new types, and all three released together.",
          ],
        ]}
      />
      <Engineers>
        <p>
          <strong>Codebases.</strong> A Rails + GraphQL API, the main React + TypeScript app with the React Flow editor, a
          versioned shared component library, and the read-only viewer embedded in the EHR.
        </p>
        <p>
          <strong>React Flow 11 → 12.</strong> In-place node and edge mutations became immutable updates, and node types
          were retyped for the new typings: about 200 files. The app, the shared library and the viewer were branched and
          released together. Follow-ups included normalising node data before the engine saw it, which stopped a viewer
          crash after a library upgrade, with a version pin as a stop-gap.
        </p>
        <p>
          <strong>Rendering (under 10 → 40–56 fps).</strong> Found with React Scan: selection and drag re-rendered the
          whole diagram, and alignment guides rendered inside the main editor. My changes:
        </p>
        <ul>
          <li>
            memoised node parts (<code>React.memo</code>, <code>useMemo</code>, <code>useCallback</code>) across all 17
            of the editor's node types (I built and extended 10+ of them);
          </li>
          <li>narrowed Zustand store selectors so a selection or a drag no longer re-renders the whole diagram;</li>
          <li>alignment guides moved into their own component, out of the main render path.</li>
        </ul>
        <p>I also worked on the editor's per-node state, debounced drag and pan, and lazy loading.</p>
        <p>
          <strong>State and structure.</strong> I extended the editor's Zustand state, narrowed selectors and split
          components into small parts. In the parts that re-rendered on every movement I memoised the inner pieces that
          didn't need to, which fed straight into the speed-up.
        </p>
        <p>
          <strong>Apollo.</strong> I worked deep in Apollo Client's cache: cache policies (key arguments, custom merges,
          pagination, so paged and search-as-you-type lists replace or merge correctly) and direct cache reads and writes
          on cached objects by their cache ids.
        </p>
        <p>
          <strong>Version restore fix.</strong> History requests now carry the right content and version ids. Page
          settings are rebuilt from the published version. The restored nodes and connectors are written into the Apollo
          draft cache, so the editor's existing autosave persists them, with no new backend mutation.
        </p>
        <p>
          <strong>Connectors.</strong> Draggable, reshapeable connectors (curved, spline and straight; keyboard editing;
          snapping to handles) became the default connector type. Later: step connectors with right-angle segments and
          draggable control points, and floating connectors that attach to the nearest side of each node.
        </p>
        <p>
          <strong>Alignment guides.</strong> Rebuilt on a sorted per-axis index that only scans nodes inside the viewport.
        </p>
        <p>
          <strong>Drawing tools.</strong> Freehand drawing, layers, and rotation for line shapes (a colleague built the
          line shape itself).
        </p>
        <p>
          <strong>Editor decomposition.</strong> 17 behaviour-preserving refactors into containers, hooks and small views:
          page settings, search drawer, menus, left drawer, media modals, connector options, share menu, footer
          attachments, node sections and node text. The largest split a roughly 760-line viewer into filter, result and
          table views, with data loading moved into a hook.
        </p>
        <p>
          <strong>Link-based access.</strong> One access rule, checked by each GraphQL resolver that serves diagram
          content, lets a signed-out reader with the right link see it without exposing private content.
        </p>
        <p>
          <strong>Search-leak fix.</strong> Every search path now goes through one visibility-scoped finder, so
          unpublished content and other organisations' content no longer appear. It took two passes.
        </p>
        <p>
          <strong>Undo/redo.</strong> Directed and reviewed: a developer I supervised built it, and the work went through
          me.
        </p>
        <p>
          <strong>Version history and PDF export.</strong> Extended and fixed, including single-node export and pages cut
          off for a customer.
        </p>
        <p>
          <strong>Accessibility.</strong> My keyboard and ARIA pass on the editor, alongside contrast,
          focus and target-size fixes from a customer accessibility audit.
        </p>
      </Engineers>

      <Section title="The same skill on canvas: the Tixters seat map">
        <p>
          On Tixters, a live ticketing platform built as a side project with a small team, I built the venue seat-map
          editor on a Konva canvas. It went through three generations (grid, SVG, then canvas with level of detail that
          draws seat detail only when you zoom in) and became the shared package behind the admin builder, organiser
          seating and the buyer seat picker. I stress-tested it with a 5,760-seat venue, and the map model has 40 unit
          tests. The full story is on <a href="/work/tixters/">the Tixters page</a>.
        </p>
        <Figure name="04-venue-builder-konva" alt="The Konva venue builder, showing a seated venue layout being edited.">
          The Tixters venue builder. Demo data.
        </Figure>
      </Section>

      <Section title="Public code">
        <p>
          The same React Flow patterns in an open-source project you can read and run:{' '}
          <a href="https://github.com/Nawfaldev19/realtime-reactflow-canvas">realtime-reactflow-canvas</a>, several people
          editing one diagram at once (React Flow, TypeScript, Rails, Action Cable), with tests and a{' '}
          <a href="https://live-canvas-web.onrender.com">live demo</a>.
        </p>
        <ul className="oss-stats" aria-label="The open-source demo's measured numbers">
          <li>
            <strong>2,195.6 → 160.6 ms</strong> to open a 2,000-node diagram
          </li>
          <li>
            <strong>92.4 → 6.5 ms</strong> median drag handling
          </li>
          <li>
            <strong>1 operation</strong> per drag instead of 89, by batching
          </li>
        </ul>
        <p className="note">
          These are the open-source demo's numbers, not the client editor's: median of 3 runs on one laptop, in headless
          Chromium.
        </p>
      </Section>

      <Section title="Confidentiality note">
        <p className="note">
          This work belongs to a client of DeltaLabs, so the client, product and data stay private, and there are no
          screenshots of that platform. The venue builder image is from Tixters, with demo data. Platform figures describe
          the platform, not my results. The open-source demos linked from this site are separate clean-room projects that
          show the same patterns.
        </p>
      </Section>
    </CaseLayout>
  )
}
