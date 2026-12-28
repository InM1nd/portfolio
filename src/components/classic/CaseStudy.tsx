import { projectForCase } from '@/content/projects'
import { PROFILE, REFERENCES } from '@/content/profile'
import type { CaseImage, ClassicCaseStudy as Study } from '@/lib/case-studies'
import { classicCaseNav } from '@/lib/classic-case-studies'
import Art from './Art'
import CaseFeatures from './CaseFeatures'
import CaseFlow from './CaseFlow'
import CaseLightbox from './CaseLightbox'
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

function Figure({ image, n, tab }: { image: CaseImage; n: number; tab?: [string, string] }) {
  return (
    <figure className={`fig cs-fig${image.narrow ? ' narrow' : ''}`}>
      {tab && <span className={`tab ${tab[0]}`}>{tab[1]}</span>}
      <div className="frame">
        <a
          href={image.src}
          className={n > 1 ? 'shot shot-link shot-zoom shot-reveal' : 'shot shot-link shot-zoom'}
          data-lb={n - 1}
          aria-label={`Inspect Fig. ${n}: ${image.caption}`}
        >
          <img
            src={image.src}
            alt={image.caption}
            width={image.width}
            height={image.height}
            loading={n === 1 ? 'eager' : 'lazy'}
            fetchPriority={n === 1 ? 'high' : undefined}
            decoding="async"
          />
          <span className="cs-zoom mono" aria-hidden="true">Inspect ⤢</span>
          {n > 1 && <Blinds />}
        </a>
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
  const project = projectForCase(study.slug)
  const nav = classicCaseNav(study.slug)
  const tab = project ? statusTab(project.status) : undefined
  const actions = project ? actionsFor(project).filter((a) => !a.href.startsWith('/projects/')) : []
  const [hero, ...gallery] = study.images
  const name = project?.title ?? study.name
  const role = study.role ?? project?.role
  // spec card: short facts as tiles; long ones span the full width
  const status = study.status ?? tab?.[1]
  const facts: [string, string][] = [
    ...(role ? [['Role', role] as [string, string]] : []),
    ...(project?.year && !/\d{4}/.test(study.kicker) ? [['Year', project.year] as [string, string]] : []), // the kicker usually carries the period
    ...(status ? [['Status', status] as [string, string]] : []),
    ...(study.access ? [['Access', study.access] as [string, string]] : []),
  ]
  // short facts pair up two per row; a long one, or a short one left without a partner, takes the full row
  const wide: boolean[] = []
  for (let i = 0; i < facts.length; i++) {
    const short = (j: number) => j < facts.length && facts[j][1].length <= 22 && wide[j] === undefined
    if (short(i) && short(i + 1)) { wide[i] = false; wide[i + 1] = false; i++ } else wide[i] = true
  }
  const docs = REFERENCES.filter((r) => r.project === study.slug).flatMap((r) => r.docs)

  return (
    <>
      <div className="runhead mono muted">
        <span>
          {project?.featured || project?.spotlight ? 'Case file' : 'Additional case'} · {String(nav.index + 1).padStart(2, '0')} / {String(nav.total).padStart(2, '0')}<span className="rh-name"> · {name}</span>
        </span>
        <a className="rh-sec" href="/#work">
          ← All work
        </a>
      </div>

      <section className={`sec cs-head${study.slug === 'tandem' ? ' cs-tandem' : ''}`}>
        <div className="cs-grid">
          <div>
            <span className="kicker">{study.kicker}</span>
            <h1 className="wide ink2">{study.classicTitle}</h1>
            <p className="lede">{study.lead}</p>
            {study.flow?.sticker && (
              <div className="cs-stickers" aria-hidden="true">
                <span className="cs-sticker-mark">
                  <img src={study.flow.mark} alt="" width={96} height={96} decoding="async" />
                </span>
                <span className="cs-sticker-ticket mono">
                  <b>{study.flow.sticker.title}</b>
                  <span>{study.flow.sticker.caption}</span>
                </span>
              </div>
            )}
          </div>
          <aside className="ctrl cs-ctrl">
            <div className="ctrl-hd mono">
              <span className={`dot ${project?.status === 'LIVE' ? 'live' : project?.status === 'NDA' ? 'nda' : 'demo'}`} aria-hidden="true" />
              <span>{name}</span>
              <span className="muted">{tab?.[1]}</span>
            </div>
            <dl className="gt cs-spec">
              {facts.map(([k, v], i) => (
                <div key={k} className={wide[i] ? 'w2' : undefined}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {study.stack.length > 0 && (
              <div className="cs-stack">
                <span className="mono muted">Stack</span>
                <ul className="cs-chips" aria-label="Technology stack">
                  {study.stack.map((t) => <li key={t} className="mono">{t}</li>)}
                </ul>
              </div>
            )}
            {actions.length > 0 && (
              <div className="acts">
                {actions.map((a, i) => (
                  <a key={a.href} className={`act${i === 0 ? ' primary' : ''}`} href={a.href} {...ext(a.external)}>
                    <span>{a.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
            <div className="cs-more mono">
              {docs.map((d) => (
                <a key={d.href} href={d.href} target="_blank" rel="noopener">{d.label} · {d.lang} ↗</a>
              ))}
              <a href={PROFILE.caseStudiesPdf} download>Case studies · PDF ↓</a>
              <ShareButton title={`${name}: ${study.classicTitle} — Oleksandr Zabolotnyi`} className="cs-share" />
            </div>
          </aside>
        </div>
        {hero ? (
          <Figure image={hero} n={1} tab={tab} />
        ) : study.flow ? (
          <CaseFlow flow={study.flow} name={name} tab={tab} />
        ) : (
          <div className="frame cs-art">
            <Art name={name} label="no public screen" tone={nav.index} />
          </div>
        )}
      </section>

      <CopySection title="Context" paragraphs={study.context} />
      {study.features && <CaseFeatures features={study.features} />}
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

      {study.features && (
        <section className="sec">
          <h2 className="kicker">What else it does</h2>
          <dl className="cs-feats">
            {study.features.map((f) => (
              <div key={f.name}>
                <dt className="wide">{f.name}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <CopySection title="What went wrong" paragraphs={study.wentWrong} />
      <CopySection title="Outcome" paragraphs={study.outcome} />

      {study.sources && study.sources.length > 0 && (
        <section className="sec cs-sources">
          <h2 className="kicker">Sources</h2>
          <ul className="cs-src">
            {study.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  <b>{s.label}</b>
                  <span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {s.note && <span className="muted">{s.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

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
            <b className="wide">{projectForCase(nav.prev.slug)?.title ?? nav.prev.name}</b>
            <span className="muted">{nav.prev.classicTitle}</span>
          </a>
        )}
        {nav.next && (
          <a href={`/projects/${nav.next.slug}/`} className="cs-nav next">
            <span className="mono muted">Next case →</span>
            <b className="wide">{projectForCase(nav.next.slug)?.title ?? nav.next.name}</b>
            <span className="muted">{nav.next.classicTitle}</span>
          </a>
        )}
      </nav>
      <CaseLightbox images={study.images} />
    </>
  )
}
