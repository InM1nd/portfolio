'use client'

import { useState } from 'react'

/** Copies text (an email, a link) and says so — for people whose mailto opens the wrong app. */
export default function CopyButton({ text, label = 'Copy', done = 'Copied ✓', className = 'chip', icon = false }: { text: string; label?: string; done?: string; className?: string; icon?: boolean }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = Object.assign(document.createElement('textarea'), { value: text })
      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setOk(true)
    setTimeout(() => setOk(false), 1600)
  }
  return (
    <button type="button" className={`${className}${ok ? ' ok' : ''}`} onClick={copy} aria-label={`${label}: ${text}`}>
      {icon ? (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ok ? <path d="M5 12.5l4.5 4.5L19 7" /> : <><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></>}
        </svg>
      ) : null}
      <span aria-live="polite" className={icon ? 'sr-only' : undefined}>{ok ? done : label}</span>
    </button>
  )
}
