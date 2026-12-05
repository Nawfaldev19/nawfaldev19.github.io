import { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { RefObject } from 'react';
import { flushSync } from 'react-dom';
import './fig2.css';

/* ---------- shared graph + scripted workload ---------- */
const COLS = 56;
const ROWS = 36;
const GX = 10.4;
const GY = 7.2;
const VW = 600;
const VH = 270;
const X0 = (VW - (COLS - 1) * GX) / 2;
const Y0 = (VH - (ROWS - 1) * GY) / 2;
const DURATION = 3000;
const N = COLS * ROWS;

interface Pt { x: number; y: number }
const ZERO: Pt = { x: 0, y: 0 };

const baseX = (id: number) => X0 + (id % COLS) * GX;
const baseY = (id: number) => Y0 + Math.floor(id / COLS) * GY;

/** The dragged cluster: 10 x 8 nodes in the middle. */
const DRAG_IDS: number[] = [];
for (let r = 14; r < 22; r++) for (let c = 23; c < 33; c++) DRAG_IDS.push(r * COLS + c);
const IS_DRAG = new Set(DRAG_IDS);

const EDGES: Array<[number, number]> = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const id = r * COLS + c;
    if (c < COLS - 1) EDGES.push([id, id + 1]);
    if (r < ROWS - 1) EDGES.push([id, id + COLS]);
  }
}
const NODE_IDS = Array.from({ length: N }, (_, i) => i);
const TAU = Math.PI * 2;

/** Identical for both renderers: the whole diagram pans while a cluster of nodes is dragged. */
function workload(t: number): { pan: Pt; drag: Pt } {
  return {
    pan: { x: 30 * Math.sin((TAU * t) / 1500), y: 12 * Math.cos((TAU * t) / 1000) },
    drag: { x: 60 * Math.sin((TAU * t) / 2000), y: 40 * Math.sin((TAU * t) / 1200) },
  };
}

/**
 * Per-node render work, the same for both renderers. Real editor nodes measure their label, place their ports and
 * derive a style when they render; this stands in for that with a fixed amount of maths per render. The naive
 * renderer pays it for every node on every frame; the optimised one only for the nodes that moved.
 */
function layoutWork(id: number, steps: number): number {
  let acc = id;
  for (let i = 0; i < steps; i++) acc = (acc * 1.000001 + Math.sqrt(i + id) * Math.sin(i)) % 1000;
  return acc;
}

/** Target cost of one node render, in microseconds, so the demo behaves the same on fast and slow devices. */
const NODE_COST_US = 12;
/** Steps of layoutWork that take NODE_COST_US on this device, measured once after a warm-up. */
const NODE_WORK = (() => {
  if (typeof performance === 'undefined') return 100;
  layoutWork(1, 20000);
  const steps = 40000;
  const t = performance.now();
  layoutWork(2, steps);
  const us = Math.max((performance.now() - t) * 1000, 1);
  return Math.min(4000, Math.max(20, Math.round((steps / us) * NODE_COST_US)));
})();

function nodeLayout(id: number): { portY: number; w: number } {
  const acc = layoutWork(id, NODE_WORK);
  // acc is always below 1000, so the layout is fixed: width 7, ports at mid-height. The loop is the cost.
  return { portY: 0, w: acc < 1000 ? 7 : 8 };
}

/** One node: a body and two ports, laid out by nodeLayout. */
let nodeRenders = 0;

function NodeShape({ id, x, y }: { id: number; x: number; y: number }) {
  nodeRenders++;
  const hot = IS_DRAG.has(id);
  const { portY, w } = nodeLayout(id);
  return (
    <g className={hot ? 'f2-node f2-hot' : 'f2-node'}>
      <rect x={x - w / 2} y={y - 2.2} width={w} height={4.4} />
      <circle cx={x - w / 2} cy={y + portY} r={0.9} />
      <circle cx={x + w / 2} cy={y + portY} r={0.9} />
    </g>
  );
}

interface Driver { frame: (pan: Pt, drag: Pt) => void }
type DriverRef = RefObject<Driver | null>;

/* ---------- NAIVE: one big state object, everything re-renders, no memo ---------- */
interface NState { pan: Pt; drag: Pt }

function NaiveNode({ id, s }: { id: number; s: NState }) {
  const hot = IS_DRAG.has(id);
  const x = baseX(id) + s.pan.x + (hot ? s.drag.x : 0);
  const y = baseY(id) + s.pan.y + (hot ? s.drag.y : 0);
  return <NodeShape id={id} x={x} y={y} />;
}

