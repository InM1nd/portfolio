import { FLUENT_GERMAN, GAPS, SKILLS, type Skill } from '../../../content/skills'

export type Lamp = { tone: 'ok' | 'mid' | 'no'; label: string; note: string }
export type ScanResult = { title: string; hits: Skill[]; gaps: string[]; lamps: Lamp[]; words: number }

const LAMP_NOTES: Record<string, string> = {
  Vienna: 'based here', 'Hybrid / office': 'first preference', Remote: 'also open', English: 'fluent', German: 'A2 — learning',
}

/** Pure: everything the report shows is derived from the JD text and src/content/skills.ts. */
export function scan(txt: string): ScanResult {
  const hits = SKILLS.filter((s) => s.match.test(txt))
  const gaps = GAPS.filter((g) => g.match.test(txt)).map((g) => g.name)
  const lamps: Lamp[] = []
  const lamp = (label: string, tone: Lamp['tone'] = 'ok') => lamps.push({ tone, label, note: LAMP_NOTES[label] })
  if (/vienna|wien|austria|österreich/i.test(txt)) lamp('Vienna')
  if (/hybrid|office|on-?site|vor ort/i.test(txt)) lamp('Hybrid / office')
  if (/remote/i.test(txt)) lamp('Remote')
  if (/english|englisch/i.test(txt)) lamp('English')
  if (/german|deutsch/i.test(txt)) lamp('German', FLUENT_GERMAN.test(txt) ? 'no' : 'mid')
  const title =
    txt
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l && !/^example/i.test(l))
      ?.slice(0, 80) ?? 'this role'
  return { title, hits, gaps, lamps, words: txt.split(/\s+/).filter(Boolean).length }
}

export const EXAMPLE = `Example JD (made up for this demo)

Full-Stack Developer (m/f/d) — Vienna, hybrid
We build a B2B SaaS dashboard. You will own features end to end with React, Next.js and TypeScript, build APIs in Node.js on PostgreSQL with Prisma, and keep quality high with automated tests and CI. Experience with AI/LLM features, auth and i18n is a plus. Nice to have: GraphQL, AWS, Docker. English required, German is a plus.`

/* ───── shareable report: the result (never the JD text) packed into #report=… */
const b64 = {
  enc: (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  dec: (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))),
}

export function encodeResult(r: ScanResult): string {
  return b64.enc(JSON.stringify({
    v: 1, t: r.title, w: r.words,
    h: r.hits.map((h) => SKILLS.indexOf(h)),
    g: r.gaps.map((g) => GAPS.findIndex((x) => x.name === g)),
    l: r.lamps.map((l) => [l.label, l.tone]),
  }))
}

/** Anyone can craft a link, so nothing is taken on trust: skills, gaps and lamps only from the known lists. */
export function decodeResult(s: string): ScanResult | null {
  try {
    const o = JSON.parse(b64.dec(s))
    if (o?.v !== 1) return null
    const ints = (a: unknown, max: number) => (Array.isArray(a) ? [...new Set(a)].filter((i): i is number => Number.isInteger(i) && i >= 0 && i < max) : [])
    const tones = ['ok', 'mid', 'no']
    return {
      title: String(o.t ?? 'this role').replace(/[\u0000-\u001f]/g, ' ').slice(0, 80),
      words: Number.isInteger(o.w) ? o.w : 0,
      hits: ints(o.h, SKILLS.length).map((i) => SKILLS[i]),
      gaps: ints(o.g, GAPS.length).map((i) => GAPS[i].name),
      lamps: (Array.isArray(o.l) ? o.l : [])
        .filter((x: unknown): x is [string, Lamp['tone']] => Array.isArray(x) && typeof x[0] === 'string' && x[0] in LAMP_NOTES && tones.includes(x[1]))
        .map(([label, tone]: [string, Lamp['tone']]) => ({ label, tone, note: LAMP_NOTES[label] })),
    }
  } catch {
    return null
  }
}

/* ───── junk filter: shared by the send button (client) and api/report (server, authoritative) */
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
// two sentences of the built-in example: whichever survives editing gives the demo away
const DEMO = ['we build a b2b saas dashboard', 'nice to have graphql aws docker']

export function junkReason(txt: string): string | null {
  const t = txt.trim()
  if (/example jd \(made up/i.test(t) || DEMO.some((d) => squash(t).includes(d))) return 'this is the demo job description — paste a real one to send it.'
  const words = t.split(/\s+/).filter(Boolean)
  if (t.length > 20000) return 'that is longer than any job description — trim it to the role itself.'
  if (words.length < 60) return 'paste the full job description (at least ~60 words) to send it.'
  const letters = (t.match(/\p{L}/gu) ?? []).length
  if (letters / t.replace(/\s/g, '').length < 0.6) return 'this does not read like a job description.'
  if (/(.)\1{7,}/.test(t)) return 'this does not read like a job description.'
  if ((t.match(/https?:\/\//g) ?? []).length > 3) return 'too many links — paste the description text instead.'
  if (new Set(words.map((w) => w.toLowerCase())).size / words.length < 0.3) return 'this repeats itself too much to be a job description.'
  if (!SKILLS.some((s) => s.match.test(t))) return 'no technical requirements found — is this a software role?'
  return null
}
