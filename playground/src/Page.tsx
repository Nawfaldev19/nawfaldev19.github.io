import type { ReactNode } from 'react'

type DemoProps = {
  id: string
  index: string
  title: string
  /** Key into the loaders in main.ts. */
  demo: string
  children: ReactNode
  /** Shown above the demo on narrow screens only. */
  narrowNote?: string
  /** Heading level for screen readers, when it sits under another heading. */
  level?: number
}

export function Demo({ id, index, title, demo, children, narrowNote, level }: DemoProps) {
  const h = `${id}-h`
  return (
    <section id={id} className="demo" aria-labelledby={h}>
      <div className="demo-head">
        <p className="label">
          <span className="idx">{index}</span> Demo
        </p>
        <h2 id={h} aria-level={level}>{title}</h2>
        <div className="demo-copy">{children}</div>
        <p className="demo-tag">Demo built for this site. Not client code.</p>
      </div>
      {narrowNote ? <p className="demo-narrow">{narrowNote}</p> : null}
      <div className="demo-frame">
        <div className={`demo-slot demo-slot--${demo}`} data-demo={demo}>
          <p className="demo-wait">Loading demo…</p>
        </div>
      </div>
    </section>
  )
}

export function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="wrap">
        <header className="pg-head">
          <p className="label">Playground</p>
          <h1>Try the techniques behind the case studies</h1>
          <p className="lede">
            Three small demos that run in your browser. Each one rebuilds a technique from my case studies on synthetic
            data, so you can try it instead of reading about it.
          </p>
          <nav className="pg-toc" aria-label="Demos on this page">
            <a href="#rerenders">Re-render cost</a>
            <a href="#editor">Node editor</a>
            <a href="#seat-map">Seat map</a>
          </nav>
        </header>

        <Demo id="rerenders" index="01" title="Re-render cost, before and after" demo="rerenders">
          <p>
            A synthetic diagram of about 2,000 nodes pans while a cluster of nodes is dragged. The naive renderer
            re-renders every node on every frame. The optimised one moves the whole diagram with one transform and
            re-renders only the nodes that moved. Each node does a little layout work when it renders, as real editor
            nodes do. Pick a renderer, press Run, then switch and run the other.
          </p>
          <p>
            On the production diagram editor, removing the causes of re-renders took large-diagram editing from under 10
            fps to 40–56 fps, measured with React Scan. This demo reproduces the technique, not those numbers: your
            result depends on your device. <a href="/work/editors/">Read the editor case study</a>.
          </p>
        </Demo>

        <Demo
          id="editor"
          index="02"
          title="A React Flow node editor"
          demo="editor"
          narrowNote="Best on a larger screen. On a phone it opens as a simple form, and you can still switch to the full editor."
        >
          <p>
            Custom nodes, typed ports and custom wires, built on React Flow 12, the version I moved a production editor
            to. Change a control and the Page node updates. Drag a wire between ports of the same shape, or select a wire
            and press Delete to unwire a control.
          </p>
        </Demo>

        <Demo id="seat-map" index="03" title="Seat map: DOM, SVG and canvas" demo="seat-map">
          <p>
            One synthetic venue drawn three ways, with up to 5,760 seats. Switch renderers and run the pan test on each.
            On the canvas renderer, zoom in: sections draw as blocks until you zoom in, then seats appear.
          </p>
          <p>
            On Tixters, a live ticketing platform where I am lead frontend and product engineer, my venue seat-map editor went through these
            three generations (grid, SVG, then a Konva canvas with level of detail) and became the shared seat-map
            package. I stress-tested it with a 5,760-seat venue. <a href="/work/tixters/">Read the Tixters case study</a>.
          </p>
        </Demo>
      </div>
    </main>
  )
}
