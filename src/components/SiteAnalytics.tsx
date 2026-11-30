'use client'

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'

const OPT_OUT = 'va-disable'
const STORE = 'utm'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

function attribution(): URLSearchParams | null {
  if (typeof window === 'undefined') return null

  const current = new URLSearchParams(window.location.search)
  const fromUrl = new URLSearchParams()
  for (const key of UTM_KEYS) {
    const value = current.get(key)
    if (value) fromUrl.set(key, value)
  }
  if ([...fromUrl.keys()].length) {
    try {
      sessionStorage.setItem(STORE, fromUrl.toString())
    } catch {
      // private mode
    }
    return fromUrl
  }

  try {
    const stored = sessionStorage.getItem(STORE)
    return stored ? new URLSearchParams(stored) : null
  } catch {
    return null
  }
}

export function withUtm(href: string): string {
  if (href.startsWith('http') || href.startsWith('mailto:')) return href
  const params = attribution()
  if (!params) return href

  const hashAt = href.indexOf('#')
  const hash = hashAt >= 0 ? href.slice(hashAt) : ''
  const withoutHash = hashAt >= 0 ? href.slice(0, hashAt) : href
  const queryAt = withoutHash.indexOf('?')
  const path = queryAt >= 0 ? withoutHash.slice(0, queryAt) : withoutHash
  const search = new URLSearchParams(queryAt >= 0 ? withoutHash.slice(queryAt + 1) : '')
  for (const key of UTM_KEYS) {
    const value = params.get(key)
    if (value && !search.has(key)) search.set(key, value)
  }
  const query = search.toString()
  return `${path}${query ? `?${query}` : ''}${hash}`
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    if (localStorage.getItem(OPT_OUT)) return null
  } catch {
    // private mode: keep tracking rather than throw
  }

  const params = attribution()
  if (!params) return event

  try {
    const url = new URL(event.url)
    for (const key of UTM_KEYS) {
      const value = params.get(key)
      if (value) url.searchParams.set(key, value)
    }
    return { ...event, url: url.toString() }
  } catch {
    return event
  }
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />
}
