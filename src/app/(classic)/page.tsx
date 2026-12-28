import ClassicEffects from '@/components/classic/ClassicEffects'
import Experience from '@/components/classic/Experience'
import Footer from '@/components/classic/Footer'
import Hero from '@/components/classic/Hero'
import MoreWork from '@/components/classic/MoreWork'
import SelectedWork from '@/components/classic/SelectedWork'
import Sidebar from '@/components/classic/Sidebar'
import Skills from '@/components/classic/Skills'
import { HOME_JSON_LD } from '@/lib/json-ld'

/** Build month, for the timeline's "now" marker and present-day bars. */
const NOW = new Date().toISOString().slice(0, 7)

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
        <Skills />
        <SelectedWork>
          <MoreWork />
        </SelectedWork>
        <Experience now={NOW} />
        <Footer />
      </main>
      <ClassicEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }} />
    </>
  )
}
