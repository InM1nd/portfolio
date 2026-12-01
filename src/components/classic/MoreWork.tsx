'use client'

import { useState } from 'react'
import { ARCHIVE, CATALOG, MORE_WORK, type Project } from '@/content/projects'
import Art from './Art'
import { actionsFor, ext, statusTab } from './links'
import { keepInPlace } from './scroll'

type Filter = 'all' | 'web' | 'mobile'

function ProjectCardBody({ project }: { project: Project }) {
  const actions = actionsFor(project, true)
  const primary = actions[0]
  return (
    <>
      <div className="wbody">
        <span className="mono muted wmeta">{project.card?.meta}</span>
        <b className="wide">
          {primary ? (
            <a className="card-link" href={primary.href} {...ext(primary.external)}>
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </b>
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
          const acts = actionsFor(app, true)
          const primary = acts[0]
          const thumbSrc = app.thumb ?? app.image
          const thumb = thumbSrc ? (
            <img src={thumbSrc} alt={`${app.title} screenshot`} loading="lazy" decoding="async" width={256} height={256} />
          ) : (
            <Art name={app.title} label="" tone={i + 1} />
          )
          return (
            <article key={app.slug} className="mapp" style={{ viewTransitionName: `card-${app.slug}` }}>
              {primary ? (
                <a className="mapp-thumb" href={primary.href} tabIndex={-1} {...ext(primary.external)}>
                  {thumb}
                </a>
              ) : (
                <span className="mapp-thumb">{thumb}</span>
              )}
              <span className="mapp-body">
                <span className="mapp-top">
                  <b className="wide">
                    {primary ? (
                      <a className="card-link" href={primary.href} {...ext(primary.external)}>
                        {app.title}
                      </a>
                    ) : (
                      app.title
                    )}
                  </b>
                  <span className={`stag ${tabClass} mono`}>{tabLabel}</span>
                </span>
                <span className="mtag">{app.tagline}</span>
                {app.card?.blurb && <span className="mapp-desc">{app.card.blurb}</span>}
                <span className="mapp-acts">
                  {acts.map((l) => (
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
export default function MoreWork({ shotNames }: { shotNames: Record<string, string> }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [touched, setTouched] = useState(false)
  /**
   * Desktop: cards glide to their new places (View Transition, page itself held still).
   * Phones: no glide — a hidden grid is ~2000px of travel — the revealed cards fade in instead.
   * Either way the filter bar stays exactly where it was tapped.
   */
  const pick = (f: Filter, bar: HTMLElement) => {
    const apply = () => keepInPlace(bar, () => { setFilter(f); setTouched(true) })
    type VT = { ready: Promise<void>; finished: Promise<void> }
    const d = document as Document & { startViewTransition?: (cb: () => void) => VT }
    if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce), (max-width:900px)').matches) return apply()
    const root = document.documentElement
    root.classList.add('vt-local')
    const t = d.startViewTransition(apply)
    // a transition skipped by the browser (hidden tab, navigation) rejects — harmless, the state already changed
    t.ready.catch(() => {})
    t.finished.catch(() => {}).finally(() => root.classList.remove('vt-local'))
  }
  const count = (f: Filter) => MORE_WORK.filter((p) => f === 'all' || p.kind === f).length
  const webWork = MORE_WORK.filter((p) => p.kind === 'web')
  const mobileGroups = CATALOG.filter((p): p is Extract<(typeof CATALOG)[number], { apps: Project[] }> => 'apps' in p)

  return (
    <div className={`more${touched ? ' filtered' : ''}`}>
      <div className="more-hd">
        <h3 className="wide">More work</h3>
        <div className="filters mono" role="group" aria-label="Filter projects">
          {(['all', 'web', 'mobile'] as const).map((f) => (
            <button key={f} type="button" data-track={`filter-${f}`} className={filter === f ? "on" : undefined} aria-pressed={filter === f} onClick={(e) => pick(f, e.currentTarget.parentElement!)}>
              {f === 'all' ? 'All' : f === 'web' ? 'Web' : 'Mobile'} <span>{count(f)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wgrid" hidden={filter === 'mobile'}>
        {webWork.map((p, i) => {
          const tab = statusTab(p.status)
          const primary = actionsFor(p, true)[0]
          const vt = shotNames[p.slug]
          const thumbInner = (
            <>
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                />
              ) : (
                <Art name={p.title} label="no public screen" tone={i} />
              )}
              <span className={`stag ${tab[0]} mono`}>{tab[1]}</span>
            </>
          )
          return (
            <article key={p.slug} className="wcard" data-kind={p.kind} style={{ viewTransitionName: `card-${p.slug}` }}>
              {primary ? (
                <a className="wthumb" href={primary.href} tabIndex={-1} style={vt ? { viewTransitionName: vt } : undefined} {...ext(primary.external)}>
                  {thumbInner}
                </a>
              ) : (
                <span className="wthumb" style={vt ? { viewTransitionName: vt } : undefined}>
                  {thumbInner}
                </span>
              )}
              <ProjectCardBody project={p} />
            </article>
          )
        })}
      </div>
      {mobileGroups.map((g) => (
        <div key={g.slug} className="mgroup" hidden={filter === 'web'} style={{ viewTransitionName: `group-${g.slug}` }}>
          <MobileApps title={g.title} apps={g.apps} />
        </div>
      ))}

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
