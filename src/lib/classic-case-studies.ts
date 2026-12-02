import { HOME_CASE_ORDER } from '@/content/projects'
import { orderClassicCases } from '@/lib/case-studies'

export const CLASSIC_CASE_STUDIES = orderClassicCases(HOME_CASE_ORDER)

export const getClassicCase = (slug: string) => CLASSIC_CASE_STUDIES.find((study) => study.slug === slug)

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
