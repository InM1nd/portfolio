import { bySlug } from '@/content/projects'
import { PROFILE } from '@/content/profile'
import { caseNav, type CaseImage, type CaseStudy as Study } from '@/lib/case-studies'
import { actionsFor, ext, statusTab } from './links'
import ShareButton from './ShareButton'

const Blinds = () => (
  <span className="blinds" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
)

function Figure({ image, n, tab, vt }: { image: CaseImage; n: number; tab?: [string, string]; vt?: string }) {
  return (
    <figure className={`fig cs-fig${image.narrow ? ' narrow' : ''}`}>
      {tab && <span className={`tab ${tab[0]}`}>{tab[1]}</span>}
      <div className="frame">
        <div className={n > 1 ? 'shot shot-reveal' : 'shot'} style={vt ? { viewTransitionName: vt } : undefined}>
          <img src={image.src} alt={image.caption} width={image.width} height={image.height} loading={n === 1 ? 'eager' : 'lazy'} decoding="async" />
          {n > 1 && <Blinds />}
        </div>
        <figcaption className="mono muted">
          <span>Fig. {n}</span>
          <span>{image.caption}</span>
        </figcaption>
      </div>
    </figure>
  )
}

export default function CaseStudy({ study }: { study: Study }) {
  const project = bySlug(study.slug)
  const nav = caseNav(study.slug)
  const tab = project ? statusTab(project.status) : undefined
  const actions = project ? actionsFor(project).filter((a) => !a.href.startsWith('/projects/')) : []
  const [hero, ...gallery] = study.images
  const name = project?.title ?? study.name
  const facts: [string, string][] = [
    ...(study.role ? [['Role', study.role] as [string, string]] : []),
    ...(study.status ? [['Status', study.status] as [string, string]] : []),
    ...(study.access ? [['Access', study.access] as [string, string]] : []),
  ]

  return (
    <>
      <div className="runhead mono muted">
        <span>
          Case file · {String(nav.index + 1).padStart(2, '0')} / {String(nav.total).padStart(2, '0')} · {name}
        </span>
        <a className="rh-sec" href="/#work">
          ← All work
        </a>
      </div>

      <section className="sec cs-head">
        <div className="cs-grid">
          <div>
            <span className="kicker">{study.kicker}</span>
            <h1 className="wide ink2">{study.classicTitle}</h1>
            <p className="lede">{study.lead}</p>
          </div>
          <aside className="ctrl cs-ctrl">
            <div className="ctrl-hd mono">
              <span className={`dot ${project?.status === 'LIVE' ? 'live' : project?.status === 'NDA' ? 'nda' : 'demo'}`} aria-hidden="true" />
              <span>{name}</span>
              <span className="muted">{tab?.[1]}</span>
            </div>
            {facts.length > 0 && (
              <dl className="cs-facts">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="cs-stack">
              <span className="mono muted">Stack</span>
              <span className="cs-chips">
                {study.stack.map((s) => (
                  <span key={s} className="mono">
                    {s}
                  </span>
                ))}
              </span>
            </div>
            <div className="acts">
              {actions.map((a, i) => (
                <a key={a.href} className={`act${i === 0 ? ' primary' : ''}`} href={a.href} {...ext(a.external)}>
                  <span>{a.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <a className="act" href={PROFILE.caseStudiesPdf} download>
                <span>All case studies · PDF</span>
                <span aria-hidden="true">↓</span>
              </a>
              <ShareButton title={`${name}: ${study.classicTitle} — Oleksandr Zabolotnyi`} />
            </div>
          </aside>
        </div>
        {hero && <Figure image={hero} n={1} tab={tab} vt={`shot-${study.slug}`} />}
      </section>

      <section className="sec cs-decisions">
        <h2 className="kicker">Key decisions</h2>
        <ol className="cs-list">
          {study.decisions.map((d, i) => (
            <li key={d.emphasis} className="rv">
              <span className="wide cs-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <p>
                <b>{d.emphasis}</b>
                {d.text.slice(d.emphasis.length)}
              </p>
            </li>
          ))}
        </ol>
        {study.note && (
          <div className="note">
            <span className="mono">Note</span>
            {study.note}
          </div>
        )}
      </section>

      {gallery.length > 0 && (
        <section className="sec cs-gallery">
          <h2 className="kicker">Screenshots</h2>
          <div className="cs-shots">
            {gallery.map((img, i) => (
              <Figure key={img.src} image={img} n={i + 2} />
            ))}
          </div>
        </section>
      )}

      <nav className="sec cs-next" aria-label="More case studies">
        <a href={`/projects/${nav.prev.slug}/`} className="cs-nav">
          <span className="mono muted">← Previous case</span>
          <b className="wide">{bySlug(nav.prev.slug)?.title ?? nav.prev.name}</b>
          <span className="muted">{nav.prev.classicTitle}</span>
        </a>
        <a href={`/projects/${nav.next.slug}/`} className="cs-nav next">
          <span className="mono muted">Next case →</span>
          <b className="wide">{bySlug(nav.next.slug)?.title ?? nav.next.name}</b>
          <span className="muted">{nav.next.classicTitle}</span>
        </a>
      </nav>
    </>
  )
}
