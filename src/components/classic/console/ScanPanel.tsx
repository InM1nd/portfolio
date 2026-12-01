'use client'

import { useEffect, useRef, useState } from 'react'
import { EXAMPLE } from './scan'

/** Touch devices: focusing a field pops the on-screen keyboard over the console, so only a real pointer gets autofocus. */
export const canAutoFocus = () => matchMedia('(pointer: fine)').matches

export default function ScanPanel({ onRun }: { onRun: (text: string) => void }) {
  const ta = useRef<HTMLTextAreaElement>(null)
  const [busy, setBusy] = useState(false)
  const [warn, setWarn] = useState(false)
  const [hint, setHint] = useState(' (⌘/Ctrl+Enter to scan)')
  useEffect(() => {
    if (canAutoFocus()) ta.current?.focus()
    else setHint('')
  }, [])
  const run = () => {
    if (busy) return
    const v = ta.current?.value.trim() ?? ''
    if (v.length < 40) return setWarn(true)
    setWarn(false); setBusy(true); onRun(v)
  }
  return (
    <div className="scan">
      <div className="scan-hd">
        <b>JD scanner</b>
        <span>runs in your browser · nothing is sent unless you choose to</span>
      </div>
      <textarea
        ref={ta}
        className="scan-ta"
        placeholder={`Paste a job description here…${hint}`}
        aria-label="Job description"
        disabled={busy}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault()
            run()
          }
        }}
      />
      <div className="scan-row">
        <button type="button" className="t-btn go" onClick={run} disabled={busy}>
          Run scan ▸
        </button>
        <button type="button" className="t-btn" disabled={busy} onClick={() => { if (ta.current) { ta.current.value = EXAMPLE; if (canAutoFocus()) ta.current.focus() } }}>
          Use an example
        </button>
        {warn && <span className="warn" style={{ alignSelf: 'center' }}>paste a bit more of the job description first.</span>}
      </div>
    </div>
  )
}
