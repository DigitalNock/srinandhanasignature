import { useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowRight, Clock, Mail, MessageCircle, Phone, X } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { img, project } from '../data/site'
import EnquiryForm from './EnquiryForm'

function ContactCard({ href, icon: Icon, title, text, external }) {
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
      className="group flex items-center gap-4 rounded-3xl border border-gold/20 bg-white p-4 shadow-lg shadow-ink/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-gold-deep transition group-hover:bg-gold-grad group-hover:text-ink"><Icon size={21} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-[0.25em] text-ink/50">{title}</p>
        <p className="break-words font-display text-xl sm:text-2xl">{text}</p>
      </div>
      <ArrowRight size={19} className="shrink-0 text-ink/30 transition group-hover:translate-x-1 group-hover:text-gold" />
    </a>
  )
}

export default function Enquiry() {
  const root = useRef()
  useReveal(root)

  return (
    <section id="enquiry" ref={root} className="paper relative overflow-hidden py-20 md:py-28">
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <div data-reveal="stagger">
            <p className="eyebrow">Enquire now</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">Think big. Get the space you <em className="text-gold-grad">truly deserve.</em></h2>
            <p className="mt-5 max-w-md text-ink/70">Share your details for pricing, availability, floor plans and a site visit. Our team will call you back.</p>
          </div>
          <div data-reveal="img" className="mt-8 overflow-hidden rounded-[28px] shadow-xl shadow-ink/15">
            <img src={img('amenities/tennis.webp')} alt="Family on the sports court at Sri Nandana Signature" loading="lazy" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div data-reveal="stagger" className="mt-6 grid gap-3">
            <ContactCard href={project.phoneHref} icon={Phone} title="For booking, call" text={project.phone} />
            <ContactCard href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent('Hi, I am interested in Sri Nandana Signature. Please share details.')}`} icon={MessageCircle} title="WhatsApp" text="Chat with sales" external />
            <ContactCard href={`mailto:${project.email}`} icon={Mail} title="Email" text={project.email} />
          </div>
        </div>

        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-ink p-6 text-white shadow-2xl shadow-ink/30 sm:p-10 lg:sticky lg:top-24">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative">
            <img src={img('logo-signature.webp')} alt="" className="h-14 w-auto" />
            <h3 className="mt-5 font-display text-3xl sm:text-4xl">Book a callback</h3>
            <p className="mb-7 mt-1 flex items-center gap-2 text-sm text-white/60"><Clock size={14} /> It takes less than a minute.</p>
            <EnquiryForm source="Enquiry section" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Popup used by every "Enquire" button on the page */
export function EnquiryModal() {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState(null)

  useEffect(() => {
    const on = (e) => { setPrefill({ ...(e.detail || {}), t: Date.now() }); setOpen(true) }
    addEventListener('enquire', on)
    // auto popup once, 25s after landing (not on repeat visits in the same session)
    const t = setTimeout(() => {
      try { if (sessionStorage.getItem('sns-popup')) return; sessionStorage.setItem('sns-popup', '1') } catch { /* storage blocked */ }
      if (!document.querySelector('[role="dialog"]')) { setPrefill({ t: Date.now() }); setOpen(true) }
    }, 25000)
    return () => { removeEventListener('enquire', on); clearTimeout(t) }
  }, [])

  const brochure = prefill?.brochure
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="dlg-overlay fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm" />
        <Dialog.Content aria-describedby={undefined} className="dlg-content fixed inset-0 z-[81] m-auto flex h-fit max-h-[92svh] w-[94vw] max-w-4xl overflow-hidden rounded-[28px] bg-ink text-white shadow-2xl outline-none">
          <div className="relative hidden w-[40%] shrink-0 md:block">
            <img src={img(brochure ? 'aerial.webp' : 'hero-day.webp')} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '60% 50%' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <img src={img('logo-signature.webp')} alt="" className="h-14 w-auto" />
              <p className="mt-3 text-sm text-white/75">2 & 3 BHK luxury apartments · Electronic City Phase-2</p>
            </div>
          </div>
          <div className="relative min-w-0 flex-1 overflow-y-auto p-6 sm:p-8">
            <Dialog.Close aria-label="Close" className="absolute right-4 top-4 rounded-full border border-white/20 p-2 transition hover:rotate-90 hover:bg-white/10"><X size={18} /></Dialog.Close>
            <Dialog.Title className="pr-10 font-display text-3xl sm:text-4xl">{brochure ? 'Get the e-brochure' : 'Enquire now'}</Dialog.Title>
            <p className="mb-6 mt-1 text-sm text-white/60">
              {prefill?.unit ? <>About <span className="text-gold-light">{prefill.unit}</span></> : brochure ? 'Share your details and the brochure opens right away.' : 'Pricing, availability and site visits.'}
            </p>
            <EnquiryForm key={prefill?.t} prefill={prefill} source="Popup form" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
