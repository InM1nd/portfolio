import { createHash } from 'node:crypto'
import nodemailer from 'nodemailer'
import { encodeResult, junkReason, scan } from '../src/components/classic/console/scan'
import { reportHtml } from './_mail'

/**
 * POST /api/report/ — the JD scanner's "Send to Oleksandr".
 * The only server code in an otherwise static site. Mails the owner through Gmail SMTP
 * (env GMAIL_USER + GMAIL_APP_PASSWORD, optional MAIL_TO inbox; set in the Vercel dashboard — never in the repo).
 * Nothing from the client is trusted: the scan is re-run here from the submitted JD text.
 */

type Req = { method?: string; headers: Record<string, string | string[] | undefined>; body?: unknown }
type Res = { status: (n: number) => Res; json: (b: unknown) => void; setHeader: (k: string, v: string) => void }

const ORIGIN = /^(https:\/\/(inm1nd\.vercel\.app|portfolio-[a-z0-9]+-inm1nds-projects\.vercel\.app)|http:\/\/localhost:\d+)$/
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]+\.[a-z]{2,}$/i
const MAX_BODY = 24_000

// ponytail: in-memory limits are per function instance (no KV on Hobby) — best effort; move to Upstash/Edge Config if spam gets through.
const perIp = new Map<string, number[]>()
const seen = new Map<string, number>()
let day = { key: '', n: 0 }
const HOUR = 3_600_000

function limited(ip: string): boolean {
  const now = Date.now()
  const today = new Date().toISOString().slice(0, 10)
  if (day.key !== today) day = { key: today, n: 0 }
  if (day.n >= 25) return true
  const hits = (perIp.get(ip) ?? []).filter((t) => now - t < HOUR)
  if (hits.length >= 3) return true
  hits.push(now)
  perIp.set(ip, hits)
  day.n++
  return false
}

const one = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\r/g, '').trim().slice(0, max) : '')
const line = (v: string) => v.replace(/[\n\t]+/g, ' ').trim()

export default async function handler(req: Req, res: Res) {
  res.setHeader('cache-control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const origin = String(req.headers.origin ?? '')
  if (!ORIGIN.test(origin)) return res.status(403).json({ error: 'forbidden' })
  if (Number(req.headers['content-length'] ?? 0) > MAX_BODY) return res.status(413).json({ error: 'too large' })

  const b = (typeof req.body === 'object' && req.body) || {}
  const body = b as Record<string, unknown>

  // bots: honeypot filled or submitted faster than a person can type → pretend it worked
  if (one(body.website, 200) || !(Number(body.elapsed) >= 4000)) return res.status(200).json({ ok: true })

  const email = one(body.email, 120)
  const company = line(one(body.company, 120))
  const message = one(body.message, 2000)
  const jd = one(body.jd, 20_000)
  if (!EMAIL.test(email)) return res.status(422).json({ error: 'that email address does not look right.' })
  if (company.length < 2) return res.status(422).json({ error: 'add the company and role.' })
  if (message.length < 20) return res.status(422).json({ error: 'add a short note (a sentence or two).' })
  const junk = junkReason(jd)
  if (junk) return res.status(422).json({ error: junk })

  const user = process.env.GMAIL_USER, pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return res.status(503).json({ error: 'sending is not set up yet — use your mail app instead.' })

  const fwd = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || 'unknown'
  if (limited(fwd)) return res.status(429).json({ error: 'too many sends from here — use your mail app instead.' })

  const sig = createHash('sha256').update(email.toLowerCase() + jd).digest('hex')
  if (Date.now() - (seen.get(sig) ?? 0) < 24 * HOUR) return res.status(200).json({ ok: true }) // same JD from same person: already delivered
  seen.set(sig, Date.now())

  const r = scan(jd)
  const total = r.hits.length + r.gaps.length
  const site = origin.startsWith('http://localhost') ? 'https://inm1nd.vercel.app' : origin
  const link = `${site}/#report=${encodeResult(r)}`
  const text = [
    `From: ${email}`,
    `Company · role: ${company}`,
    '',
    message,
    '',
    '──── scan ────',
    `Role: ${r.title}`,
    `Match: ${r.hits.length} of ${total} requirements on record`,
    r.lamps.length ? `Location / language: ${r.lamps.map((l) => `${l.label} (${l.tone})`).join(' · ')}` : '',
    `On record: ${r.hits.map((h) => h.name).join(', ') || '—'}`,
    r.gaps.length ? `Not on record: ${r.gaps.join(', ')}` : '',
    `Full report: ${link}`,
    '',
    '──── job description ────',
    jd,
  ].join('\n')

  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: `"${email.replace(/"/g, "")} via JD scanner" <${user}>`, // Gmail forces the address; the name shows who wrote
      to: process.env.MAIL_TO || user,
      replyTo: email,
      subject: `[JD scan] ${company} — ${line(r.title)}`.slice(0, 160),
      text,
      html: reportHtml({ email, company, message, jd, r, link }),
    })
  } catch {
    seen.delete(sig)
    return res.status(502).json({ error: 'could not send right now — use your mail app instead.' })
  }
  return res.status(200).json({ ok: true })
}
