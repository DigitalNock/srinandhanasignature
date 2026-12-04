import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {
  Building2, BrickWall, DoorOpen, AppWindow, Grid3x3, ChefHat, ShowerHead, PaintRoller, Zap, Users, Droplets, Car, ArrowUpDown,
} from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { img, specs } from '../data/site'
import { Heading } from './ui'

const icons = {
  structure: Building2, masonry: BrickWall, doors: DoorOpen, windows: AppWindow, flooring: Grid3x3, kitchen: ChefHat,
  toilets: ShowerHead, painting: PaintRoller, electrical: Zap, common: Users, water: Droplets, parking: Car, lift: ArrowUpDown,
}

export default function Specifications() {
  const root = useRef()
  useReveal(root)
  useGSAP(() => {
    gsap.fromTo('.sp-bg', { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: root })

  return (
    <section id="specifications" ref={root} className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="absolute inset-x-0 top-0 h-[70vh] overflow-hidden">
        <img src={img('interior.webp')} alt="" aria-hidden="true" className="sp-bg h-[120%] w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Heading light eyebrow="Specifications" title="Built with" accent="quality you can feel." text="Teak wood main door, Jacquar fittings, vitrified tiles throughout, Asian Paints finishes and 4 lifts. Here is everything that goes into your home." />

        <div data-reveal="stagger" className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {specs.map((s) => {
            const Icon = icons[s.id] || Building2
            return (
              <div key={s.id} className="group mb-5 break-inside-avoid rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition duration-500 hover:border-gold/50 hover:bg-white/[0.07]">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-grad text-ink transition duration-500 group-hover:rotate-6"><Icon size={22} /></span>
                  <h3 className="font-display text-2xl">{s.title}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/70">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{p}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
