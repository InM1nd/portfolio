'use client'

import './console.css'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EXPERIENCE } from '@/content/experience'
import { CONTACTS, PROFILE } from '@/content/profile'
import { FEATURED, MORE_WORK, PROJECTS, bySlug } from '@/content/projects'
import { span } from '../format'
import Report from './Report'
import ScanPanel, { canAutoFocus } from './ScanPanel'
import { decodeResult, scan } from './scan'
import { hit } from '@/lib/track'

export type Intent = 'scan' | 'home' | 'report' | undefined
type Item = { id: number; node: ReactNode; cls?: string }

const LISTED = PROJECTS.filter((p) => p.kind !== 'tool')
const GOTO: Record<string, string> = { overview: 'overview', top: 'overview', work: 'work', projects: 'work', experience: 'log', log: 'log', contact: 'contact' }
const CMDS = ['scan', 'home', 'help', 'ls', 'cat', 'open', 'whoami', 'experience', 'contact', 'cv', 'goto', 'clear', 'exit']
const linkFor = (slug: string) => { const p = bySlug(slug)!; return p.caseSlug ? `/projects/${p.caseSlug}/` : p.links[0]?.url }
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>
)

/** Field console: drawer first, full screen on demand. Loaded on first use by ConsoleLauncher. */
export default function FieldConsole({ first }: { first: Intent }) {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [full, setFull] = useState(false)
  const [items, setItems] = useState<Item[]>([])
  const id = useRef(0)
  const booted = useRef(false)
  const hist = useRef<string[]>([])
  const hi = useRef(0)
  const field = useRef<HTMLInputElement>(null)
  const out = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<Element | null>(null)
  const reduce = useRef(false)
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>())
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const revealFrame = useRef(0)

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current.clear()
  }, [])
  const later = useCallback((fn: () => void, ms: number) => {
    if (ms <= 0) { fn(); return }
    const timer = setTimeout(() => {
      timers.current.delete(timer)
      fn()
    }, ms)
    timers.current.add(timer)
  }, [])

  /** 'scan' while the newest item is a fresh scanner panel — re-opening the scanner then reuses it. */
  const last = useRef<'scan' | 'other'>('other')
  const print = useCallback((node: ReactNode, cls?: string) => {
    last.current = 'other'
    setItems((xs) => [...xs, { id: ++id.current, node, cls }])
  }, [])
  const lines = useCallback((arr: ReactNode[], cls = 'dim', step = 90) => {
    arr.forEach((l, i) => (reduce.current ? print(l, cls) : later(() => print(l, cls), i * step)))
  }, [print, later])

  useEffect(() => { out.current?.scrollTo({ top: out.current.scrollHeight }) }, [items])
  useEffect(() => {
    document.documentElement.classList.toggle('term-lock', open && full)
    return () => document.documentElement.classList.remove('term-lock')
  }, [open, full])
  const runScan = useCallback((text: string) => {
    const r = scan(text)
    hit(`jd/result/${r.hits.length}-skills-${r.gaps.length}-gaps`) // counts only, never the text
    print(<div className="t-prog"><i style={{ width: 0 }} ref={(el) => { if (el) requestAnimationFrame(() => (el.style.width = '100%')) }} /></div>)
    lines([`parsing ${r.words} words…`, 'matching against the skills on my record…', 'checking location and languages…'], 'dim', 380)
    later(() => { setFull(true); print(<Report result={r} jd={text} onAgain={() => scanUI()} />) }, reduce.current ? 0 : 1350)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [print, lines, later])
  const scanUI = useCallback(() => {
    if (last.current === 'scan') return void (canAutoFocus() && out.current?.querySelector<HTMLTextAreaElement>('.scan-ta:not(:disabled)')?.focus())
    print(<ScanPanel onRun={runScan} />)
    last.current = 'scan'
  }, [print, runScan])

  const home = useCallback(() => print(
    <div className="t-home">
      <button type="button" className="t-key k1" onClick={() => exec('scan')}>
        <span className="kk">01 · for recruiters</span>
        <b>Scan a job description</b>
        <small>Paste a JD. The console checks every requirement against my actual record — with links to the work that proves it, and an honest list of gaps.</small>
      </button>
      <button type="button" className="t-key k2" onClick={() => exec('ls')}>
        <span className="kk">02 · explore</span>
        <b>Browse the archive</b>
        <small>Every project, in plain text. Or type <u>help</u> for all commands.</small>
      </button>
    </div>,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [print])

  const boot = useCallback((intent: Intent) => {
    if (intent === 'report') {
      clearTimers()
      booted.current = true
      const r = decodeResult(location.hash.slice('#report='.length))
      if (r) { hit('jd/shared-open'); setFull(true); print(<Report result={r} shared onAgain={() => scanUI()} />); return }
      print('that report link is broken — run your own scan below.', 'warn')
      return void later(() => scanUI(), 300)
    }
    if (booted.current) { if (intent === 'scan') scanUI(); return }
    lines([
      'OZ-21 FIELD CONSOLE · rev 2026',
      `portfolio loaded · ${FEATURED.length} featured projects · ${MORE_WORK.length} in the catalog`,
      <span key="o"><span className="ok">● {PROFILE.status.label.toLowerCase()}</span> — {PROFILE.status.looking}</span>,
    ], 'dim', 110)
    later(() => {
      booted.current = true
      if (intent === 'scan') scanUI()
      else home()
    }, reduce.current ? 0 : 380)
  }, [lines, scanUI, home, later, clearTimers])

  const show = useCallback((intent: Intent) => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    } else if (!stateRef.current.open) {
      lastFocus.current = document.activeElement
    }
    setOpen(true)
    cancelAnimationFrame(revealFrame.current)
    revealFrame.current = requestAnimationFrame(() => {
      revealFrame.current = requestAnimationFrame(() => setShown(true))
    })
    boot(intent)
    // the scanner focuses its own textarea
    if (intent !== 'scan' && canAutoFocus()) later(() => field.current?.focus({ preventScroll: true }), 60)
  }, [boot, later])

  const close = useCallback(() => {
    if (closeTimer.current !== null) return
    clearTimers()
    cancelAnimationFrame(revealFrame.current)
    setShown(false)
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null
      setOpen(false)
      setFull(false)
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus({ preventScroll: true })
    }, reduce.current ? 0 : 400)
  }, [clearTimers])

  const run: Record<string, (arg: string) => void> = {
    scan: () => scanUI(),
    home: () => home(),
    help: () => print(
      <span className="grid">
        {[
          ['scan', 'check a job description against my record'], ['ls', 'list projects'], ['cat <project>', 'details, e.g. cat marswalk'],
          ['open <project>', 'open its case study or live site'], ['whoami', 'who is this'], ['experience', 'service log'], ['contact', 'how to reach me'],
          ['cv', 'download the CV (PDF)'], ['goto <section>', 'scroll the page: work, experience, contact'], ['clear', 'clear the screen'], ['exit', 'close the console'],
        ].flatMap(([c, d]) => [<span key={c} className="hi">{c}</span>, <span key={c + 'd'} className="dim">{d}</span>])}
      </span>,
    ),
    ls: () => {
      print(
        <span className="grid">
          {LISTED.flatMap((p) => [
            <span key={p.slug}>{p.slug}</span>,
            <span key={p.slug + 'd'}>
              <span className={p.status === 'LIVE' ? 'hi' : p.status === 'DEMO' || p.status === 'NDA' ? 'amber' : 'dim'}>[{p.status}]</span> {p.title} <span className="dim">· {p.year}</span>
            </span>,
          ])}
        </span>,
      )
      print(<>try: <b>cat fitloyalty</b> or <b>open tripweave</b></>, 'dim')
    },
    cat: (a) => {
      const p = bySlug(a)
      if (!p || p.kind === 'tool') return print(<>cat: {a || '?'}: no such project — try <b>ls</b></>, 'warn')
      print(<><span className="hi">{p.title.toUpperCase()}</span>  [{p.status}] · {p.year} · {p.role}</>)
      print(`  ${p.outcome}`)
      print(<>  {[...(p.caseSlug ? [['case', `/projects/${p.caseSlug}/`]] : []), ...p.links.map((l) => [l.label.toLowerCase(), l.url])].map(([k, u]) => (
        <span key={u}>{k}: <A href={u}>{u.replace(/^https?:\/\//, '')}</A>{'   '}</span>
      ))}</>, 'dim')
    },
    open: (a) => {
      const p = bySlug(a)
      const u = p && linkFor(p.slug)
      if (!u) return print(<>open: {a || '?'}: no such project — try <b>ls</b></>, 'warn')
      print(<>opening {p!.title} → <A href={u}>{u}</A></>, 'dim')
      later(() => (/^https?:/.test(u) ? window.open(u, '_blank', 'noopener') : (location.href = u)), 350)
    },
    whoami: () => lines([`${PROFILE.name} — ${PROFILE.role.toLowerCase()}, Vienna.`, PROFILE.pitch], ''),
    experience: () => print(
      <span className="grid">
        {EXPERIENCE.flatMap((j) => [<span key={j.start} className="dim">{span(j.start, j.end)}</span>, <span key={j.start + 'c'}>{j.company.replace(/ — .*/, '')}{j.location ? ` · ${j.location}` : ''}</span>])}
      </span>,
    ),
    contact: () => print(
      <span className="grid">
        <span className="dim">email</span><span><A href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</A></span>
        <span className="dim">linkedin</span><span><A href={CONTACTS.linkedin.url}>{CONTACTS.linkedin.handle}</A></span>
        <span className="dim">github</span><span><A href={CONTACTS.github.url}>{CONTACTS.github.handle}</A></span>
        <span className="dim">telegram</span><span><A href={CONTACTS.telegram.url}>{CONTACTS.telegram.handle}</A></span>
      </span>,
    ),
    cv: () => {
      print(<>downloading CV → <A href={PROFILE.cv}>{PROFILE.cv.slice(1)}</A></>, 'dim')
      const a = document.createElement('a'); a.href = PROFILE.cv; a.download = ''; document.body.appendChild(a); a.click(); a.remove()
    },
    goto: (a) => {
      if (!GOTO[a]) return print('goto: try work, experience or contact', 'warn')
      const el = document.getElementById(GOTO[a])
      if (!el) { print(`→ /#${GOTO[a]}`, 'dim'); later(() => (location.href = `/#${GOTO[a]}`), 300); return }
      setFull(false); el.scrollIntoView({ behavior: reduce.current ? 'auto' : 'smooth' }); print(`→ ${a}`, 'dim')
    },
    clear: () => { clearTimers(); last.current = 'other'; setItems([]) },
    exit: () => close(),
    legacy: () => { print('loading the 2024–26 terminal…', 'dim'); later(() => (location.href = '/terminal/'), 400) },
    sudo: (a) => {
      if (!/^hire( oleksandr)?$/.test(a)) return print(<>sudo: try <b>sudo hire oleksandr</b></>, 'dim')
      lines(['[sudo] password for guest: ********', <span key="g"><span className="hi">permission granted.</span> opening a mail draft…</span>])
      later(() => (location.href = `mailto:${CONTACTS.email}?subject=${encodeURIComponent("Let's talk")}`), 900)
    },
    coffee: () => print('Vienna, so: a Melange. ☕', 'dim'),
    rm: () => print('nice try.', 'warn'),
  }

  function exec(raw: string) {
    hist.current.push(raw); hi.current = hist.current.length
    print(raw, 'cmd')
    const [c, ...rest] = raw.toLowerCase().trim().split(/\s+/)
    ;(run[c] ?? (() => print(<>{c}: command not found — type <b>help</b></>, 'warn')))(rest.join(' '))
  }

  // first open + later triggers from the page
  useEffect(() => {
    reduce.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const firstFrame = requestAnimationFrame(() => show(first))
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-term]')
      if (!t) return
      e.preventDefault()
      if (t.dataset.term !== 'scan') return toggle()
      if (stateRef.current.open && closeTimer.current === null) scanUI()
      else show('scan')
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stateRef.current.open) { e.preventDefault(); stateRef.current.full ? setFull(false) : close(); return }
      const tag = (e.target as HTMLElement).tagName
      if ((e.key === '`' || e.key === '~') && tag !== 'TEXTAREA' && (tag !== 'INPUT' || e.target === field.current)) { e.preventDefault(); toggle() }
    }
    const onHashChange = () => {
      if (location.hash.startsWith('#report=')) show('report')
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(revealFrame.current)
      if (closeTimer.current !== null) clearTimeout(closeTimer.current)
      clearTimers()
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHashChange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // stable view of state for the global listeners
  // drawer: drag the bar down to dismiss, like any bottom sheet
  const dragY = useRef<number | null>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const stateRef = useRef({ open, full })
  stateRef.current = { open, full }
  const toggle = () => (stateRef.current.open && closeTimer.current === null ? close() : show(undefined))

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const h = hist.current
    if (e.key === 'ArrowUp' && h.length) { e.preventDefault(); hi.current = Math.max(0, hi.current - 1); e.currentTarget.value = h[hi.current] }
    else if (e.key === 'ArrowDown' && h.length) { e.preventDefault(); hi.current = Math.min(h.length, hi.current + 1); e.currentTarget.value = h[hi.current] ?? '' }
    else if (e.key === 'Tab') {
      e.preventDefault()
      const v = e.currentTarget.value.toLowerCase(), m = v.match(/^(cat|open|goto) (\S*)$/)
      const pool = m ? (m[1] === 'goto' ? Object.keys(GOTO) : LISTED.map((p) => p.slug)) : CMDS
      const stem = m ? m[2] : v, hits = pool.filter((k) => k.startsWith(stem))
      if (hits.length === 1) e.currentTarget.value = m ? `${m[1]} ${hits[0]}` : `${hits[0]} `
      else if (hits.length > 1) print(hits.join('   '), 'dim')
    }
  }

  if (!open) return null
  return (
    <div className={`term open${shown ? ' shown' : ''}${full ? ' full' : ''}`} role="dialog" aria-modal={full} aria-label="Field console">
      <div className="term-in" ref={sheet}>
        <div
          className="term-bar"
          onTouchStart={(e) => { dragY.current = full ? null : e.touches[0].clientY }}
          onTouchMove={(e) => {
            if (dragY.current === null || !sheet.current) return
            sheet.current.style.transition = 'none'
            sheet.current.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - dragY.current)}px)`
          }}
          onTouchEnd={(e) => {
            if (dragY.current === null || !sheet.current) return
            const dy = e.changedTouches[0].clientY - dragY.current
            dragY.current = null
            sheet.current.style.transition = sheet.current.style.transform = ''
            if (dy > 80) close()
          }}
        >
          <span className="term-plate"><i />OZ-21<span className="tp-long"> · field console</span></span>
          <span className="term-hint">type help · tab completes · esc leaves</span>
          <button type="button" className="term-x term-fs" aria-pressed={full} onClick={() => { setFull((f) => !f); if (canAutoFocus()) field.current?.focus() }}>
            {full ? '⤡ Drawer' : '⤢ Full screen'}
          </button>
          <button type="button" className="term-x" onClick={close}>Close ✕</button>
        </div>
        <div className="term-screen">
          <div className="term-out" ref={out} aria-live="polite">
            {items.map((it) => (
              <div key={it.id} className={it.cls}>{it.node}</div>
            ))}
          </div>
          <form className="term-form" autoComplete="off" onSubmit={(e) => { e.preventDefault(); const v = field.current!.value.trim(); field.current!.value = ''; if (v) exec(v) }}>
            <label className="term-ps" htmlFor="term-field">guest@oz-21 ▸</label>
            <input id="term-field" ref={field} className="term-field" spellCheck={false} autoCapitalize="off" placeholder="scan · ls · help" onKeyDown={onKeyDown} />
          </form>
        </div>
      </div>
    </div>
  )
}
