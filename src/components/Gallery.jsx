import { useMemo, useRef, useState } from 'react'
import { Expand } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { gallery } from '../data/site'
import { Heading, Lightbox } from './ui'

const cats = ['All', ...new Set(gallery.map((g) => g.cat))]

export default function Gallery() {
  const root = useRef()
  const [cat, setCat] = useState('All')
  const [box, setBox] = useState({ open: false, i: 0 })
  useReveal(root)
  const list = useMemo(() => gallery.filter((g) => cat === 'All' || g.cat === cat), [cat])

  return (
    <section id="gallery" ref={root} className="bg-sand/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading eyebrow="Gallery" title="Live contemporary," accent="live Signature." />
          <div data-reveal className="no-scrollbar flex gap-2 overflow-x-auto">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${cat === c ? 'border-ink bg-ink text-gold-light' : 'border-ink/15 hover:border-ink/40'}`}>{c}</button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[280px] md:grid-cols-3">
          {list.map((g, i) => (
            <button
              key={g.src}
              onClick={() => setBox({ open: true, i })}
              className={`group relative overflow-hidden rounded-3xl ${cat === 'All' ? g.span || '' : ''}`}
              style={{ animation: `popIn .6s ${i * 0.04}s both cubic-bezier(.16,1,.3,1)` }}
            >
              <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-left text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light">{g.cat}</p>
                  <p className="font-display text-2xl">{g.title}</p>
                </div>
                <span className="rounded-full bg-white/15 p-2 opacity-0 backdrop-blur transition group-hover:opacity-100"><Expand size={16} /></span>
              </div>
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink/50">*All images are artistic impressions.</p>
      </div>
      <Lightbox open={box.open} onOpenChange={(o) => setBox((b) => ({ ...b, open: o }))} items={list} index={box.i} onIndex={(i) => setBox((b) => ({ ...b, i }))} />
    </section>
  )
}
