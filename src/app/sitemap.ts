import type { MetadataRoute } from 'next'
import { CASE_STUDIES } from '@/lib/case-studies'

export const dynamic = 'force-static'

const SITE_URL = 'https://inm1nd.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  // trailingSlash is on, and the bare paths 308 to the slashed URL. List the URL that returns 200.
  // Classic URLs only — /terminal is noindex. Case pages move to the classic layout in step 4.
  const paths = ['/', ...CASE_STUDIES.map((study) => `/projects/${study.slug}/`)]
  const lastModified = new Date()
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority: path === '/' ? 1 : 0.8,
  }))
}
