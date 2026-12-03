// Page entry. The page itself is static HTML; this module only mounts each demo when its slot
// comes within 600px of the viewport. React, React Flow and Konva are split into separate chunks
// and load on first use, so the initial script is only this loader plus the stylesheet.
import '../../src/styles/site.css'
import './playground.css'
import '../../src/client/main'
import type { ComponentType } from 'react'

type DemoModule = { default: ComponentType }

const DEMOS: Record<string, () => Promise<DemoModule>> = {
  rerenders: () => import('./fig2/Fig2FpsToggle'),
  editor: () => import('./fig1/Fig1Playground'),
  'seat-map': () => import('./fig3/Fig3SeatScrubber'),
}

function load(slot: HTMLElement) {
  const loader = DEMOS[slot.dataset.demo ?? '']
  if (!loader) return
  Promise.all([import('./mount'), loader()])
    .then(([{ mount }, demo]) => mount(slot, demo.default))
    .catch(() => {
      const wait = slot.querySelector('.demo-wait')
      if (wait) wait.textContent = 'This demo could not load. Reload the page to try again.'
    })
}

const slots = document.querySelectorAll<HTMLElement>('[data-demo]')
if (!('IntersectionObserver' in window)) {
  slots.forEach(load)
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        load(e.target as HTMLElement)
      }
    },
    { rootMargin: '600px 0px' },
  )
  slots.forEach((s) => io.observe(s))
}
