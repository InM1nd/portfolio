'use client'

import { useRef, useState } from 'react'
import { hit } from '@/lib/track'
import { junkReason } from './scan'

type State = { kind: 'idle' | 'busy' | 'sent' } | { kind: 'error'; msg: string }

/** One-click send to Oleksandr's inbox via api/report. The server re-checks everything; this only spares honest visitors a round trip. */
export default function SendReport({ jd, title }: { jd: string; title: string }) {
  const shownAt = useRef(Date.now())
  const [state, setState] = useState<State>({ kind: 'idle' })
  const junk = junkReason(jd)

  if (state.kind === 'sent')
    return (
      <div className="send send-ok" role="status">
        <b>Sent ✓</b> Oleksandr gets the report and your note, and replies to the email you gave.
      </div>
    )

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setState({ kind: 'busy' })
    try {
      const res = await fetch('/api/report/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: f.get('email'), company: f.get('company'), message: f.get('message'), website: f.get('website'),
          jd, elapsed: Date.now() - shownAt.current,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return setState({ kind: 'error', msg: data.error ?? 'could not send right now — use your mail app instead.' })
      hit('jd/sent')
      setState({ kind: 'sent' })
    } catch {
      setState({ kind: 'error', msg: 'network error — use your mail app instead.' })
    }
  }

  return (
    <form className="send" onSubmit={submit}>
      <div className="send-hd">
        <b>Send this to Oleksandr</b>
        <span>for “{title}”</span>
      </div>
      {junk ? (
        <p className="send-note warn">Sending is off: {junk}{/demo/.test(junk) ? '' : ' The mail-app button above still works.'}</p>
      ) : (
        <>
          <div className="send-row">
            <label>
              <span>Your email</span>
              <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" />
            </label>
            <label>
              <span>Company · role</span>
              <input name="company" required minLength={2} maxLength={120} autoComplete="organization" placeholder="Acme · Full-stack engineer" />
            </label>
          </div>
          <label>
            <span>A short note</span>
            <textarea name="message" required minLength={20} maxLength={2000} rows={3} placeholder="Team, stage, salary range, next step…" />
          </label>
          {/* honeypot: hidden from people, irresistible to bots */}
          <label className="send-hp" aria-hidden="true">
            Website <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="send-foot">
            <button type="submit" className="t-btn go" disabled={state.kind === 'busy'}>
              {state.kind === 'busy' ? 'Sending…' : 'Send to Oleksandr ▸'}
            </button>
            <span className="send-note">Sends this job description, your note and email. Nothing else.</span>
          </div>
          {state.kind === 'error' && <p className="send-note warn" role="alert">{state.msg}</p>}
        </>
      )}
    </form>
  )
}
