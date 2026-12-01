import ClassicEffects from '@/components/classic/ClassicEffects'
import Experience from '@/components/classic/Experience'
import Footer from '@/components/classic/Footer'
import Hero from '@/components/classic/Hero'
import MoreWork from '@/components/classic/MoreWork'
import SelectedWork from '@/components/classic/SelectedWork'
import Sidebar from '@/components/classic/Sidebar'
import { EXPERIENCE } from '@/content/experience'
import { CONTACTS, PROFILE } from '@/content/profile'
import { MORE_WORK } from '@/content/projects'
import { shotTransitionName } from '@/lib/classic-case-studies'

/** Build month, for the timeline's "now" marker and present-day bars. */
const NOW = new Date().toISOString().slice(0, 7)
const CATALOG_SHOTS = Object.fromEntries(MORE_WORK.flatMap((project) => {
  const name = shotTransitionName(project)
  return name ? [[project.slug, name]] : []
}))

/** Person schema — every field is a fact already on the page. */
const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.siteUrl,
  email: `mailto:${CONTACTS.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Vienna', addressCountry: 'AT' },
  worksFor: { '@type': 'Organization', name: EXPERIENCE[0].company },
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Product design', 'Technical SEO'],
  sameAs: [CONTACTS.linkedin.url, CONTACTS.github.url],
}

export default function Home() {
  return (
    <>
      <Sidebar />
      <main id="main-content">
        <div className="runhead mono muted">
          <span>Field manual · Product engineering</span>
          <span className="rh-sec" aria-hidden="true">
            00 — Overview
          </span>
        </div>
        <Hero />
        <SelectedWork>
          <MoreWork shotNames={CATALOG_SHOTS} />
        </SelectedWork>
        <Experience now={NOW} />
        <Footer />
      </main>
      <ClassicEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
    </>
  )
}
