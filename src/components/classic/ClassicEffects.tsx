'use client'

import { useEffect } from 'react'
import { hit, slug } from '@/lib/track'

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

    // footer stripes sit at the very bottom, past the reveal margin: own observer
    const fs = document.querySelector('.foot-stripes')
    if (fs) {
      if (reduce || !('IntersectionObserver' in window)) fs.classList.add('in')
      else {
        const fo = new IntersectionObserver((es) => { if (es[0].isIntersecting) { fs.classList.add('in'); fo.disconnect() } }, { threshold: 0.5 })
        fo.observe(fs)
        cleanups.push(() => fo.disconnect())
      }
    }

    // click analytics: every link/button click → /e/<page>/<area>/<label> (see lib/track)
    const onTrack = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('a, button, [data-track]')
      if (!el) return
      const page = location.pathname.startsWith('/projects/') ? `case-${location.pathname.split('/')[2]}` : 'home'
      const area = el.closest('.term') ? 'console' : el.closest('aside') ? 'sidebar' : el.closest('footer') ? 'footer'
        : el.closest('.mnav') ? 'menu' : el.closest('section[id]')?.id ?? 'page'
      hit(`${page}/${area}/${slug(el.dataset.track ?? el.getAttribute('aria-label') ?? el.textContent ?? '')}`)
    }
    document.addEventListener('click', onTrack, { capture: true })
    cleanups.push(() => document.removeEventListener('click', onTrack, { capture: true }))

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

    // intro: a tap or key skips it; it ends itself anyway
    const root = document.documentElement
    if (root.classList.contains('intro-on')) {
      const done = () => root.classList.add('intro-done')
      const t = setTimeout(done, 1900)
      addEventListener('pointerdown', done, { once: true })
      addEventListener('keydown', done, { once: true })
      cleanups.push(() => { clearTimeout(t); removeEventListener('pointerdown', done); removeEventListener('keydown', done) })
    }

    // in-page jumps flash the target section's kicker once it is on screen
    const onJump = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]')
      if (!a || a.pathname !== location.pathname) return
      const k = document.getElementById(a.hash.slice(1))?.querySelector('.kicker')
      if (!k) return
      setTimeout(() => { k.classList.remove('flash'); void (k as HTMLElement).offsetWidth; k.classList.add('flash') }, reduce ? 0 : 450)
    }
    document.addEventListener('click', onJump)
    cleanups.push(() => document.removeEventListener('click', onJump))

    // mobile: the timeline scrolls sideways — start at today
    const tc = document.querySelector('.tl-chart')
    if (tc) tc.scrollLeft = tc.scrollWidth

    return () => cleanups.forEach((c) => c())
  }, [])
  return null
}
