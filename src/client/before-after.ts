// Pictures for the two Before / After panels. Each one plays itself once when it is properly on screen
// (before, then after); from then on the switch is the visitor's. Paused off screen.

type Picture = { draw: (after: boolean, now: number) => boolean; resize: () => void }
type Ctx = CanvasRenderingContext2D

const HOLD_MS = 1300

function fit(canvas: HTMLCanvasElement, ctx: Ctx) {
  const dpr = Math.min(devicePixelRatio || 1, 2)
  const { clientWidth: w, clientHeight: h } = canvas
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { w, h }
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** One dot per query: 12,000 of them gather into 9. */
function queries(canvas: HTMLCanvasElement, ctx: Ctx, still: boolean): Picture {
  const DOTS = 12000
  const LEFT = 9
  const MOVE_MS = 1100
  const css = getComputedStyle(canvas)
  const many = css.getPropertyValue('--color-data-quiet').trim()
  const few = css.getPropertyValue('--color-accent').trim()
  let size = { w: 0, h: 0 }
  let cols = 1
  let step = 1
  let p = -1
  let from = 0
  let goal = -1
  let t0 = 0

  // The dots are written straight into a pixel buffer: one upload per frame instead of 12,000 shapes.
  let image: ImageData | null = null
  let pixels = new Uint32Array(0)
  const [cr, cg, cb] = (/^#(..)(..)(..)$/.exec(many)?.slice(1) ?? ['00', '00', '00']).map((v) => parseInt(v, 16))
  const ink = (255 << 24) | (cb << 16) | (cg << 8) | cr

  const flying = (e: number, gap: number) => {
    const { width: W, height: H } = canvas
    if (!W || !H) return // Not laid out yet.
    if (!image || image.width !== W || image.height !== H) {
      image = ctx.createImageData(W, H)
      pixels = new Uint32Array(image.data.buffer)
    }
    pixels.fill(0)
    const d = W / size.w
    const side = Math.max(1, Math.round(step * 0.56 * d))
    const ox = (size.w - cols * step) / 2
    const oy = Math.max(0, (size.h - Math.ceil(DOTS / cols) * step) / 2)
    for (let i = 0; i < DOTS; i++) {
      // Neighbours leave at slightly different moments, so the field pours rather than slides.
      const lag = ((i * 7919) % 997) / 997
      const q = Math.max(0, Math.min(1, e * 1.5 - lag * 0.5))
      const x = ox + (i % cols) * step
      const y = oy + Math.floor(i / cols) * step
      const tx = size.w / 2 + ((i % LEFT) - (LEFT - 1) / 2) * gap
      const px = Math.round((x + (tx - x) * q) * d)
      const py = Math.round((y + (size.h / 2 - y) * q) * d)
      if (px < 0 || px + side > W) continue
      for (let r = py; r < py + side && r < H; r++) pixels.fill(ink, r * W + px, r * W + px + side)
    }
    ctx.putImageData(image, 0, 0)
  }

  const paint = () => {
    const { w, h } = size
    ctx.clearRect(0, 0, w, h)
    const e = ease(p)
    const r = Math.min(w / 34, 13)
    const gap = Math.min(w / LEFT, 58)
    if (e < 1) flying(e, gap)
    if (e > 0.45) {
      const grow = Math.min(1, (e - 0.45) / 0.55)
      ctx.fillStyle = few
      ctx.beginPath()
      for (let i = 0; i < LEFT; i++) {
        const x = w / 2 + (i - (LEFT - 1) / 2) * gap
        ctx.moveTo(x + r * grow, h / 2)
        ctx.arc(x, h / 2, r * grow, 0, Math.PI * 2)
      }
      ctx.fill()
    }
  }

  return {
    resize() {
      size = fit(canvas, ctx)
      // Whole device pixels, so every dot is the same crisp size.
      const d = canvas.width / size.w
      let px = Math.max(1, Math.floor(Math.sqrt((canvas.width * canvas.height) / DOTS)))
      while (px > 1 && Math.ceil(DOTS / Math.floor(canvas.width / px)) * px > canvas.height) px--
      step = px / d
      cols = Math.floor(canvas.width / px)
      if (p >= 0) paint()
    },
    draw(after, now) {
      const want = after ? 1 : 0
      if (p < 0 || still) {
        p = goal = want
        paint()
        return false
      }
      if (want !== goal) {
        from = p
        goal = want
        t0 = now
      }
      if (p === goal) return false
      const t = Math.min(1, (now - t0) / MOVE_MS)
      p = from + (goal - from) * t
      paint()
      return p !== goal
    },
  }
}

/** One shape being dragged. Before: few frames, and every shape lights up as it redraws. After: smooth, only one does. */
function shapes(canvas: HTMLCanvasElement, ctx: Ctx, still: boolean): Picture {
  const OLD_FRAME_MS = 1000 / 9
  const PLAY_MS = 6000
  const css = getComputedStyle(canvas)
  const accent = css.getPropertyValue('--color-accent').trim()
  const lit = css.getPropertyValue('--color-data-lit').trim()
  const white = css.getPropertyValue('--color-surface').trim()
  const line = css.getPropertyValue('--color-data-quiet').trim()
  let size = { w: 0, h: 0 }
  let lastOld = 0
  let clock = 0
  let lastNow = 0
  let mode: boolean | null = null
  let played = 0

  // Everything that stays still, drawn once. Only the dragged shape and its lines are drawn on each frame.
  const rest = document.createElement('canvas')
  const restCtx = rest.getContext('2d', { willReadFrequently: true })!
  let restReady = false

  const layout = () => {
    const { w, h } = size
    const cols = w < 420 ? 5 : 7
    const rows = 5
    const cw = w / cols
    const ch = h / rows
    return { cols, rows, cw, ch, bw: cw * 0.62, bh: Math.min(ch * 0.52, 26), mc: Math.floor(cols / 2), mr: 2 }
  }
  const paint = (after: boolean, flash: number) => {
    const { w, h } = size
    const { cols, rows, cw, ch, bw, bh, mc, mr } = layout()
    const at = (c: number, r: number) => {
      const x = (c + 0.5) * cw
      const y = (r + 0.5) * ch + (c % 2 ? ch * 0.16 : -ch * 0.16)
      if (c !== mc || r !== mr) return [x, y]
      return [x + Math.sin(clock / 620) * cw * 0.9, y + Math.sin(clock / 410) * ch * 0.75]
    }
    /** Lines between shapes: those tied to the dragged one, or all the others. */
    const lines = (g: Ctx, moving: boolean) => {
      g.strokeStyle = line
      g.lineWidth = 1.5
      g.beginPath()
      for (let c = 0; c < cols - 1; c++)
        for (let r = 0; r < rows; r++) {
          const to = (r + c) % 3 === 0 && r < rows - 1 ? r + 1 : r
          if (moving !== ((c === mc && r === mr) || (c + 1 === mc && to === mr))) continue
          const [x1, y1] = at(c, r)
          const [x2, y2] = at(c + 1, to)
          const a = x1 + bw / 2
          const b = x2 - bw / 2
          const m = (a + b) / 2
          g.moveTo(a, y1)
          g.bezierCurveTo(m, y1, m, y2, b, y2)
        }
      g.stroke()
    }
    const box = (g: Ctx, x: number, y: number) => {
      g.beginPath()
      g.roundRect(x - bw / 2, y - bh / 2, bw, bh, 6)
    }
    const boxes = (g: Ctx) => {
      g.lineWidth = 1.5
      for (let c = 0; c < cols; c++)
        for (let r = 0; r < rows; r++) {
          if (c === mc && r === mr) continue
          const [x, y] = at(c, r)
          box(g, x, y)
          g.fillStyle = white
          g.fill()
          if (!after) {
            g.globalAlpha = flash
            g.fillStyle = lit
            g.fill()
            g.globalAlpha = 1
          }
          g.strokeStyle = after ? line : accent
          g.stroke()
        }
    }
    ctx.clearRect(0, 0, w, h)
    lines(ctx, true)
    if (after) {
      if (!restReady) {
        restReady = true
        rest.width = canvas.width
        rest.height = canvas.height
        const d = canvas.width / w
        restCtx.setTransform(d, 0, 0, d, 0, 0)
        lines(restCtx, false)
        boxes(restCtx)
      }
      if (rest.width && rest.height) ctx.drawImage(rest, 0, 0, w, h)
    } else {
      lines(ctx, false)
      boxes(ctx)
    }
    const [x, y] = at(mc, mr)
    box(ctx, x, y)
    ctx.fillStyle = accent
    ctx.fill()
  }

  return {
    resize() {
      size = fit(canvas, ctx)
      restReady = false
    },
    draw(after, now) {
      if (still) {
        paint(after, 0.8)
        return false
      }
      if (mode !== after) {
        mode = after
        played = 0
        lastNow = 0
      }
      const dt = lastNow ? Math.min(now - lastNow, 100) : 0
      lastNow = now
      played += dt
      if (played >= PLAY_MS) {
        paint(after, 0.8)
        return false
      }
      // The drag slows to a stop over the last second instead of cutting off.
      clock += dt * Math.min(1, (PLAY_MS - played) / 1000)
      if (after) {
        paint(true, 0)
      } else if (now - lastOld >= OLD_FRAME_MS) {
        lastOld = now
        paint(false, 0.45 + 0.55 * Math.abs(Math.sin(now / 90)))
      }
      return true
    },
  }
}

export function startBeforeAfter(panel: HTMLElement, still: boolean) {
  const canvas = panel.querySelector('canvas')
  // Small pictures: kept in main memory, which skips setting up a graphics-card surface in the middle of a scroll.
  const ctx = canvas?.getContext('2d', { willReadFrequently: true })
  const [before, after] = panel.querySelectorAll<HTMLInputElement>('.ba-tabs input')
  if (!canvas || !ctx || !before || !after) return
  const picture = (panel.dataset.ba === 'queries' ? queries : shapes)(canvas, ctx, still)
  let raf = 0
  let visible = false
  let touched = false
  let played = false

  const frame = (now: number) => {
    raf = 0
    if (picture.draw(after.checked, now) && visible) raf = requestAnimationFrame(frame)
  }
  const go = () => {
    if (!raf && visible) raf = requestAnimationFrame(frame)
  }

  if (!still) before.checked = true
  panel.addEventListener('change', () => {
    touched = true
    go()
  })
  new ResizeObserver(() => {
    picture.resize()
    go()
  }).observe(canvas)
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting
      if (visible) go()
      if (still || played || e.intersectionRatio < 0.6) return
      played = true
      setTimeout(() => {
        if (touched) return
        after.checked = true
        go()
      }, HOLD_MS)
    },
    { threshold: [0, 0.6] },
  ).observe(canvas)
}
