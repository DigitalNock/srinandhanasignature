import { useEffect, useState } from 'react'
import { MessageCircle, Phone, CalendarCheck } from 'lucide-react'
import { project } from '../data/site'
import { enquire } from './ui'

const wa = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent('Hi, I am interested in Sri Nandana Signature. Please share details.')}`

export default function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <>
      {/* desktop: floating WhatsApp */}
      <a href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/25 transition duration-500 md:flex ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
        <span className="absolute inset-0 rounded-full bg-[#25d366]" style={{ animation: 'pulseRing 2s ease-out infinite' }} />
        <MessageCircle size={26} className="relative" />
      </a>

      {/* mobile: sticky action bar */}
      <div className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-ink/95 text-white backdrop-blur-lg transition duration-500 md:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <a href={project.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[11px]"><Phone size={19} className="text-gold" />Call</a>
        <a href={wa} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-[11px]"><MessageCircle size={19} className="text-[#25d366]" />WhatsApp</a>
        <button onClick={() => enquire({ interest: 'Site visit' })} className="flex flex-col items-center gap-1 bg-gold-grad py-2.5 text-[11px] font-semibold text-ink"><CalendarCheck size={19} />Site visit</button>
      </div>
    </>
  )
}
