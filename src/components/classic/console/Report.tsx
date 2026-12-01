'use client'

import { useEffect, useState } from 'react'
import { bySlug, PROJECTS } from '@/content/projects'
import { CONTACTS, PROFILE } from '@/content/profile'
import { hit } from '@/lib/track'
import { encodeResult, type ScanResult } from './scan'
import SendReport from './SendReport'

const CODE: Record<string, string> = { marswalk: 'MW', jobber: 'JB', fitloyalty: 'FL', obrio: 'OB', piplet: 'PL', tripweave: 'TW', appscanner: 'AS', quizzley: 'QZ', buzzle: 'BZ', karten: 'KA' }
const COLORS = ['#D7452E', '#F07C28', '#F2B33D', '#2E6F73', '#1A1A1A']

function projectUrl(slug: string) {
  const p = bySlug(slug)!
  if (p.caseSlug) return `/projects/${p.caseSlug}/`
  return p.links[0]?.url ?? '/#work'
}
const extAttrs = (href: string) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {})

function Gauge({ n, total }: { n: number; total: number }) {
  const ratio = total ? n / total : 0
  const seg = (i: number) => {
    const a0 = Math.PI * (1 - i / 5) - 0.02, a1 = Math.PI * (1 - (i + 1) / 5) + 0.02
    const p = (a: number) => `${(100 + 78 * Math.cos(a)).toFixed(1)} ${(100 - 78 * Math.sin(a)).toFixed(1)}`
    return `M${p(a0)} A78 78 0 0 1 ${p(a1)}`
  }
  return (
    <svg className="g-svg" viewBox="0 0 200 116" aria-hidden="true">
      <g className="g-seg">
        {COLORS.map((c, i) => (
          <path key={i} d={seg(i)} stroke={i === 4 ? '#8FD6C2' : c} />
        ))}
      </g>
      <g className="g-tick">
        {Array.from({ length: 11 }, (_, t) => {
          const a = Math.PI * (1 - t / 10), r = t % 5 ? 57 : 52
          return <line key={t} x1={100 + 62 * Math.cos(a)} y1={100 - 62 * Math.sin(a)} x2={100 + r * Math.cos(a)} y2={100 - r * Math.sin(a)} />
        })}
      </g>
      <g className="g-needle" style={{ ['--deg' as string]: `${-90 + 180 * ratio}deg` }}>
        <line x1="100" y1="100" x2="100" y2="34" />
        <circle cx="100" cy="100" r="7" />
      </g>
    </svg>
  )
}

