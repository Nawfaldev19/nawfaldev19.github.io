// /theme/ only: click a name to copy it, see the real size of fluid values, and play the motion samples.
export function startThemePage(page: HTMLElement) {
  for (const el of page.querySelectorAll<HTMLElement>('[data-theme-js]')) el.hidden = false
  const said = page.querySelector('[data-theme-said]')
  for (const btn of page.querySelectorAll<HTMLButtonElement>('[data-token]')) {
    let timer = 0
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(`var(${btn.dataset.token})`).then(
        () => {
          btn.textContent = 'Copied'
          if (said) said.textContent = `Copied var(${btn.dataset.token})`
          clearTimeout(timer)
          timer = window.setTimeout(() => (btn.textContent = btn.dataset.token ?? ''), 1200)
        },
        () => {
          // Copying was refused; the name is still there to select.
        },
      )
    })
  }

  // "44px now" beside every size that depends on the window.
  const samples = [...page.querySelectorAll<HTMLElement>('[data-size], [data-width]')].map((el) => {
    const note = document.createElement('span')
    note.className = 'th-now'
    ;(el.closest('.th-row')?.querySelector('.th-what') ?? el.closest('li'))?.append(note)
    return { el, note }
  })
  const measure = () => {
    for (const { el, note } of samples) {
      const px = 'width' in el.dataset ? el.getBoundingClientRect().width : parseFloat(getComputedStyle(el).fontSize)
      note.textContent = `${Math.round(px)}px on this screen`
    }
  }
  measure()
  addEventListener('resize', measure)

  const tracks = page.querySelector('.th-moves')
  page.querySelector('[data-theme-play]')?.addEventListener('click', () => tracks?.classList.toggle('is-far'))

  // Mark the section being read, and keep its link in view when the bar is wider than the screen.
  const bar = page.querySelector<HTMLElement>('.th-contents ul')
  const links = [...page.querySelectorAll<HTMLAnchorElement>('.th-contents a')]
  const parts = links.map((a) => page.querySelector<HTMLElement>(a.hash))
  let current = -1
  const mark = () => {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    const now = end
      ? links.length - 1
      : parts.findLastIndex((p) => p && p.getBoundingClientRect().top < innerHeight * 0.4)
    if (now === current) return
    links[current]?.removeAttribute('aria-current')
    current = now
    const link = links[now]
    if (!link) bar?.scrollTo({ left: 0 })
    if (!link || !bar) return
    link.setAttribute('aria-current', 'true')
    bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2 })
  }
  mark()
  addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true })
  showStates()
}

/** Samples marked data-state show a state without being touched: the site's own rules, copied with the state's name. */
function showStates() {
  const names: [RegExp, string][] = [
    [/:hover/g, '[data-state~="hover"]'],
    [/:focus-visible/g, '[data-state~="focus"]'],
    [/:active/g, '[data-state~="active"]'],
  ]
  // Each copy goes right after its original, so the order in which rules win stays the same.
  const copy = (list: CSSStyleSheet | CSSMediaRule) => {
    for (let i = list.cssRules.length - 1; i >= 0; i--) {
      const rule = list.cssRules[i]
      if (rule instanceof CSSMediaRule) copy(rule)
      if (!(rule instanceof CSSStyleRule)) continue
      const selector = names.reduce((text, [from, to]) => text.replace(from, to), rule.selectorText)
      if (selector !== rule.selectorText) list.insertRule(`${selector}{${rule.style.cssText}}`, i + 1)
    }
  }
  for (const sheet of document.styleSheets) copy(sheet)
}
