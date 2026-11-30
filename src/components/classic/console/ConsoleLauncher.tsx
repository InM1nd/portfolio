'use client'

import { hit } from '@/lib/track'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import type { Intent } from './FieldConsole'

// The console is an on-demand tool, not page content — it may load client-only (AGENTS.md §2).
const FieldConsole = dynamic(() => import('./FieldConsole'), { ssr: false })

/** Tiny always-on piece: waits for the first [data-term] click or the ~ key, then loads the console. */
export default function ConsoleLauncher() {
  const [first, setFirst] = useState<Intent | null>(null)
  useEffect(() => {
    if (first !== null) return
    if (location.hash.startsWith('#report=')) return setFirst('report') // a shared report link opens straight into it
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
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey) }
  }, [first])
  return first === null ? null : <FieldConsole first={first} />
}
