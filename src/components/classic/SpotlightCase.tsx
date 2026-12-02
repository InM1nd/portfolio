import type { Project } from '@/content/projects'
import { getClassicCase } from '@/lib/classic-case-studies'
import { actionsFor, ext, statusTab } from './links'

/**
 * Compact featured-case callout between the featured entries and "More work".
 * All copy comes from the project and its case study; the flow strip reuses the case's own steps.
 */
export default function SpotlightCase({ project }: { project: Project }) {
  const study = project.caseSlug ? getClassicCase(project.caseSlug) : undefined
  if (!study) return null
  const [tabClass, tabLabel] = statusTab(project.status)
  const acts = actionsFor(project)
  const caseAction = acts.find((a) => !a.external)
  const headingId = `spot-${project.slug}`
  return (
    <article className="spot" aria-labelledby={headingId}>
      {project.mark && <img className="spot-mark" src={project.mark} alt="" width={96} height={96} loading="lazy" decoding="async" />}
      <div className="spot-body">
        <span className="spot-kick mono muted">
          <i aria-hidden="true" />
          {study.kicker}
        </span>
        <h3 className="wide" id={headingId}>
          {caseAction ? <a className="entry-link" href={caseAction.href}>{project.title}</a> : project.title}
          <span className={`stag ${tabClass} mono`}>{tabLabel}</span>
        </h3>
        <p className="spot-title">{study.classicTitle}</p>
        <p className="spot-lead">{study.lead}</p>
        {study.flow && (
          <ol className="spot-flow mono" aria-label={study.flow.label}>
            {study.flow.steps.map((step) => <li key={step.title}>{step.short}</li>)}
          </ol>
        )}
      </div>
      <div className="spot-acts">
        {acts.map((a) => (
          <a key={a.href} className={`act${a.primary ? ' primary' : ''}`} href={a.href} {...ext(a.external)}>
            <span>{a.label}</span>
            <span aria-hidden="true">{a.external ? '↗' : '→'}</span>
          </a>
        ))}
      </div>
    </article>
  )
}
