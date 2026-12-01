import { bySlug } from '@/content/projects'
import { PROFILE, REFERENCES } from '@/content/profile'
import type { CaseImage, ClassicCaseStudy as Study } from '@/lib/case-studies'
import { classicCaseNav } from '@/lib/classic-case-studies'
import Art from './Art'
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

function CopySection({ title, paragraphs }: { title: string; paragraphs?: string[] }) {
  if (!paragraphs?.length) return null
  return (
    <section className="sec cs-copy">
      <h2 className="kicker">{title}</h2>
      {paragraphs.map((text) => <p key={text}>{text}</p>)}
    </section>
  )
}

export default function CaseStudy({ study }: { study: Study }) {
  const project = bySlug(study.slug)
  const nav = classicCaseNav(study.slug)
  const tab = project ? statusTab(project.status) : undefined
  const actions = project ? actionsFor(project).filter((a) => !a.href.startsWith('/projects/')) : []
  const [hero, ...gallery] = study.images
  const name = project?.title ?? study.name
  const role = study.role ?? project?.role
  const facts: [string, string][] = [
    ...(role ? [['Role', role] as [string, string]] : []),
    ...(study.status ? [['Status', study.status] as [string, string]] : []),
    ...(study.access ? [['Access', study.access] as [string, string]] : []),
  ]

  return (
    <>
      <div className="runhead mono muted">
        <span>
          {project?.featured ? 'Case file' : 'Additional case'} · {String(nav.index + 1).padStart(2, '0')} / {String(nav.total).padStart(2, '0')} · {name}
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
          </aside>
        </div>
        {hero ? (
          <Figure image={hero} n={1} tab={tab} vt={`shot-${study.slug}`} />
        ) : (
          <div className="frame cs-art">
            <Art name={name} label="no public screen" tone={nav.index} />
          </div>
        )}
      </section>

      <CopySection title="Context" paragraphs={study.context} />
      <CopySection title="My role" paragraphs={study.ownership} />

      {study.decisions.length > 0 && (
        <section className="sec cs-decisions">
          <h2 className="kicker">Key decisions</h2>
          <ol className="cs-list">
            {study.decisions.map((d, i) => (
              <li key={d.emphasis}>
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
      )}

      <CopySection title="Outcome" paragraphs={study.outcome} />

      <section className="sec">
        <h2 className="kicker">Stack and links</h2>
        <div className="ctrl cs-resources">
          {study.stack.length > 0 && (
            <ul className="cs-chips" aria-label="Technology stack">
              {study.stack.map((s) => <li key={s} className="mono">{s}</li>)}
            </ul>
          )}
          <div className="acts">
            {actions.map((a, i) => (
              <a key={a.href} className={`act${i === 0 ? ' primary' : ''}`} href={a.href} {...ext(a.external)}>
                <span>{a.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            {REFERENCES.filter((r) => r.project === study.slug).flatMap((r) => r.docs).map((d) => (
              <a key={d.href} className="act" href={d.href} target="_blank" rel="noopener">
                <span>{d.label} · {d.lang}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a className="act" href={PROFILE.caseStudiesPdf} download>
              <span>Case studies · PDF</span>
              <span aria-hidden="true">↓</span>
            </a>
            <ShareButton title={`${name}: ${study.classicTitle} — Oleksandr Zabolotnyi`} />
          </div>
        </div>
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

      <nav className="sec cs-next" aria-label="Case study navigation">
        {nav.prev && (
          <a href={`/projects/${nav.prev.slug}/`} className="cs-nav">
            <span className="mono muted">← Previous case</span>
            <b className="wide">{bySlug(nav.prev.slug)?.title ?? nav.prev.name}</b>
            <span className="muted">{nav.prev.classicTitle}</span>
          </a>
        )}
        {nav.next && (
          <a href={`/projects/${nav.next.slug}/`} className="cs-nav next">
            <span className="mono muted">Next case →</span>
            <b className="wide">{bySlug(nav.next.slug)?.title ?? nav.next.name}</b>
            <span className="muted">{nav.next.classicTitle}</span>
          </a>
        )}
      </nav>
    </>
  )
}
