#!/usr/bin/env node
/**
 * Add an event you attended to src/content/events.ts from its public page (Luma, codex-events, …).
 *
 *   npm run add-event -- <url> [--role Participant|Attendee|Speaker|Organizer] [--kind "Meetup"] [--note "…"] [--dry]
 *
 * Reads the page's schema.org Event (JSON-LD) — Luma publishes one — and falls back to Open Graph tags.
 * Nothing is invented: name, date and organizer come from the page; role/kind/note come from your flags.
 * Review the diff, then commit.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../src/content/events.ts', import.meta.url)
const ROLES = ['Participant', 'Speaker', 'Attendee', 'Organizer']

const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i > -1 ? args[i + 1] : fallback
}
const url = args.find((a) => /^https?:\/\//.test(a))
if (!url) {
  console.error('usage: npm run add-event -- <url> [--role Attendee] [--kind Meetup] [--note "…"] [--dry]')
  process.exit(1)
}
const role = flag('role', 'Attendee')
if (!ROLES.includes(role)) throw new Error(`--role must be one of ${ROLES.join(', ')}`)

const src = readFileSync(FILE, 'utf8')
if (src.includes(url)) {
  console.log(`already in events.ts: ${url}`)
  process.exit(0)
}

const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (portfolio add-event script)', accept: 'text/html' } })
if (!res.ok) throw new Error(`${url} answered ${res.status} — not adding a link that does not respond`)
const html = await res.text()

/** First schema.org Event in any JSON-LD block (top level, array or @graph). */
function findEvent(page) {
  for (const [, raw] of page.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data
    try { data = JSON.parse(raw) } catch { continue }
    const nodes = [data].flat().flatMap((n) => (n && n['@graph'] ? n['@graph'] : [n]))
    const ev = nodes.find((n) => n && [n['@type']].flat().some((t) => /Event$/.test(String(t))))
    if (ev) return ev
  }
  return null
}
const meta = (prop) => html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)`, 'i'))?.[1]
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim()

const ev = findEvent(html)
const name = decode(ev?.name ?? meta('og:title') ?? '')
const start = ev?.startDate ?? meta('event:start_time') ?? flag('date')
const org = [ev?.organizer].flat().filter(Boolean).map((o) => (typeof o === 'string' ? o : o.name)).filter(Boolean)[0]
const organizer = decode(flag('organizer', org ?? new URL(url).hostname.replace(/^www\./, '')))

if (!name) throw new Error('no event name on the page — pass the details by hand in events.ts')
if (!start) throw new Error('no start date on the page — rerun with --date YYYY-MM-DD')
// the event's calendar day in Vienna, not UTC
const date = /^\d{4}-\d{2}-\d{2}$/.test(start)
  ? start
  : new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(start))


const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const note = flag('note')
const entry = [
  '  {',
  `    date: ${q(date)},`,
  `    name: ${q(name)},`,
  `    organizer: ${q(organizer)},`,
  `    kind: ${q(flag('kind', 'Meetup'))},`,
  `    role: ${q(role)},`,
  ...(note ? [`    note: ${q(note)},`] : []),
  `    url: ${q(url)},`,
  '  },',
].join('\n')

// newest first: insert before the first entry with an older date
const head = 'export const EVENTS: Event[] = [\n'
const at = src.indexOf(head)
if (at < 0) throw new Error('could not find the EVENTS array in events.ts')
const body = src.slice(at + head.length)
const older = [...body.matchAll(/^ {2}\{\n {4}date: '(\d{4}-\d{2}-\d{2})'/gm)].find((m) => m[1] < date)
const pos = at + head.length + (older ? older.index : body.lastIndexOf('\n]'))
const out = src.slice(0, pos) + (older ? entry + '\n' : '\n' + entry) + src.slice(pos)

console.log(entry)
if (args.includes('--dry')) console.log('\n(dry run — nothing written)')
else {
  writeFileSync(FILE, out.replace(/\[\n\n {2}\{/, '[\n  {'))
  console.log('\nadded to src/content/events.ts — check the diff, then commit')
}
