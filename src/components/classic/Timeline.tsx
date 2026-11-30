'use client'

import { useState } from 'react'
import { EXPERIENCE, STUDY } from '@/content/experience'
import { span } from './format'

const FROM = 2021
const YEARS = 6 // 2021 → 2027
const TOTAL = YEARS * 12
const pos = (ym: string) => ((+ym.slice(0, 4) - FROM) * 12 + (+ym.slice(5, 7) - 1)) / TOTAL * 100

type Bar = { id: string; label: string; title: string; sub: string; dates: string; start: string; end?: string; row: number; tone: string; points: string[]; stack?: string }

/** Rows: work lane takes two rows where roles overlap; study is the third. */
const BARS: Bar[] = [
  ...EXPERIENCE.map((j, i) => ({
    id: `w${i}`,
    label: j.short,
    title: j.company.replace(/ — .*/, ''),
    sub: [j.role, j.location].filter(Boolean).join(' · '),
    dates: span(j.start, j.end),
    start: j.start,
    end: j.end,
    row: i % 2,
    tone: ['red', 'orange', 'yellow', 'teal', 'ink'][i % 5],
    points: j.points,
    stack: j.stack,
  })),
  ...STUDY.map((s, i) => ({
    id: `s${i}`,
    label: s.short,
    title: s.place,
    sub: s.title,
    dates: span(s.start, s.end),
    start: s.start,
    end: s.end,
    row: 2,
    tone: 'study',
    points: [] as string[],
  })),
]

export default function Timeline({ now }: { now: string }) {
  const [active, setActive] = useState(BARS[0].id)
  return (
    <div className="tl rv">
      <div className="tl-legend mono muted">
        <span>
          <i className="c-red" />
          Work
        </span>
        <span>
          <i className="c-study" />
          Study
        </span>
        <span>Click a bar for details</span>
      </div>
      <div className="tl-chart">
        <div className="tl-rows mono muted">
          <span>Work</span>
          <span />
          <span>Study</span>
        </div>
        <div className="tl-plot">
          <div className="tl-ticks mono">
            {Array.from({ length: YEARS }, (_, i) => (
              <span key={i} style={{ left: `${(i * 12 * 100) / TOTAL}%` }}>
                {FROM + i}
              </span>
            ))}
          </div>
          <div className="tl-bars">
            {BARS.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`bar c-${b.tone}${active === b.id ? ' on' : ''}`}
                aria-pressed={active === b.id}
                aria-label={`${b.title}, ${b.dates}`}
                onClick={() => setActive(b.id)}
                style={{ left: `${pos(b.start)}%`, width: `${pos(b.end ?? now) - pos(b.start) + 100 / TOTAL}%`, top: `calc(var(--row) * ${b.row})` }}
              >
                <span>{b.label}</span>
              </button>
            ))}
            <span className="tl-now" style={{ left: `${pos(now) + 100 / TOTAL}%` }}>
              <span className="mono">Now</span>
            </span>
          </div>
        </div>
      </div>
      {/* phones: the chart is too small to tap, so the same bars become a list */}
      <div className="tl-mlist" role="group" aria-label="Roles and study">
        {BARS.map((b) => (
          <button
            key={b.id}
            type="button"
            className={active === b.id ? 'on' : undefined}
            aria-pressed={active === b.id}
            onClick={(e) => {
              setActive(b.id)
              // the details sit below the list — bring them into view on a phone
              const d = e.currentTarget.closest('.tl')?.querySelector('.tl-details')
              requestAnimationFrame(() => d?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
            }}
          >
            <i className={`c-${b.tone}`} aria-hidden="true" />
            <span className="mono">{b.dates}</span>
            <b>{b.title}</b>
          </button>
        ))}
      </div>
      <div className="tl-details">
        {BARS.map((b) => (
          <div key={b.id} className={`tl-detail${active === b.id ? ' on' : ''}`}>
            <div className="tl-dh">
              <span className="mono muted">{b.dates}</span>
              <b className="wide">{b.title}</b>
              <span className="jrole">{b.sub}</span>
            </div>
            {b.points.length > 0 && (
              <ul>
                {b.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            {b.stack && <p className="mono muted jstack">{b.stack}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
