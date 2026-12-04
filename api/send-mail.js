// Vercel serverless function: POST /api/send-mail
// Emails website enquiries over SMTP. No npm packages needed (uses Node's built-in tls/net).
//
// Set these in Vercel > Project > Settings > Environment Variables, then redeploy:
//   SMTP_HOST    smtp.hostinger.com   (or smtp.gmail.com)
//   SMTP_PORT    465                  (465 = SSL, 587 = STARTTLS)
//   SMTP_USER    enquiry@yourdomain.com   (or your Gmail address)
//   SMTP_PASS    mailbox password         (Gmail: a 16-letter App Password)
//   MAIL_TO      info@spacez.in
//   MAIL_CC      your DigitalNock address  (optional, comma separated)
//   MAIL_FROM    optional, defaults to SMTP_USER
import net from 'node:net'
import tls from 'node:tls'
import crypto from 'node:crypto'

const env = (k, d = '') => (process.env[k] ?? d).trim()
const list = (v) => v.split(',').map((s) => s.trim()).filter((s) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s))

const clean = (v, max = 200) =>
  String(typeof v === 'string' ? v : '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\x00-\x09\x0B-\x1F\x7F]/g, '')
    .trim()
    .slice(0, max)
const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ')
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' })

  let b = req.body
  if (typeof b === 'string') { try { b = JSON.parse(b) } catch { b = {} } }
  b = b || {}

  // honeypot: bots fill the hidden "website" field
  if (clean(b.website)) return res.status(200).json({ ok: true })

  const name = oneLine(b.name, 80)
  let phone = String(b.phone ?? '').replace(/\D/g, '')
  if (phone.length > 10 && phone.startsWith('91')) phone = phone.slice(2)
  const email = oneLine(b.email, 120)
  const interest = oneLine(b.interest, 60)
  const unit = oneLine(b.unit, 160)
  const message = clean(b.message, 1500)
  const source = oneLine(b.source || 'Website', 80)
  const page = oneLine(b.page, 300)

  if (name.length < 2) return res.status(422).json({ ok: false, error: 'Please enter your name.' })
  if (!/^[6-9]\d{9}$/.test(phone)) return res.status(422).json({ ok: false, error: 'Please enter a valid 10-digit mobile number.' })
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(422).json({ ok: false, error: 'Please enter a valid email address.' })

  const cfg = {
    host: env('SMTP_HOST'),
    port: Number(env('SMTP_PORT', '465')),
    user: env('SMTP_USER'),
    pass: env('SMTP_PASS'),
    secure: env('SMTP_SECURE') || (env('SMTP_PORT', '465') === '465' ? 'ssl' : 'tls'),
    from: env('MAIL_FROM') || env('SMTP_USER'),
    to: list(env('MAIL_TO', 'info@spacez.in')),
    cc: list(env('MAIL_CC')),
  }
  if (!cfg.host || !cfg.user || !cfg.pass) {
    console.error('[send-mail] SMTP_HOST / SMTP_USER / SMTP_PASS are not set in Vercel environment variables')
    return res.status(500).json({ ok: false, error: 'Mail is not configured yet. Please call +91 9066 664 444.' })
  }

  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
  const rows = [
    ['Name', name], ['Mobile', '+91 ' + phone], ['Email', email || '—'], ['Interested in', interest || '—'],
    ['Unit', unit || '—'], ['Message', message || '—'], ['Form', source], ['Page', page || '—'], ['Received', when + ' IST'],
  ]
  const tr = rows.map(([k, v]) => {
    let val = esc(v).replace(/\n/g, '<br>')
    if (k === 'Mobile') val = `<a href="tel:+91${phone}" style="color:#9a7428">${val}</a>`
    if (k === 'Email' && email) val = `<a href="mailto:${esc(email)}" style="color:#9a7428">${val}</a>`
    return `<tr><td style="padding:10px 14px;border-bottom:1px solid #eee3cf;color:#7a6a55;font-size:13px;width:130px;vertical-align:top">${k}</td><td style="padding:10px 14px;border-bottom:1px solid #eee3cf;color:#1c1814;font-size:14px">${val}</td></tr>`
  }).join('')
  const html = `<!doctype html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:24px auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #eadfc9"><div style="background:#1c1814;padding:20px 24px"><div style="color:#e8cd8a;font-size:22px;font-family:Georgia,serif">Sri Nandana Signature</div><div style="color:#c9bda8;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin-top:4px">New website enquiry</div></div><table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">${tr}</table><div style="padding:18px 24px"><a href="tel:+91${phone}" style="display:inline-block;background:#c39a45;color:#1c1814;text-decoration:none;padding:10px 18px;border-radius:30px;font-weight:bold;font-size:13px">Call now</a> <a href="https://wa.me/91${phone}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:10px 18px;border-radius:30px;font-weight:bold;font-size:13px;margin-left:6px">WhatsApp</a></div></div></body></html>`
  const text = 'New enquiry – Sri Nandana Signature\n\n' + rows.map(([k, v]) => `${(k + ':').padEnd(15)}${v}`).join('\n')

  try {
    await smtpSend(cfg, {
      subject: `New enquiry: ${name} (${interest || 'Sri Nandana Signature'})`,
      html, text,
      replyTo: email ? { name, email } : null,
    })
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('[send-mail]', e.message)
    return res.status(502).json({ ok: false, error: 'We could not send your enquiry right now. Please call +91 9066 664 444.' })
  }
}

