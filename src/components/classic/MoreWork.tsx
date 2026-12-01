'use client'

import { useState } from 'react'
import { flushSync } from 'react-dom'
import { ARCHIVE, CATALOG, type Project } from '@/content/projects'
import Art from './Art'
import { actionsFor, ext, statusTab } from './links'

type Filter = 'all' | 'web' | 'mobile'

function ProjectCardBody({ project }: { project: Project }) {
  const actions = actionsFor(project, true)
  return (
    <>
      <div className="wbody">
        <span className="mono muted wmeta">{project.card?.meta}</span>
        <b className="wide">{project.title}</b>
        <span className="mtag">{project.tagline}</span>
        <span className="mdesc">{project.card?.blurb}</span>
        {project.highlights.length > 0 && (
          <details className="how">
            <summary className="mono">How it works</summary>
            <ul>
              {project.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </details>
        )}
      </div>
      <div className="macts">
        {actions.length ? (
          actions.map((action) => (
            <a key={action.href} className="chip" href={action.href} {...ext(action.external)}>
              {action.label}
            </a>
          ))
        ) : (
          <span className="mono muted">Private build</span>
        )}
      </div>
    </>
  )
}

/** Mobile apps as one compact strip under the grid, so they don't stretch the web cards. */
function MobileApps({ title, apps }: { title: string; apps: Project[] }) {
  return (
    <div className="mapps">
      <div className="mapps-hd">
        <b className="wide">{title}</b>
        <span className="mono muted">{apps.length} apps</span>
      </div>
      <div className="mapps-row">
        {apps.map((app, i) => {
          const [tabClass, tabLabel] = statusTab(app.status)
          return (
            <article key={app.slug} className="mapp" style={{ viewTransitionName: `card-${app.slug}` }}>
              <span className="mapp-thumb">
                {app.image ? <img src={app.image} alt={`${app.title} screenshot`} loading="lazy" decoding="async" width={320} height={320} /> : <Art name={app.title} label="" tone={i + 1} />}
              </span>
              <span className="mapp-body">
                <span className="mapp-top">
                  <b className="wide">{app.title}</b>
                  <span className={`stag ${tabClass} mono`}>{tabLabel}</span>
                </span>
                <span className="mtag">{app.tagline}</span>
                {app.card?.blurb && <span className="mapp-desc">{app.card.blurb}</span>}
                <span className="mapp-acts">
                  {actionsFor(app, true).map((l) => (
                    <a key={l.href} className="chip" href={l.href} aria-label={`${app.title} · ${l.label}`} {...ext(l.external)}>
                      {l.label}
                    </a>
                  ))}
                </span>
              </span>
            </article>
          )
        })}
      </div>
    </div>
  )
}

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
  const count = (f: Filter) => CATALOG.filter((p) => f === 'all' || p.kind === f).length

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
        {CATALOG.filter((p) => !('apps' in p)).map((p, i) => {
          const tab = 'apps' in p ? null : statusTab(p.status)
          return (
            <article key={p.slug} className="wcard" data-kind={p.kind} hidden={filter !== 'all' && p.kind !== filter} style={{ viewTransitionName: `card-${p.slug}` }}>
              <span className="wthumb">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={'apps' in p ? 'Buzzle gameplay' : `${p.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                  />
                ) : (
                  <Art name={p.title} label={p.kind === 'mobile' ? 'Expo · Android' : 'no public screen'} tone={i} />
                )}
                {tab && <span className={`stag ${tab[0]} mono`}>{tab[1]}</span>}
              </span>
              {'apps' in p ? <MobileApps title={p.title} apps={p.apps} /> : <ProjectCardBody project={p} />}
            </article>
          )
        })}
      </div>
      {CATALOG.filter((p) => 'apps' in p).map((g) =>
        'apps' in g ? (
          <div key={g.slug} hidden={filter === 'web'}>
            <MobileApps title={g.title} apps={g.apps} />
          </div>
        ) : null,
      )}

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
