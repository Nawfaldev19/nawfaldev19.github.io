// Home page mini seat map: 5,760 seats on one canvas, with a magnifying lens that shows the seats
// up close (the level-of-detail idea from the Tixters seat-map engine). Hover or tap a seat to read
// it, click, a second tap or Enter to hold it. Loaded only when the map nears the viewport (main.ts).
// All data here is demo data, including the simulated sales.
import { CX, CY, SECTIONS, STAGE, buildSeats, nearestSeat } from '../../playground/src/fig3/seats'
import { commas } from './commas'
import type { Seat } from '../../playground/src/fig3/seats'

const COUNT = 5760
const ZOOM = 4
const LENS = 64 // lens radius in CSS pixels
const TOUCH_LIFT = 78 // on touch the lens sits above the finger
const SALE_EVERY = 1400 // ms between simulated sales

/** Deterministic "sold" pattern: fuller near the stage and the centre, like a real on-sale map. */
function soldPattern(seats: Seat[]): Uint8Array {
  const out = new Uint8Array(seats.length)
  const maxRow = seats.reduce((m, s) => Math.max(m, s.row), 1)
  for (const s of seats) {
    const noise = Math.abs(Math.sin(s.i * 12.9898 + s.row * 78.233) * 43758.5453) % 1
    const centre = 1 - Math.min(1, Math.abs(s.x - CX) / 480)
    const p = 0.62 - (s.row / maxRow) * 0.5 + centre * 0.18
    out[s.i] = noise < p ? 1 : 0
  }
  return out
}

