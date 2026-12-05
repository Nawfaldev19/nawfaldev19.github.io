// Click-to-enlarge for case-study screenshots. Each figure is a plain link to the full image
// (it works without JS); this opens it in a modal <dialog> instead. The dialog is modal, so focus
// stays inside it; Esc, the close button or a click on the backdrop closes it, and focus goes back
// to the link that opened it.

export function setupLightbox() {
  const links = document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]')
  if (!links.length || typeof HTMLDialogElement !== 'function') return

  const dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  dialog.setAttribute('aria-label', 'Enlarged screenshot')
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'lightbox-close'
  close.textContent = 'Close'
  const img = document.createElement('img')
  img.decoding = 'async'
  const cap = document.createElement('p')
  cap.className = 'lightbox-cap'
  dialog.append(close, img, cap)
  document.body.append(dialog)

  let opener: HTMLElement | null = null

  close.addEventListener('click', () => dialog.close())
  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lb-open')
    opener?.focus()
    opener = null
  })

  for (const a of links) {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      const thumb = a.querySelector('img')
      img.src = a.href
      img.alt = thumb?.alt ?? ''
      cap.textContent = a.closest('figure')?.querySelector('figcaption')?.textContent ?? ''
      opener = a
      document.documentElement.classList.add('lb-open')
      dialog.showModal()
      close.focus()
    })
  }
}
