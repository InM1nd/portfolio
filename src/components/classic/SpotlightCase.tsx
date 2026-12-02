import type { Project } from '@/content/projects'
import { actionsFor, statusTab } from './links'

export default function SpotlightCase({ project }: { project: Project }) {
  const action = actionsFor(project).find((link) => !link.external)
  if (!project.spotlight || !action) return null
  const [tabClass, tabLabel] = statusTab(project.status)
  const headingId = `spot-${project.slug}`
  return (
    <article className="spot" aria-labelledby={headingId}>
      {project.mark && (
        <span className="stk-logo spot-logo">
          <img src={project.mark} alt="" width={96} height={96} loading="lazy" decoding="async" />
        </span>
      )}
      <div className="spot-body">
        <h3 className="wide" id={headingId}>
          {project.title}
          <span className={`stag ${tabClass} mono`}>{tabLabel}</span>
        </h3>
        <p>{project.spotlight}</p>
      </div>
      <a className="act primary spot-action" href={action.href} aria-label={`Read ${project.title} case study`}>
        <span>{action.label}</span>
        <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}