export default function Report({ result, onAgain, jd, shared = false }: { result: ScanResult; onAgain: () => void; jd?: string; shared?: boolean }) {
  const [live, setLive] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => { const id = requestAnimationFrame(() => setLive(true)); return () => cancelAnimationFrame(id) }, [])
  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = setTimeout(() => setCopyStatus('idle'), 1800)
    return () => clearTimeout(timer)
  }, [copyStatus])
  const { title, hits, gaps, lamps } = result
  const total = hits.length + gaps.length
  const cols = PROJECTS.map((p) => p.slug).filter((s) => CODE[s] && hits.some((h) => h.projects.includes(s)))
  const link = typeof window === 'undefined' ? '' : `${location.origin}/#report=${encodeResult(result)}`
  const copyLink = async () => {
    if (!link) return
    let success = false
    try {
      await navigator.clipboard.writeText(link)
      success = true
    } catch {
      const active = document.activeElement
      const field = Object.assign(document.createElement('textarea'), { value: link, readOnly: true })
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.append(field)
      try {
        field.select()
        success = document.execCommand('copy')
      } catch {
        success = false
      } finally {
        field.remove()
        if (active instanceof HTMLElement) active.focus({ preventScroll: true })
      }
    }
    if (success) hit('jd/copy-link')
    setCopyStatus(success ? 'copied' : 'failed')
  }
  const where = (h: (typeof hits)[number]) => h.projects.map((p) => bySlug(p)?.title).filter(Boolean).slice(0, 3).join(', ')
  const mail = [
    'Hi Oleksandr,',
    '',
    'I ran a role through your JD scanner.',
    '',
    `Role: ${title}`,
    `Match: ${hits.length} of ${total} requirements on record`,
    lamps.length ? `Location / language: ${lamps.map((l) => `${l.label} ${l.tone === 'ok' ? '✓' : l.tone === 'mid' ? '~' : '✕'}`).join(' · ')}` : '',
    '',
    hits.length ? 'On record:' : '',
    ...hits.map((h) => `  • ${h.name}${where(h) ? ` (${where(h)})` : ''}`),
    gaps.length ? `Not on record: ${gaps.join(', ')}` : '',
    '',
    `Full report: ${link}`,
    '',
    '',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n')

  return (
    <div className={`rep${live ? ' live' : ''}`}>
      <div className="rep-hd">
        <span>{shared ? 'Shared match report' : 'Match report'}</span>
        <span>{title}</span>
      </div>
      <div className="rep-top">
        <div className="g">
          <Gauge n={hits.length} total={total} />
          <div className="g-read">
            <b>{hits.length}</b>
            <span>/ {total} requirements on record</span>
          </div>
        </div>
        <div className="lamps">
          {lamps.length ? (
            lamps.map((l) => (
              <div key={l.label} className={`lamp-row l-${l.tone}`}>
                <i />
                <b>{l.label}</b>
                <span>{l.note}</span>
              </div>
            ))
          ) : (
            <p className="rep-note">No location or language requirements found.</p>
          )}
          {gaps.length ? (
            <div className="gaps">
              <div className="gaps-hd">Not on my record</div>
              <p>{gaps.join(' · ')}</p>
              <small>Not in my shipped work — I won’t claim it.</small>
            </div>
          ) : (
            <div className="gaps clean">
              <div className="gaps-hd">No gaps found</div>
              <p>Every requirement I recognised is on my record.</p>
            </div>
          )}
        </div>
      </div>

      {hits.length > 0 && (
        <div className="mx-wrap">
          <div className="mx-title">
            Evidence matrix <span>requirement × project where I used it</span>
          </div>
          <div className="mx" style={{ ['--cols' as string]: cols.length }}>
            <span />
            {cols.map((s) => (
              <a key={s} className="mx-h" href={projectUrl(s)} title={bySlug(s)!.title} {...extAttrs(projectUrl(s))}>
                {CODE[s]}
              </a>
            ))}
            {hits.map((h, r) => [
              <span key={h.name} className="mx-k">{h.name}</span>,
              ...(h.projects.length
                ? cols.map((s, c) => (
                    <span
                      key={h.name + s}
                      className={`mx-c${h.projects.includes(s) ? ' on' : ''}`}
                      style={{ ['--d' as string]: `${r * 30 + c * 12}ms`, ['--bg' as string]: COLORS[c % 5] }}
                    />
                  ))
                : [<span key={h.name + '-cv'} className="mx-note" style={{ gridColumn: `span ${cols.length}` }}>in my CV stack · no public project</span>]),
            ])}
          </div>
          <div className="mx-legend">
            {cols.map((s) => (
              <a key={s} href={projectUrl(s)} {...extAttrs(projectUrl(s))}>
                <b>{CODE[s]}</b> {bySlug(s)!.title}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="rep-act">
        <a className={`t-btn${jd ? '' : ' go'}`} href={`mailto:${CONTACTS.email}?subject=${encodeURIComponent('[JD scan] ' + title)}&body=${encodeURIComponent(mail)}`}>
          Email from my mail app
        </a>
        <button type="button" className={`t-btn${copyStatus === 'copied' ? ' t-btn-copied' : ''}`} onClick={copyLink}>
          <span aria-live="polite">{copyStatus === 'copied' ? 'Report link copied ✓' : copyStatus === 'failed' ? 'Could not copy link' : 'Copy report link'}</span>
        </button>
        <a className="t-btn" href={PROFILE.cv} download>
          Download CV
        </a>
        <button type="button" className="t-btn" onClick={onAgain}>
          {shared ? 'Scan your own JD' : 'Scan another'}
        </button>
      </div>
      {jd && !shared && <SendReport jd={jd} title={title} />}
    </div>
  )
}
