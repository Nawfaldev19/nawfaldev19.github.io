// Client module on every page: the copy-email buttons, plus the Ink Field background loaded
// lazily after first paint (it never blocks rendering). The field only starts when the page has
// a [data-ink] layer, which Document.tsx renders when INK_FIELD is on. Everything else is static HTML.

import { setupLightbox } from './lightbox'

function setupCopy() {
  if (!navigator.clipboard) return
  for (const btn of document.querySelectorAll<HTMLButtonElement>('button.copy[data-copy]')) {
    const box = btn.closest('.mail')
    const addr = box?.querySelector<HTMLElement>('.addr')
    const status = box?.querySelector<HTMLElement>('.copied')
    btn.hidden = false
    let timer = 0
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy ?? '').then(
        () => {
          btn.textContent = 'Copied'
          if (status) status.textContent = 'Email address copied'
          clearTimeout(timer)
          timer = window.setTimeout(() => {
            btn.textContent = 'Copy'
            if (status) status.textContent = ''
          }, 1600)
        },
        () => {
          // Clipboard refused: select the address so it can be copied by hand.
          if (!addr) return
          const range = document.createRange()
          range.selectNodeContents(addr)
          const sel = getSelection()
          sel?.removeAllRanges()
          sel?.addRange(range)
        },
      )
    })
  }
}

function startInk() {
  const host = document.querySelector<HTMLElement>('[data-ink]')
  const canvas = host?.querySelector<HTMLCanvasElement>('canvas.ink')
  if (!host || !canvas) return
  // Respect the browser's data-saver setting: the page is complete without the field.
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (conn?.saveData) return
  import('./ink-field')
    .then(({ startInkField }) => {
      startInkField(canvas, host)
      host.classList.add('ink-on')
    })
    .catch(() => {
      // The field is decorative; if the chunk fails to load the page stays as it is.
    })
}

function whenIdle(fn: () => void) {
  const go = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200))
  if (document.readyState === 'complete') go()
  else addEventListener('load', go, { once: true })
}

/** Disclosures marked .wide are only folded on phones: open them on wider screens. */
function openWide() {
  const mq = matchMedia('(min-width: 641px)')
  const apply = () => {
    for (const d of document.querySelectorAll<HTMLDetailsElement>('details.wide')) d.open = mq.matches
  }
  apply()
  mq.addEventListener('change', apply)
}

/**
 * Reveals and bar growth. html.mo is set by an inline script before first paint (unless the reader
 * prefers reduced motion). Blocks already on screen animate at once; blocks below the fold fade in
 * when they arrive. Numbers marked [data-count] count up the first time they are seen.
 */
function setupReveal() {
  const root = document.documentElement
  if (!root.classList.contains('mo') || !('IntersectionObserver' in window)) {
    root.classList.remove('mo')
    return
  }
  const counted = new WeakSet<Element>()
  let counter: Promise<typeof import('./count')> | undefined
  const count = (scope: Element) => {
    const els = [...scope.querySelectorAll<HTMLElement>('[data-count]')].filter((e) => !counted.has(e))
    if (scope.matches('[data-count]')) els.push(scope as HTMLElement)
    if (!els.length) return
    els.forEach((e) => counted.add(e))
    counter ??= import('./count')
    counter.then(({ countUp }) => els.forEach(countUp)).catch(() => {})
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('in')
        count(e.target)
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  for (const el of document.querySelectorAll<HTMLElement>('[data-rv]')) {
    if (el.getBoundingClientRect().top > innerHeight) el.classList.add('below')
    io.observe(el)
  }
  root.classList.add('mo-ok')
}

/** 404: show the address that was asked for. */
function showPath() {
  const el = document.querySelector<HTMLElement>('[data-path]')
  if (!el) return
  let path = location.pathname
  try {
    path = decodeURIComponent(path)
  } catch {
    // Keep the raw path if it isn't valid percent-encoding.
  }
  el.textContent = path.slice(0, 80)
}

/** Home: the live seat map loads when it comes within 400px of the viewport. */
function setupSeatMap() {
  const el = document.querySelector<HTMLElement>('[data-seatmap]')
  if (!el) return
  const go = () =>
    import('./seatmap')
      .then(({ startSeatMap }) => {
        // Built between frames, so it doesn't interrupt a scroll.
        if ('requestIdleCallback' in window) requestIdleCallback(() => startSeatMap(el), { timeout: 600 })
        else startSeatMap(el)
      })
      .catch(() => {
        // The map is an extra; the row reads fine without it.
      })
  if (!('IntersectionObserver' in window)) return void go()
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      go()
    },
    { rootMargin: '400px 0px' },
  )
  io.observe(el)
}

