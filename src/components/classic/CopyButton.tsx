'use client'

import { useState } from 'react'

/** Copies text (an email, a link) and says so — for people whose mailto opens the wrong app. */
export default function CopyButton({ text, label = 'Copy', done = 'Copied ✓', className = 'chip' }: { text: string; label?: string; done?: string; className?: string }) {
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
      <span aria-live="polite">{ok ? done : label}</span>
    </button>
  )
}
