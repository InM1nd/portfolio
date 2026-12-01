/** Roles, study and skills — read by the classic timeline and the /terminal profile. */

export type Job = {
  /** Month span for the classic timeline, YYYY-MM. `end` omitted = present. */
  start: string
  end?: string
  /** Short label on the timeline bar. */
  short: string
  location?: string
  from?: string
  to?: string
  role: string
  company: string
  points: string[]
  stack?: string
}

export const EXPERIENCE: Job[] = [
  {
    from: 'SEP 2025',
    to: 'NOW',
    role: 'Frontend Developer & Designer',
    company: 'Marswalk Media',
    start: '2025-09',
    short: 'Marswalk',
    location: 'Vienna',
    points: [
      'Designed and built the agency’s new bilingual (DE/EN) website on Next.js 16 and Sanity 5, replacing Webflow — the site the CTO credits with noticeably better conversion.',
      'Built the Content Portal almost from scratch: clients see their content plans, recommendations and collaboration details.',
      'Redesigned the Community Inbox (account managers handle every client’s social channels in one place), improved the GEO tool’s interface and extended the shared component library.',
      'Led the SEO side of the migration — Search-Console-led 308 redirects, hreflang, sitemap, JSON-LD, crawler-readable SSR — with a CI gate of ~300 Node contract tests.',
      'Worked directly with account managers and the CTO: turned feedback into requirements and shipped the changes, from design to release and support.',
    ],
    stack: 'Next.js · React · TypeScript · Tailwind · Sanity · MongoDB · GSAP · Three.js · CI · Node contract tests',
  },
  {
    from: 'JAN 2025',
    to: 'JUL 2025',
    role: 'Frontend / Product Engineer (Contract)',
    company: 'OBRIO',
    start: '2025-01',
    end: '2025-07',
    short: 'OBRIO',
    location: 'Remote',
    points: [
      'Designed and built an internal org-structure dashboard used by 300+ employees (Next.js, TypeScript, Google SSO).',
    ],
    stack: 'Next.js · TypeScript · Google SSO',
  },
  {
    from: 'JAN 2024',
    to: 'DEC 2024',
    role: 'Freelance Frontend Developer',
    company: 'Landing pages for early-stage brands',
    start: '2024-01',
    end: '2024-12',
    short: 'Freelance',
    points: [
      'Skelya (career consultation platform), Verus Property (Dubai real estate), Skeptic (fitness platform).',
      'Built and shipped responsive sites from design to production.',
      'Skelya: Next.js site with SEO setup, WayForPay payments and a Telegram-based client-consultant matching flow.',
      'Verus Property on WordPress; Skeptic on Next.js — both with email capture, DNS and hosting setup.',
    ],
  },
  {
    from: 'MAR 2023',
    to: 'NOV 2023',
    role: 'Frontend Developer',
    company: 'Kicks Space — sneakers store',
    start: '2023-03',
    end: '2023-11',
    short: 'Kicks Space',
    points: [
      'Built a responsive e-commerce UI with React and Tailwind CSS.',
      'Implemented adaptive layouts and UI logic across screen sizes.',
      'Agile cross-functional team: sprint planning, code reviews, iterative UX work.',
    ],
    stack: 'React · Tailwind CSS',
  },
  {
    from: 'OCT 2022',
    to: 'APR 2023',
    role: 'Frontend Developer',
    company: 'Menudget — smart menu',
    start: '2022-10',
    end: '2023-04',
    short: 'Menudget',
    points: [
      'Developed interactive digital-menu components with Next.js and Tailwind CSS.',
      'Improved responsive behaviour and visual presentation across screen sizes.',
      'Focused on smooth cross-device interaction and clearer presentation of menu features.',
    ],
    stack: 'Next.js · Tailwind CSS',
  },
]

/** Verified facts only — Marswalk migration and OBRIO. */
export const PROOF = [
  'WEBFLOW → NEXT.JS PLATFORM',
  'DE / EN · SANITY CMS · SSR FOR CRAWLERS',
  '300 CONTRACT TESTS · CI ON PR + MAIN',
  'OBRIO · USED BY 300+ EMPLOYEES',
]

export const STACK: [string, string][] = [
  ['FRONTEND', 'React · Next.js · TypeScript · Tailwind CSS · React Native · Expo'],
  ['RUNTIME', 'Node.js · Three.js · GSAP · Motion'],
  ['DATA', 'PostgreSQL · MongoDB · Prisma · Supabase'],
  ['TOOLS', 'Git · GitHub · Docker · Vercel · Sanity CMS · Playwright'],
  ['AI', 'Claude · GPT · Cursor · Codex · MCP'],
]

export const EDUCATION = [
  ['MSc Information Systems and Technologies', 'KNEU, Kyiv · Feb 2024—May 2025'],
  ['Frontend Developer Certification', 'GoIT, Kyiv · Sep 2021—Aug 2022'],
]

export const LANGUAGES = [
  ['English', 'Fluent'],
  ['German', 'A2'],
  ['Ukrainian', 'Native'],
  ['Russian', 'Native'],
]

/** Study, shown on the classic timeline's second lane. */
export const STUDY = [
  { start: '2021-09', end: '2022-08', short: 'GoIT', title: 'Frontend Developer Certification', place: 'GoIT, Kyiv' },
  { start: '2024-02', end: '2025-05', short: 'KNEU', title: 'MSc Information Systems and Technologies', place: 'KNEU, Kyiv' },
]
