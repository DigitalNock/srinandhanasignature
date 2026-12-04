import { useRef, useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import { Building2, GraduationCap, Hospital, Landmark, MapPin, Maximize2, Navigation, TrainFront, Check, BadgeCheck } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { connectivity, img, nearbyTags, project } from '../data/site'
import { Heading, Lightbox } from './ui'

const tabIcons = { landmarks: Building2, banks: Landmark, hospitals: Hospital, education: GraduationCap, metro: TrainFront }

export default function Location() {
  const root = useRef()
  const [open, setOpen] = useState(false)
  useReveal(root)
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(project.mapQuery)}&output=embed`
  const dirHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(project.mapQuery)}`

  return (
    <section id="location" ref={root} className="paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="Connectivity · Prime location less than 5 km" title="Located at the central heart of" accent="Electronic City." text="Metro, IT parks, schools, hospitals, banks and malls are all within a short drive of Hilalige Road." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal="img" className="relative min-h-[360px] overflow-hidden rounded-[28px] shadow-2xl shadow-ink/15">
            <img src={img('aerial.webp')} alt="Aerial view of Sri Nandana Signature" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 pt-24 text-white">
              <p className="font-display text-3xl leading-tight sm:text-4xl">Discover the true essence of <em className="text-gold-light">luxury living</em></p>
            </div>
          </div>

          <Tabs.Root defaultValue="landmarks" className="rounded-[28px] border border-gold/20 bg-white p-5 shadow-xl shadow-ink/5 sm:p-7">
            <Tabs.List className="no-scrollbar flex gap-2 overflow-x-auto pb-1" aria-label="Nearby places">
              {connectivity.map((c) => {
                const Icon = tabIcons[c.id]
                return (
                  <Tabs.Trigger key={c.id} value={c.id} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm transition data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-gold-light">
                    <Icon size={15} /> {c.label}
                  </Tabs.Trigger>
                )
              })}
            </Tabs.List>
            {connectivity.map((c) => (
              <Tabs.Content key={c.id} value={c.id} className="mt-5 outline-none" style={{ animation: 'fadeIn .4s ease' }}>
                <ul className="divide-y divide-ink/10">
                  {c.items.map(([name, km]) => (
                    <li key={name} className="flex items-center justify-between gap-4 py-3">
                      <span className="flex items-center gap-3 text-sm sm:text-base"><MapPin size={16} className="shrink-0 text-gold" />{name}</span>
                      {km && <span className="shrink-0 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-gold-deep">{km}</span>}
                    </li>
                  ))}
                </ul>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>

        <ul data-reveal="stagger" className="mt-8 flex flex-wrap gap-2">
          {nearbyTags.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/70 px-3.5 py-1.5 text-xs text-ink/75"><Check size={13} className="text-gold" />{t}</li>
          ))}
        </ul>

        {/* neighbourhood + google map */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow">Explore the dynamic neighbourhood</p>
            <button onClick={() => setOpen(true)} className="group relative mt-4 block w-full overflow-hidden rounded-[28px] border border-gold/20 bg-white shadow-xl shadow-ink/5" aria-label="Open neighbourhood map full screen">
              <img src={img('neighbourhood-map.webp')} alt="Neighbourhood route map around Sri Nandana Signature" width={2400} height={2198} loading="lazy" className="h-auto w-full transition duration-700 group-hover:scale-[1.03]" />
              <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs text-white backdrop-blur"><Maximize2 size={14} /> Zoom map</span>
            </button>
          </div>
          <div data-reveal className="flex flex-col">
            <p className="eyebrow">Site address</p>
            <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-[28px] border border-gold/20 bg-white shadow-xl shadow-ink/5">
              <iframe title="Sri Nandana Signature location on Google Maps" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-[320px] w-full flex-1 border-0 grayscale-[30%]" />
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <p className="flex gap-2 text-sm leading-relaxed text-ink/75"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" />{project.address}</p>
                  <a href={dirHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-gold-light transition hover:bg-gold hover:text-ink">
                    <Navigation size={15} /> Get directions
                  </a>
                </div>
                <figure className="shrink-0 text-center">
                  <img src={img('qr-map.webp')} alt="QR code for the Google Map location" className="mx-auto h-28 w-28 rounded-xl border border-ink/10 object-cover object-top" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* stay close + loans */}
        <div className="mt-16 grid items-center gap-10 overflow-hidden rounded-[32px] bg-ink p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr]">
          <img data-reveal src={img('stay-close.webp')} alt="Stay close to everything: Infosys, Wipro, metro, malls and more around Electronic City" loading="lazy" width={1200} height={1182} className="mx-auto h-auto w-full max-w-md" />
          <div data-reveal="stagger">
            <p className="eyebrow light">Stay close to everything</p>
            <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Work, school, shopping and metro, <em className="text-gold-light">minutes away.</em></h3>
            <p className="mt-4 text-white/70">Hebbagodi metro is 1.2 km away, Biocon 1.5 km, and Infosys, HP, TCS and Wipro are around 3.5 km from home.</p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold/30 bg-white/[0.04] p-5">
              <BadgeCheck size={40} className="shrink-0 text-gold" />
              <div>
                <p className="font-display text-2xl">Loans approved</p>
                <p className="text-sm text-white/65">by all major banks & financial institutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Lightbox open={open} onOpenChange={setOpen} zoomable items={[{ src: img('neighbourhood-map.webp'), title: 'Explore the dynamic neighbourhood' }]} />
    </section>
  )
}