/** Home: the waves behind the lead project and the closing section. They stay still for reduced motion. */
function setupWaves() {
  const boxes = document.querySelectorAll<HTMLElement>('[data-waves]')
  if (!boxes.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        import('./waves').then(({ startWaves }) => startWaves(e.target as HTMLElement)).catch(() => {})
      }
    },
    { rootMargin: '400px 0px' },
  )
  boxes.forEach((box) => io.observe(box))
}

/** Home: the two Before / After panels. For reduced motion they show each state as a still picture. */
function setupBeforeAfter() {
  const panels = document.querySelectorAll<HTMLElement>('[data-ba]')
  if (!panels.length || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      io.disconnect()
      import('./before-after')
        .then(({ startBeforeAfter }) =>
          panels.forEach((p) => {
            if ('requestIdleCallback' in window) requestIdleCallback(() => startBeforeAfter(p, still), { timeout: 600 })
            else startBeforeAfter(p, still)
          }),
        )
        .catch(() => {})
    },
    { rootMargin: '500px 0px' },
  )
  panels.forEach((p) => io.observe(p))
}

/** Header: shadow once scrolled; hides on the way down, returns on the way up or on focus. */
function setupHeader() {
  const head = document.querySelector<HTMLElement>('.site-head')
  if (!head) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const menu = head.querySelector<HTMLDetailsElement>('details.mnav')
  let lastY = scrollY
  let scrolled = false
  let queued = false
  // At most once per frame, and the class only changes when it has to, so scrolling stays cheap.
  const onScroll = () => {
    queued = false
    const y = scrollY
    if (y > 8 !== scrolled) head.classList.toggle('scrolled', (scrolled = y > 8))
    if (!reduce) {
      const down = y - lastY > 8
      const up = lastY - y > 4
      if (down && y > 160 && !menu?.open && !head.querySelector(':focus-visible')) head.classList.add('hide')
      else if (up || y <= 160) head.classList.remove('hide')
    }
    if (Math.abs(y - lastY) > 4) lastY = y
  }
  onScroll()
  addEventListener(
    'scroll',
    () => {
      if (queued) return
      queued = true
      requestAnimationFrame(onScroll)
    },
    { passive: true },
  )
  head.addEventListener('focusin', () => head.classList.remove('hide'))

  // Phone menu: close on Escape, on a link tap and on a tap outside; focus goes back to the button.
  if (!menu) return
  const close = (refocus: boolean) => {
    if (!menu.open) return
    menu.open = false
    if (refocus) menu.querySelector<HTMLElement>('summary')?.focus()
  }
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close(true)
  })
  menu.querySelectorAll('.sheet a').forEach((a) => a.addEventListener('click', () => close(false)))
  document.addEventListener('pointerdown', (e) => {
    if (menu.open && !menu.contains(e.target as Node)) close(false)
  })
}

