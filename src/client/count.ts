// Count-up for numbers marked [data-count]: every number in the text runs from zero to its final value.
// The final text is already in the HTML, so without JS or with reduced motion nothing changes.

import { commas } from './commas'

const NUM = /\d[\d,]*(?:\.\d+)?/g

export function countUp(el: HTMLElement) {
  const final = el.textContent ?? ''
  const parts = final.split(NUM)
  const nums = (final.match(NUM) ?? []).map((n) => ({ v: parseFloat(n.replace(/,/g, '')), comma: n.includes(',') }))
  if (!nums.length) return
  // Keep the box width steady while digits change.
  el.style.minWidth = `${el.getBoundingClientRect().width}px`
  el.style.display ||= 'inline-block'
  const render = (t: number) => {
    let out = parts[0]
    nums.forEach((n, i) => {
      const v = Math.round(n.v * t)
      out += (n.comma ? commas(v) : String(v)) + parts[i + 1]
    })
    el.textContent = out
  }
  render(0)
  // Ease-out (expo) over 1.1s.
  const start = performance.now()
  const step = (now: number) => {
    const p = Math.min((now - start) / 1100, 1)
    if (p < 1) {
      render(1 - Math.pow(2, -10 * p))
      requestAnimationFrame(step)
    } else {
      el.textContent = final
    }
  }
  requestAnimationFrame(step)
}
