'use client'

import { useState } from 'react'
import { flushSync } from 'react-dom'
import { ARCHIVE, MORE_WORK } from '@/content/projects'
import Art from './Art'
import { actionsFor, ext, statusTab } from './links'

type Filter = 'all' | 'web' | 'mobile'

/** Cards render on the server too (client components prerender); the filter only toggles `hidden`. */
export default function MoreWork() {
  const [filter, setFilter] = useState<Filter>('all')
  /** cards glide to their new places where View Transitions exist; instant elsewhere */
  const pick = (f: Filter) => {
    type VT = { ready: Promise<void>; finished: Promise<void> }
    const d = document as Document & { startViewTransition?: (cb: () => void) => VT }
    if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setFilter(f)
    const t = d.startViewTransition(() => flushSync(() => setFilter(f)))
    // a transition skipped by the browser (hidden tab, navigation) rejects — harmless, the state already changed
    t.ready.catch(() => {}); t.finished.catch(() => {})
  }
  const count = (f: Filter) => MORE_WORK.filter((p) => f === 'all' || p.kind === f).length

  return (
    <div className="more">
      <div className="more-hd">
        <h3 className="wide">More work</h3>
        <div className="filters mono" role="group" aria-label="Filter projects">
          {(['all', 'web', 'mobile'] as const).map((f) => (
            <button key={f} type="button" data-track={`filter-${f}`} className={filter === f ? "on" : undefined} aria-pressed={filter === f} onClick={() => pick(f)}>
              {f === 'all' ? 'All' : f === 'web' ? 'Web' : 'Mobile'} <span>{count(f)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wgrid">
        {MORE_WORK.map((p, i) => {
          const [tabClass, tabLabel] = statusTab(p.status)
          const acts = actionsFor(p, true)
          return (
            <article key={p.slug} className="wcard" data-kind={p.kind} hidden={filter !== 'all' && p.kind !== filter} style={{ viewTransitionName: `card-${p.slug}` }}>
              <span className="wthumb">
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" decoding="async" width={1600} height={1000} />
                ) : (
                  <Art name={p.title} label={p.kind === 'mobile' ? 'Expo · Android' : 'no public screen'} tone={i} />
                )}
                <span className={`stag ${tabClass} mono`}>{tabLabel}</span>
              </span>
              <span className="wbody">
                <span className="mono muted wmeta">{p.card?.meta}</span>
                <b className="wide">{p.title}</b>
                <span className="mtag">{p.tagline}</span>
                <span className="mdesc">{p.card?.blurb}</span>
              </span>
              <span className="macts">
                {acts.length ? (
                  acts.map((a) => (
                    <a key={a.href} className="chip" href={a.href} {...ext(a.external)}>
                      {a.label}
                    </a>
                  ))
                ) : (
                  <span className="mono muted">Private build</span>
                )}
              </span>
            </article>
          )
        })}
      </div>

      <details className="arch">
        <summary>
          <span className="wide">Earlier work</span>
          <span className="mono muted">2021–24 · {ARCHIVE.length} projects</span>
          <span className="plus" aria-hidden="true" />
        </summary>
        <ul className="alist">
          {ARCHIVE.map((a) => (
            <li key={a.id}>
              <span className="mono muted">{a.year.replace(/JAN 2024 — DEC 2024/, '2024').replace(/OCT 2022 — APR 2023/, '2022–23')}</span>
              <b>{a.name.charAt(0) + a.name.slice(1).toLowerCase()}</b>
              <span className="muted">{a.tagline}</span>
              {a.url ? (
                <a className="chip" href={a.url} target="_blank" rel="noopener">
                  Open ↗
                </a>
              ) : (
                <span />
              )}
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