/** A colour or font from the theme (src/theme/tokens.css). */
function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export function startSeatMap(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('.smap-stage')
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')
  const look = root.querySelector<HTMLElement>('[data-sm-look]') // visual only: hover and drift
  const live = root.querySelector<HTMLElement>('[data-sm-live]') // screen readers: keyboard and holds
  const freeEl = root.querySelector<HTMLElement>('[data-sm-free]')
  const ctx = canvas?.getContext('2d', { willReadFrequently: true })
  const base = document.createElement('canvas')
  // Kept in main memory: thousands of tiny circles draw far faster there than as graphics-card commands.
  const bctx = base.getContext('2d', { willReadFrequently: true })
  if (!box || !canvas || !ctx || !bctx || !look || !live) return

  const seats = buildSeats(COUNT)
  // The view is cropped to the seats and the stage, so the map fills its frame.
  const PAD = 12
  let x0 = STAGE.x
  let y0 = STAGE.y
  let x1 = STAGE.x + STAGE.w
  let y1 = STAGE.y + STAGE.h
  for (const s of seats) {
    x0 = Math.min(x0, s.x - s.r)
    y0 = Math.min(y0, s.y - s.r)
    x1 = Math.max(x1, s.x + s.r)
    y1 = Math.max(y1, s.y + s.r)
  }
  const ox = x0 - PAD
  const oy = y0 - PAD
  const VIEW_W = x1 - x0 + PAD * 2
  const VIEW_H = y1 - y0 + PAD * 2
  const sold = soldPattern(seats)
  const held = new Set<number>()
  // Seats are stored section by section, row by row, left to right: index of each row's first seat.
  const rowStart = new Map<string, [number, number]>()
  for (const s of seats) {
    const key = `${s.sec}|${s.row}`
    const r = rowStart.get(key)
    if (r) r[1]++
    else rowStart.set(key, [s.i, 1])
  }
  // Seats sorted into squares, so the lens only looks at the ones beneath it.
  const BIN = 40
  const bins = new Map<number, Seat[]>()
  for (const s of seats) {
    const key = Math.floor(s.x / BIN) * 1000 + Math.floor(s.y / BIN)
    const bin = bins.get(key)
    if (bin) bin.push(s)
    else bins.set(key, [s])
  }
  const near: Seat[] = []
  const col = {
    seat: token('--color-seat-free'),
    lens: token('--color-underline'),
    sold: token('--color-seat-sold'),
    label: token('--color-text-muted'),
    line: token('--color-line'),
    orange: token('--color-accent'),
    lime: token('--color-accent'),
    bg: getComputedStyle(root.closest('.frame') ?? root).backgroundColor || token('--color-surface'),
    mono: token('--font-mono'),
  }
  const motionQ = matchMedia('(prefers-reduced-motion: reduce)')
  let reduce = motionQ.matches

  let w = 0
  let h = 0
  let dpr = 1
  let k = 1 // CSS pixels per world unit
  let lens: { x: number; y: number } | null = null // CSS pixels
  let cur = -1
  let reveal = reduce ? 1 : 0 // 0..1, how far the seats have swept in from the stage
  let raf = 0
  let auto = !reduce
  let autoT = 0
  let visible = false
  let ticking = false
  let last = 0
  let saleAt = 0
  let pulse: { i: number; t: number } | null = null

  const label = (i: number) => {
    const s = seats[i]
    return `Section ${SECTIONS[s.sec].name}, row ${s.row}, seat ${s.num}`
  }
  const state = (i: number) => (sold[i] ? 'sold' : held.has(i) ? 'held' : 'free')
  const free = () => {
    let n = 0
    for (let i = 0; i < sold.length; i++) if (!sold[i] && !held.has(i)) n++
    return n
  }
  const showFree = () => {
    if (freeEl) freeEl.textContent = `${commas(free())} free`
  }
  const touch = matchMedia('(hover: none)').matches
  const idle = () =>
    held.size
      ? `${held.size} held · ${touch ? 'tap' : 'click'} a held seat to let it go`
      : touch
        ? 'Tap a seat to look closer · tap it again to hold it'
        : 'Hover to look closer · click a free seat to hold it'

  function drawSeats(c: CanvasRenderingContext2D, list: Seat[], lift = 1) {
    for (const [fill, want, alpha] of [
      [col.sold, 1, 1],
      [col.seat, 0, 1],
    ] as const) {
      c.fillStyle = fill
      c.globalAlpha = alpha
      c.beginPath()
      // Filled in small batches: one path with thousands of circles is many times slower to fill.
      let n = 0
      for (const s of list) {
        if (sold[s.i] !== want || held.has(s.i)) continue
        const r = s.r * lift
        c.moveTo(s.x + r, s.y)
        c.arc(s.x, s.y, r, 0, Math.PI * 2)
        if (++n % 64 === 0) {
          c.fill()
          c.beginPath()
        }
      }
      c.fill()
    }
    c.globalAlpha = 1
    if (held.size) {
      c.fillStyle = col.lime
      c.beginPath()
      for (const i of held) {
        const s = seats[i]
        c.moveTo(s.x + s.r * 1.25, s.y)
        c.arc(s.x, s.y, s.r * 1.25, 0, Math.PI * 2)
      }
      c.fill()
    }
  }

  function drawStage(c: CanvasRenderingContext2D, scale: number) {
    c.strokeStyle = col.line
    c.lineWidth = 1 / scale
    c.strokeRect(STAGE.x, STAGE.y, STAGE.w, STAGE.h)
    c.fillStyle = col.label
    c.font = `${12 / scale}px ${col.mono}`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText('STAGE', STAGE.x + STAGE.w / 2, STAGE.y + STAGE.h / 2)
  }

  /** The whole map at page scale, cached; redrawn when the size, a sale or a hold changes it. */
  function paintBase() {
    bctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    bctx!.clearRect(0, 0, w, h)
    bctx!.save()
    bctx!.scale(k, k)
    bctx!.translate(-ox, -oy)
    drawStage(bctx!, k)
    drawSeats(bctx!, seats)
    bctx!.restore()
  }

  function frame() {
    raf = 0
    ctx!.setTransform(1, 0, 0, 1, 0, 0)
    ctx!.clearRect(0, 0, canvas!.width, canvas!.height)
    if (reveal < 1) {
      // The sweep uncovers the finished picture through a growing circle; nothing is redrawn.
      ctx!.save()
      ctx!.beginPath()
      ctx!.arc((CX - ox) * k * dpr, (CY - oy) * k * dpr, (130 + reveal * 380) * k * dpr, 0, Math.PI * 2)
      ctx!.clip()
      ctx!.drawImage(base, 0, 0)
      ctx!.restore()
    } else ctx!.drawImage(base, 0, 0)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (pulse) {
      const s = seats[pulse.i]
      const p = pulse.t
      ctx!.globalAlpha = 1 - p
      ctx!.strokeStyle = col.orange
      ctx!.lineWidth = 1.5
      ctx!.beginPath()
      ctx!.arc((s.x - ox) * k, (s.y - oy) * k, 3 + p * 10, 0, Math.PI * 2)
      ctx!.stroke()
      ctx!.globalAlpha = 1
    }
    if (!lens) return
    // Lens: the same seats at ZOOM times the scale, clipped to a circle.
    const { x, y } = lens
    const wx = x / k + ox
    const wy = y / k + oy
    const z = k * ZOOM
    const reach = LENS / z + 4
    near.length = 0
    for (let bx = Math.floor((wx - reach) / BIN); bx <= Math.floor((wx + reach) / BIN); bx++)
      for (let by = Math.floor((wy - reach) / BIN); by <= Math.floor((wy + reach) / BIN); by++)
        for (const s of bins.get(bx * 1000 + by) ?? [])
          if (Math.abs(s.x - wx) < reach && Math.abs(s.y - wy) < reach) near.push(s)
    ctx!.save()
    ctx!.beginPath()
    ctx!.arc(x, y, LENS, 0, Math.PI * 2)
    ctx!.fillStyle = col.bg
    ctx!.fill()
    ctx!.clip()
    ctx!.translate(x - wx * z, y - wy * z)
    ctx!.scale(z, z)
    drawStage(ctx!, z)
    drawSeats(ctx!, near, 0.9)
    if (cur >= 0) {
      const s = seats[cur]
      ctx!.fillStyle = col.orange
      ctx!.strokeStyle = col.orange
      ctx!.lineWidth = 1.5 / z
      ctx!.beginPath()
      ctx!.arc(s.x, s.y, s.r * 1.5, 0, Math.PI * 2)
      if (sold[cur]) ctx!.stroke()
      else ctx!.fill()
    }
    ctx!.restore()
    ctx!.strokeStyle = col.lens
    ctx!.lineWidth = 1
    ctx!.beginPath()
    ctx!.arc(x, y, LENS, 0, Math.PI * 2)
    ctx!.stroke()
  }

  const paint = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  function size() {
    const nw = box!.clientWidth
    const nd = Math.min(2, devicePixelRatio || 1)
    if (!nw || (nw === w && nd === dpr)) return
    const ratio = w ? nw / w : 1
    w = nw
    h = Math.round((nw * VIEW_H) / VIEW_W)
    dpr = nd
    k = w / VIEW_W
    if (lens) lens = { x: lens.x * ratio, y: lens.y * ratio }
    for (const c of [canvas!, base]) {
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
    }
    canvas!.style.height = `${h}px`
    paintBase()
    paint()
  }

  /** Put the lens on seat i (or at a point, searching for the nearest seat). */
  function focusSeat(i: number, at?: { x: number; y: number }) {
    cur = i
    const s = i >= 0 ? seats[i] : null
    const p = at ?? (s ? { x: (s.x - ox) * k, y: (s.y - oy) * k } : null)
    lens = p
      ? {
          x: Math.max(LENS * 0.4, Math.min(w - LENS * 0.4, p.x)),
          y: Math.max(LENS * 0.4, Math.min(h - LENS * 0.4, p.y)),
        }
      : null
    look!.textContent = i >= 0 ? `${label(i)} · ${state(i)}` : idle()
    paint()
  }

  function pickAt(x: number, y: number, lift = 0) {
    const i = nearestSeat(seats, x / k + ox, y / k + oy, 10 / k)
    focusSeat(i, { x, y: y - lift })
    return i
  }

  function clearLens() {
    lens = null
    cur = -1
    look!.textContent = idle()
    paint()
  }

  function toggle(i: number) {
    if (i < 0 || sold[i]) return
    if (held.has(i)) held.delete(i)
    else held.add(i)
    paintBase()
    showFree()
    const msg = `${label(i)} ${held.has(i) ? 'held' : 'released'}. ${held.size} held.`
    look!.textContent = `${label(i)} · ${state(i)} · ${held.size} held`
    live!.textContent = msg
    paint()
  }

  const stopAuto = () => {
    if (auto) {
      auto = false
      clearLens()
    }
  }

  const local = (e: PointerEvent) => {
    const r = canvas!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top] as const
  }
  let touchSeat = -1
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return
    stopAuto()
    pickAt(...local(e))
  })
  canvas.addEventListener('pointerdown', (e) => {
    stopAuto()
    if (e.pointerType !== 'touch') return
    const [x, y] = local(e)
    const i = nearestSeat(seats, x / k + ox, y / k + oy, 10 / k)
    // First tap looks; a second tap on the same seat holds it.
    if (i >= 0 && i === touchSeat) toggle(i)
    touchSeat = i
    pickAt(x, y, TOUCH_LIFT * 0.6)
  })
  canvas.addEventListener('click', (e) => {
    if ((e as PointerEvent).pointerType === 'touch') return
    toggle(cur)
  })
  canvas.addEventListener('pointercancel', () => {
    touchSeat = -1
    clearLens()
  })
  canvas.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return
    clearLens()
  })
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle(cur)
      return
    }
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (!dir) return
    e.preventDefault()
    stopAuto()
    if (cur < 0) cur = seats.length >> 1
    const s = seats[cur]
    const [start, n] = rowStart.get(`${s.sec}|${s.row}`)!
    let next = cur
    if (dir[0]) {
      next = Math.max(start, Math.min(start + n - 1, cur + dir[0]))
    } else {
      const row = rowStart.get(`${s.sec}|${s.row + dir[1]}`)
      if (row) {
        const frac = (s.num - 0.5) / n
        next = row[0] + Math.min(row[1] - 1, Math.floor(frac * row[1]))
      }
    }
    focusSeat(next)
    live!.textContent = `${label(next)}, ${state(next)}`
  })
  canvas.addEventListener('focus', () => {
    stopAuto()
    if (cur < 0) focusSeat(seats.length >> 1)
  })
  canvas.addEventListener('blur', clearLens)

  // Intro: seats sweep out from the stage, the lens drifts across once, then demo sales tick over.
  function tick(now: number) {
    if (!visible) {
      ticking = false
      return
    }
    const dt = last ? Math.min(50, now - last) : 16
    last = now
    if (reveal < 1) {
      reveal = Math.min(1, reveal + dt / 900)
      paint()
    } else if (auto) {
      autoT += dt / 2600
      if (autoT >= 1) stopAuto()
      else {
        const e = autoT < 0.5 ? 2 * autoT * autoT : 1 - (-2 * autoT + 2) ** 2 / 2
        const wx = 250 + e * 500
        const wy = 300 + Math.sin(e * Math.PI) * 120
        pickAt((wx - ox) * k, (wy - oy) * k)
      }
    } else {
      saleAt += dt
      if (saleAt > SALE_EVERY) {
        saleAt = 0
        const pool: number[] = []
        for (let t = 0; t < 40 && pool.length < 1; t++) {
          const i = (Math.random() * seats.length) | 0
          if (!sold[i] && !held.has(i) && i !== cur) pool.push(i)
        }
        if (pool.length && free() > COUNT * 0.12) {
          sold[pool[0]] = 1
          pulse = { i: pool[0], t: 0 }
          paintBase()
          showFree()
        }
      }
      if (pulse) {
        pulse.t += dt / 700
        if (pulse.t >= 1) pulse = null
        paint()
      }
    }
    requestAnimationFrame(tick)
  }
  const run = () => {
    if (reduce || ticking || !visible) return
    ticking = true
    last = 0
    requestAnimationFrame(tick)
  }

  size()
  new ResizeObserver(size).observe(box)
  matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change', size, { once: true })
  motionQ.addEventListener('change', () => {
    reduce = motionQ.matches
    if (reduce) {
      reveal = 1
      auto = false
      pulse = null
      paintBase()
      paint()
    } else run()
  })
  look.textContent = idle()
  showFree()
  canvas.hidden = false
  root.classList.add('smap-on')
  // The seats sweep in only once enough of the map is on screen to be watched; after that any part counts.
  new IntersectionObserver(
    ([en]) => {
      visible = en.isIntersecting && (reveal > 0 || en.intersectionRatio >= 0.4)
      run()
    },
    { threshold: [0, 0.4] },
  ).observe(root)
}
