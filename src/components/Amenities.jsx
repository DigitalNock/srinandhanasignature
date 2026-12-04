import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Sparkles } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { amenities, legend } from '../data/site'
import { Heading } from './ui'

const chips = legend.filter((l) => !/STP|sump|Collection|Entry/i.test(l))

export default function Amenities() {
  const root = useRef()
  const track = useRef()
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current
        const dist = () => el.scrollWidth - window.innerWidth + 48
        gsap.to(el, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: '.am-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1 },
        })
        gsap.utils.toArray('.am-card img', el).forEach((im) => {
          gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.am-pin', start: 'top top', end: () => '+=' + dist(), scrub: true } })
        })
      })
    },
    { scope: root }
  )

  return (
    <section id="amenities" ref={root} className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:pt-28">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Heading
            light
            eyebrow="Impressive amenities for modern life"
            title="Relaxation,"
            accent="reimagined."
          />
          <p data-reveal className="leading-relaxed text-white/70">
            Discover amenities designed for a lifestyle of comfort and elegance. Our amenities are curated to provide an elevated living experience, blending comfort, convenience, and sophistication. Enjoy spaces crafted for relaxation, recreation, and rejuvenation.
          </p>
        </div>
      </div>

      <div className="am-pin relative flex items-center lg:h-screen">
        <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:px-6 lg:overflow-visible lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pb-0">
          {amenities.map((a, n) => (
            <article
              key={a.title}
              className="am-card group relative h-[440px] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[28px] sm:w-[360px] lg:h-[68vh] lg:w-[min(30vw,440px)]"
            >
              <img src={a.img} alt={a.title} loading="lazy" style={{ objectPosition: a.pos || '50% 50%' }} className="absolute inset-0 h-full w-[116%] max-w-none -translate-x-[7%] object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-sm text-gold-light">{String(n + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 font-display text-3xl leading-tight">{a.title}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 max-lg:max-h-20 max-lg:opacity-100">{a.note}</p>
              </div>
              <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/30 px-3 py-1 text-[10px] uppercase tracking-[0.25em] backdrop-blur">*Artistic impression</span>
            </article>
          ))}
          <div className="hidden w-8 shrink-0 lg:block" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 md:pb-28">
        <p data-reveal className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold-light"><Sparkles size={15} /> Everything in the campus</p>
        <ul data-reveal="stagger" className="flex flex-wrap gap-2.5">
          {chips.map((c) => (
            <li key={c} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition hover:border-gold hover:text-gold-light">{c}</li>
          ))}
          <li className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80">Pool deck</li>
          <li className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80">Covered car parking</li>
        </ul>
      </div>
    </section>
  )
}
