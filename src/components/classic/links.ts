import type { Project, ProjectStatus } from '@/content/projects'

export type Action = { label: string; href: string; external: boolean; primary?: boolean }

const isExternal = (href: string) => /^https?:/.test(href)

/** Case study first, then the live product, then code. Labels follow the project's real status. */
export function actionsFor(p: Project, short = false): Action[] {
  const out: Action[] = []
  if (p.caseSlug) out.push({ label: short ? 'Case →' : 'Read case study', href: `/projects/${p.caseSlug}/`, external: false })
  for (const l of p.links) {
    if (l.label === 'OPEN') {
      const long = p.slug === 'jobber' ? 'Open the app' : p.status === 'DEMO' ? 'Open demo' : p.kind === 'mobile' ? 'Play' : 'Open live site'
      const brief = p.status === 'DEMO' ? 'Demo ↗' : p.kind === 'mobile' ? 'Play ↗' : p.kind === 'tool' ? 'Open ↗' : 'Live ↗'
      out.push({ label: short ? brief : long, href: l.url, external: isExternal(l.url) })
    } else if (l.label === 'REPO') {
      out.push({ label: short ? 'Code ↗' : 'View code', href: l.url, external: true })
    }
  }
  if (out[0]) out[0].primary = true
  return out
}

const TAB: Record<ProjectStatus, [string, string]> = {
  LIVE: ['live', 'Live'],
  DEMO: ['demo', 'Demo'],
  NDA: ['nda', 'NDA'],
  PRIVATE: ['private', 'Private'],
  FORK: ['private', 'Fork'],
  ARCHIVED: ['arch', 'Archived'],
}
export const statusTab = (s: ProjectStatus) => TAB[s]

export const ext = (external: boolean) => (external ? { target: '_blank', rel: 'noopener' } : {})
