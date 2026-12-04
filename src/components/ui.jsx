import { useCallback, useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'

/* Open the enquiry popup from anywhere: enquire({ interest: '3 BHK', unit: 'A-005' }) */
export const enquire = (detail = {}) => window.dispatchEvent(new CustomEvent('enquire', { detail }))

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: id === 'home' ? 0 : -60, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function Heading({ eyebrow, title, accent, text, light, center, className = '' }) {
  return (
    <div data-reveal="stagger" className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'light' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl ${light ? 'text-white' : 'text-ink'}`}>
        {title} {accent && <em className="text-gold-grad not-italic md:italic">{accent}</em>}
      </h2>
      {text && <p className={`mt-5 text-base leading-relaxed md:text-lg ${light ? 'text-white/70' : 'text-ink/70'} ${center ? 'mx-auto' : ''} max-w-2xl`}>{text}</p>}
    </div>
  )
}

export function GoldButton({ children, className = '', as: Tag = 'button', ...rest }) {
  return (
    <Tag
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gold-grad px-6 py-3.5 text-sm font-semibold tracking-wide text-ink shadow-lg shadow-gold/25 transition hover:shadow-xl hover:shadow-gold/40 ${className}`}
      {...rest}
    >
      <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </Tag>
  )
}

/* Zoomable / pannable image (floor plans, master plan, map) */
export function ZoomImage({ src, alt }) {
  const box = useRef()
  const [s, setS] = useState(1)
  const [p, setP] = useState({ x: 0, y: 0 })
  const drag = useRef(null)

  const clamp = useCallback((next, scale) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return next
    const mx = (r.width * (scale - 1)) / 2
    const my = (r.height * (scale - 1)) / 2
    return { x: Math.max(-mx, Math.min(mx, next.x)), y: Math.max(-my, Math.min(my, next.y)) }
  }, [])

  const zoom = (d) => setS((v) => {
    const n = Math.max(1, Math.min(5, +(v + d).toFixed(2)))
    setP((pp) => clamp(pp, n))
    return n
  })
  const reset = () => { setS(1); setP({ x: 0, y: 0 }) }

  useEffect(() => {
    const el = box.current
    const onWheel = (e) => { e.preventDefault(); zoom(e.deltaY < 0 ? 0.35 : -0.35) }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  })

  return (
    <div className="relative h-full w-full">
      <div
        ref={box}
        className={`relative h-full w-full touch-none overflow-hidden ${s > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
        onDoubleClick={() => (s > 1 ? reset() : zoom(1.5))}
        onPointerDown={(e) => { drag.current = { x: e.clientX - p.x, y: e.clientY - p.y }; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => { if (drag.current && s > 1) setP(clamp({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }, s)) }}
        onPointerUp={() => (drag.current = null)}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full select-none object-contain transition-transform duration-200 ease-out"
          style={{ transform: `translate(${p.x}px, ${p.y}px) scale(${s})` }}
        />
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink/85 p-1.5 text-white shadow-xl backdrop-blur">
        <button aria-label="Zoom out" onClick={() => zoom(-0.5)} className="rounded-full p-2 hover:bg-white/10"><ZoomOut size={18} /></button>
        <span className="w-12 text-center text-xs tabular-nums">{Math.round(s * 100)}%</span>
        <button aria-label="Zoom in" onClick={() => zoom(0.5)} className="rounded-full p-2 hover:bg-white/10"><ZoomIn size={18} /></button>
        <button aria-label="Reset zoom" onClick={reset} className="rounded-full p-2 hover:bg-white/10"><RotateCcw size={16} /></button>
      </div>
    </div>
  )
}

/* Full-screen viewer. items = [{ src, title }] */
export function Lightbox({ open, onOpenChange, items, index = 0, onIndex, zoomable }) {
  const it = items[index]
  const go = (d) => onIndex?.((index + d + items.length) % items.length)

  useEffect(() => {
    if (!open || items.length < 2) return
    const k = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dlg-overlay fixed inset-0 z-[90] bg-ink/95 backdrop-blur-sm" />
        <Dialog.Content className="dlg-content fixed inset-0 z-[91] flex flex-col outline-none" aria-describedby={undefined}>
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
            <Dialog.Title className="truncate font-display text-xl sm:text-2xl">{it?.title}</Dialog.Title>
            <div className="flex items-center gap-3">
              {items.length > 1 && <span className="text-xs tabular-nums text-white/50">{index + 1} / {items.length}</span>}
              <Dialog.Close aria-label="Close" className="rounded-full border border-white/20 p-2 transition hover:rotate-90 hover:bg-white/10"><X size={20} /></Dialog.Close>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 px-2 pb-4 sm:px-6">
            {it && (zoomable ? (
              <ZoomImage key={it.src} src={it.src} alt={it.title} />
            ) : (
              <img key={it.src} src={it.src} alt={it.title} className="mx-auto h-full w-full object-contain" style={{ animation: 'popIn .5s cubic-bezier(.16,1,.3,1)' }} />
            ))}
            {items.length > 1 && (
              <>
                <button aria-label="Previous" onClick={() => go(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-gold hover:text-ink sm:left-8"><ChevronLeft /></button>
                <button aria-label="Next" onClick={() => go(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-gold hover:text-ink sm:right-8"><ChevronRight /></button>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
