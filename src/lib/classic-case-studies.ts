import { HOME_CASE_ORDER, type Project } from '@/content/projects'
import { orderClassicCases } from '@/lib/case-studies'

export const CLASSIC_CASE_STUDIES = orderClassicCases(HOME_CASE_ORDER)

export const getClassicCase = (slug: string) => CLASSIC_CASE_STUDIES.find((study) => study.slug === slug)

/** Share a View Transition name when the card and case render the same cover. */
export function shotTransitionName(project?: Project) {
  if (!project?.caseSlug) return
  const study = getClassicCase(project.caseSlug)
  if (!study) return
  const card = project.classic?.image ?? project.image
  const hero = study.images[0]?.src
  if (card === hero) return `shot-${study.slug}`
}

export function classicCaseNav(slug: string) {
  const index = CLASSIC_CASE_STUDIES.findIndex((study) => study.slug === slug)
  if (index < 0) throw new Error(`Unknown classic case study: ${slug}`)
  return {
    index,
    total: CLASSIC_CASE_STUDIES.length,
    prev: index > 0 ? CLASSIC_CASE_STUDIES[index - 1] : undefined,
    next: CLASSIC_CASE_STUDIES.at(index + 1),
  }
}
