import './classic.css'
import ConsoleLauncher from '@/components/classic/console/ConsoleLauncher'
import Intro from '@/components/classic/Intro'
import { classicFonts } from './fonts'

/** Runs before first paint: marks JS, decides whether the intro plays, and opens visible blinds before a View Transition snapshot. */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('oz-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}else{sessionStorage.setItem('oz-intro','1');d.classList.add('intro-on')}}catch(e){d.classList.add('intro-skip')}addEventListener('pagereveal',function(e){if(e.viewTransition||location.hash){document.querySelectorAll('.shot-reveal,.rv').forEach(function(x){if(x.getBoundingClientRect().top<innerHeight+160)x.classList.add('in')})}},{once:true})})()`

/** Native cross-document prefetch on hover/pointerdown for Chromium; ClassicEffects adds a <link rel="prefetch"> fallback elsewhere. */
const SPECULATION = JSON.stringify({
  prefetch: [{ where: { href_matches: ['/projects/*', '/'] }, eagerness: 'moderate' }],
})

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cl ${classicFonts}`}>
      {/* reveals hide content only once JS is known to run; crawlers and no-JS see everything */}
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <script type="speculationrules" dangerouslySetInnerHTML={{ __html: SPECULATION }} />
      <a className="skip mono" href="#main-content">
        Skip to content
      </a>
      <Intro />
      {children}
      <ConsoleLauncher />
    </div>
  )
}
