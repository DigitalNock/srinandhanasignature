import { useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import gsap from 'gsap'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import { img, project } from '../data/site'
import { enquire, scrollToId } from './ui'

export const links = [
  { id: 'home', label: 'Home' },
  { id: 'overview', label: 'Overview' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'master-plan', label: 'Master Plan' },
  { id: 'floor-plans', label: 'Floor Plans' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'location', label: 'Location' },
  { id: 'gallery', label: 'Gallery' },
]

export default function Navbar() {
  const progress = useRef()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 400)
      last = y
      const max = document.documentElement.scrollHeight - innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const on = () => gsap.from('.nav-item', { y: -24, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out' })
    addEventListener('preloader-done', on, { once: true })
    return () => removeEventListener('preloader-done', on)
  }, [])

  useEffect(() => {
    if (open) requestAnimationFrame(() => gsap.from('.m-link', { x: 40, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out' }))
  }, [open])

  const go = (id) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 250 : 0) }

  return (
    <header>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden && !open ? '-translate-y-full' : ''} ${
          scrolled ? 'bg-ink/85 py-2.5 shadow-2xl shadow-black/20 backdrop-blur-xl' : 'bg-gradient-to-b from-ink/70 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <button onClick={() => go('home')} className="nav-item shrink-0" aria-label="Sri Nandana Signature – home">
            <img src={img('logo-signature.webp')} alt="Sri Nandana Signature" className={`w-auto transition-all duration-500 ${scrolled ? 'h-10' : 'h-12 sm:h-14'}`} />
          </button>

          <ul className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <li key={l.id} className="nav-item">
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-full px-3 py-2 text-[13px] tracking-wide transition ${active === l.id ? 'text-gold-light' : 'text-white/75 hover:text-white'}`}
                >
                  {l.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ${active === l.id ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={project.phoneHref} className="nav-item hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-white transition hover:border-gold hover:text-gold-light md:inline-flex">
              <Phone size={15} /> {project.phone}
            </a>
            <button onClick={() => enquire()} className="nav-item hidden items-center gap-1.5 rounded-full bg-gold-grad px-5 py-2.5 text-sm font-semibold text-ink sm:inline-flex">
              Enquire <ArrowUpRight size={16} />
            </button>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="nav-item rounded-full border border-white/20 p-2.5 text-white xl:hidden">
              <Menu size={20} />
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[2px]">
          <div ref={progress} className="h-full origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold-light to-gold" />
        </div>
      </nav>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dlg-overlay fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
          <Dialog.Content aria-describedby={undefined} className="dlg-content fixed inset-y-0 right-0 z-[61] flex w-full max-w-sm flex-col bg-ink p-6 text-white outline-none">
            <div className="flex items-center justify-between">
              <Dialog.Title asChild><img src={img('logo-signature.webp')} alt="Sri Nandana Signature" className="h-11 w-auto" /></Dialog.Title>
              <Dialog.Close aria-label="Close menu" className="rounded-full border border-white/20 p-2.5"><X size={20} /></Dialog.Close>
            </div>
            <ul className="mt-10 flex-1 space-y-1 overflow-y-auto">
              {links.map((l, i) => (
                <li key={l.id} className="m-link">
                  <button onClick={() => go(l.id)} className={`flex w-full items-baseline gap-4 border-b border-white/10 py-3.5 text-left font-display text-3xl ${active === l.id ? 'text-gold-light' : ''}`}>
                    <span className="font-body text-xs text-gold">{String(i + 1).padStart(2, '0')}</span>{l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="m-link mt-6 grid gap-3">
              <a href={project.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5"><Phone size={16} /> {project.phone}</a>
              <button onClick={() => { setOpen(false); enquire() }} className="rounded-full bg-gold-grad py-3.5 font-semibold text-ink">Enquire now</button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  )
}
