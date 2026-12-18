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
      .then(({ startSeatMap }) => startSeatMap(el))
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

/** Header: a hairline appears once the page has scrolled. */
function setupHeader() {
  const head = document.querySelector<HTMLElement>('.site-head')
  if (!head) return
  const set = () => head.classList.toggle('scrolled', scrollY > 8)
  set()
  addEventListener('scroll', set, { passive: true })
}

setupHeader()
setupReveal()
setupSeatMap()
showPath()
openWide()
setupCopy()
setupLightbox()
whenIdle(startInk)