/* ---------------- minimal SMTP client ---------------- */
function smtpSend(c, m) {
  return new Promise((resolve, reject) => {
    let sock
    let buf = ''
    let waiter = null
    const timer = setTimeout(() => fail(new Error('SMTP timeout')), 15000)
    const fail = (e) => { clearTimeout(timer); try { sock?.destroy() } catch { /* ignore */ } reject(e) }

    const onData = (d) => {
      buf += d.toString('utf8')
      // a complete reply ends with a line "NNN text\r\n" (space after the code)
      const lines = buf.split('\r\n')
      const done = lines.slice(0, -1).find((l) => /^\d{3} /.test(l))
      if (done && waiter) { const r = buf; buf = ''; const w = waiter; waiter = null; w(r) }
    }
    const read = () => new Promise((r) => { waiter = r; if (buf) onData('') })
    const expect = async (line, codes, label) => {
      if (line !== null) sock.write(line + '\r\n')
      const r = await read()
      if (!codes.includes(Number(r.slice(0, 3)))) throw new Error(`SMTP ${label || (line || '').split(' ')[0]} failed: ${r.trim()}`)
      return r
    }
    const attach = (s) => { sock = s; s.on('data', onData); s.on('error', fail) }

    const run = async () => {
      try {
        await expect(null, [220], 'greeting')
        await expect('EHLO srinandanasignature', [250])
        if (c.secure === 'tls') {
          await expect('STARTTLS', [220])
          sock.removeListener('data', onData)
          await new Promise((ok, no) => {
            const t = tls.connect({ socket: sock, servername: c.host }, ok)
            t.on('error', no)
            attach(t)
          })
          await expect('EHLO srinandanasignature', [250])
        }
        await expect('AUTH LOGIN', [334])
        await expect(Buffer.from(c.user).toString('base64'), [334], 'username')
        await expect(Buffer.from(c.pass).toString('base64'), [235], 'login (check SMTP_USER / SMTP_PASS)')
        await expect(`MAIL FROM:<${c.from}>`, [250])
        for (const r of [...c.to, ...c.cc]) await expect(`RCPT TO:<${r}>`, [250, 251])
        await expect('DATA', [354])

        const enc = (s) => `=?UTF-8?B?${Buffer.from(s).toString('base64')}?=`
        const b64 = (s) => Buffer.from(s).toString('base64').replace(/.{76}/g, '$&\r\n')
        const boundary = 'b_' + crypto.randomBytes(12).toString('hex')
        const domain = c.from.split('@')[1] || 'localhost'
        const h = [
          `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
          `From: ${enc('Sri Nandana Signature Website')} <${c.from}>`,
          `To: ${c.to.join(', ')}`,
          ...(c.cc.length ? [`Cc: ${c.cc.join(', ')}`] : []),
          ...(m.replyTo ? [`Reply-To: ${enc(m.replyTo.name)} <${m.replyTo.email}>`] : []),
          `Subject: ${enc(m.subject)}`,
          `Message-ID: <${crypto.randomBytes(10).toString('hex')}@${domain}>`,
          'MIME-Version: 1.0',
          `Content-Type: multipart/alternative; boundary="${boundary}"`,
        ]
        const body =
          `--${boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64(m.text)}\r\n` +
          `--${boundary}\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64(m.html)}\r\n` +
          `--${boundary}--`
        sock.write(h.join('\r\n') + '\r\n\r\n' + body + '\r\n.\r\n')
        await expect(null, [250], 'message')
        sock.write('QUIT\r\n')
        clearTimeout(timer)
        sock.end()
        resolve()
      } catch (e) { fail(e) }
    }

    if (c.secure === 'ssl') {
      const s = tls.connect({ host: c.host, port: c.port, servername: c.host }, run)
      attach(s)
    } else {
      const s = net.connect({ host: c.host, port: c.port }, run)
      attach(s)
    }
  })
}