function NaiveEdge({ a, b, s }: { a: number; b: number; s: NState }) {
  const ha = IS_DRAG.has(a);
  const hb = IS_DRAG.has(b);
  return (
    <line
      className={ha && hb ? 'f2-edge f2-hot' : 'f2-edge'}
      x1={baseX(a) + s.pan.x + (ha ? s.drag.x : 0)}
      y1={baseY(a) + s.pan.y + (ha ? s.drag.y : 0)}
      x2={baseX(b) + s.pan.x + (hb ? s.drag.x : 0)}
      y2={baseY(b) + s.pan.y + (hb ? s.drag.y : 0)}
    />
  );
}

function NaiveView({ driverRef }: { driverRef: DriverRef }) {
  const [s, setS] = useState<NState>({ pan: ZERO, drag: ZERO });
  useEffect(() => {
    driverRef.current = { frame: (pan, drag) => flushSync(() => setS({ pan, drag })) };
    return () => { driverRef.current = null; };
  }, [driverRef]);
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Flow diagram, naive renderer">
      <g>
        {EDGES.map(([a, b]) => <NaiveEdge key={`${a}-${b}`} a={a} b={b} s={s} />)}
        {NODE_IDS.map((id) => <NaiveNode key={id} id={id} s={s} />)}
      </g>
    </svg>
  );
}

/* ---------- OPTIMISED: per-node store, selective subscriptions, memo, group transform ---------- */
function createStore() {
  let offs: Pt[] = Array.from({ length: N }, () => ZERO);
  const subs = new Map<number, Set<() => void>>();
  return {
    subscribeFor: (id: number) => (cb: () => void) => {
      let set = subs.get(id);
      if (!set) subs.set(id, (set = new Set()));
      set.add(cb);
      return () => { set.delete(cb); };
    },
    get: (id: number) => offs[id],
    /** Only the moved nodes are written and notified. */
    setDrag: (p: Pt) => {
      const next = offs.slice();
      for (const id of DRAG_IDS) next[id] = p;
      offs = next;
      for (const id of DRAG_IDS) subs.get(id)?.forEach((f) => f());
    },
  };
}
type Store = ReturnType<typeof createStore>;

function usePos(store: Store, id: number): Pt {
  const sub = useCallback((cb: () => void) => store.subscribeFor(id)(cb), [store, id]);
  const get = useCallback(() => store.get(id), [store, id]);
  return useSyncExternalStore(sub, get, get);
}

const OptNode = memo(function OptNode({ id, store }: { id: number; store: Store }) {
  const o = usePos(store, id);
  return <NodeShape id={id} x={baseX(id) + o.x} y={baseY(id) + o.y} />;
});

const OptEdge = memo(function OptEdge({ a, b, store }: { a: number; b: number; store: Store }) {
  const oa = usePos(store, a);
  const ob = usePos(store, b);
  return (
    <line
      className={IS_DRAG.has(a) && IS_DRAG.has(b) ? 'f2-edge f2-hot' : 'f2-edge'}
      x1={baseX(a) + oa.x}
      y1={baseY(a) + oa.y}
      x2={baseX(b) + ob.x}
      y2={baseY(b) + ob.y}
    />
  );
});

function OptimisedView({ driverRef }: { driverRef: DriverRef }) {
  const store = useMemo(() => createStore(), []);
  const gRef = useRef<SVGGElement>(null);
  useEffect(() => {
    driverRef.current = {
      frame: (pan, drag) => {
        // pan: one transform on the group, no React work. drag: only the moved nodes update.
        gRef.current?.setAttribute('transform', `translate(${pan.x} ${pan.y})`);
        flushSync(() => store.setDrag(drag));
      },
    };
    return () => { driverRef.current = null; };
  }, [driverRef, store]);
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Flow diagram, optimised renderer">
      <g ref={gRef}>
        {EDGES.map(([a, b]) => <OptEdge key={`${a}-${b}`} a={a} b={b} store={store} />)}
        {NODE_IDS.map((id) => <OptNode key={id} id={id} store={store} />)}
      </g>
    </svg>
  );
}

/* ---------- the figure ---------- */
type Mode = 'naive' | 'opt';
interface Result { avg: number; low: number; work: number; renders: number }

