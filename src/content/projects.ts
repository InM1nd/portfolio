export type ProjectStatus = 'LIVE' | 'DEMO' | 'NDA' | 'PRIVATE' | 'FORK' | 'ARCHIVED'

export type ProjectGroup = 'CASE STUDIES' | 'PRODUCTS' | 'DEV TOOLS'

/** Single source of truth for project content — read by both the classic site and /terminal. */
export type Project = {
  id: string
  /** Stable key used by the classic site, the console and the JD scanner. */
  slug: string
  /** Display name in normal case (the terminal shows `name` in caps). */
  title: string
  /** Classic site: web or mobile filter; dev tools are listed separately. */
  kind: 'web' | 'mobile' | 'tool'
  /** Classic site: position in "Selected work". Others go to "More work". */
  featured?: number
  /** Classic site copy for a featured project: the long entry with its control card. */
  classic?: {
    kicker: string
    summary: string
    note?: [string, string]
    image?: string
    caption: string
    statusLine: string
    spec: string
    tiles: [string, string][]
  }
  /** Classic site copy for a "More work" card. */
  card?: { meta: string; blurb: string }
  code: string
  name: string
  group: ProjectGroup
  tagline: string
  year: string
  role: string
  /** One true outcome or constraint. No invented metrics. */
  outcome: string
  /** What it does, one fact per line. Sourced from the live product, README or commit history. */
  highlights: string[]
  stack: string[]
  status: ProjectStatus
  /** Phosphor tint for this project — taken from the product's own brand where it has one. */
  accent: string
  /** Real screenshot of the product (not the marketing page). */
  image?: string
  /** Terminal schematic, shown when there is no public screen to capture. */
  schematic?: string
  /** Brand mark shown with a schematic (not a product screenshot). */
  mark?: string
  links: { label: string; url: string }[]
  /** Case study route under /projects, when this card has one. */
  caseSlug?: string
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    slug: 'fitloyalty',
    title: 'FitLoyalty',
    kind: 'web',
    featured: 3,
    classic: {
      kicker: 'Own product · 2026',
      summary:
        'White-label retention platform for independent DACH fitness studios: it turns attendance data into a daily retention briefing for the owner.',
      note: ['Note', 'Working demo — all data is simulated.'],
      caption: 'Owner dashboard',
      statusLine: 'Demo · simulated data',
      spec: 'FL-26',
      tiles: [['Role', 'Solo'], ['Year', '2026'], ['Stack', 'Next.js 16 · Recharts'], ['Languages', 'EN / DE']],
    },
    code: 'FITLOYALTY_OS',
    name: 'FITLOYALTY',
    group: 'CASE STUDIES',
    tagline: 'White-label retention platform for fitness studios',
    year: '2026',
    role: 'Solo — product, design, build',
    outcome:
      'Built for independent DACH studios: turns attendance data into a daily retention briefing. Demo, all data simulated.',
    highlights: [
      'Today view: who needs a touch, MRR in the save queue, WhatsApp drafts',
      'Owner dashboard with Recharts — churn, cohorts, protected revenue',
      'Separate member app with streaks and rewards',
      'White-label, EN / DE; Churn-Check parses a CSV in the browser',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Motion', 'Recharts', 'Zod', 'Vitest', 'EN/DE'],
    status: 'DEMO',
    accent: '#FF7A1A',
    image: '/projects/fitloyalty.jpg',
    links: [
      { label: 'OPEN', url: 'https://fit-loyality.vercel.app/overview' },
      { label: 'REPO', url: 'https://github.com/InM1nd/FitLoyality' },
    ],
    caseSlug: 'fitloyalty',
  },
  {
    id: '02',
    slug: 'marswalk',
    title: 'Marswalk Media',
    kind: 'web',
    featured: 1,
    classic: {
      kicker: 'Agency · Sep 2025 — present',
      summary:
        'I built the bilingual website and client content portal for Marswalk Media, and improved its Community Inbox and AI search visibility tool. I led the technical SEO migration from Webflow.',
      caption: 'marswalk.media',
      statusLine: 'In production',
      spec: 'MW-25',
      tiles: [['Role', 'Frontend & design'], ['Since', 'Sep 2025'], ['Stack', 'Next.js 16 · Sanity 5'], ['Quality', '~300 CI tests']],
    },
    code: 'MARSWALK_MEDIA',
    name: 'MARSWALK',
    group: 'CASE STUDIES',
    tagline: 'Agency site, rebuilt from Webflow',
    year: '2025',
    role: 'Frontend Developer & Designer',
    outcome:
      'One of two developers at a 50-person Vienna agency. Rebuilt the website from Webflow on Next.js and Sanity, in German and English: bold type, video everywhere, an interactive 3D footer, and case pages the team fills in themselves.',
    highlights: [
      'One component library shared with the client portal and internal tools',
      'About 300 tests run in CI before every build; led the SEO side of the migration',
      'Internal tools — a content portal, a community inbox, and the GEO tool interface — stay off the page, they contain client data',
    ],
    stack: ['Next.js App Router', 'Sanity', 'TypeScript', 'Vercel', 'Playwright', 'GitHub Actions'],
    status: 'LIVE',
    accent: '#F4F4F4',
    image: '/case-studies/marswalk/01-mockup.webp',
    links: [{ label: 'OPEN', url: 'https://marswalk.media/' }],
    caseSlug: 'marswalk',
  },
  {
    id: '03',
    slug: 'piplet',
    title: 'Piplet',
    kind: 'web',
    card: { meta: '2026 · design + frontend', blurb: 'One brief becomes 5–10 ad variants across AI video providers, tracked until ready.' },
    code: 'PIPLET_ADS',
    name: 'PIPLET',
    group: 'CASE STUDIES',
    tagline: 'Command centre for AI video ads',
    year: '2026',
    role: 'Product design and frontend',
    outcome:
      'A command centre for teams producing social-media ads with AI video: one brief becomes 5–10 variants, generated through different providers and tracked until they are ready to review.',
    highlights: [
      'Every field on the create screen comes from what the selected model can do',
      'Live price and queue estimate update while the batch is configured',
      'Each job shows queued, processing, ready or failed, with retry, cancel and an automatic credit refund',
    ],
    stack: ['Next.js Server Actions', 'TypeScript', 'Zod domain schemas', 'provider adapters'],
    status: 'DEMO',
    accent: '#CF7547',
    image: '/case-studies/piplet/01-dash.webp',
    links: [{ label: 'OPEN', url: 'https://piplet.vercel.app/dashboard' }],
    caseSlug: 'piplet',
  },
  {
    id: '04',
    slug: 'obrio',
    title: 'OBRIO',
    kind: 'web',
    featured: 4,
    classic: {
      kicker: 'Contract · 2025',
      summary: 'Internal org-structure dashboard used by 300+ employees, behind Google sign-in restricted to the company domain.',
      note: ['NDA', 'Internal tool — no public link.'],
      image: '/case-studies/obrio/02-org.webp',
      caption: 'Org view',
      statusLine: 'NDA · internal',
      spec: 'OB-25',
      tiles: [['Role', 'Contract'], ['Year', '2025'], ['Users', '300+ employees'], ['Auth', 'Google SSO']],
    },
    code: 'OBRIO_NAV',
    name: 'OBRIO',
    group: 'CASE STUDIES',
    tagline: 'Corporate organisational-structure dashboard',
    year: '2025',
    role: 'Product UX/UI, information architecture',
    outcome:
      'Internal org-structure dashboard used by 300+ employees. Designed and built with a clear information hierarchy for navigating teams.',
    highlights: [
      'Company org structure, navigable by team',
      'Google sign-in, restricted to the company domain',
      'Information hierarchy aimed at fast discovery',
    ],
    stack: ['Next.js', 'TypeScript', 'Google SSO'],
    status: 'NDA',
    accent: '#D6DEE6',
    mark: '/projects/obrio-mark.png',
    schematic: `┌─────────────┐     ┌──▶ teams  ──┐
│ Google SSO  │─────┤             ├──▶ search
│ domain only │     └──▶ people ──┘
└─────────────┘`,
    links: [],
    caseSlug: 'obrio',
  },
  {
    id: '20',
    slug: 'jobber',
    title: 'Jobber',
    kind: 'web',
    featured: 2,
    classic: {
      kicker: 'Own product',
      summary:
        "A job-search assistant and tracker I built for my own search. I'm the product owner — specs and key decisions. AI coding agents write most of the code under my review, and my agents use its API.",
      caption: 'jobber-check.vercel.app',
      statusLine: 'Live',
      spec: 'JB-26',
      tiles: [['Role', 'Product owner'], ['Type', 'Own product'], ['Build', 'AI agents, my review'], ['API', 'Used by my agents']],
    },
    code: 'JOBBER_TRACK',
    name: 'JOBBER',
    group: 'PRODUCTS',
    tagline: 'Job-search assistant and tracker',
    year: '2026',
    role: 'Product owner — specs and key decisions',
    outcome:
      'A job-search assistant and tracker built for my own search. I write the specs and make the key decisions; AI coding agents write most of the code under my review.',
    highlights: [
      'I own the product: specs, priorities and every key decision',
      'AI coding agents write most of the code; I review it',
      'Exposes an API that my own AI agents use',
    ],
    stack: ['Next.js', 'TypeScript', 'API for agents'],
    status: 'LIVE',
    accent: '#F07C28',
    schematic: ` spec ──▶ AI coding agents ──▶ my review
                                   │
                                   ▼
   my agents ──── API ────▶  job tracker`,
    links: [{ label: 'OPEN', url: 'https://jobber-check.vercel.app/' }],
    caseSlug: 'jobber',
  },
  {
    id: '17',
    slug: 'buzzle',
    title: 'Buzzle',
    kind: 'mobile',
    card: { meta: '2026 · Expo', blurb: 'Android app and Telegram Mini App. No account, no ads, nothing to buy.' },
    code: 'BUZZLE_HIVE',
    name: 'BUZZLE',
    group: 'PRODUCTS',
    tagline: 'Cozy hive idle game and daily puzzle',
    year: '2026',
    role: 'Solo — product, design, build',
    outcome:
      'Android app and Telegram Mini App. The hive makes honey while it is closed; a daily honeycomb puzzle earns more. No account, no ads, nothing to buy. English, Ukrainian and Russian.',
    highlights: [
      'Play in the browser, in Telegram, or from the Android APK (v1.6.0)',
      'Offline hive progress, a flower garden, and a daily hex puzzle with a shared seed',
      'Progress stays on the device, or in Telegram CloudStorage inside Telegram',
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript', 'Telegram Mini App'],
    status: 'LIVE',
    accent: '#FFB51F',
    image: '/projects/buzzle.jpg',
    links: [
      { label: 'OPEN', url: 'https://inm1nd.github.io/buzzle/' },
      { label: 'REPO', url: 'https://github.com/InM1nd/buzzle' },
    ],
  },
  {
    id: '18',
    slug: 'karten',
    title: 'Karten',
    kind: 'mobile',
    card: { meta: '2026 · Expo', blurb: 'Spaced repetition: 390 words in 11 topics, 42 with the Austrian variant.' },
    code: 'KARTEN_DECK',
    name: 'KARTEN',
    group: 'PRODUCTS',
    tagline: 'German cards, including Austrian words',
    year: '2026',
    role: 'Solo — product, design, build',
    outcome:
      'Android vocabulary app. A spaced-repetition deck of 390 words in 11 topics, 42 of them with the Austrian variant. Interface in Russian, English and Ukrainian; the card meanings stay Russian.',
    highlights: [
      'Daily queue from an SM-2-style scheduler, with streaks and swipe grading',
      'der / die / das game, a speed round, and a typing drill',
      'Own cards, a home-screen word widget, reminders, and in-app APK updates (v1.4.0)',
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript'],
    status: 'LIVE',
    accent: '#FF6B00',
    schematic: ` deck ──▶ daily queue ──▶ swipe grade
 390 words · 11 topics
 42 austrian variants
      │
      ├── article game
      ├── speed round
      └── typing drill`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/karten' }],
  },
  {
    id: '19',
    slug: 'polka',
    title: 'Polka',
    kind: 'mobile',
    card: { meta: '2026 · Expo', blurb: 'Share a post from any app; it lands on a board with preview and tags. Data stays on the phone.' },
    code: 'POLKA_SHELF',
    name: 'POLKA',
    group: 'PRODUCTS',
    tagline: 'Pinbox — a shelf for saved posts',
    year: '2026',
    role: 'Solo — product, design, build',
    outcome:
      'Android organizer. Share a post from another app and it lands on a board with a preview, a short description and tags. Everything stays in SQLite on the phone. The build is private: the Gemini key is baked into the APK.',
    highlights: [
      'Share sheet for Instagram, TikTok, YouTube, X, Reddit, or any link',
      'Preview from oEmbed, Open Graph or JSON-LD; Gemini files it onto a board',
      'Boards, search, swipe to delete with undo, and a JSON backup',
      'If a post is not public, an optional Instagram sign-in stays on the phone and can still read it',
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript', 'SQLite', 'Gemini'],
    status: 'PRIVATE',
    accent: '#EF4444',
    schematic: ` share sheet ──▶ preview
 instagram · tiktok · youtube
 x · reddit · any link
        │
        ▼
 gemini: caption · tags · board
        │
        ▼
 sqlite on the phone`,
    links: [],
  },
  {
    id: '07',
    slug: 'quizzley',
    title: 'Quizzley',
    kind: 'web',
    card: { meta: '2025 · solo', blurb: 'Used by 300+ users. Offline now — the source is on GitHub.' },
    code: 'QUIZZLEY_AI',
    name: 'QUIZZLEY',
    group: 'PRODUCTS',
    tagline: 'AI quiz platform',
    year: '2025',
    role: 'Solo — product, design, build',
    outcome: 'AI quiz platform used by 300+ users. The app is currently offline; source is on GitHub.',
    highlights: [
      'Quizzes generated with LangChain / OpenAI',
      'Auth via NextAuth; Postgres via Drizzle, hosted on Supabase',
      'Stripe for payments',
    ],
    stack: ['Next.js', 'TypeScript', 'NextAuth', 'LangChain', 'Drizzle', 'PostgreSQL', 'Supabase', 'Stripe'],
    status: 'ARCHIVED',
    accent: '#EA580C',
    image: '/projects/quizzley.jpg',
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/quizzley' }],
  },
  {
    id: '05',
    slug: 'appscanner',
    title: 'AppScanner',
    kind: 'web',
    card: { meta: '2026 · solo full stack', blurb: 'Aggregates 6 listing sources, dedupes, compares up to 4 flats, scores commute.' },
    code: 'APPSCANNER_PROP',
    name: 'APPSCANNER',
    group: 'CASE STUDIES',
    tagline: 'Vienna rental decision tool',
    year: '2026',
    role: 'Solo — full stack, scraper, tooling',
    outcome:
      'Private Vienna rental decision tool aggregating 6 listing sources, removing duplicates, comparing up to 4 apartments and scoring commute, amenities and custom criteria.',
    highlights: [
      'Scheduled crawls and listing refreshes through Inngest; changes tracked, listings never silently dropped',
      'Explainable all-in monthly cost; unknown facts never earn points — completeness 0–100% is part of the score',
      'AI extraction of rent and fees from listing text; deduplicated Telegram alerts and a daily digest',
      'Owner-only login; CI runs unit, integration and Playwright E2E tests with axe WCAG checks',
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Inngest', 'Clerk', 'AI SDK', 'Vitest', 'Playwright', 'Telegram'],
    status: 'PRIVATE',
    accent: '#ED2939',
    schematic: `               ┌─ PostgreSQL ─┐   ┌─────────────────┐
 6 listing     │              │   │ all-in cost     │
 sources ─────▶│ provenance   │──▶│ score           │──▶ Telegram
 scraper       │ change log   │   │ completeness    │    deduped
               └──────────────┘   └─────────────────┘`,
    links: [],
    caseSlug: 'appscanner',
  },
  {
    id: '06',
    slug: 'tripweave',
    title: 'TripWeave',
    kind: 'web',
    featured: 5,
    classic: {
      kicker: 'Collaborative planning · Own product',
      summary: 'I designed and built a shared trip planner with an itinerary, map, budget, and documents. Travellers can suggest places, vote as a group, and import saved spots from social posts.',
      caption: 'tripweave-six.vercel.app',
      statusLine: 'Live',
      spec: 'TW-26',
      tiles: [['Role', 'Solo product & build'], ['Type', 'Installable web app'], ['Stack', 'Next.js · PostgreSQL'], ['Maps', 'Leaflet · OpenStreetMap']],
    },
    card: { meta: '2026 · solo', blurb: 'Shared itinerary, budget, documents and maps, with AI place suggestions. PWA.' },
    code: 'TRIPWEAVE_PLAN',
    name: 'TRIPWEAVE',
    group: 'CASE STUDIES',
    tagline: 'Collaborative travel planner',
    year: '2026',
    role: 'Solo — product, design, build',
    outcome:
      'Plans a trip as a group: shared itinerary, budget, documents and maps. AI suggestions and social-spot import sit on PostgreSQL via Prisma.',
    highlights: [
      'Shared trips with roles and voting on places',
      'Drag-and-drop timeline; map pins on OpenStreetMap',
      'Explore: AI place recommendations and social-post import',
      'Installable PWA with offline fallback',
    ],
    stack: [
      'Next.js 16',
      'PostgreSQL',
      'Prisma',
      'Supabase',
      'TanStack Query',
      'Leaflet',
      'dnd-kit',
      'Zod',
    ],
    status: 'LIVE',
    accent: '#F59A6A',
    image: '/projects/tripweave.jpg',
    links: [
      { label: 'OPEN', url: 'https://tripweave-six.vercel.app/' },
      { label: 'REPO', url: 'https://github.com/InM1nd/tripweave' },
    ],
    caseSlug: 'tripweave',
  },
  {
    id: '08',
    slug: 'codebase-memory-plus',
    title: 'Codebase Memory Plus',
    kind: 'tool',
    code: 'CODEBASE_MEM',
    name: 'CODEBASE-MEMORY-PLUS',
    group: 'DEV TOOLS',
    tagline: 'Local dashboard for MCP memory graphs',
    year: '2026',
    role: 'Solo — author and maintainer',
    outcome:
      'Independent developer-tooling dashboard for MCP memory graphs, package architecture, agent skills, plugins and project management. Deployed on Vercel.',
    highlights: [
      'Packages, symbols and architecture as a filterable graph',
      'MCP servers, skills and plugins across Claude Code, Cursor and Codex in one place',
      'Serena sessions and project management alongside',
    ],
    stack: ['Next.js', 'TypeScript', 'MCP', 'Vercel'],
    status: 'LIVE',
    accent: '#2DD6B8',
    image: '/projects/codebase-memory-plus.jpg',
    links: [
      { label: 'OPEN', url: 'https://codebase-memory-plus.vercel.app/' },
      { label: 'REPO', url: 'https://github.com/InM1nd/codebase-memory-plus' },
    ],
  },
  {
    id: '09',
    slug: 't3-code',
    title: 'T3 Code',
    kind: 'tool',
    code: 'T3CODE_FORK',
    name: 'T3 CODE FORK',
    group: 'DEV TOOLS',
    tagline: 'Control surface for AI coding agents',
    year: '2026',
    role: 'Fork — own features on top of pingdotgg/t3code',
    outcome: 'A customised fork that turns an agent chat into a project workspace with a task board.',
    highlights: [
      'jcode provider with per-model routing',
      'Project Board with task lifecycle, exposed to agents over a stdio MCP bridge',
      'Work modes, project-grouped sidebar, file attachments, isolated delegations',
    ],
    stack: ['TypeScript', 'React', 'Effect', 'Electron', 'MCP'],
    status: 'FORK',
    accent: '#B388FF',
    mark: '/projects/tandem-mark.png',
    schematic: `                         ┌───────── t3code-jcode ─────────┐
                         │ jcode routing    modes · chats │
pingdotgg/t3code ─fork──▶│ Board ◀──▶ MCP   files         │
                         │                  delegates     │
                         └────────────────────────────────┘`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/t3code-jcode' }],
  },
  {
    id: '10',
    slug: 'cyclop',
    title: 'Cyclop Enhanced',
    kind: 'tool',
    code: 'CYCLOP_NOTCH',
    name: 'CYCLOP ENHANCED',
    group: 'DEV TOOLS',
    tagline: 'MacBook notch as a working tool',
    year: '2026',
    role: 'Fork — own features on top of akalikbergenov/cyclop',
    outcome: 'Native macOS notch utility; the fork adds developer-facing panels.',
    highlights: [
      'Usage tab: live Claude, Codex and Cursor limits',
      'Memory tab: pressure like Activity Monitor, cache cleanup',
      'Pomodoro with a coloured notch rim, keep-awake with the lid closed',
    ],
    stack: ['SwiftUI', 'AppKit', 'macOS'],
    status: 'FORK',
    accent: '#FFD60A',
    schematic: `               ┌─ USAGE     claude · codex · cursor
╭── notch ──╮  │
│ ● CYCLOP  │──┼─ MEMORY    pressure · cache cleanup
╰───────────╯  │
               └─ POMODORO  rim · awake with lid closed`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/cyclop_enchanced' }],
  },
]

export const GROUPS: ProjectGroup[] = ['CASE STUDIES', 'PRODUCTS', 'DEV TOOLS']

export const ARCHIVE: {
  id: string
  name: string
  tagline: string
  year: string
  url?: string
}[] = [
  {
    id: '11',
    name: 'FILMOTEKA',
    tagline: 'Film library & tracker',
    year: '2021',
    url: 'https://okolobaha-me.github.io/quentin-filmotino/#en',
  },
  {
    id: '15',
    name: 'MENUDGET',
    tagline: 'Menu & ordering app',
    year: 'OCT 2022 — APR 2023',
  },
  {
    id: '12',
    name: 'SKELYA',
    tagline: 'Career-support platform',
    year: 'JAN 2024 — DEC 2024',
  },
  {
    id: '13',
    name: 'VERUS',
    tagline: 'Dubai real-estate site',
    year: 'JAN 2024 — DEC 2024',
    url: 'https://verusproperty.com/',
  },
  {
    id: '14',
    name: 'SKEPTIC',
    tagline: 'Fitness platform',
    year: 'JAN 2024 — DEC 2024',
  },
]

/** Classic site helpers. */
export const FEATURED = PROJECTS.filter((p) => p.featured).sort((a, b) => a.featured! - b.featured!)
const MORE_ORDER = ['piplet', 'appscanner', 'quizzley', 'buzzle', 'karten', 'polka']
export const MORE_WORK = PROJECTS.filter((p) => !p.featured && p.kind !== 'tool').sort(
  (a, b) => MORE_ORDER.indexOf(a.slug) - MORE_ORDER.indexOf(b.slug),
)
const MOBILE_APPS = ['buzzle', 'karten', 'polka']
const mobileApps = MORE_WORK.filter((p) => MOBILE_APPS.includes(p.slug))
export const CATALOG = [
  ...MORE_WORK.filter((p) => !MOBILE_APPS.includes(p.slug)),
  {
    slug: 'mobile-apps',
    kind: 'mobile' as const,
    title: 'Mobile apps (Expo · Android)',
    image: mobileApps.find((p) => p.slug === 'buzzle')?.image,
    apps: mobileApps,
  },
]
export const HOME_CASE_ORDER = [...FEATURED, ...MORE_WORK].flatMap((p) => p.caseSlug ? [p.caseSlug] : [])
export const DEV_TOOLS = PROJECTS.filter((p) => p.kind === 'tool')
export const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
