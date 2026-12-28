import type { MetadataRoute } from 'next'
import { CLASSIC_CASE_STUDIES } from '@/lib/classic-case-studies'

export const dynamic = 'force-static'

const SITE_URL = 'https://inm1nd.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  // trailingSlash is on, and the bare paths 308 to the slashed URL. List the URL that returns 200.
  // Classic URLs only — /terminal is noindex.
  const paths = ['/', ...CLASSIC_CASE_STUDIES.map((study) => `/projects/${study.slug}/`)]
  // No lastmod: a build date would mark every page as changed on each deploy, and Google then ignores it.
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }))
}
