import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { img } from '../data/site'

export default function Preloader() {
  const root = useRef()
  const count = useRef()

  useGSAP(
    () => {
      document.documentElement.style.overflow = 'hidden'
      const c = { v: 0 }
      const done = () => {
        document.documentElement.style.overflow = ''
        gsap.set(root.current, { display: 'none' })
        window.dispatchEvent(new Event('preloader-done'))
      }
      gsap.timeline({ onComplete: done })
        .fromTo('.pl-logo', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power3.inOut' }, 0.1)
        .from('.pl-logo img', { scale: 1.15, duration: 2, ease: 'power3.out' }, 0.1)
        .from('.pl-line', { scaleX: 0, duration: 1.2, ease: 'power3.inOut' }, 0.6)
        .from('.pl-sub', { opacity: 0, y: 12, duration: 0.7 }, 1.2)
        .to(c, { v: 100, duration: 2, ease: 'power1.inOut', onUpdate: () => count.current && (count.current.textContent = String(Math.round(c.v)).padStart(3, '0')) }, 0)
        .to('.pl-bar', { scaleX: 1, duration: 2, ease: 'power1.inOut' }, 0)
        .to('.pl-content', { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' }, 2.3)
        .to('.pl-panel', { yPercent: -100, duration: 1, ease: 'power4.inOut', stagger: 0.08 }, 2.55)
    },
    { scope: root }
  )

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3].map((i) => <div key={i} className="pl-panel h-full flex-1 bg-ink" />)}
      </div>
      <div className="pl-content relative flex h-full flex-col items-center justify-center px-6">
        <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="pl-logo relative">
          <img src={img('logo-signature.webp')} alt="" className="w-[260px] sm:w-[380px]" />
        </div>
        <div className="pl-line mt-6 h-px w-48 origin-center bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="pl-sub mt-4 text-[11px] uppercase tracking-[0.45em] text-white/60">by Sri Nandana Infra</p>
        <div className="absolute bottom-10 left-1/2 w-64 -translate-x-1/2">
          <div className="mb-2 flex items-end justify-between">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Loading</span>
            <span ref={count} className="font-display text-3xl leading-none text-gold">000</span>
          </div>
          <div className="h-px bg-white/15"><div className="pl-bar h-full origin-left scale-x-0 bg-gold" /></div>
        </div>
      </div>
    </div>
  )
}
