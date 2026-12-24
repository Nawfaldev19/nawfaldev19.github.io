// Tixters' wave background for the lead project. Each band slides half its width per cycle, so the
// loop has no seam. Changing screen gives every band a short push that eases off, as in the app.
// The closing section uses the same bands once: they sweep in as it arrives, then come to rest.
const CYCLE_S = [46, 64, 84, 104, 128]
const PUSH = 40
const PUSH_MS = 300
const EASE = 0.05
const SWEEP = 14
const SWEEP_EASE = 0.014

export function startWaves(box: HTMLElement) {
  const bands = [...box.querySelectorAll('svg')]
  const travelled = bands.map(() => 0)
  const once = box.dataset.waves === 'once'
  const ease = once ? SWEEP_EASE : EASE
  let speed = once ? SWEEP : 1
  let pushUntil = 0
  let last = 0
  let raf = 0
  let visible = false
  let paused = false

  const frame = (now: number) => {
    const dt = last ? Math.min(now - last, 100) : 0
    last = now
    const target = once ? 0 : now < pushUntil ? PUSH : 1
    speed += (target - speed) * (1 - Math.pow(1 - ease, dt / 16.67))
    bands.forEach((band, i) => {
      travelled[i] = (travelled[i] + (50 / (CYCLE_S[i] * 1000)) * speed * dt) % 50
      const x = i % 2 ? 50 - travelled[i] : travelled[i]
      band.style.transform = `translate3d(${-x}%, 0, 0)`
    })
    if (once && speed < 0.05) return
    raf = requestAnimationFrame(frame)
  }

  const run = () => {
    cancelAnimationFrame(raf)
    last = 0
    if (visible && !paused) raf = requestAnimationFrame(frame)
  }

  // Only runs while it is on screen.
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting
      run()
    },
    { threshold: once ? 0.35 : 0 },
  ).observe(box)

  if (once) return

  const btn = box.parentElement?.querySelector<HTMLButtonElement>('.wave-pause')
  if (btn) {
    btn.hidden = false
    btn.addEventListener('click', () => {
      paused = !paused
      btn.classList.toggle('is-paused', paused)
      btn.setAttribute('aria-label', paused ? 'Play background' : 'Pause background')
      run()
    })
  }

  box.parentElement?.addEventListener('change', () => {
    pushUntil = performance.now() + PUSH_MS
  })
}