export default function Fig2FpsToggle() {
  const [mode, setMode] = useState<Mode>('naive');
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Partial<Record<Mode, Result>>>({});
  const driverRef = useRef<Driver | null>(null);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const run = () => {
    const driver = driverRef.current;
    if (running || !driver) return;
    const runMode = mode;
    setRunning(true);
    let t0 = -1;
    let last = 0;
    let sum = 0;
    let worst = 0;
    let frames = 0;
    let driven = 0;
    let work = 0;
    nodeRenders = 0;
    const loop = (ts: number) => {
      if (t0 < 0) { t0 = ts; last = ts; nodeRenders = 0; rafRef.current = requestAnimationFrame(loop); return; }
      const dt = ts - last;
      last = ts;
      frames++;
      sum += dt;
      if (dt > worst) worst = dt;
      const t = ts - t0;
      if (t >= DURATION) {
        const renders = nodeRenders;
        driverRef.current?.frame(ZERO, ZERO);
        const d = Math.max(driven, 1);
        setResults((r) => ({ ...r, [runMode]: { avg: (frames * 1000) / sum, low: 1000 / worst, work: work / d, renders: renders / d } }));
        setRunning(false);
        return;
      }
      const w = workload(t);
      const w0 = performance.now();
      driver.frame(w.pan, w.drag);
      work += performance.now() - w0;
      driven++;
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  };

  const fmtFps = (r: Result) => `${Math.round(r.avg)} fps${r.avg >= 55 ? ' (display cap)' : ''}`;
  const fmtWork = (r: Result) => `${r.work < 10 ? r.work.toFixed(1) : Math.round(r.work)} ms`;
  const fmtRenders = (r: Result) => Math.round(r.renders).toLocaleString('en-US');
  const rows: Array<[string, Mode]> = [['Naive', 'naive'], ['Optimised', 'opt']];
  const done = rows.filter(([, m]) => results[m]);
  const plain = (name: string, r: Result) =>
    `${name}: ${fmtFps(r)}, low ${Math.round(r.low)} · ${fmtWork(r)} work/frame · ${fmtRenders(r)} node renders/frame`;
  let line = 'Press Run to measure this renderer on your device.';
  if (done.length === 1) {
    const other = done[0][1] === 'naive' ? 'Optimised' : 'Naive';
    line = `Run ${other} to compare.`;
  } else if (done.length === 2) line = 'Measured on this device.';
  const summary = done.map(([name, m]) => plain(name, results[m] as Result)).join(' · ');

  return (
    <div className="f2">
      <div className="f2-bar">
        <fieldset className="f2-seg" disabled={running}>
          <legend>Renderer</legend>
          <label>
            <input type="radio" name="f2-mode" value="naive" checked={mode === 'naive'} onChange={() => setMode('naive')} />
            Naive
          </label>
          <label>
            <input type="radio" name="f2-mode" value="opt" checked={mode === 'opt'} onChange={() => setMode('opt')} />
            Optimised
          </label>
        </fieldset>
        <button type="button" className="f2-run" onClick={run} disabled={running}>
          {running ? 'Running' : 'Run'}
        </button>
        <span className="f2-status" aria-hidden="true">
          {N.toLocaleString('en-US')} nodes · {EDGES.length.toLocaleString('en-US')} edges
        </span>
      </div>
      <div className="f2-view">
        {mode === 'naive' ? <NaiveView key="n" driverRef={driverRef} /> : <OptimisedView key="o" driverRef={driverRef} />}
      </div>
      <div className="f2-read">
        <div className="f2-fps" role="status" aria-live="polite">
          {running ? 'Running a 3-second drag and pan…' : (
            <>
              <span className="f2-sr">{summary} </span>
              {done.length > 0 && (
                <table className="f2-table" aria-hidden="true">
                  <thead>
                    <tr><th /><th>Frame rate</th><th>Work / frame</th><th>Node renders / frame</th></tr>
                  </thead>
                  <tbody>
                    {done.map(([name, m]) => {
                      const r = results[m] as Result;
                      return (
                        <tr key={m}>
                          <th scope="row">{name}</th>
                          <td data-label="Frame rate">{fmtFps(r)}</td>
                          <td data-label="Work / frame">{fmtWork(r)}</td>
                          <td data-label="Node renders / frame">{fmtRenders(r)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
              <span>{line}</span>
            </>
          )}
        </div>
        <div className="f2-note">Numbers vary by device. The demo reproduces the technique, not the production editor's numbers.</div>
      </div>
    </div>
  );
}
