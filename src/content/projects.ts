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
  /** Classic site: a compact callout right after the featured entries, before "More work". Needs `caseSlug`; the copy comes from that case study. */
  spotlight?: boolean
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
  /** The app's own launcher icon, shown on the mobile apps strip. */
  thumb?: string
  /** Terminal schematic, shown when there is no public screen to capture. */
  schematic?: string
  /** Brand mark shown with a schematic (not a product screenshot). */
  mark?: string
  links: { label: string; url: string }[]
  /** Case study route under /projects, when this card has one. May differ from `slug` (the stable key). */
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
        "A white-label retention product for independent boutique fitness studios in the DACH region. Owners get a daily briefing of who is drifting away and what it costs; members get an app in the studio’s own brand with streaks and rewards. A working demo on simulated data, built for sales and design-partner calls.",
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
      "Today view: members in the 14–29-day churn window, revenue at stake and a ready message per row",
      "Churn-Check reads an Eversports or Magicline CSV in the browser — member data never leaves the device",
      "Owner dashboard: members, briefing, rewards, journeys and cohort analytics",
      "Member app with streaks, points and rewards in the studio’s colours, logo and name",
      "EN / DE, guided tour and setup wizard; CI runs lint, typecheck, Vitest and build",
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Motion', 'Recharts', 'Zod', 'Vitest', 'EN/DE'],
    status: 'DEMO',
    accent: '#FF7A1A',
    image: '/projects/fitloyalty.webp',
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
      'Frontend developer and designer at a Vienna social-media and creator-marketing agency, working directly with the CTO. Rebuilt the website from Webflow on Next.js and Sanity, in German and English: bold type, video everywhere, an interactive 3D footer, and case pages the team fills in themselves.',
    highlights: [
      "Bilingual DE / EN website on Next.js 16 and Sanity 5 — the CTO credits it with noticeably better conversion",
      "Content Portal for clients built almost from scratch; Community Inbox redesigned; GEO tool interface improved",
      "One component library shared by the website, the portal and internal tools; ~300 contract tests in CI",
      "The internal tools contain client data, so only the website is shown",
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
    card: { meta: "2026 · design + frontend", blurb: "A command centre for teams producing social-media ads with AI video. One brief becomes 5–10 variants across providers, and every job is tracked from queue to review, with a live cost estimate and credits refunded on failure. Client demo: providers are simulated." },
    code: 'PIPLET_ADS',
    name: 'PIPLET',
    group: 'CASE STUDIES',
    tagline: 'Command centre for AI video ads',
    year: '2026',
    role: 'Product design and frontend',
    outcome:
      'A command centre for teams producing social-media ads with AI video: one brief becomes 5–10 variants, generated through different providers and tracked until they are ready to review.',
    highlights: [
      "Create screen built from each model’s capabilities, with presets, prompt variables and a live cost and queue estimate",
      "Batch page follows every job — queued, processing, ready or failed — with retry, cancel, remix and duplicate",
      "Kling, fal and Runway adapters behind one provider interface, each with its own concurrency limit",
      "Zod domain schemas, mutations only through Server Actions, credits reserved and refunded on failure",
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
      summary: "An internal dashboard that shows how a 300+-person company is organised — by functions and by product streams at the same time. Employees find people through a matrix, a classic org chart or a filterable directory, behind Google sign-in restricted to the company domain.",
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
      "Matrix of verticals × product streams, plus an org chart for reporting lines",
      "Searchable directory with filters by vertical, stream and grade",
      "Glossary of internal terms for new joiners",
      "Google SSO, restricted to the company domain",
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
        "A job-search assistant I run as product owner. It pulls roles from ATS boards and job sites into one de-duplicated pool, scores each against my profile with Gemini, and tracks every application from “to apply” to offer. AI coding agents write most of the code under my review; my own agents use it through an API and an MCP server.",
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
      "Sources: ATS boards (Greenhouse, Lever, Ashby, Workable, Personio…), job boards and the HN “Who is hiring” thread",
      "Rule-based prefilter, then Gemini scoring tuned by my past skip decisions; strong matches get a second check",
      "Swipe review deck and a tracker: to apply → applied → interview → offer",
      "Draft cover letters with a fact guard that flags unbacked claims — nothing is ever sent to an employer",
      "Agent API and an MCP server for Claude; Telegram sign-in, encrypted keys, row-level security",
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
    id: '21',
    slug: 'flick',
    title: 'Flick',
    kind: 'web',
    card: { meta: '2026 · own tool', blurb: 'A phone-first control panel for my home PC. One tap frees the memory Linux holds before a game, another brings Linux back for work. It puts the PC to sleep once everything has finished, wakes it from the phone and takes links, text and files.' },
    code: 'FLICK_PC',
    name: 'FLICK',
    group: 'PRODUCTS',
    tagline: 'Phone remote for a home PC',
    year: '2026',
    role: 'Product owner — idea, decisions and testing',
    outcome:
      'A control panel I use from my phone and MacBook to run my Windows and Linux PC. I decided what it does and tested it on the real machine; an AI coding agent wrote the code.',
    highlights: [
      'Play and Work modes switch Linux and a chosen set of Windows programs together',
      'Before Linux or the PC goes down, Flick names the agents, backup or game still running',
      'The page stays available when the PC is off and can wake it over the home Wi-Fi',
      'Links open on the PC, text lands in its clipboard, files stream to Downloads',
      'Reachable only through my private Tailscale network; no npm dependencies on the server',
    ],
    stack: ['Node.js', 'JavaScript', 'PWA', 'PowerShell', 'WSL', 'Tailscale'],
    status: 'PRIVATE',
    accent: '#2FB463',
    image: '/case-studies/flick/01-overview.webp',
    links: [],
    caseSlug: 'flick',
  },
  {
    id: '17',
    slug: 'buzzle',
    title: 'Buzzle',
    kind: 'mobile',
    card: { meta: "2026 · Expo", blurb: "A cozy idle game about a bee hive with a daily honeycomb puzzle — the same seed for everyone. Android app and Telegram Mini App; no account, no ads, nothing to buy." },
    code: 'BUZZLE_HIVE',
    name: 'BUZZLE',
    group: 'PRODUCTS',
    tagline: 'Cozy hive idle game and daily puzzle',
    year: '2026',
    role: 'Product owner — design, key decisions and testing',
    outcome:
      'Android app and Telegram Mini App. The hive makes honey while it is closed; a daily honeycomb puzzle earns more. No account, no ads, nothing to buy. English, Ukrainian and Russian.',
    highlights: [
      "Play in the browser, in Telegram, or from the Android APK (v1.7.1)",
      "The hive keeps making honey while the app is closed: 19 combs, 15 bees, a flower garden",
      "Daily and weekend honeycomb puzzles with a shared seed, bombs and jokers",
      "Saves on the device, or chunked into Telegram CloudStorage inside Telegram",
      "25 logic test files and a balance-simulation script",
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript', 'Telegram Mini App'],
    status: 'LIVE',
    accent: '#FFB51F',
    image: '/projects/buzzle.webp',
    thumb: '/projects/buzzle-icon.webp',
    links: [
      { label: 'OPEN', url: 'https://inm1nd.github.io/buzzle/' },
      { label: 'REPO', url: 'https://github.com/InM1nd/buzzle' },
    ],
    caseSlug: 'buzzle',
  },
  {
    id: '18',
    slug: 'karten',
    title: 'Karten',
    kind: 'mobile',
    card: { meta: "2026 · Expo", blurb: "Offline flashcards for everyday German at A1–B1, with Austrian variants: 999 entries in 16 topics, spaced repetition and a home-screen widget. No account, no backend." },
    code: 'KARTEN_DECK',
    name: 'KARTEN',
    group: 'PRODUCTS',
    tagline: 'German cards, including Austrian words',
    year: '2026',
    role: 'Product owner — design, key decisions and testing',
    outcome:
      'Android vocabulary app. Offline spaced-repetition deck for everyday German at A1–B1: 999 entries in 16 topics, 116 with the Austrian variant. Interface and card meanings in English, Ukrainian or Russian.',
    highlights: [
      "999 entries in 16 topics (A1–B1), 116 with the Austrian variant",
      "Daily queue from an SM-2-style scheduler, with streaks, a streak freeze and swipe grading",
      "der / die / das game, listening mode, a speed round and a typing drill that forgives umlauts",
      "Own cards, a home-screen word widget, reminders and in-app APK updates (v1.5.0)",
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript'],
    status: 'LIVE',
    accent: '#FF6B00',
    thumb: '/projects/karten-icon.webp',
    schematic: ` deck ──▶ daily queue ──▶ swipe grade
 999 entries · 16 topics
 116 austrian variants
      │
      ├── article game
      ├── speed round
      └── typing drill`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/karten' }],
    caseSlug: 'karten',
  },
  {
    id: '19',
    slug: 'polka',
    title: "Grabbit",
    kind: 'mobile',
    card: { meta: "2026 · Expo", blurb: "Share a post or screenshot from any app and it lands on a board with a preview, an AI-written title and tags. Saved on the phone first, works offline, with semantic search." },
    code: 'POLKA_SHELF',
    name: "GRABBIT",
    group: 'PRODUCTS',
    tagline: "Android shelf for saved social posts",
    year: '2026',
    role: 'Product owner — design, key decisions and testing',
    outcome:
      'Android organizer for saved social posts (started as Polka, then Pinbox). Posts are stored in SQLite on the phone before any network call; AI goes through a rate-limited proxy or your own Gemini, ChatGPT or Claude key. Released as APKs on GitHub; the source is public but all rights reserved.',
    highlights: [
      "Share a link or screenshot from Instagram, TikTok, YouTube, X, Reddit or any site",
      "Preview from oEmbed, Open Graph or JSON-LD; Gemini writes the title and tags and picks the board",
      "Saved to SQLite before any network call; an offline queue retries and collapses duplicates",
      "Semantic search and similar posts through embeddings; AI via a rate-limited proxy or your own key",
    ],
    stack: ['Expo SDK 57', 'React Native', 'TypeScript', 'SQLite', 'Gemini'],
    status: "LIVE",
    accent: '#EF4444',
    thumb: '/projects/grabbit-icon.webp',
    schematic: ` share sheet ──▶ preview
 instagram · tiktok · youtube
 x · reddit · any link
        │
        ▼
 gemini: caption · tags · board
        │
        ▼
 sqlite on the phone`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/grabbit' }],
    caseSlug: 'grabbit',
  },
  {
    id: '07',
    slug: 'quizzley',
    title: 'Quizzley',
    kind: 'web',
    card: { meta: "2025 · solo", blurb: "Upload a PDF and get a quiz: an AI pipeline writes the questions, with free and premium plans on Stripe. Used by 300+ users; offline now — the source is on GitHub." },
    code: 'QUIZZLEY_AI',
    name: 'QUIZZLEY',
    group: 'PRODUCTS',
    tagline: 'AI quiz platform',
    year: '2025',
    role: 'Solo — product, design, build',
    outcome: 'AI quiz platform used by 300+ users. The app is currently offline; source is on GitHub.',
    highlights: [
      "Upload a PDF (up to 10 MB); LangChain and Gemini 2.5 Pro turn it into 1–50 validated questions",
      "Quiz types (exam, interview, general) and difficulty; dashboard with an activity heatmap",
      "Google sign-in via NextAuth; Postgres via Drizzle, hosted on Supabase",
      "Stripe subscriptions: 3 quizzes a day free, unlimited on premium",
    ],
    stack: ['Next.js', 'TypeScript', 'NextAuth', 'LangChain', 'Drizzle', 'PostgreSQL', 'Supabase', 'Stripe'],
    status: 'ARCHIVED',
    accent: '#EA580C',
    image: '/projects/quizzley.webp',
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/quizzley' }],
  },
  {
    id: '05',
    slug: 'appscanner',
    title: 'AppScanner',
    kind: 'web',
    card: { meta: "2026 · solo full stack", blurb: "My private tool for finding a flat in Vienna. It pulls listings from 6 portals, removes duplicates, works out the all-in monthly cost and scores every flat — and shows how complete the data is instead of guessing." },
    code: 'APPSCANNER_PROP',
    name: 'APPSCANNER',
    group: 'CASE STUDIES',
    tagline: 'Vienna rental decision tool',
    year: '2026',
    role: 'Solo — full stack, scraper, tooling',
    outcome:
      'Private Vienna rental decision tool aggregating 6 listing sources, removing duplicates, comparing up to 4 apartments and scoring commute, amenities and custom criteria.',
    highlights: [
      "Six sources — willhaben, ImmoScout24, immowelt, derStandard, FindMyHome, Lystio — de-duplicated into one list",
      "Explainable all-in monthly cost and a 100-point score over 8 categories; unknown facts never earn points",
      "Inngest jobs: crawls, listing refreshes, a daily digest and viewing reminders; Telegram alerts without repeats",
      "Owner-only login; CI runs unit, integration and Playwright end-to-end tests with axe WCAG checks",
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
      summary: "A shared planner for group trips: day-by-day itinerary, map, budget and documents in one place. Anyone in the group can suggest a place and the group votes; saved Instagram, TikTok and YouTube posts become places on the map. Installable as a PWA.",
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
      "Shared trips by invite link, with owner, admin and member roles",
      "Drag-and-drop day timeline, Leaflet / OpenStreetMap pins and a budget per trip",
      "Suggested places the group votes on; social-post import and AI place suggestions",
      "LLM calls fall back across Groq, OpenRouter and Gemini; Excel / CSV plan import; installable PWA",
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
    image: '/projects/tripweave.webp',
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
    image: '/projects/codebase-memory-plus.webp',
    links: [
      { label: 'OPEN', url: 'https://codebase-memory-plus.vercel.app/' },
      { label: 'REPO', url: 'https://github.com/InM1nd/codebase-memory-plus' },
    ],
  },
  {
    id: '22',
    slug: 'cortex',
    title: 'Cortex',
    kind: 'tool',
    spotlight: true,
    code: 'CORTEX_BRAIN',
    name: 'CORTEX',
    group: 'DEV TOOLS',
    tagline: 'Shared memory for me and my coding agents',
    year: '2026',
    role: 'Product owner — specs, key decisions and testing',
    outcome:
      'One knowledge base for my own notes and for my coding agents, with a Mac app, an Android app, a command line and an MCP server on a self-hosted backend.',
    highlights: [
      'Quick capture by text, voice or file on the Mac and Android; captures wait on the device when offline',
      'AI proposes a type, project and links for each capture; nothing becomes a note until I accept it',
      'Agents search, read and save notes over MCP; what they save starts as a draft by default',
      'Passwords and .env files encrypted on the device, with agent access off by default',
    ],
    stack: ['TypeScript', 'React', 'Tauri', 'Expo', 'Supabase', 'MCP'],
    status: 'LIVE',
    accent: '#FF4B2B',
    mark: '/projects/cortex-mark.png',
    schematic: `mac · android ── capture ──▶ review ──▶ ┌────────┐
                                        │ CORTEX │
coding agents ◀──── MCP · search ─────▶ └────────┘`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/cortex' }],
    caseSlug: 'cortex',
  },
  {
    id: '09',
    slug: 't3-code',
    title: 'Tandem',
    kind: 'tool',
    spotlight: true,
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
    caseSlug: 'tandem',
  },
  {
    id: '16',
    slug: 'deskbeam',
    title: 'DeskBeam',
    kind: 'tool',
    spotlight: true,
    code: 'DESKBEAM_LAN',
    name: 'DESKBEAM',
    group: 'DEV TOOLS',
    tagline: 'Mac screen on a Windows PC or a Google TV',
    year: '2026',
    role: 'Product owner — specs, key decisions and testing',
    outcome: 'One-click, encrypted screen sharing between a Mac, a Windows PC and a Google TV. Works together with Cyclop Enhanced on the Mac.',
    highlights: [
      'Mirror the Mac or add a second display, with sound, remote control and a shared clipboard',
      'Open PC: the Windows desktop in a window on the Mac, with mouse and keyboard',
      'Own Google TV app instead of Google Cast',
    ],
    stack: ['Rust', 'Swift', 'Java', 'Direct3D 11', 'HEVC'],
    status: 'LIVE',
    accent: '#2EDBB8',
    mark: '/projects/deskbeam-mark.png',
    schematic: `╭─ MAC ─────────────╮            ┌─ WINDOWS PC  DeskBeam.exe
│ ● CYCLOP ENHANCED │◀─ Noise ─▶│
╰───────────────────╯            └─ GOOGLE TV   DeskBeam-tv.apk`,
    links: [{ label: 'REPO', url: 'https://github.com/InM1nd/deskbeam' }],
    caseSlug: 'deskbeam',
  },
  {
    id: '10',
    slug: 'cyclop',
    title: 'Cyclop Enhanced',
    kind: 'tool',
    code: 'CYCLOP_NOTCH',
    name: 'CYCLOP ENHANCED',
    group: 'DEV TOOLS',
    tagline: 'MacBook notch as a working tool — and the Mac side of DeskBeam',
    year: '2026',
    role: 'Fork — own features on top of akalikbergenov/cyclop',
    outcome: 'Native macOS notch utility; the fork adds developer-facing panels and the controls for DeskBeam screen sharing.',
    highlights: [
      'DeskBeam tab: share the screen to a Windows PC or a Google TV, or open the PC on the Mac',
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
╰───────────╯  ├─ POMODORO  rim · awake with lid closed
               └─ DESKBEAM  mac → pc · tv`,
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
const MORE_ORDER = ['flick', 'piplet', 'appscanner', 'quizzley', 'buzzle', 'karten', 'polka']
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
    apps: mobileApps,
  },
]
/** Featured callouts that sit between the featured entries and "More work". */
export const SPOTLIGHT = PROJECTS.filter((p) => p.spotlight && p.caseSlug)
/** Same order as the home page: featured entries, the callout(s), then the catalog. */
export const HOME_CASE_ORDER = [...FEATURED, ...SPOTLIGHT, ...MORE_WORK].flatMap((p) => p.caseSlug ? [p.caseSlug] : [])
export const DEV_TOOLS = PROJECTS.filter((p) => p.kind === 'tool' && !SPOTLIGHT.includes(p))
export const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
/** The project a case study belongs to — its `caseSlug` can differ from the project's stable `slug`. */
export const projectForCase = (caseSlug: string) => PROJECTS.find((p) => p.caseSlug === caseSlug) ?? bySlug(caseSlug)
