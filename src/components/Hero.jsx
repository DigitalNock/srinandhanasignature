import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Download, MapPin, ShieldCheck } from 'lucide-react'
import { img, project } from '../data/site'
import { enquire, scrollToId, GoldButton } from './ui'

gsap.registerPlugin(ScrollTrigger)

const slides = [
  { src: img('hero-day.webp'), pos: '62% 60%', label: 'Day elevation' },
  { src: img('elevation-night.webp'), pos: '55% 60%', label: 'Evening elevation' },
]

export default function Hero() {
  const root = useRef()
  const tl = useRef()
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500)
    return () => clearInterval(t)
  }, [])

  useGSAP(
    () => {
      tl.current = gsap.timeline({ paused: true })
        .from('.h-kicker', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.h-word', { yPercent: 110, duration: 1.1, stagger: 0.06, ease: 'power4.out' }, '-=0.5')
        .from('.h-fade', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '-=0.7')
        .from('.h-bottom', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
      const play = () => tl.current.play()
      addEventListener('preloader-done', play, { once: true })

      gsap.to('.h-media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-copy', { yPercent: -25, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      return () => removeEventListener('preloader-done', play)
    },
    { scope: root }
  )

  const words = project.headline.split(' ')

  return (
    <section id="home" ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <div className="h-media absolute inset-0">
        {slides.map((s, n) => (
          <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ${n === i ? 'opacity-100' : 'opacity-0'}`}>
            <img
              src={s.src}
              alt={`Sri Nandana Signature ${s.label}`}
              className="h-full w-full object-cover"
              style={{ objectPosition: s.pos, animation: n === i ? 'kenburns 8s ease-out forwards' : 'none' }}
              fetchPriority={n === 0 ? 'high' : 'auto'}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      </div>

      <div className="h-copy relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-32 sm:px-6 md:pt-36">
        <p className="h-kicker eyebrow light">{project.kicker} · Electronic City Phase-2</p>
        <h1 className="mt-6 max-w-4xl font-display text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {words.map((w, n) => (
            <span key={n} className="inline-block overflow-hidden pb-2 align-bottom">
              <span className={`h-word inline-block pr-[0.22em] ${/Extraordinary|Lifestyle/.test(w) ? 'text-gold-grad italic' : ''}`}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="h-fade mt-5 font-display text-2xl italic text-gold-light sm:text-3xl">{project.tagline}</p>
        <p className="h-fade mt-4 flex max-w-xl items-start gap-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> {project.summary}
        </p>
        <div className="h-fade mt-8 flex flex-col gap-3 sm:flex-row">
          <GoldButton onClick={() => enquire()}>Book a site visit <ArrowRight size={17} /></GoldButton>
          <button
            onClick={() => enquire({ interest: 'E-Brochure', brochure: true })}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-medium backdrop-blur transition hover:border-gold hover:bg-white/10"
          >
            <Download size={17} /> Download e-brochure
          </button>
        </div>
      </div>

      <div className="h-bottom relative border-t border-white/10 bg-ink/40 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 md:grid-cols-4">
          {[
            ['2 & 3 BHK', 'Luxury apartments'],
            ['1130 – 1480', 'Sq.ft homes'],
            ['96', 'Flats · G+3'],
            ['56%', 'Open space'],
          ].map(([a, b]) => (
            <div key={b} className="py-4 md:py-5">
              <p className="font-display text-2xl text-gold-light sm:text-3xl">{a}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/55">{b}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/55 sm:px-6">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-gold" /> RERA No: {project.rera}</span>
          <button onClick={() => scrollToId('overview')} className="hidden items-center gap-2 uppercase tracking-[0.3em] sm:inline-flex">
            Scroll
            <span className="relative h-6 w-px overflow-hidden bg-white/20"><span className="absolute inset-x-0 top-0 h-2 bg-gold" style={{ animation: 'scrollLine 1.8s ease-in-out infinite' }} /></span>
          </button>
        </div>
      </div>
    </section>
  )
}
