import { useEffect, useId, useRef, useState } from 'react'
import gsap from 'gsap'
import { AlertCircle, ArrowRight, Check, Loader2 } from 'lucide-react'
import { project } from '../data/site'

const interests = ['2 BHK', '3 BHK', 'Site visit', 'Not sure yet']

// also read by src/thank-you.jsx
const THANKYOU_KEY = 'sns_thankyou'

const digits = (v) => String(v ?? '').replace(/\D/g, '')
const cleanPhone = (v) => {
  let d = digits(v)
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2)
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1)
  return d.slice(0, 10)
}
const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name'
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a valid 10-digit mobile number'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address'
  if (!v.consent) e.consent = 'Please allow us to contact you'
  return e
}

function Field({ id, pre = '', label, error, optional, dark, as = 'input', ...p }) {
  const Tag = as
  const fid = `${pre}${id}`
  return (
    <div data-field={id}>
      <div className="relative">
        <Tag
          id={fid}
          name={id}
          placeholder=" "
          aria-invalid={!!error}
          className={`peer w-full rounded-2xl border px-4 pb-2.5 pt-6 text-base outline-none transition ${as === 'textarea' ? 'min-h-24 resize-none' : ''} ${
            dark ? 'bg-white/[0.06] text-white focus:bg-white/[0.09]' : 'bg-white text-ink'
          } ${error ? 'border-red-400' : dark ? 'border-white/15 focus:border-gold' : 'border-ink/15 focus:border-gold'}`}
          {...p}
        />
        <label
          htmlFor={fid}
          className={`pointer-events-none absolute left-4 top-4 transition-all duration-300 peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest ${dark ? 'text-white/50' : 'text-ink/50'}`}
        >
          {label}{optional && <span className="normal-case tracking-normal"> (optional)</span>}
        </label>
      </div>
      {error && <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"><AlertCircle size={13} /> {error}</p>}
    </div>
  )
}

const blank = { name: '', phone: '', email: '', interest: '', message: '', consent: true, website: '' } // website = honeypot

/**
 * The enquiry form used in the Enquiry section and in the popup.
 * Posts JSON to /send-mail.php which emails the lead to the sales team.
 */
export default function EnquiryForm({ dark = true, prefill, source = 'Website enquiry form', onDone }) {
  const root = useRef()
  const [v, setV] = useState(blank)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverErr, setServerErr] = useState('')
  const wantsBrochure = !!prefill?.brochure
  const pre = useId().replace(/:/g, '') + '-'

  useEffect(() => {
    if (!prefill) return
    setV((s) => ({
      ...s,
      interest: interests.includes(prefill.interest) ? prefill.interest : s.interest,
      message: prefill.unit ? `I'm interested in ${prefill.unit}.` : prefill.interest && !interests.includes(prefill.interest) ? `Interested in: ${prefill.interest}` : s.message,
    }))
  }, [prefill])

  const set = (k) => (e) => {
    const val = k === 'phone' ? cleanPhone(e.target.value) : k === 'consent' ? e.target.checked : e.target.value
    const next = { ...v, [k]: val }
    setV(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(v)) }
  const show = (k) => (touched[k] ? errors[k] : undefined)

  const submit = async (e) => {
    e.preventDefault()
    setServerErr('')
    const errs = validate(v)
    setErrors(errs)
    setTouched({ name: true, phone: true, email: true, consent: true })
    const bad = Object.keys(errs)
    if (bad.length) {
      bad.forEach((k) => {
        const el = root.current.querySelector(`[data-field="${k}"]`)
        if (el) gsap.fromTo(el, { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.25)' })
      })
      root.current.querySelector(`[data-field="${bad[0]}"] input, [data-field="${bad[0]}"] textarea`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const payload = JSON.stringify({
        name: v.name.trim(),
        phone: v.phone,
        email: v.email.trim(),
        interest: v.interest,
        message: v.message.trim(),
        website: v.website,
        source: wantsBrochure ? `${source} (e-brochure download)` : source,
        page: window.location.href,
        unit: prefill?.unit || '',
      })
      let data = null
      for (const url of project.endpoints) {
        let res
        try {
          res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: payload })
        } catch { continue }
        const json = await res.json().catch(() => null)
        // endpoint missing on this host (404/405 or a non-JSON page) -> try the next one
        if (!json) continue
        data = json
        if (!res.ok || !json.ok) throw new Error(json.error || 'send failed')
        break
      }
      if (!data) throw new Error('send failed')
      // success -> go to the separate thank-you page (/thank-you/)
      setStatus('redirecting')
      try {
        sessionStorage.setItem(THANKYOU_KEY, JSON.stringify({
          name: v.name.trim(),
          phone: v.phone,
          interest: v.interest,
          unit: prefill?.unit || '',
          brochure: wantsBrochure,
        }))
      } catch { /* storage blocked – the page still shows a general thank-you */ }
      onDone?.()
      window.location.assign(`${import.meta.env.BASE_URL}thank-you/`)
    } catch (err) {
      setStatus('idle')
      setServerErr(
        err.message && err.message !== 'send failed' && !/fetch|JSON|network/i.test(err.message)
          ? err.message
          : `Could not send right now. Please call us on ${project.phone} or use WhatsApp.`
      )
    }
  }

  return (
    <form ref={root} onSubmit={submit} noValidate className="space-y-4">
      <Field pre={pre} dark={dark} id="name" label="Full name" value={v.name} onChange={set('name')} onBlur={blur('name')} error={show('name')} autoComplete="name" />
      <Field pre={pre} dark={dark} id="phone" label="Mobile number" type="tel" inputMode="numeric" value={v.phone} onChange={set('phone')} onBlur={blur('phone')} error={show('phone')} autoComplete="tel-national" />
      <Field pre={pre} dark={dark} id="email" label="Email" type="email" optional value={v.email} onChange={set('email')} onBlur={blur('email')} error={show('email')} autoComplete="email" />

      <div>
        <p className={`mb-2.5 text-[11px] uppercase tracking-[0.25em] ${dark ? 'text-white/50' : 'text-ink/50'}`}>I’m interested in</p>
        <div role="radiogroup" className="flex flex-wrap gap-2">
          {interests.map((o) => {
            const on = v.interest === o
            return (
              <button
                key={o} type="button" role="radio" aria-checked={on}
                onClick={() => setV((s) => ({ ...s, interest: on ? '' : o }))}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition ${
                  on ? 'border-gold bg-gold text-ink' : dark ? 'border-white/20 text-white/70 hover:border-white/50' : 'border-ink/15 text-ink/70 hover:border-ink/40'
                }`}
              >
                {on && <Check size={13} />}{o}
              </button>
            )
          })}
        </div>
      </div>

      <Field pre={pre} dark={dark} as="textarea" id="message" label="Message" optional value={v.message} onChange={set('message')} rows={3} />

      {/* honeypot – hidden from people, bots fill it */}
      <input type="text" name="website" value={v.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label data-field="consent" className={`flex cursor-pointer items-start gap-3 text-xs leading-relaxed ${dark ? 'text-white/60' : 'text-ink/60'}`}>
        <input id={`${pre}consent`} type="checkbox" checked={v.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 shrink-0 accent-[#c39a45]" />
        I authorise Sri Nandana Infra and its representatives to contact me by call, SMS, WhatsApp or email about this project.
      </label>
      {show('consent') && <p role="alert" className="-mt-2 text-xs text-red-400">{errors.consent}</p>}

      {serverErr && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-400">
          <AlertCircle size={16} className="mt-0.5 shrink-0" /> {serverErr}
        </p>
      )}

      <button type="submit" disabled={status === 'sending' || status === 'redirecting'} className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-grad py-4 font-semibold text-ink shadow-lg shadow-gold/25 transition hover:shadow-xl disabled:opacity-80">
        {status === 'sending' ? (<><Loader2 size={18} className="animate-spin" /> Sending…</>) : status === 'redirecting' ? (<><Check size={18} /> Thank you! Redirecting…</>) : (<>{wantsBrochure ? 'Get the e-brochure' : 'Request a callback'} <ArrowRight size={18} className="transition group-hover:translate-x-1" /></>)}
      </button>
    </form>
  )
}
