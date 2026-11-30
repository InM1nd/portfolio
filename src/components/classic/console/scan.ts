import { FLUENT_GERMAN, GAPS, SKILLS, type Skill } from '@/content/skills'

export type Lamp = { tone: 'ok' | 'mid' | 'no'; label: string; note: string }
export type ScanResult = { title: string; hits: Skill[]; gaps: string[]; lamps: Lamp[]; words: number }

/** Pure: everything the report shows is derived from the JD text and src/content/skills.ts. */
export function scan(txt: string): ScanResult {
  const hits = SKILLS.filter((s) => s.match.test(txt))
  const gaps = GAPS.filter((g) => g.match.test(txt)).map((g) => g.name)
  const lamps: Lamp[] = []
  if (/vienna|wien|austria|österreich/i.test(txt)) lamps.push({ tone: 'ok', label: 'Vienna', note: 'based here' })
  if (/hybrid|office|on-?site|vor ort/i.test(txt)) lamps.push({ tone: 'ok', label: 'Hybrid / office', note: 'first preference' })
  if (/remote/i.test(txt)) lamps.push({ tone: 'ok', label: 'Remote', note: 'also open' })
  if (/english|englisch/i.test(txt)) lamps.push({ tone: 'ok', label: 'English', note: 'fluent' })
  if (/german|deutsch/i.test(txt)) lamps.push({ tone: FLUENT_GERMAN.test(txt) ? 'no' : 'mid', label: 'German', note: 'A2 — learning' })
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
