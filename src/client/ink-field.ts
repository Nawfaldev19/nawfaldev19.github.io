/* Ink Field: an always-moving particle field behind the home hero.
   Blue-noise particles with a slow noise wobble, a breathing ring that eases after the cursor and
   wanders on its own when idle, radial capsule dashes and drifting colour.
   A fixed, full-viewport background on every page; follows the pointer anywhere on the page;
   pauses when the tab is hidden;
   prefers-reduced-motion (checked live) draws one still frame; touch devices get the idle wander
   only; low-power devices run at about 30 fps. Strokes are batched by quantised colour, opacity
   and width, so a frame issues a few hundred stroke() calls instead of one per particle. */

type Simplex = (x: number, y: number, z: number) => number
type RGB = [number, number, number]
type Particle = { hx: number; hy: number; x: number; y: number; s: number; v: number }

/* ---------- 3D simplex noise ---------- */
function makeSimplex(seed: number): Simplex {
  const perm = new Uint8Array(512)
  const p = new Uint8Array(256)
  for (let i = 0; i < 256; i++) p[i] = i
  let s = seed >>> 0
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296
  for (let i = 255; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0
    const t = p[i]
    p[i] = p[j]
    p[j] = t
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]
  const G = [1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]
  const F3 = 1 / 3
  const G3 = 1 / 6
  const corner = (gi: number, cx: number, cy: number, cz: number) => {
    let tt = 0.6 - cx * cx - cy * cy - cz * cz
    if (tt < 0) return 0
    const g = (gi % 12) * 3
    tt *= tt
    return tt * tt * (G[g] * cx + G[g + 1] * cy + G[g + 2] * cz)
  }
  return (x, y, z) => {
    const sk = (x + y + z) * F3
    const i = Math.floor(x + sk)
    const j = Math.floor(y + sk)
    const k = Math.floor(z + sk)
    const t = (i + j + k) * G3
    const x0 = x - (i - t)
    const y0 = y - (j - t)
    const z0 = z - (k - t)
    let i1: number, j1: number, k1: number, i2: number, j2: number, k2: number
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0 }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1 }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1 }
    } else {
      if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1 }
      else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1 }
      else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0 }
    }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3
    const x3 = x0 - 0.5, y3 = y0 - 0.5, z3 = z0 - 0.5
    const ii = i & 255, jj = j & 255, kk = k & 255
    let n = corner(perm[ii + perm[jj + perm[kk]]], x0, y0, z0)
    n += corner(perm[ii + i1 + perm[jj + j1 + perm[kk + k1]]], x1, y1, z1)
    n += corner(perm[ii + i2 + perm[jj + j2 + perm[kk + k2]]], x2, y2, z2)
    n += corner(perm[ii + 1 + perm[jj + 1 + perm[kk + 1]]], x3, y3, z3)
    return 32 * n // roughly -1..1
  }
}

const noise = makeSimplex(1337)
const wanderNoise = (seed: number) => {
  const r = makeSimplex(seed)
  return (t: number) => r(t, 0.37, 0.71) * 1.2
}
const wanderX = wanderNoise(11)
const wanderY = wanderNoise(23)

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)
}
const ease = (rate: number, f: number) => 1 - Math.pow(1 - rate, f) // frame-rate independent

/* ---------- Blue-noise placement (Bridson Poisson disk) ---------- */
function poisson(w: number, h: number, r: number, k: number): [number, number][] {
  const cell = r / Math.SQRT2
  const gw = Math.ceil(w / cell)
  const gh = Math.ceil(h / cell)
  const grid = new Int32Array(gw * gh).fill(-1)
  const pts: [number, number][] = []
  const active: number[] = []
  let s = 98765
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296
  const add = (x: number, y: number) => {
    pts.push([x, y])
    active.push(pts.length - 1)
    grid[((y / cell) | 0) * gw + ((x / cell) | 0)] = pts.length - 1
  }
  add(rnd() * w, rnd() * h)
  while (active.length) {
    const ai = (rnd() * active.length) | 0
    const [px, py] = pts[active[ai]]
    let placed = false
    for (let n = 0; n < k; n++) {
      const a = rnd() * Math.PI * 2
      const d = r * (1 + rnd() * 0.26)
      const x = px + Math.cos(a) * d
      const y = py + Math.sin(a) * d
      if (x < 0 || y < 0 || x >= w || y >= h) continue
      const gx = (x / cell) | 0
      const gy = (y / cell) | 0
      let ok = true
      for (let yy = Math.max(0, gy - 2); yy <= Math.min(gh - 1, gy + 2) && ok; yy++)
        for (let xx = Math.max(0, gx - 2); xx <= Math.min(gw - 1, gx + 2); xx++) {
          const q = grid[yy * gw + xx]
          if (q >= 0) {
            const dx = pts[q][0] - x
            const dy = pts[q][1] - y
            if (dx * dx + dy * dy < r * r) {
              ok = false
              break
            }
          }
        }
      if (ok) {
        add(x, y)
        placed = true
        break
      }
    }
    if (!placed) active.splice(ai, 1)
  }
  return pts
}

