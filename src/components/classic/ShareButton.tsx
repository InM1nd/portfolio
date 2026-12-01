'use client'

import { useState } from 'react'

/** Native share sheet on phones; copies the link elsewhere. */
export default function ShareButton({ title, className = 'act' }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = location.href.split('#')[0]
    if (navigator.share) {
      try { await navigator.share({ title, url }) } catch { /* dismissed */ }
      return
    }
    await navigator.clipboard.writeText(url).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button type="button" className={className} onClick={share}>
      <span aria-live="polite">{copied ? 'Link copied ✓' : 'Share this case'}</span>
      <span aria-hidden="true">↗</span>
    </button>
  )
}
