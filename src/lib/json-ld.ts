import { EDUCATION, EXPERIENCE } from '@/content/experience'
import { CONTACTS, CV_SKILLS, PROFILE } from '@/content/profile'
import type { ClassicCaseStudy } from './case-studies'

/** schema.org data. Every field repeats a fact that is visible on the site. */
const SITE = PROFILE.siteUrl
const PERSON_ID = `${SITE}/#person`
const SITE_ID = `${SITE}/#website`

export const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      description: `${PROFILE.role} in Vienna. Designs and builds web products with React, Next.js, TypeScript and Node since ${PROFILE.since}.`,
      url: `${SITE}/`,
      email: `mailto:${CONTACTS.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Vienna', addressCountry: 'AT' },
      worksFor: { '@type': 'Organization', name: EXPERIENCE[0].company },
      alumniOf: EDUCATION.map(([, place]) => ({ '@type': 'EducationalOrganization', name: place.split(',')[0] })),
      knowsAbout: CV_SKILLS.flatMap((group) => group.items),
      sameAs: [CONTACTS.linkedin.url, CONTACTS.github.url],
    },
    { '@type': 'WebSite', '@id': SITE_ID, url: `${SITE}/`, name: PROFILE.name, inLanguage: 'en', publisher: { '@id': PERSON_ID } },
  ],
}

export function caseJsonLd(study: ClassicCaseStudy, name: string) {
  const url = `${SITE}/projects/${study.slug}/`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: `${name}: ${study.classicTitle}`,
        description: study.lead,
        image: `${SITE}/og/cases/${study.slug}.png`,
        url,
        mainEntityOfPage: url,
        inLanguage: 'en',
        author: { '@type': 'Person', '@id': PERSON_ID, name: PROFILE.name, url: `${SITE}/` },
        isPartOf: { '@id': SITE_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: PROFILE.name, item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  }
}
