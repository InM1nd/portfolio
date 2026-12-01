'use client'

import { hit } from '@/lib/track'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import type { Intent } from './FieldConsole'

// The console is an on-demand tool, not page content — it may load client-only (AGENTS.md §2).
const loadConsole = () => import('./FieldConsole')
const FieldConsole = dynamic(loadConsole, { ssr: false })

/** Tiny always-on piece: warms the chunk on idle/hover, and mounts the console on first [data-term] click or ~ key. */
export default function ConsoleLauncher() {
  const [first, setFirst] = useState<Intent | null>(null)
  useEffect(() => {
    if (first !== null) return
    if (location.hash.startsWith('#report=')) return setFirst('report') // a shared report link opens straight into it
    const onHashChange = () => {
      if (location.hash.startsWith('#report=')) setFirst('report')
    }

    let warmed = false
    const warm = () => {
      if (warmed) return
      warmed = true
      loadConsole().catch(() => {})
    }
    const onHover = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('[data-term]')) warm()
    }
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const idle = !conn?.saveData
      ? ('requestIdleCallback' in window
          ? window.requestIdleCallback(warm, { timeout: 3000 })
          : setTimeout(warm, 2200))
      : null

    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-term]')
      if (!t) return
      e.preventDefault()
      setFirst(t.dataset.term === 'scan' ? 'scan' : 'home')
    }
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if ((e.key === '`' || e.key === '~') && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); hit('console/open-key'); setFirst('home') }
    }
    document.addEventListener('pointerover', onHover, { passive: true })
    document.addEventListener('focusin', onHover)
    document.addEventListener('touchstart', onHover, { passive: true })
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      if (idle !== null) {
        if ('cancelIdleCallback' in window) window.cancelIdleCallback(idle as number)
        else clearTimeout(idle as ReturnType<typeof setTimeout>)
      }
      document.removeEventListener('pointerover', onHover)
      document.removeEventListener('focusin', onHover)
      document.removeEventListener('touchstart', onHover)
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [first])
  return first === null ? null : <FieldConsole first={first} />
}
