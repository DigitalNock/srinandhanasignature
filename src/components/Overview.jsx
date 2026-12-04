import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Check, ShieldCheck } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { approvals, img, project, stats, welcome } from '../data/site'
import { enquire } from './ui'

function Counter({ value }) {
  const ref = useRef()
  useGSAP(() => {
    const m = String(value).match(/^(\d+)(.*)$/)
    if (!m) return
    const o = { v: 0 }
    gsap.to(o, {
      v: +m[1], duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      onUpdate: () => ref.current && (ref.current.textContent = Math.round(o.v) + m[2]),
    })
  })
  return <span ref={ref}>{value}</span>
}

export default function Overview() {
  const root = useRef()
  useReveal(root)

  return (
    <section id="overview" ref={root} className="paper relative overflow-hidden py-20 md:py-28">
      {/* marquee */}
      <div className="pointer-events-none absolute left-0 top-6 w-full overflow-hidden opacity-[0.05]">
        <div className="flex w-max whitespace-nowrap font-display text-[7rem] leading-none md:text-[11rem]" style={{ animation: 'marquee 40s linear infinite' }}>
          <span className="pr-12">Sri Nandana Signature · Sri Nandana Signature · </span>
          <span className="pr-12">Sri Nandana Signature · Sri Nandana Signature · </span>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative">
          <div data-reveal="img" className="overflow-hidden rounded-[28px] shadow-2xl shadow-ink/20">
            <img src={img('elevation-night.webp')} alt="Sri Nandana Signature evening elevation" loading="lazy" className="aspect-[4/3] w-full object-cover" style={{ objectPosition: '55% 60%' }} />
          </div>
          <div data-reveal className="absolute -bottom-8 right-4 max-w-[230px] rounded-3xl bg-ink p-5 text-white shadow-2xl sm:-right-6 sm:p-6">
            <p className="font-display text-5xl text-gold-light">48%</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">UDS · undivided share of land</p>
          </div>
          <div data-reveal className="absolute -left-3 -top-6 hidden overflow-hidden rounded-3xl border-4 border-cream shadow-xl sm:block">
            <img src={img('family-walk.webp')} alt="Family walking in the landscaped garden" loading="lazy" className="h-40 w-40 object-cover md:h-48 md:w-48" />
          </div>
        </div>

        <div>
          <div data-reveal="stagger">
            <p className="eyebrow">Welcome to</p>
            <img src={img('logo-signature.webp')} alt="Sri Nandana Signature" width={900} height={398} className="mt-4 h-auto w-64 sm:w-80" />
            <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl md:text-5xl">{welcome.title}</h2>
            {welcome.text.map((t) => (
              <p key={t} className="mt-4 leading-relaxed text-ink/70">{t}</p>
            ))}
          </div>
          <ul data-reveal="stagger" className="mt-8 grid gap-3 sm:grid-cols-2">
            {welcome.features.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-white/70 px-4 py-3 text-sm font-medium shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-grad text-ink"><Check size={15} strokeWidth={3} /></span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* key numbers */}
      <div className="relative mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div data-reveal="stagger" className="grid grid-cols-2 overflow-hidden rounded-[28px] border border-gold/20 bg-white/80 shadow-xl shadow-ink/5 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="border-b border-r border-gold/15 p-6 text-center">
              <p className="font-display text-5xl leading-none text-gold-grad">
                <Counter value={s.value} />{s.unit && <span className="ml-1 font-body text-sm font-semibold text-gold-deep">{s.unit}</span>}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-ink/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* approvals */}
      <div className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal="stagger">
            <p className="eyebrow">Approvals</p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">Every approval in place.</h3>
          </div>
          <p data-reveal className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs text-white/80">
            <ShieldCheck size={15} className="text-gold" /> RERA No: <span className="font-semibold text-gold-light">{project.rera}</span>
          </p>
        </div>
        <div data-reveal="stagger" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {approvals.map((a) => (
            <button
              key={a.title + a.sub}
              onClick={() => enquire({ interest: 'Approvals & documents' })}
              className="group flex flex-col items-center rounded-3xl border border-gold/20 bg-gradient-to-b from-white to-sand/60 p-6 text-center transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/20"
            >
              <img src={a.icon} alt="" loading="lazy" className="h-20 w-auto transition duration-500 group-hover:scale-110 group-hover:-rotate-3 sm:h-24" />
              <p className="mt-4 font-display text-2xl font-semibold">{a.title}</p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-gold-deep">{a.sub}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
