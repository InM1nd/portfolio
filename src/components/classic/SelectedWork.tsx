import { FEATURED, type Project } from '@/content/projects'
import Art from './Art'
import { actionsFor, ext, statusTab } from './links'

const Blinds = () => (
  <span className="blinds" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
)

function Entry({ p, index }: { p: Project; index: number }) {
  const c = p.classic!
  const [tabClass, tabLabel] = statusTab(p.status)
  const image = c.image ?? p.image
  const dot = p.status === 'LIVE' ? 'live' : p.status === 'NDA' ? 'nda' : 'demo'
  return (
    <article className="entry">
      <div>
        <span className="no mono muted">
          <i />
          1.{index + 1} · {c.kicker}
        </span>
        <h3 className="wide">{p.title}</h3>
        <p>{c.summary}</p>
        {c.note && (
          <div className="note">
            <span className="mono">{c.note[0]}</span>
            {c.note[1]}
          </div>
        )}
      </div>
      <figure className="fig">
        <span className={`tab ${tabClass}`}>{tabLabel}</span>
        <div className="frame">
          <div className={image ? 'shot shot-reveal' : 'shot'} style={p.caseSlug && image ? { viewTransitionName: `shot-${p.caseSlug}` } : undefined}>
            {image ? (
              <img src={image} alt={`${p.title} — ${p.tagline}`} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" width={1600} height={1000} />
            ) : (
              <Art name={p.title} label="no public screen" tone={index} />
            )}
            {image && <Blinds />}
          </div>
          <figcaption className="mono muted">
            <span>Fig. 1.{index + 1}</span>
            <span>{c.caption}</span>
          </figcaption>
        </div>
      </figure>
      <div className="ctrl">
        <div className="ctrl-hd mono">
          <span className={`dot ${dot}`} aria-hidden="true" />
          <span>{c.statusLine}</span>
          <span className="muted">{c.spec}</span>
        </div>
        <dl className="tiles">
          {c.tiles.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="acts">
          {actionsFor(p).map((a) => (
            <a key={a.href} className={`act${a.primary ? ' primary' : ''}`} href={a.href} {...ext(a.external)}>
              <span>{a.label}</span>
              <span aria-hidden="true">{a.external ? '↗' : '→'}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function SelectedWork({ children }: { children?: React.ReactNode }) {
  return (
    <section className="sec" id="work">
      <span className="kicker">01 — Selected work</span>
      <h2 className="wide sec-title ink2">Four units in service</h2>
      {FEATURED.map((p, i) => (
        <Entry key={p.slug} p={p} index={i} />
      ))}
      {children}
    </section>
  )
}
