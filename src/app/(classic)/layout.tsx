import './classic.css'
import ConsoleLauncher from '@/components/classic/console/ConsoleLauncher'
import { classicFonts } from './fonts'

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cl ${classicFonts}`}>
      {/* reveals hide content only once JS is known to run; crawlers and no-JS see everything */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      <a className="skip mono" href="#main-content">
        Skip to content
      </a>
      {children}
      <ConsoleLauncher />
    </div>
  )
}
