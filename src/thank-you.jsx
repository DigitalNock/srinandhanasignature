// Separate thank-you page shown after an enquiry: /thank-you/
import { StrictMode, useMemo } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, Check, Download, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { img, project } from './data/site'
import './index.css'

const THANKYOU_KEY = 'sns_thankyou' // same key as in components/EnquiryForm.jsx
const HOME = import.meta.env.BASE_URL

function readLead() {
  try { return JSON.parse(sessionStorage.getItem(THANKYOU_KEY) || 'null') } catch { return null }
}

function ThankYou() {
  const lead = useMemo(readLead, [])
  const first = lead?.name?.trim().split(' ')[0]
  const waText = lead
    ? `Hi, I just enquired about Sri Nandana Signature.\nName: ${lead.name}\nPhone: ${lead.phone}${lead.interest ? `\nInterested in: ${lead.interest}` : ''}${lead.unit ? `\nUnit: ${lead.unit}` : ''}`
    : 'Hi, I am interested in Sri Nandana Signature. Please share details.'

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-4 py-12 text-white">
      <img
        src={img('hero-day.webp')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        style={{ objectPosition: '62% 60%', animation: 'kenburns 10s ease-out forwards' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(28,24,20,.7)_0%,rgba(28,24,20,.96)_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />

      <div
        role="status"
        className="relative w-full max-w-xl rounded-[32px] border border-gold/25 bg-ink/80 px-6 py-10 text-center shadow-2xl shadow-black/40 backdrop-blur-md sm:px-10"
        style={{ animation: 'popIn .7s cubic-bezier(.16,1,.3,1) both' }}
      >
        <a href={HOME} aria-label="Sri Nandana Signature – home">
          <img src={img('logo-signature.webp')} alt="Sri Nandana Signature" className="mx-auto h-16 w-auto sm:h-20" />
        </a>

        <span
          className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-gold-grad text-ink shadow-xl shadow-gold/30"
          style={{ animation: 'popIn .6s .25s cubic-bezier(.34,1.56,.64,1) both' }}
        >
          <Check size={38} strokeWidth={2.5} />
        </span>

        <h1 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
          Thank you{first ? `, ${first}` : ''}!
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:text-base">
          We have received your details.{' '}
          {lead?.phone
            ? <>Our team will call you on <span className="whitespace-nowrap font-semibold text-gold-light">+91 {lead.phone}</span> shortly.</>
            : <>Our team will call you shortly.</>}
        </p>
        {lead?.unit && <p className="mx-auto mt-2 max-w-sm text-xs text-white/50">Enquiry for {lead.unit}</p>}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href={HOME} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-grad px-6 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-gold/25 transition hover:shadow-xl">
            <ArrowLeft size={17} /> Back to Home
          </a>
          {lead?.brochure && (
            <a href={project.brochure} target="_blank" rel="noreferrer" download className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-6 py-3.5 text-sm text-gold-light transition hover:bg-white/10">
              <Download size={17} /> Download e-brochure
            </a>
          )}
          <a href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm transition hover:bg-white/10">
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-white/55">
          <Phone size={15} className="text-gold" /> Need help right away?
          <a href={project.phoneHref} className="font-semibold text-gold-light">{project.phone}</a>
        </p>
      </div>

      <p className="relative mt-6 inline-flex items-center gap-1.5 text-center text-[11px] text-white/45">
        <ShieldCheck size={13} className="text-gold" /> RERA No: {project.rera}
      </p>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThankYou />
  </StrictMode>,
)
