/**
 * JD-scanner dictionary. Each skill points only at projects (by slug) that really use it.
 * `projects: []` means "in my CV stack, no public project". GAPS are reported, never claimed.
 */
export type Skill = { name: string; match: RegExp; projects: string[] }

export const SKILLS: Skill[] = [
  { name: 'React', match: /\breact(?![ -]?native)\b/i, projects: ['marswalk', 'fitloyalty', 'tripweave'] },
  { name: 'Next.js', match: /next\.?js/i, projects: ['marswalk', 'fitloyalty', 'tripweave', 'obrio', 'appscanner'] },
  { name: 'TypeScript', match: /typescript|\bts\b/i, projects: ['marswalk', 'fitloyalty', 'obrio', 'tripweave', 'buzzle'] },
  { name: 'JavaScript', match: /javascript|\bjs\b|es6/i, projects: ['marswalk', 'fitloyalty', 'tripweave'] },
  { name: 'Node.js', match: /node(\.?js)?\b/i, projects: ['marswalk', 'appscanner', 'flick'] },
  { name: 'Tailwind CSS', match: /tailwind/i, projects: ['marswalk', 'fitloyalty'] },
  { name: 'React Native / Expo', match: /react[ -]?native|\bexpo\b|mobile app/i, projects: ['buzzle', 'karten', 'cortex'] },
  { name: 'PostgreSQL / SQL', match: /postgres|\bsql\b/i, projects: ['tripweave', 'appscanner', 'quizzley', 'cortex'] },
  { name: 'Prisma', match: /prisma|\borm\b/i, projects: ['tripweave', 'appscanner'] },
  { name: 'Supabase', match: /supabase/i, projects: ['tripweave', 'quizzley', 'cortex'] },
  { name: 'MongoDB', match: /mongo/i, projects: ['marswalk'] },
  { name: 'Headless CMS / Sanity', match: /sanity|headless|\bcms\b/i, projects: ['marswalk'] },
  { name: 'SEO', match: /\bseo\b|search engine/i, projects: ['marswalk'] },
  { name: 'Testing & CI', match: /test|vitest|jest|playwright|\bci\b|ci\/cd|github actions/i, projects: ['marswalk', 'fitloyalty', 'appscanner'] },
  { name: 'Zod / validation', match: /\bzod\b|validation/i, projects: ['fitloyalty', 'piplet', 'tripweave'] },
  { name: 'AI / LLM features', match: /\bai\b|llm|openai|gpt|langchain|machine learning|genai/i, projects: ['jobber', 'piplet', 'quizzley', 'appscanner', 'cortex'] },
  { name: 'Auth / SSO', match: /auth|sso|oauth|login/i, projects: ['obrio', 'quizzley', 'appscanner'] },
  { name: 'Payments / Stripe', match: /stripe|payment/i, projects: ['quizzley'] },
  { name: 'Animation / 3D', match: /three\.?js|gsap|animation|motion|webgl/i, projects: ['marswalk', 'fitloyalty'] },
  { name: 'i18n / multilingual', match: /i18n|multilingual|localization|internationali|mehrsprachig/i, projects: ['marswalk', 'fitloyalty'] },
  { name: 'Dashboards / data viz', match: /dashboard|data vi|chart|analytics/i, projects: ['fitloyalty', 'obrio'] },
  { name: 'Product / UX ownership', match: /product|\bux\b|ui design|figma|user experience|design system/i, projects: ['jobber', 'fitloyalty', 'obrio'] },
  { name: 'PWA', match: /\bpwa\b|progressive web/i, projects: ['tripweave', 'flick'] },
  { name: 'Vercel', match: /vercel/i, projects: ['marswalk'] },
  { name: 'Docker', match: /docker|container/i, projects: [] },
]

export const GAPS: { name: string; match: RegExp }[] = [
  { name: 'Vue', match: /\bvue/i },
  { name: 'Angular', match: /angular/i },
  { name: 'Svelte', match: /svelte/i },
  { name: 'Python', match: /python|django|fastapi|flask/i },
  { name: 'Java / Spring', match: /\bjava\b|spring/i },
  { name: 'Go', match: /\bgolang\b/i },
  { name: 'Ruby / Rails', match: /ruby|rails/i },
  { name: 'PHP', match: /\bphp|laravel|symfony/i },
  { name: '.NET / C#', match: /\.net|c#/i },
  { name: 'AWS', match: /\baws\b|amazon web/i },
  { name: 'Azure', match: /azure/i },
  { name: 'GCP', match: /\bgcp\b|google cloud/i },
  { name: 'Kubernetes', match: /kubernetes|\bk8s\b/i },
  { name: 'Terraform', match: /terraform/i },
  { name: 'GraphQL', match: /graphql/i },
  { name: 'Redux', match: /redux/i },
  { name: 'Kotlin', match: /kotlin/i },
  { name: 'Swift / iOS native', match: /\bswift\b/i },
  { name: 'Flutter', match: /flutter/i },
]

/** German is A2: a JD that requires fluent German makes it a gap. */
export const FLUENT_GERMAN =
  /(fluent|c1|c2|native|verhandlungssicher|fließend)[^.]{0,30}(german|deutsch)|(german|deutsch)[^.]{0,30}(fluent|c1|c2|native|verhandlungssicher|fließend)/i
