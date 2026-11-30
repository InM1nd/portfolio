import type { Metadata, Viewport } from 'next'
import { Share_Tech_Mono } from 'next/font/google'
import '../globals.css'
import ClientPageTransition from '@/components/ClientPageTransition'
import PipBoyShell from '@/components/pipboy/PipBoyShell'

const shareTechMono = Share_Tech_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-mono' })

/** Legacy terminal, kept as-is. Not indexed; every page points crawlers at the classic site. */
export const metadata: Metadata = {
  title: { absolute: 'Terminal — Oleksandr Zabolotnyi', template: '%s · Terminal — Oleksandr Zabolotnyi' },
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' }

export default function TerminalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${shareTechMono.variable} ${shareTechMono.className}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-1/2 focus:top-2 focus:z-[999] focus:-translate-x-1/2 focus:bg-terminal-green focus:px-6 focus:py-3 focus:font-mono focus:font-bold focus:text-black"
      >
        Skip to main content
      </a>
      <ClientPageTransition>
        <PipBoyShell>{children}</PipBoyShell>
      </ClientPageTransition>
    </div>
  )
}
