// Home page client module: the copy-email button, plus the Ink Field canvas loaded lazily
// after first paint (it never blocks rendering). Everything else on the site is static HTML.

function setupCopy() {
  const btn = document.getElementById('copy') as HTMLButtonElement | null
  const addr = document.getElementById('addr')
  const status = document.querySelector<HTMLElement>('.copied')
  if (!btn || !addr || !navigator.clipboard) return
  btn.hidden = false
  let timer = 0
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(addr.textContent?.trim() ?? '').then(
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
        const range = document.createRange()
        range.selectNodeContents(addr)
        const sel = getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      },
    )
  })
}

function startInk() {
  const host = document.querySelector<HTMLElement>('[data-ink]')
  const canvas = host?.querySelector<HTMLCanvasElement>('canvas.ink')
  if (!host || !canvas) return
  // Respect the browser's data-saver setting: the static hero is complete without the field.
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

setupCopy()
whenIdle(startInk)
