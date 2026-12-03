/** Who, where, how to reach — read by both versions. Facts only; see AGENTS.md §1. */
export const PROFILE = {
  name: 'Oleksandr Zabolotnyi',
  role: 'Full-stack product engineer',
  location: 'Vienna, AT',
  since: 2021,
  pitch:
    'I design web products and build them — production sites, client portals and products I ship myself. React, Next.js, TypeScript and Node since 2021.',
  core: 'React · Next.js · TypeScript · Node',
  also: 'Sanity, Tailwind, CI testing, technical SEO',
  status: {
    open: true,
    label: 'Open to roles',
    mode: 'Hybrid / office',
    looking: 'Hybrid / office in Vienna · remote second',
  },
  siteUrl: 'https://inm1nd.vercel.app',
  cv: '/Oleksandr-Zabolotnyi-Full-Stack-Engineer.pdf',
  caseStudiesPdf: '/Oleksandr_Zabolotnyi_Case_Studies.pdf',
} as const

/** Technologies from the current CV, in the same groups. */
export const CV_SKILLS = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn / Radix'] },
  { title: 'Backend & Data', items: ['Node.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Prisma', 'Supabase', 'Inngest'] },
  { title: 'AI & Agents', items: ['LLM features', 'Vercel AI SDK', 'Gemini', 'MCP', 'Claude Code', 'Codex'] },
  { title: 'Product & Design', items: ['Figma', 'UI/UX', 'Design systems', 'Accessibility (WCAG)'] },
  { title: 'Quality', items: ['Vitest', 'Playwright', 'axe', 'GitHub Actions'] },
  { title: 'Tools', items: ['Git', 'Docker', 'Vercel', 'Sanity CMS'] },
] as const

export const CONTACTS = {
  email: 'iamzabolotnyi@gmail.com',
  linkedin: { handle: 'oleksandr-zabolotnyi1', url: 'https://www.linkedin.com/in/oleksandr-zabolotnyi1/' },
  github: { handle: 'InM1nd', url: 'https://github.com/InM1nd' },
  telegram: { handle: '@InM1nd', url: 'https://t.me/InM1nd' },
} as const

/** Written references. Quotes are verbatim from the documents; the PDFs are the originals as received. */
export const REFERENCES = [
  {
    from: 'Raphael Fritz',
    project: 'marswalk',
    role: 'CTO, marswalk media GmbH',
    quote:
      'It shows exactly what Oleksandr brings: strong visual design, clean engineering and a clear sense of what actually works for the business.',
    docs: [
      { label: 'Recommendation letter', lang: 'EN', href: '/docs/Oleksandr-Zabolotnyi-Recommendation-marswalk.pdf' },
      { label: 'Dienstzeugnis', lang: 'DE', href: '/docs/Oleksandr-Zabolotnyi-Dienstzeugnis-marswalk.pdf' },
    ],
  },
] as const
