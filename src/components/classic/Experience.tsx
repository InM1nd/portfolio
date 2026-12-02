import { EDUCATION, LANGUAGES } from '@/content/experience'
import { EVENTS } from '@/content/events'
import { REFERENCES } from '@/content/profile'
import { DEV_TOOLS } from '@/content/projects'
import { actionsFor, ext } from './links'
import Timeline from './Timeline'

const day = (d: string) => ({ d: String(+d.slice(8, 10)), m: new Date(d + 'T12:00:00Z').toLocaleString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) })

export default function Experience({ now }: { now: string }) {
  return (
    <section className="sec" id="log">
      <span className="kicker">02 — Experience · 2021 → now</span>
      <h2 className="wide sec-title ink2">Experience</h2>
      <Timeline now={now} />

      {REFERENCES.map((r) => (
        <figure key={r.from} className="ref">
          <blockquote>
            <p>“{r.quote}”</p>
          </blockquote>
          <figcaption>
            <span>
              <b>{r.from}</b>
              <span className="mono muted">{r.role}</span>
            </span>
            <span className="ref-docs">
              {r.docs.map((d) => (
                <a key={d.href} className="chip" href={d.href} target="_blank" rel="noopener" data-track={`ref-${d.lang.toLowerCase()}`}>
                  {d.label} · {d.lang} ↗
                </a>
              ))}
            </span>
          </figcaption>
        </figure>
      ))}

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
        <div className="edu">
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
            const date = e.date ? day(e.date) : undefined
            const Tag = e.url ? 'a' : 'article'
            return (
              <Tag key={`${e.date ?? ''}:${e.name}`} className="stk" {...(e.url ? { href: e.url, target: '_blank', rel: 'noopener' } : {})}>
                {e.logo && (
                  <span className="stk-logo">
                    <img src={e.logo} alt="" width={140} height={140} loading="lazy" />
                  </span>
                )}
                <span className="stk-kind mono">{e.kind}</span>
                {date && (
                  <span className="stk-date">
                    <b className="wide">{date.d}</b>
                    <span className="mono">{date.m}</span>
                  </span>
                )}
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
