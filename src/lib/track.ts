import { pageview } from '@vercel/analytics'

/**
 * Vercel Analytics on Hobby has no custom events, so an interaction is sent as a virtual page view
 * under /e/… — it shows up in the dashboard's Pages list next to the real pages.
 * Never put user-entered text here (the JD scanner promises the JD never leaves the browser).
 */
export function hit(name: string) {
  const path = `/e/${name}`
  try {
    pageview({ route: path, path })
  } catch {
    // analytics blocked or not loaded
  }
}

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'unnamed'
