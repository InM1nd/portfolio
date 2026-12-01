import { flushSync } from 'react-dom'

/** Document-relative layout position (offsetTop chain): a running transform on an ancestor doesn't count. */
const layoutTop = (el: HTMLElement) => {
  let t = 0
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) t += n.offsetTop
  return t
}

/**
 * Apply a React update that changes height above or around `el`, and keep `el` exactly where it was on screen.
 * One synchronous correction before the browser paints — no per-frame scrolling, which iOS turns into jitter.
 */
export function keepInPlace(el: HTMLElement, update: () => void) {
  const root = document.documentElement
  const before = layoutTop(el) - scrollY
  root.style.overflowAnchor = 'none' // Chromium's own anchoring would apply the same correction twice
  flushSync(update)
  const d = layoutTop(el) - scrollY - before
  if (Math.abs(d) > 0.5) window.scrollBy({ top: d, behavior: 'instant' })
  requestAnimationFrame(() => { root.style.overflowAnchor = '' })
}
