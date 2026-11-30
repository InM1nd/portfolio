'use client'

import { useEffect } from 'react'

/**
 * Progressive enhancement only — every piece of content is already in the HTML.
 * Scroll reveals, sidebar scrollspy, Vienna local time, mobile timeline start position.
 */
export default function ClassicEffects() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: (() => void)[] = []

    // reveals
    const rv = document.querySelectorAll('.rv')
    if (reduce || !('IntersectionObserver' in window)) rv.forEach((el) => el.classList.add('in'))
    else {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
        { rootMargin: '0px 0px -15% 0px' },
      )
      rv.forEach((el) => io.observe(el))
      cleanups.push(() => io.disconnect())
    }

    // scrollspy: sidebar + running head
    const links = new Map<string, HTMLAnchorElement>()
    document.querySelectorAll<HTMLAnchorElement>('.nav a').forEach((a) => links.set(a.hash.slice(1), a))
    const rh = document.querySelector('.rh-sec')
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return
        links.forEach((a) => { a.classList.remove('on'); a.removeAttribute('aria-current') })
        const a = links.get(e.target.id)
        if (!a) return
        a.classList.add('on'); a.setAttribute('aria-current', 'true')
        if (rh) rh.textContent = `${a.children[0].textContent} — ${a.children[1].textContent}`
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s) })
    cleanups.push(() => spy.disconnect())

    // Vienna local time
    const t = document.querySelector('.vt'), z = document.querySelector('.vz')
    const tick = () => {
      const d = new Date(), timeZone = 'Europe/Vienna'
      if (t) t.textContent = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(d)
      const p = new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'short' }).formatToParts(d).find((x) => x.type === 'timeZoneName')
      if (z && p) z.textContent = p.value.replace('GMT+1', 'CET').replace('GMT+2', 'CEST')
    }
    tick()
    const iv = setInterval(tick, 20000)
    cleanups.push(() => clearInterval(iv))

    // mobile: the timeline scrolls sideways — start at today
    const tc = document.querySelector('.tl-chart')
    if (tc) tc.scrollLeft = tc.scrollWidth

    return () => cleanups.forEach((c) => c())
  }, [])
  return null
}
