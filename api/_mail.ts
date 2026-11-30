import { bySlug } from '../src/content/projects'
import type { ScanResult } from '../src/components/classic/console/scan'

/** HTML body for the scanner email. `_`-prefixed, so Vercel does not deploy it as a function. Every user string goes through esc(). */

const C = { bg: '#EAE6DF', card: '#F7F5F0', ink: '#1A1A1A', muted: '#57534C', line: '#D8D2C8', red: '#D7452E', redInk: '#B5371F', orange: '#F07C28', yellow: '#F2B33D', teal: '#2E6F73', tealInk: '#245A5E' }
const MONO = "'Space Mono',ui-monospace,Menlo,Consolas,monospace"
const SANS = "Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif"

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
const label = (t: string) => `<div style="font:700 10px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${C.muted};margin:0 0 8px">${t}</div>`
const chip = (t: string, fg: string, bg: string, border = fg) =>
  `<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 10px;border:1.5px solid ${border};border-radius:999px;background:${bg};color:${fg};font:600 12.5px/1.3 ${SANS}">${t}</span>`
const block = (inner: string) => `<tr><td style="padding:18px 24px;border-top:1px solid ${C.line}">${inner}</td></tr>`

export function reportHtml(o: { email: string; company: string; message: string; jd: string; r: ScanResult; link: string }) {
  const { r } = o
  const total = r.hits.length + r.gaps.length
  const pct = total ? Math.round((r.hits.length / total) * 100) : 0
  const stripes = [C.red, C.orange, C.yellow, C.teal].map((c) => `<td style="height:5px;background:${c};font-size:0;line-height:0">&nbsp;</td>`).join('')
  const lampTone = { ok: [C.tealInk, '#E3EEEC'], mid: ['#8A5A00', '#F8ECCF'], no: [C.redInk, '#F6E1DC'] } as const
  const lamps = r.lamps.map((l) => chip(`${esc(l.label)} · ${esc(l.note)}`, lampTone[l.tone][0], lampTone[l.tone][1])).join('')
  const skills = r.hits
    .map((h) => {
      const where = h.projects.map((p) => bySlug(p)?.title).filter(Boolean).slice(0, 3).join(', ')
      return `<tr><td style="padding:6px 0;border-bottom:1px dashed ${C.line};font:600 14px/1.4 ${SANS};color:${C.ink};white-space:nowrap;vertical-align:top">${esc(h.name)}</td>
        <td style="padding:6px 0 6px 14px;border-bottom:1px dashed ${C.line};font:13px/1.4 ${SANS};color:${C.muted}">${esc(where)}</td></tr>`
    })
    .join('')
  const gaps = r.gaps.map((g) => chip(esc(g), C.redInk, '#FFFFFF')).join('')

  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:${C.bg}">
<div style="display:none;max-height:0;overflow:hidden">${esc(o.company)} · ${r.hits.length}/${total} on record · ${esc(o.message.slice(0, 90))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:${C.card};border:2px solid ${C.ink};border-radius:14px;overflow:hidden">
  <tr><td style="background:${C.ink};padding:14px 24px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="font:700 11px/1 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:#F2EFE9">OZ-21 · JD scan</td>
      <td align="right" style="font:700 11px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:${C.yellow}">Match report</td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${stripes}</tr></table></td></tr>

  <tr><td style="padding:22px 24px 6px">
    ${label('From')}
    <div style="font:700 20px/1.25 ${SANS};color:${C.ink}"><a href="mailto:${esc(o.email)}" style="color:${C.ink};text-decoration:none">${esc(o.email)}</a></div>
    <div style="font:15px/1.4 ${SANS};color:${C.muted};margin-top:4px">${esc(o.company)}</div>
  </td></tr>
  <tr><td style="padding:12px 24px 20px">
    <div style="border-left:4px solid ${C.orange};background:#FFFFFF;border-radius:0 10px 10px 0;padding:12px 16px;font:15px/1.55 ${SANS};color:${C.ink};white-space:pre-wrap">${esc(o.message)}</div>
  </td></tr>

  ${block(`
    ${label('Role')}
    <div style="font:800 18px/1.3 ${SANS};color:${C.ink};margin-bottom:14px">${esc(r.title)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="width:120px;vertical-align:middle">
        <span style="font:800 40px/1 ${SANS};color:${C.ink}">${r.hits.length}</span><span style="font:600 18px/1 ${SANS};color:${C.muted}"> / ${total}</span>
        <div style="font:700 10px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:${C.muted};margin-top:4px">on record</div>
      </td>
      <td style="vertical-align:middle">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1.5px solid ${C.ink};border-radius:6px;overflow:hidden"><tr>
          <td style="width:${pct}%;height:14px;background:${C.teal};font-size:0;line-height:0">&nbsp;</td><td style="height:14px;background:#FFFFFF;font-size:0;line-height:0">&nbsp;</td>
        </tr></table>
      </td>
    </tr></table>
  `)}
  ${lamps ? block(`${label('Location &amp; language')}${lamps}`) : ''}
  ${skills ? block(`${label('On record · where it was used')}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${skills}</table>`) : ''}
  ${gaps ? block(`${label('Not on record')}${gaps}`) : ''}

  <tr><td style="padding:22px 24px;border-top:1px solid ${C.line}" align="left">
    <a href="${esc(o.link)}" style="display:inline-block;padding:13px 22px;background:${C.orange};border:2px solid ${C.ink};border-radius:999px;color:${C.ink};font:700 12px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;text-decoration:none">Open full report →</a>
    <a href="mailto:${esc(o.email)}" style="display:inline-block;margin-left:8px;padding:13px 22px;background:#FFFFFF;border:2px solid ${C.ink};border-radius:999px;color:${C.ink};font:700 12px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;text-decoration:none">Reply</a>
  </td></tr>

  <tr><td style="padding:18px 24px 24px;border-top:1px solid ${C.line}">
    ${label('Job description')}
    <div style="background:${C.bg};border-radius:10px;padding:14px 16px;font:13px/1.6 ${SANS};color:#2B2925;white-space:pre-wrap">${esc(o.jd)}</div>
  </td></tr>
</table>
<div style="font:11px/1.5 ${MONO};color:${C.muted};margin-top:12px">Sent from the JD scanner on inm1nd.vercel.app · reply goes to the sender</div>
</td></tr></table>
</body></html>`
}