const hex = (h: string): RGB => {
  const v = h.trim().replace('#', '')
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** Start the field on `canvas`, which fills `host` (a fixed viewport layer). Returns a stop function. */
export function startInkField(canvas: HTMLCanvasElement, host: HTMLElement): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)')
  let reduce = motionQuery.matches
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const lowPower = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4
  const minFrameMs = lowPower ? 1000 / 30 - 2 : 0

  // Colour lookup: HUES steps along the colour-1 → colour-2 → colour-3 gradient × ENERGY steps
  // from the base colour to the full hue. Rebuilt only when the config changes.
  const HUES = 8
  const ENERGY = 4
  const ALPHAS = 4
  const WIDTHS = 16 // line width in 0.25px steps
  const palette: string[] = []

  // Tunables, read from CSS custom properties on :root (see "Background field" in site.css).
  // Dispatch a `ink-field:config` event on window after changing them to apply them live.
  let INTENSITY = 0.5 // overall stroke opacity
  let SPEED = 0.6 // time scale
  let PUSH = 0.11 // how far the ring pushes particles outward
  let DASH = 1.25 // dash length factor
  let RING = 0.175 // ring radius, as a share of the field scale
  let DENSITY = 1 // particle density (1 = default spacing)
  let IDLE = 0.45 // brightness of particles away from the ring
  function readConfig() {
    const cs = getComputedStyle(document.documentElement)
    const css = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback
    const num = (name: string, fallback: number) => {
      const v = parseFloat(css(name, ''))
      return Number.isFinite(v) ? v : fallback
    }
    INTENSITY = num('--field-intensity', 0.5)
    SPEED = num('--field-speed', 0.6)
    PUSH = num('--field-pull', 0.11)
    DASH = num('--field-dash', 1.25)
    RING = num('--field-ring', 0.175)
    IDLE = num('--field-idle', 0.45)
    const density = Math.min(3, Math.max(0.3, num('--field-density', 1)))
    const baseVar = css('--field-base', '')
    const base = baseVar ? hex(baseVar) : mix(hex(css('--dot', '#2c3138')), hex(css('--text', '#eceff4')), 0.22)
    const c1 = hex(css('--field-color-1', css('--orange', '#f26b33')))
    const c2 = hex(css('--field-color-2', css('--lime', '#cfe3a3')))
    const c3 = hex(css('--field-color-3', '#e9d79a'))
    palette.length = 0
    for (let e = 0; e < ENERGY; e++)
      for (let h = 0; h < HUES; h++) {
        const pp = (h + 0.5) / HUES
        const hue = pp < 0.8 ? mix(c1, c2, pp / 0.8) : mix(c2, c3, (pp - 0.8) / 0.2)
        const col = mix(base, hue, e / (ENERGY - 1))
        palette.push(`rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`)
      }
    const reseed = density !== DENSITY
    DENSITY = density
    return reseed
  }
  readConfig()
  // Batch buffers: one flat [x0, y0, x1, y1, ...] list per (colour, opacity, width) key.
  const KEYS = HUES * ENERGY * ALPHAS * WIDTHS
  const segs: number[][] = Array.from({ length: KEYS }, () => [])
  const counts = new Int32Array(KEYS)
  const used: number[] = []

  const M = 60 // particles extend this far past the canvas edge
  let W = 0, H = 0, K = 1, parts: Particle[] = []
  let raf = 0, last = 0, clock = 0
  let visible = !document.hidden, onScreen = true, stopped = false
  const ring = { x: 0, y: 0 }
  const pointer = { x: 0, y: 0, active: false }

  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function layout() {
    W = canvas.clientWidth
    H = canvas.clientHeight
    const Href = Math.min(H, window.innerHeight || H)
    K = 2.77 * Href
    sizeCanvas()
    const r = Math.max(14, (0.043 * Href) / Math.sqrt(DENSITY))
    parts = poisson(W + 2 * M, H + 2 * M, r, 20).map(([x, y]) => ({ hx: x - M, hy: y - M, x: x - M, y: y - M, s: 0.3, v: 0.15 }))
    if (!ring.x) {
      ring.x = W / 2
      ring.y = Math.min(H, Href) / 2
    }
  }

  /** Height-only change (mobile URL bar, late reflow): stretch the existing field instead of re-seeding it. */
  function rescale(h: number) {
    const k = h / H
    for (const p of parts) {
      p.hy = (p.hy + M) * k - M
      p.y = (p.y + M) * k - M
    }
    ring.y *= k
    H = h
    sizeCanvas()
  }

  function step(f: number) {
    const t = clock
    const cx = W / 2
    const cy = Math.min(H, K / 2.77) / 2
    let tx: number, ty: number, rate: number
    if (pointer.active) {
      tx = cx + (pointer.x - cx) * 1.09 + noise(t * 0.3, 1.7, 0) * 0.1 * K
      ty = cy + (pointer.y - cy) * 1.09 + noise(4.2, t * 0.3, 0) * 0.1 * K
      rate = 0.02
    } else {
      tx = cx + wanderX(t * 0.66) * 0.2 * K
      ty = cy + wanderY(t * 0.75) * 0.1 * K
      rate = 0.01
    }
    ring.x += (tx - ring.x) * ease(rate, f)
    ring.y += (ty - ring.y) * ease(rate, f)

    const R = (RING + 0.03 * Math.sin(t) + 0.02 * Math.cos(3 * t)) * K
    const w1 = 0.006 * K, w2 = 0.107 * K, tt = t * 0.5
    const kS = ease(0.2, f), kV = ease(0.5, f), kP = ease(0.2, f)
    const size0 = DASH * (W / 1440)
    const rx = ring.x, ry = ring.y

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      const nx = p.hx / K, ny = p.hy / K
      let dx = noise(nx * 4, ny * 4, t * 0.175) * 0.03 * K + noise(nx * 20 + 31, ny * 20, t * 0.25) * 0.005 * K
      let dy = noise(nx * 4 + 11, ny * 4 + 7, t * 0.175) * 0.03 * K + noise(nx * 20, ny * 20 + 57, t * 0.25) * 0.005 * K
      const hx = p.hx - rx, hy = p.hy - ry, hd = Math.hypot(hx, hy) || 1
      dx += Math.sin(20 * nx + 2 * tt) * 0.02 * hd
      dy += Math.cos(20 * ny + 1.5 * tt) * 0.02 * hd
      const bx = p.hx + dx, by = p.hy + dy
      const d2 = hd + noise(nx * 40, ny * 40, t) * 0.005 * K

      let a = smooth(R - 2 * w1, R, hd) - smooth(R, R + w1, d2)
      a = a > 0 ? a * a : 0
      let b = smooth(R - 2 * w2, R, hd) - smooth(R, R + w2, d2)
      b = b > 0 ? b * b * b : 0
      const cc = 1 - smooth(R, R + w2, hd)
      const idle = IDLE * Math.pow((noise(nx * 2, ny * 2, t * 0.25) + 1.5) / 2, 2)
      const target = a + 3 * b + 0.4 * cc + 0.5 * cc * noise(nx * 30, ny * 30, t * 0.5) + idle

      p.s += (target - p.s) * kS
      p.v += (0.5 * p.s - p.v) * kV

      const push = PUSH * Math.pow(b, 0.75)
      p.x += (bx + push * (bx - rx) - p.x) * kP
      p.y += (by + push * (by - ry) - p.y) * kP
      if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) continue

      const alpha = smooth(0.1, 0.2, p.s)
      const ai = Math.round(alpha * ALPHAS) // 0..ALPHAS; 0 is invisible
      if (ai === 0) continue
      const len = Math.max(1.4, p.s * size0)
      const wi = Math.min(WIDTHS - 1, Math.round(Math.max(1.1, len * 0.4) * 4) - 4)
      const width = (wi + 4) / 4
      const ang = Math.atan2(p.y - ry, p.x - rx) + 0.5 * noise(nx * 10, ny * 10, t * 0.85)
      const n01 = (noise(nx * 2 + 100, ny * 2, t * 0.5) + 1) / 2
      const hi = Math.min(HUES - 1, (smooth(0, 0.75, n01 * n01) * HUES) | 0)
      const ei = Math.round(Math.min(1, Math.max(0, p.v)) * (ENERGY - 1))

      const key = (((ei * HUES + hi) * ALPHAS + ai - 1) * WIDTHS) + wi
      const hl = Math.max(0.01, (len - width) / 2), ca = Math.cos(ang) * hl, sa = Math.sin(ang) * hl
      const list = segs[key]
      let n = counts[key]
      if (n === 0) used.push(key)
      list[n++] = p.x - ca
      list[n++] = p.y - sa
      list[n++] = p.x + ca
      list[n++] = p.y + sa
      counts[key] = n
    }

    const c = ctx!
    c.clearRect(0, 0, W, H)
    c.lineCap = 'round'
    for (let u = 0; u < used.length; u++) {
      const key = used[u]
      const wi = key % WIDTHS
      const ai = ((key / WIDTHS) | 0) % ALPHAS
      const ci = (key / (WIDTHS * ALPHAS)) | 0 // ei * HUES + hi
      const ei = (ci / HUES) | 0
      c.strokeStyle = palette[ci]
      c.globalAlpha = INTENSITY * ((ai + 1) / ALPHAS) * (0.55 + (0.45 * ei) / (ENERGY - 1))
      c.lineWidth = (wi + 4) / 4
      const list = segs[key]
      const n = counts[key]
      c.beginPath()
      for (let j = 0; j < n; j += 4) {
        c.moveTo(list[j], list[j + 1])
        c.lineTo(list[j + 2], list[j + 3])
      }
      c.stroke()
      counts[key] = 0
    }
    used.length = 0
    c.globalAlpha = 1
  }

  /** Reduced motion: let the field settle for a moment, then leave one still frame. */
  function drawStatic() {
    clock = 0
    for (let i = 0; i < 40; i++) {
      clock += 0.1
      step(6)
    }
  }

  function loop(now: number) {
    raf = requestAnimationFrame(loop)
    if (last && now - last < minFrameMs) return
    const dt = Math.min(0.1, (now - (last || now)) / 1000)
    last = now
    clock += dt * SPEED
    step(Math.min(6, dt * 60) || 1)
  }

  function sync() {
    const want = !stopped && !reduce && visible && onScreen
    if (want && !raf) {
      last = 0
      raf = requestAnimationFrame(loop)
    } else if (!want && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    pointer.x = e.clientX - r.left
    pointer.y = e.clientY - r.top
    pointer.active = true
  }
  const onLeave = () => {
    pointer.active = false
  }
  const onVis = () => {
    visible = !document.hidden
    sync()
  }
  const onMotion = (e: MediaQueryListEvent) => {
    reduce = e.matches
    if (reduce) {
      sync()
      drawStatic()
    } else sync()
  }

  let resizeQueued = 0
  const ro = new ResizeObserver(() => {
    if (resizeQueued) return
    resizeQueued = requestAnimationFrame(() => {
      resizeQueued = 0
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (w === W && h === H) return
      if (w === W && H > 0) rescale(h)
      else layout()
      if (reduce) drawStatic()
    })
  })
  const io = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting
    sync()
  })

  const onConfig = () => {
    if (readConfig() && W) layout()
    if (reduce) drawStatic()
  }

  layout()
  if (reduce) drawStatic()
  window.addEventListener('ink-field:config', onConfig)
  if (fine) {
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
  }
  motionQuery.addEventListener('change', onMotion)
  ro.observe(canvas)
  io.observe(host)
  document.addEventListener('visibilitychange', onVis)
  sync()

  return () => {
    stopped = true
    sync()
    ro.disconnect()
    io.disconnect()
    motionQuery.removeEventListener('change', onMotion)
    window.removeEventListener('ink-field:config', onConfig)
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', onVis)
  }
}
