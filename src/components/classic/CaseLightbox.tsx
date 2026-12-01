'use client'

import { useEffect, useRef, useState } from 'react'
import type { CaseImage } from '@/lib/case-studies'

/**
 * Progressive-enhancement lightbox for case-study screenshots.
 * The server-rendered links still open the original images without JavaScript.
 */
export default function CaseLightbox({ images }: { images: CaseImage[] }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLAnchorElement | null>(null)
  const [idx, setIdx] = useState<number | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!images.length) return
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !dlg.current?.showModal) return
      const target = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-lb]')
      if (!target) return
      const n = Number(target.dataset.lb)
      if (!images[n]) return
      e.preventDefault()
      triggerRef.current = target
      setIdx(n)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [images])

  useEffect(() => {
    if (idx !== null && dlg.current && !dlg.current.open) {
      dlg.current.showModal()
      closeButton.current?.focus()
    }
  }, [idx])

  if (!images.length) return null
  const current = idx !== null ? images[idx] : undefined
  const close = () => dlg.current?.close()
  const move = (offset: number) => setIdx((index) => index === null ? null : (index + offset + images.length) % images.length)

  return (
    <dialog
      ref={dlg}
      className="cs-lb"
      aria-label={current ? `Fig. ${(idx ?? 0) + 1}: ${current.caption}` : 'Screenshot viewer'}
      onClose={() => {
        setIdx(null)
        triggerRef.current?.focus({ preventScroll: true })
      }}
      onClick={(e) => {
        if (e.target === dlg.current) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') e.stopPropagation()
        if (images.length < 2 || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      {current && idx !== null && (
        <div className="cs-lb-in">
          <div className="cs-lb-bar mono">
            <span className="cs-lb-cap">
              <b>Fig. {idx + 1}{images.length > 1 ? ` / ${images.length}` : ''}</b>
              <span>{current.caption}</span>
            </span>
            <span className="cs-lb-acts">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="cs-lb-btn"
                    aria-label="Previous screenshot"
                    onClick={() => move(-1)}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="cs-lb-btn"
                    aria-label="Next screenshot"
                    onClick={() => move(1)}
                  >
                    Next →
                  </button>
                </>
              )}
              <button ref={closeButton} type="button" className="cs-lb-btn cs-lb-close" onClick={close}>
                Close ✕
              </button>
            </span>
          </div>
          <div
            className="cs-lb-stage"
            onClick={(e) => { if (e.target === e.currentTarget) close() }}
            onTouchStart={(e) => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null }}
            onTouchEnd={(e) => {
              // one-finger swipe: sideways flips, down closes; pinch-zoom (two fingers) is left to the browser
              const start = touch.current
              touch.current = null
              if (!start || (window.visualViewport?.scale ?? 1) > 1.01) return // zoomed in: a drag is panning
              const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && images.length > 1) move(dx < 0 ? 1 : -1)
              else if (dy > 80 && dy > Math.abs(dx)) close()
            }}
          >
            <img src={current.src} alt={current.caption} width={current.width} height={current.height} decoding="async" />
          </div>
        </div>
      )}
    </dialog>
  )
}
