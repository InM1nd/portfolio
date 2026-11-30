import { EDUCATION, LANGUAGES } from '@/content/experience'
import { EVENTS, type Event } from '@/content/events'
import { DEV_TOOLS } from '@/content/projects'
import { actionsFor, ext } from './links'
import Timeline from './Timeline'

const day = (d: string) => ({ d: String(+d.slice(8, 10)), m: new Date(d + 'T12:00:00Z').toLocaleString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) })

/** Organiser marks, redrawn as simple shapes in the site palette — not the original artwork. */
function EventLogo({ logo }: { logo: NonNullable<Event['logo']> }) {
  if (logo === 'codex')
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <g fill="none" strokeLinecap="round" strokeWidth="7">
          <path d="M10 36 L20 11" stroke="var(--red)" />
          <path d="M28 11 L39 31" stroke="var(--orange)" />
          <path d="M15 42 L37 40" stroke="var(--teal)" />
        </g>
        <circle cx="24" cy="27" r="3.6" fill="var(--ink)" />
      </svg>
    )
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="aib-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--teal)" />
          <stop offset="1" stopColor="var(--red)" />
        </linearGradient>
      </defs>
      <path d="M24 4 L45 42 H3 Z" fill="var(--ink)" />
      <path d="M24 13 L37.5 37 H10.5 Z" fill="url(#aib-g)" />
      <path d="M24 24 L30 34.5 H18 Z" fill="var(--paper)" />
    </svg>
  )
}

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
        <div className="stickers">
          {EVENTS.map((e) => {
            const { d, m } = day(e.date)
            const Tag = e.url ? 'a' : 'article'
            return (
              <Tag key={e.date + e.name} className="stk" {...(e.url ? { href: e.url, target: '_blank', rel: 'noopener' } : {})}>
                {e.logo && (
                  <span className="stk-logo">
                    <EventLogo logo={e.logo} />
                  </span>
                )}
                <span className="stk-kind mono">{e.kind}</span>
                <span className="stk-date">
                  <b className="wide">{d}</b>
                  <span className="mono">{m}</span>
                </span>
                <b className="stk-name wide">{e.name}</b>
                <span className="stk-org mono">
                  {e.organizer}
                  {e.note && <span>{e.note}</span>}
                </span>
                <span className="stk-role mono">
                  {e.role}
                  {e.url ? ' ↗' : ''}
                </span>
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
