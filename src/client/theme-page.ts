// /theme/ only: click a name to copy it, see the real size of fluid values, and play the motion samples.
export function startThemePage(page: HTMLElement) {
  for (const btn of page.querySelectorAll<HTMLButtonElement>('[data-token]')) {
    let timer = 0
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(`var(${btn.dataset.token})`).then(
        () => {
          btn.textContent = 'Copied'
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
}
