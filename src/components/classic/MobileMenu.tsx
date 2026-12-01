'use client'

import { useEffect, useRef, useState } from 'react'
import { CONTACTS, PROFILE } from '@/content/profile'
import CopyButton from './CopyButton'

const SECTIONS = [
  ['overview', '00', 'Overview'],
  ['work', '01', 'Selected work'],
  ['log', '02', 'Experience'],
  ['contact', '03', 'Contact'],
] as const

/** Phones/tablets only (CSS hides it ≥ 901px): a menu button in the sticky header and a full-screen index. */
export default function MobileMenu({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef(0)
  const [current, setCurrent] = useState('overview')
  const [time, setTime] = useState('')
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const base = home ? '' : '/'

  /**
   * Five stripes wipe across: they cover the panel (~280ms), the panel empties, they slide off revealing the page.
   * `then` runs while the page is covered, so a section jump happens out of sight. No motion: everything at once.
   */
  const close = (then?: () => void) => {
    if (!open || closing) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    setClosing(true)
    const covered = () => { document.documentElement.classList.remove('menu-open'); then?.() }
    const done = () => { setOpen(false); setClosing(false) }
    if (reduce) return covered(), done()
    closeTimer.current = window.setTimeout(() => {
      covered()
      closeTimer.current = window.setTimeout(done, 280)
    }, 280)
  }
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    // which section the page is on, from the sidebar scrollspy
    setCurrent(document.querySelector<HTMLAnchorElement>('.nav a.on')?.hash.slice(1) ?? (home ? 'overview' : 'work'))
    setTime(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit' }).format(new Date()))
    panel.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeRef.current(); btn.current?.focus() }
      if (e.key !== 'Tab' || !panel.current) return
      const f = panel.current.querySelectorAll<HTMLElement>('a, button')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, home])
  const closeRef = useRef(close)
  closeRef.current = close

  /** Scrolling is locked while the menu is open, so unlock first, then jump under the closing stripes (home page only). */
  const go = (id: string) => (e: React.MouseEvent) => {
    if (!home) return close()
    e.preventDefault()
    close(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      history.replaceState(null, '', `#${id}`)
    })
  }

  return (
    <>
      <button ref={btn} type="button" className={`mbtn mono${open && !closing ? ' x' : ''}`} aria-expanded={open && !closing} aria-controls="mnav" onClick={() => (open ? close() : setOpen(true))}>
        <span className="mbtn-ico" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {open && !closing ? 'Close' : 'Menu'}
      </button>

      <div id="mnav" ref={panel} className={`mnav${open ? ' open' : ''}${closing ? ' closing' : ''}`} role="dialog" aria-modal="true" aria-label="Site menu" hidden={!open}>
        <div className="mnav-wipe" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="mnav-stripes" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <nav aria-label="Sections">
          <ol className="mnav-list">
            {SECTIONS.map(([id, no, label], i) => (
              <li key={id} style={{ ['--i' as string]: i }}>
                <a href={`${base}#${id}`} onClick={go(id)} className={current === id ? 'on' : undefined} aria-current={current === id ? 'true' : undefined}>
                  <span className="mono">{no}</span>
                  <b className="wide">{label}</b>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mnav-status mono" style={{ ['--i' as string]: 4 }}>
          <span className="lamp" aria-hidden="true" />
          <b>{PROFILE.status.label}</b>
          <span>
            Vienna{time && ` · ${time}`}
          </span>
        </div>

        <div className="mnav-acts" style={{ ['--i' as string]: 5 }}>
          <a className="btn primary" href={PROFILE.cv} download onClick={() => close()}>
            <span className="led" aria-hidden="true" />
            Download CV
          </a>
          <button type="button" className="btn dark" data-term="scan" onClick={() => close()}>
            Scan a JD ▸
          </button>
          <a className="btn" href={`mailto:${CONTACTS.email}`} onClick={() => close()}>
            Email me
          </a>
          <CopyButton text={CONTACTS.email} label="Copy email" className="btn" />
          <button type="button" className="btn" data-term onClick={() => close()}>
            Field console
          </button>
        </div>

        <div className="mnav-links mono" style={{ ['--i' as string]: 6 }}>
          <a href={CONTACTS.linkedin.url} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a href={CONTACTS.github.url} target="_blank" rel="noopener">GitHub ↗</a>
          <a href={CONTACTS.telegram.url} target="_blank" rel="noopener">Telegram ↗</a>
        </div>
      </div>
    </>
  )
}
