import { editors } from '../content/cases'
import { CaseLayout, Chart, Engineers, Section } from '../components/Case'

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
      <Section title="The problem">
        <p>
          Clinical teams draw care pathways in this editor, and clinicians read them in the web app and inside the
          hospital record system (Epic). Editing a large diagram dropped below 10 frames per second. And the diagram
          library had a breaking new version that three codebases depended on.
        </p>
      </Section>

      <Section title="What I did">
        <ul>
          <li>
            <strong>Speed.</strong> I profiled with React Scan and found that selecting or dragging one shape redrew the
            whole diagram. I narrowed what each part listens to, memoised all 17 node types and moved the alignment
            guides out of the main render.
          </li>
          <li>
            <strong>The upgrade.</strong> I planned it, moved about 200 files, and released the app, the shared library
            and the hospital viewer together.
          </li>
          <li>
            <strong>Features.</strong> Editable connectors that became the default, freehand drawing, rebuilt alignment
            guides, and 10+ of the editor's node types built and extended.
          </li>
          <li>
            <strong>Sharing by link.</strong> Designed, built and shipped across four codebases in five days.
          </li>
        </ul>
      </Section>

      <Section title="The judgment call">
        <p>
          The library's types run through all three codebases, so a gradual move would have left them out of step. One
          coordinated release was the safer cut.
        </p>
      </Section>

      <Section title="My role">
        <p>
          At DeltaLabs since May 2023, now Senior Full Stack Developer. I led the platform earlier, then was reviewer
          and lead over the editor from October 2025 to May 2026. A developer I supervised built undo/redo; I directed
          and reviewed it.
        </p>
      </Section>

      <Section title="What I'd do differently">
        <p>I'd save the React Scan recordings from before and after as a repeatable check.</p>
      </Section>

      <Section title="Try the same patterns">
        <p>
          The client's editor is private. The same patterns run in my open-source canvas:{' '}
          <a href="https://live-canvas-web.onrender.com">open the live canvas</a> or{' '}
          <a href="https://github.com/Nawfaldev19/realtime-reactflow-canvas">read the code</a>.
        </p>
        <ul className="oss-stats" aria-label="The open-source demo's measured numbers">
          <li>
            <strong>2,196 → 161 ms</strong> to open a 2,000-node diagram
          </li>
          <li>
            <strong>92.4 → 6.5 ms</strong> median drag handling
          </li>
          <li>
            <strong>1 operation</strong> per drag instead of 89, by batching
          </li>
        </ul>
        <p className="note">
          Measured on the open-source canvas: median of 3 runs on one laptop, in headless Chromium.
        </p>
      </Section>

      <Engineers>
        <p>
          <strong>Codebases.</strong> A Rails + GraphQL API, the main React + TypeScript app with the React Flow editor,
          a versioned shared component library, and the read-only viewer embedded in the EHR.
        </p>
        <p>
          <strong>React Flow 11 → 12.</strong> In-place node and edge mutations became immutable updates, and node types
          were retyped for the new typings: about 200 files. The app, the shared library and the viewer were branched
          and released together. Follow-ups included normalising node data before the engine saw it, which stopped a
          viewer crash after a library upgrade, with a version pin as a stop-gap.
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
          pagination, so paged and search-as-you-type lists replace or merge correctly) and direct cache reads and
          writes on cached objects by their cache ids.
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
          <strong>Alignment guides.</strong> Rebuilt on a sorted per-axis index that only scans nodes inside the
          viewport.
        </p>
        <p>
          <strong>Drawing tools.</strong> Freehand drawing, layers, and rotation for line shapes (a colleague built the
          line shape itself).
        </p>
        <p>
          <strong>Editor decomposition.</strong> 17 behaviour-preserving refactors into containers, hooks and small
          views: page settings, search drawer, menus, left drawer, media modals, connector options, share menu, footer
          attachments, node sections and node text. The largest split a roughly 760-line viewer into filter, result and
          table views, with data loading moved into a hook. A colleague is co-credited on three of the 17.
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
          <strong>Undo/redo.</strong> Directed and reviewed: a developer I supervised built it, and the work went
          through me.
        </p>
        <p>
          <strong>Version history and PDF export.</strong> Extended and fixed, including single-node export and pages
          cut off for a customer.
        </p>
        <p>
          <strong>Accessibility.</strong> My keyboard and ARIA pass on the editor, alongside contrast, focus and
          target-size fixes from a customer accessibility audit.
        </p>
        <p>
          <strong>Who did what.</strong> I was the platform's lead earlier, then reviewer and lead over the editor from
          Oct 2025 to May 2026, in a core team of 6–10 engineers. The editor's original design pre-dated me, and the
          multi-tenant API isn't mine. 500+ merged PRs I contributed to, 350+ of them my own, across four codebases.
        </p>
        <p>
          <strong>Platform scale (the platform's figures, not my results).</strong> 1M+ patient lives, 30–45 physician
          organisations, about 760k lines of code, 450+ database tables, 1,000+ releases.
        </p>
      </Engineers>

      <p className="note">Client work: the client, product and data stay private, so there are no screenshots.</p>
    </CaseLayout>
  )
}
