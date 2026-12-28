'use client'

import { useEffect } from 'react'
import { hit, slug } from '@/lib/track'

/**
 * Progressive enhancement only — every piece of content is already in the HTML.
 * Scroll reveals, sidebar scrollspy, Vienna local time, mobile timeline start position.
 */
export default function ClassicEffects() {
  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = reducedMotion.matches
    const cleanups: (() => void)[] = []

    // Screenshots start opening before they enter the viewport.
    for (const [selector, rootMargin] of [['.rv', '0px 0px -15% 0px'], ['.shot-reveal', '120px 0px']]) {
      const elements = document.querySelectorAll(selector)
      if (reduce || !('IntersectionObserver' in window)) elements.forEach((el) => el.classList.add('in'))
      else if (elements.length) {
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
          { rootMargin },
        )
        elements.forEach((el) => io.observe(el))
        cleanups.push(() => io.disconnect())
      }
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

    // feature tiles: drawings rest while they are off screen
    const tiles = document.querySelectorAll('.ft > li')
    if (tiles.length && 'IntersectionObserver' in window) {
      const to = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)))
      tiles.forEach((el) => to.observe(el))
      cleanups.push(() => to.disconnect())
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

    // scrollspy: sidebar + running head (home page only — case pages have a static "← All work" link)
    const links = new Map<string, HTMLAnchorElement>()
    document.querySelectorAll<HTMLAnchorElement>('.nav a[href^="#"]').forEach((a) => links.set(a.hash.slice(1), a))
    const rh = document.querySelector('span.rh-sec')
    if (links.size && 'IntersectionObserver' in window) {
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
    }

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

    // Let the browser resolve any initial fragment before animating later in-page jumps.
    if (!reduce) {
      let frame = 0
      const enableSmooth = () => { frame = requestAnimationFrame(() => document.documentElement.classList.add('smooth')) }
      if (document.readyState === 'complete') enableSmooth()
      else window.addEventListener('load', enableSmooth, { once: true })
      cleanups.push(() => {
        window.removeEventListener('load', enableSmooth)
        cancelAnimationFrame(frame)
        document.documentElement.classList.remove('smooth')
      })
    }

    // fallback prefetch for browsers without Speculation Rules (Safari, Firefox)
    const supportsSpec = typeof HTMLScriptElement !== 'undefined' && HTMLScriptElement.supports?.('speculationrules')
    if (!supportsSpec) {
      const seen = new Set<string>()
      const onIntent = (e: Event) => {
        const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
        if (!a) return
        const raw = a.getAttribute('href') ?? ''
        if (!raw.startsWith('/projects/') && raw !== '/' && !raw.startsWith('/#')) return
        const url = raw.split('#')[0] || '/'
        if (seen.has(url) || url === location.pathname) return
        seen.add(url)
        const link = Object.assign(document.createElement('link'), { rel: 'prefetch', href: url })
        document.head.appendChild(link)
      }
      document.addEventListener('pointerover', onIntent, { passive: true })
      document.addEventListener('touchstart', onIntent, { passive: true })
      document.addEventListener('focusin', onIntent)
      cleanups.push(() => {
        document.removeEventListener('pointerover', onIntent)
        document.removeEventListener('touchstart', onIntent)
        document.removeEventListener('focusin', onIntent)
      })
    }

    // Stripes cover the page before navigation. The destination slides them off.
    const wipe = document.querySelector('.page-wipe')
    let navigationTimer: ReturnType<typeof setTimeout> | undefined
    const onNav = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (reducedMotion.matches || !wipe) return
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
      if (!a || a.target || a.hasAttribute('download')) return
      const u = new URL(a.href, location.href)
      const page = u.pathname === '/' || /^\/projects\/[\w-]+\/?$/.test(u.pathname)
      if (u.origin !== location.origin || !page || u.pathname === location.pathname) return
      e.preventDefault()
      if (wipe.classList.contains('out')) return
      wipe.classList.add('out')
      navigationTimer = setTimeout(() => {
        try { sessionStorage.setItem('oz-wipe', '1') } catch {}
        location.assign(u.href)
      }, 360)
    }
    // back/forward cache restores the page still covered — slide the stripes off again
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted || !wipe?.classList.contains('out')) return
      wipe.classList.remove('out')
      root.classList.remove('wipe-in')
      void root.offsetWidth
      root.classList.add('wipe-in')
    }
    document.addEventListener('click', onNav)
    addEventListener('pageshow', onShow)
    cleanups.push(() => {
      clearTimeout(navigationTimer)
      document.removeEventListener('click', onNav)
      removeEventListener('pageshow', onShow)
    })

    // mobile: the timeline scrolls sideways — start at today
    const tc = document.querySelector('.tl-chart')
    if (tc) tc.scrollLeft = tc.scrollWidth

    return () => cleanups.forEach((c) => c())
  }, [])
  return null
}
