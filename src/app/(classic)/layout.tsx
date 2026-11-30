import { Archivo, Inter, Space_Mono } from 'next/font/google'
import './classic.css'
import ConsoleLauncher from '@/components/classic/console/ConsoleLauncher'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-archivo', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--f-inter', display: 'swap' })
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--f-mono', display: 'swap' })

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cl ${archivo.variable} ${inter.variable} ${mono.variable}`}>
      {/* reveals hide content only once JS is known to run; crawlers and no-JS see everything */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      {children}
      <ConsoleLauncher />
    </div>
  )
}
