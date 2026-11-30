import { EDUCATION, LANGUAGES } from '@/content/experience'
import { EVENTS } from '@/content/events'
import { DEV_TOOLS } from '@/content/projects'
import { actionsFor, ext } from './links'
import Timeline from './Timeline'

const day = (d: string) => ({ d: String(+d.slice(8, 10)), m: new Date(d + 'T12:00:00Z').toLocaleString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) })

export default function Experience({ now }: { now: string }) {
  return (
    <section className="sec" id="log">
      <span className="kicker">02 — Experience</span>
      <h2 className="wide sec-title ink2">Service log · 2021 → now</h2>
      <Timeline now={now} />

      <div className="three">
        <div>
          <p className="mono muted sub">Developer tools</p>
          <ul className="list tools">
            {DEV_TOOLS.map((p) => (
              <li key={p.slug}>
                <span>
                  <b>
                    {p.title}
                    {p.status === 'FORK' && <span className="mono muted"> · fork</span>}
                  </b>
                  <span className="muted">{p.tagline}</span>
                </span>
                <span className="tlinks">
                  {actionsFor(p, true).map((a) => (
                    <a key={a.href} className="chip" href={a.href} {...ext(a.external)}>
                      {a.label}
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono muted sub">Education</p>
          <ul className="list tools">
            {EDUCATION.map(([title, place]) => (
              <li key={title}>
                <span>
                  <b>{title}</b>
                  <span className="muted">{place.split(' · ')[0]}</span>
                </span>
                <span className="mono muted">{place.split(' · ')[1]?.replace(/[A-Za-z]{3} (\d{4})—[A-Za-z]{3} (\d{4})/, '$1–$2')}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono muted sub">Languages</p>
          <div className="langs mono">
            {LANGUAGES.map(([name, level]) => (
              <span key={name}>
                {name} <b>{level}</b>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="events">
        <div className="more-hd">
          <h3 className="wide">Community &amp; events</h3>
          <span className="mono muted">Vienna · in person</span>
        </div>
        <div className="evgrid">
          {EVENTS.map((e) => {
            const { d, m } = day(e.date)
            const Tag = e.url ? 'a' : 'article'
            return (
              <Tag key={e.date + e.name} className="ev" {...(e.url ? { href: e.url, target: '_blank', rel: 'noopener' } : {})}>
                <div className="ev-date">
                  <b>{d}</b>
                  <span className="mono">{m}</span>
                </div>
                <div className="ev-body">
                  <span className="mono muted">
                    {e.kind} · {e.organizer}
                  </span>
                  <b>{e.name}</b>
                  {e.note && <span className="muted">{e.note}{e.url ? ' ↗' : ''}</span>}
                  <span className="ev-tags">
                    <span className="stag live mono">{e.role}</span>
                  </span>
                </div>
                <span className="ev-stripe" aria-hidden="true" />
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
