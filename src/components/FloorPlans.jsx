import { useMemo, useRef, useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import { ArrowRight, Compass, Maximize2, Ruler } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { isometric, plans, units } from '../data/site'
import { Heading, Lightbox, enquire, GoldButton } from './ui'

const Pill = ({ on, children, ...p }) => (
  <button
    {...p}
    className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${on ? 'border-ink bg-ink text-gold-light' : 'border-ink/15 text-ink/70 hover:border-ink/40'}`}
  >
    {children}
  </button>
)

function AreaTable() {
  const [type, setType] = useState('All')
  const [block, setBlock] = useState('All')
  const [facing, setFacing] = useState('All')
  const list = useMemo(
    () => units.filter((u) => (type === 'All' || u.type === type) && (block === 'All' || u.block === block) && (facing === 'All' || u.facing === facing)),
    [type, block, facing]
  )

  return (
    <div data-reveal className="mt-16 overflow-hidden rounded-[28px] border border-gold/20 bg-white shadow-xl shadow-ink/5">
      <div className="flex flex-col gap-5 border-b border-gold/15 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Area statement</p>
          <h3 className="mt-2 font-display text-3xl sm:text-4xl">Find your home</h3>
          <p className="mt-1 text-sm text-ink/60">Typical floor · areas in sq.ft · {list.length} of {units.length} units</p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">{['All', '2 BHK', '3 BHK'].map((t) => <Pill key={t} on={type === t} onClick={() => setType(t)}>{t}</Pill>)}</div>
          <div className="flex flex-wrap gap-2">
            {['All', 'A', 'B'].map((b) => <Pill key={b} on={block === b} onClick={() => setBlock(b)}>{b === 'All' ? 'Both blocks' : `Block ${b}`}</Pill>)}
            <span className="mx-1 hidden w-px bg-ink/15 sm:block" />
            {['All', 'North', 'East', 'West'].map((f) => <Pill key={f} on={facing === f} onClick={() => setFacing(f)}>{f === 'All' ? 'Any facing' : f}</Pill>)}
          </div>
        </div>
      </div>
      <div data-lenis-prevent className="max-h-[520px] overflow-auto">
        <table className="w-full min-w-[600px] whitespace-nowrap text-left text-sm">
          <thead className="sticky top-0 z-10 bg-sand text-[11px] uppercase tracking-[0.2em] text-ink/60">
            <tr><th className="px-5 py-3 sm:px-8">Flat no.</th><th className="px-3 py-3">Block</th><th className="px-3 py-3">Area</th><th className="px-3 py-3">Type</th><th className="px-3 py-3">Facing</th><th className="px-5 py-3 text-right sm:px-8"></th></tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.no} className="group border-t border-ink/5 transition hover:bg-cream">
                <td className="px-5 py-3.5 font-display text-xl sm:px-8">{u.no}</td>
                <td className="px-3 py-3.5">Block {u.block}</td>
                <td className="px-3 py-3.5 font-semibold">{u.area.toLocaleString('en-IN')} sq.ft</td>
                <td className="px-3 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${u.type === '2 BHK' ? 'bg-sand text-gold-deep' : 'bg-ink text-gold-light'}`}>{u.type}</span></td>
                <td className="px-3 py-3.5"><span className="inline-flex items-center gap-1.5"><Compass size={14} className="text-gold" />{u.facing}</span></td>
                <td className="px-5 py-3.5 text-right sm:px-8">
                  <button
                    onClick={() => enquire({ interest: u.type, unit: `Flat ${u.no} (Block ${u.block}, ${u.area} sq.ft, ${u.facing})` })}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/40 px-3 py-1.5 text-xs font-semibold text-gold-deep transition group-hover:bg-gold group-hover:text-ink"
                  >
                    Enquire <ArrowRight size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={6} className="px-8 py-10 text-center text-ink/50">No units match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function FloorPlans() {
  const root = useRef()
  const [tab, setTab] = useState(plans[0].id)
  const [box, setBox] = useState({ open: false, i: 0, items: [] })
  useReveal(root)

  const planItems = plans.map((p) => ({ src: p.src, title: p.title }))
  const isoItems = isometric.map((u) => ({ src: u.src, title: `${u.unit} · ${u.area} sq.ft · ${u.type} · ${u.facing} facing` }))

  return (
    <section id="floor-plans" ref={root} className="bg-sand/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading eyebrow="Floor plans" title="Thoughtful layouts," accent="no common walls." text="Two blocks, 24 homes on every floor, with 2 BHK homes from 1130 to 1200 sq.ft and 3 BHK homes from 1345 to 1480 sq.ft." />
          <GoldButton data-reveal onClick={() => enquire({ interest: 'Floor plans & pricing' })} className="self-start lg:self-auto">Get price sheet <ArrowRight size={17} /></GoldButton>
        </div>

        <Tabs.Root value={tab} onValueChange={setTab} className="mt-12">
          <Tabs.List data-reveal className="no-scrollbar flex gap-2 overflow-x-auto" aria-label="Floor plans">
            {plans.map((p) => (
              <Tabs.Trigger key={p.id} value={p.id} className="shrink-0 rounded-full border border-ink/15 px-5 py-2.5 text-sm transition data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-gold-light">
                {p.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {plans.map((p, i) => (
            <Tabs.Content key={p.id} value={p.id} className="mt-6 outline-none" style={{ animation: 'fadeIn .5s ease' }}>
              <button
                onClick={() => setBox({ open: true, i, items: planItems })}
                className="group relative block w-full overflow-hidden rounded-[28px] border border-gold/20 bg-white p-2 shadow-2xl shadow-ink/10 sm:p-4"
                aria-label={`Open ${p.title} full screen`}
              >
                <img src={p.src} alt={p.title} loading="lazy" className="w-full rounded-2xl" style={{ aspectRatio: p.ratio }} />
                <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs text-white backdrop-blur transition group-hover:bg-gold group-hover:text-ink">
                  <Maximize2 size={14} /> Zoom plan
                </span>
              </button>
              <p className="mt-3 text-sm text-ink/60">{p.note} Tap the plan to zoom in on room dimensions.</p>
            </Tabs.Content>
          ))}
        </Tabs.Root>

        {/* isometric */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div data-reveal="stagger" className="lg:sticky lg:top-28">
            <p className="eyebrow">Isometric view</p>
            <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Discover the art of <em className="text-gold-grad">refined living</em> in our luxury apartments.</h3>
            <p className="mt-5 leading-relaxed text-ink/70">Experience luxury at every turn with Sri Nandana Signature premium interior features.</p>
            <p className="mt-3 leading-relaxed text-ink/70">From designer kitchens equipped with modern appliances to spacious bedrooms and elegant bathrooms, every corner exudes style and sophistication.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {isometric.map((u, i) => (
              <article key={u.unit} data-reveal className="overflow-hidden rounded-[28px] border border-gold/20 bg-white shadow-xl shadow-ink/5">
                <button onClick={() => setBox({ open: true, i, items: isoItems })} className="group relative block w-full bg-cream p-4" aria-label={`Open ${u.unit} isometric view`}>
                  <img src={u.src} alt={`${u.unit} isometric view`} loading="lazy" className="mx-auto h-[420px] w-auto object-contain transition duration-700 group-hover:scale-105" />
                  <span className="absolute right-4 top-4 rounded-full bg-ink/80 p-2 text-white"><Maximize2 size={14} /></span>
                </button>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-3xl">{u.unit}</h4>
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-gold-light">{u.type}</span>
                  </div>
                  <p className="mt-1 flex items-center gap-3 text-sm text-ink/60"><Ruler size={14} className="text-gold" />{u.area} sq.ft <Compass size={14} className="text-gold" />{u.facing} facing</p>
                  <dl className="mt-4 grid grid-cols-1 gap-x-4 text-[13px]">
                    {u.rooms.map(([k, v], n) => (
                      <div key={k + n} className="flex justify-between border-b border-dashed border-ink/10 py-1.5"><dt className="text-ink/60">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>
                    ))}
                  </dl>
                  <button onClick={() => enquire({ interest: u.type, unit: `${u.unit} (${u.area} sq.ft, ${u.type}, ${u.facing})` })} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:gap-3 transition-all">
                    Enquire about {u.unit} <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <AreaTable />
      </div>

      <Lightbox open={box.open} onOpenChange={(o) => setBox((b) => ({ ...b, open: o }))} items={box.items} index={box.i} onIndex={(i) => setBox((b) => ({ ...b, i }))} zoomable />
    </section>
  )
}
