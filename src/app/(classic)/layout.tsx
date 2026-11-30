import './classic.css'
import ConsoleLauncher from '@/components/classic/console/ConsoleLauncher'
import Intro from '@/components/classic/Intro'
import { classicFonts } from './fonts'

/** Runs before first paint: marks JS, and decides whether the intro plays (first visit in this session only). */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('oz-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}else{sessionStorage.setItem('oz-intro','1');d.classList.add('intro-on')}}catch(e){d.classList.add('intro-skip')}})()`

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cl ${classicFonts}`}>
      {/* reveals hide content only once JS is known to run; crawlers and no-JS see everything */}
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <a className="skip mono" href="#main-content">
        Skip to content
      </a>
      <Intro />
      {children}
      <ConsoleLauncher />
    </div>
  )
}
