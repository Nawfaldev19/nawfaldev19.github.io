// Motion layer, loaded after first paint. Everything here is an extra: the page is complete and
// readable without it. Uses Motion's small WAAPI-based animate (animateMini) to keep the chunk light.
import { animateMini as animate, inView, scroll, spring, stagger } from 'motion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const MAX_STAGGER = 6

/** Children of blocks still below the fold rise in one after another when the block is revealed.
 * The block itself stays put (class `st`); the start is tied to main.ts adding `.in`, so both agree. */
function staggerBlocks() {
  for (const block of document.querySelectorAll<HTMLElement>('[data-rv].below:not(.in)')) {
    const kids = [...block.children].filter((e): e is HTMLElement => e instanceof HTMLElement)
    if (kids.length < 2) continue
    for (const k of kids) k.style.opacity = '0'
    block.classList.add('st')
    const run = () => {
      const first = kids.slice(0, MAX_STAGGER)
      const rest = kids.slice(MAX_STAGGER)
      const kf = { opacity: [0, 1], transform: ['translateY(12px)', 'none'] }
      const opts = { duration: 0.45, ease: EASE }
      const a = animate(first, kf, { ...opts, delay: stagger(0.05) })
      const b = rest.length ? animate(rest, kf, { ...opts, delay: MAX_STAGGER * 0.05 }) : null
      const done = () =>
        kids.forEach((k) => {
          k.style.opacity = ''
          k.style.transform = ''
        })
      Promise.all([a.finished, b?.finished]).then(done, done)
    }
    const mo = new MutationObserver(() => {
      if (!block.classList.contains('in')) return
      mo.disconnect()
      run()
    })
    mo.observe(block, { attributes: true, attributeFilter: ['class'] })
  }
}

/** Section title accents draw in as their heading arrives. */
function drawHeads() {
  for (const head of document.querySelectorAll<HTMLElement>('.sec-head')) {
    inView(head, () => head.classList.add('drawn'), { margin: '0px 0px -10% 0px' })
  }
}

/** The portrait drifts up a little as the hero scrolls away (desktop only). */
function parallax() {
  const hero = document.querySelector<HTMLElement>('.hero')
  const card = document.querySelector<HTMLElement>('.hero-side')
  if (!hero || !card || !matchMedia('(min-width: 1001px)').matches) return
  scroll((p: number) => card.style.setProperty('--px', `${(-16 * p).toFixed(2)}px`), {
    target: hero,
    offset: ['start start', 'end start'],
  })
}

/** One shared pill behind the nav links: follows the hovered link, then the section in view. */
function navIndicator() {
  const nav = document.querySelector<HTMLElement>('.site-head .links')
  const ind = nav?.querySelector<HTMLElement>('.nav-ind')
  if (!nav || !ind) return
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[data-nav]')]
  let active: HTMLAnchorElement | null = links.find((a) => a.getAttribute('aria-current') === 'page') ?? null
  const move = (a: HTMLAnchorElement | null) => {
    // Phones don't show these links, and an undrawn element can't be animated.
    if (!nav.getClientRects().length) return
    if (!a) {
      animate(ind, { opacity: 0 }, { duration: 0.2 })
      return
    }
    animate(
      ind,
      { transform: `translateX(${a.offsetLeft}px)`, width: `${a.offsetWidth}px`, opacity: 1 },
      { type: spring, visualDuration: 0.35, bounce: 0.15 },
    )
  }
  for (const a of links) a.addEventListener('pointerenter', () => move(a))
  nav.addEventListener('pointerleave', () => move(active))

  // On the home page, the section in view marks its link.
  const byHash = new Map(links.filter((a) => a.hash).map((a) => [a.hash.slice(1), a]))
  for (const [id, a] of byHash) {
    const sec = document.getElementById(id)?.closest('section') ?? document.getElementById(id)
    if (!sec) continue
    inView(
      sec,
      () => {
        for (const l of byHash.values()) l.removeAttribute('aria-current')
        a.setAttribute('aria-current', 'location')
        active = a
        if (!nav.matches(':hover')) move(a)
        return () => {
          if (active !== a) return
          a.removeAttribute('aria-current')
          active = null
          if (!nav.matches(':hover')) move(null)
        }
      },
      { amount: 0, margin: '-45% 0px -55% 0px' },
    )
  }
  if (active) move(active)
  addEventListener('resize', () => {
    if (active) move(active)
  })
}

/** Hero glow leans gently toward the cursor (desktop, fine pointers only); pauses off screen. */
function glowFollow() {
  const hero = document.querySelector<HTMLElement>('.hero')
  const pull = hero?.querySelector<HTMLElement>('.glow-pull')
  if (!hero || !pull) return
  inView(hero, () => {
    hero.classList.remove('glow-off')
    return () => hero.classList.add('glow-off')
  })
  document.addEventListener('visibilitychange', () => hero.classList.toggle('glow-off', document.hidden))
  if (!matchMedia('(pointer: fine) and (min-width: 1001px)').matches) return
  const MAX = 60
  let raf = 0
  hero.addEventListener('pointermove', (e) => {
    if (raf) return
    raf = requestAnimationFrame(() => {
      raf = 0
      const r = hero.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      pull.style.setProperty('--gx', `${(nx * MAX * 2).toFixed(1)}px`)
      pull.style.setProperty('--gy', `${(ny * MAX).toFixed(1)}px`)
    })
  })
  hero.addEventListener('pointerleave', () => {
    pull.style.setProperty('--gx', '0px')
    pull.style.setProperty('--gy', '0px')
  })
}

/** Story ribbons: each line draws itself as its story scrolls past. */
function storyRibbon() {
  const stories = document.querySelectorAll<HTMLElement>('.story .story-grid')
  if (!stories.length) return
  document.documentElement.classList.add('ribbon-live')
  stories.forEach((story) => {
    const path = story.querySelector<SVGPathElement>('.ribbon')
    if (!path) return
    scroll(
      (p: number) => {
        path.style.strokeDashoffset = String(1 - p)
      },
      { target: story, offset: ['start 70%', 'end 70%'] },
    )
  })
}

export function startFx() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.documentElement.classList.add('fx')
  staggerBlocks()
  drawHeads()
  parallax()
  navIndicator()
  glowFollow()
  storyRibbon()
}