/** Skills strip: repeat the set to cover the screen, then loop it with a CSS animation. */
function setupMarquee() {
  const root = document.querySelector<HTMLElement>('[data-marquee]')
  const track = root?.querySelector<HTMLElement>('.mq-track')
  const set = track?.querySelector<HTMLElement>('.mq-set')
  const btn = root?.querySelector<HTMLButtonElement>('.mq-pause')
  if (!root || !track || !set || !btn) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const SPEED = 32 // px per second
  const build = () => {
    track.querySelectorAll('.mq-clone').forEach((c) => c.remove())
    root.classList.add('mq-on')
    const w = set.getBoundingClientRect().width
    if (!w) return
    // One "unit" = enough copies to cover the viewport; the track holds two units.
    const per = Math.max(1, Math.ceil((innerWidth + 200) / w))
    const total = per * 2
    for (let i = 1; i < total; i++) {
      const c = set.cloneNode(true) as HTMLElement
      c.classList.add('mq-clone')
      c.removeAttribute('aria-labelledby')
      c.setAttribute('aria-hidden', 'true')
      c.setAttribute('inert', '')
      track.append(c)
    }
    root.style.setProperty('--mq-shift', `-${w * per}px`)
    root.style.setProperty('--mq-dur', `${((w * per) / SPEED).toFixed(1)}s`)
  }
  const KEY = 'mq-paused'
  const setPaused = (p: boolean) => {
    root.classList.toggle('mq-paused', p)
    btn.setAttribute('aria-pressed', String(p))
    btn.setAttribute('aria-label', p ? 'Play skills strip' : 'Pause skills strip')
    try {
      sessionStorage.setItem(KEY, p ? '1' : '')
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
  }
  btn.hidden = false
  btn.addEventListener('click', () => setPaused(!root.classList.contains('mq-paused')))
  try {
    if (sessionStorage.getItem(KEY)) setPaused(true)
  } catch {
    // Ignore blocked storage.
  }
  // Pause while off screen or in a hidden tab.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => root.classList.toggle('mq-off', !e.isIntersecting)).observe(root)
  }
  const ready = document.fonts?.ready ?? Promise.resolve()
  ready.then(build, build)
  let t = 0
  let lastW = innerWidth
  addEventListener('resize', () => {
    if (innerWidth === lastW) return
    lastW = innerWidth
    clearTimeout(t)
    t = window.setTimeout(build, 200)
  })
}

/** Motion layer: loaded right away but never blocks anything; the page works without it. */
/** Pinned scroll stories (case "What I did", home Work): the step crossing the middle of the screen
 *  becomes current, which picks the stage picture and the rail mark. */
function setupStory() {
  document.querySelectorAll<HTMLElement>('.story').forEach((story) => {
    story.classList.add('js')
    const steps = [...story.querySelectorAll<HTMLElement>('.story-step')]
    const marks = story.querySelectorAll<HTMLElement>('.story-rail li')
    const set = (i: number) => {
      story.dataset.step = String(i)
      steps.forEach((s, j) => s.classList.toggle('is-on', j === i))
      marks.forEach((m, j) => m.classList.toggle('is-on', j === i))
    }
    set(0)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) set(steps.indexOf(e.target as HTMLElement))
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    steps.forEach((s) => io.observe(s))
  })
}

/** The "Selected work" cue at the foot of the first screen goes away once the reader scrolls. */
function setupCue() {
  const cue = document.querySelector<HTMLElement>('.scroll-cue')
  if (!cue) return
  const on = () => cue.classList.toggle('gone', scrollY > 60)
  addEventListener('scroll', on, { passive: true })
  on()
}

/** Home work visuals: each plays once, when enough of it is on screen to be watched. */
function setupPlay() {
  const figs = document.querySelectorAll<HTMLElement>('[data-play]')
  if (!figs.length || !document.documentElement.classList.contains('mo')) return
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        e.target.classList.add('play')
        const nums = e.target.querySelectorAll<HTMLElement>('[data-playcount]')
        if (nums.length) import('./count').then(({ countUp }) => nums.forEach(countUp)).catch(() => {})
      }
    },
    { threshold: 0.6 },
  )
  figs.forEach((f) => io.observe(f))
}

function startMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  import('./motion-fx').then(({ startFx }) => startFx()).catch(() => {})
}

setupHeader()
setupReveal()
setupPlay()
setupMarquee()
startMotion()
setupStory()
setupCue()
setupSeatMap()
setupWaves()
setupBeforeAfter()
showPath()
openWide()
setupCopy()
setupLightbox()
whenIdle(startInk)
