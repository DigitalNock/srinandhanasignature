import { useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { img, legend } from '../data/site'
import { Heading, Lightbox } from './ui'

export default function MasterPlan() {
  const root = useRef()
  const [open, setOpen] = useState(false)
  useReveal(root)

  return (
    <section id="master-plan" ref={root} className="paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="Master plan" title="A campus planned around" accent="open space." text="Parking is in the basement, so the ground is left for pools, courts, play areas and a 6 ft jogging track that runs around the whole site." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <button
            data-reveal="img"
            onClick={() => setOpen(true)}
            className="group relative overflow-hidden rounded-[28px] border border-gold/20 bg-white shadow-2xl shadow-ink/10"
            aria-label="Open master plan full screen"
          >
            <img src={img('plans/master-plan.webp')} alt="Sri Nandana Signature basement and site master plan" width={3000} height={2379} loading="lazy" className="h-auto w-full transition duration-700 group-hover:scale-[1.03]" />
            <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs text-white backdrop-blur transition group-hover:bg-gold group-hover:text-ink">
              <Maximize2 size={14} /> View full screen
            </span>
          </button>

          <div>
            <p data-reveal className="text-xs uppercase tracking-[0.3em] text-gold-deep">Legend</p>
            <ol data-reveal="stagger" className="mt-5 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {legend.map((l, i) => (
                <li key={l} className="flex items-center gap-3 border-b border-ink/10 py-2.5 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-grad text-xs font-bold text-ink">{i + 1}</span>
                  {l}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <Lightbox open={open} onOpenChange={setOpen} zoomable items={[{ src: img('plans/master-plan.webp'), title: 'Master plan · Basement plan' }]} />
    </section>
  )
}
