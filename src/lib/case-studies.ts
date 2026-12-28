export type CaseImage = {
  src: string
  width: number
  height: number
  caption: string
  /** Portrait phone shot — keep it narrow, never stretch. */
  narrow?: boolean
}

/** `emphasis` is a prefix of `text`. The page draws that prefix as the lead phrase. */
export type CaseLine = {
  text: string
  emphasis: string
}

/** One step of a case's schematic flow. `short` is the label used where space is tight (the home callout). */
export type CaseFlowStep = { short: string; host: string; title: string; text: string }

/** A semantic diagram for a case with no public screen — drawn from this data, never a fake screenshot. */
export type CaseFlow = {
  /** Brand mark shown with the diagram (a real image, not a product screenshot). */
  mark: string
  markAlt: string
  /** Optional decorative sticker copy for the case introduction. */
  sticker?: { title: string; caption: string }
  /** Accessible name for the ordered list. */
  label: string
  caption: string
  steps: CaseFlowStep[]
}

export type CaseSource = { label: string; url: string; note?: string }

export type CaseStudy = {
  slug: string
  name: string
  title: string
  classicTitle: string
  /** Classic case page: longer copy. Facts only — sourced from the repo, the CV or the employer's letters. */
  context?: string[]
  ownership?: string[]
  /** Smaller functions that need a line each, not a decision. */
  features?: { name: string; text: string }[]
  /** Real problems met in use and what changed because of them. */
  wentWrong?: string[]
  outcome?: string[]
  kicker: string
  lead: string
  role?: string
  status?: string
  /** Shown when there is no public URL. */
  access?: string
  note?: string
  live?: string
  stack: string[]
  decisions: CaseLine[]
  images: CaseImage[]
  /** Classic case page: schematic that takes the hero's place when there is no screenshot. */
  flow?: CaseFlow
  /** Classic case page: checked links behind the claims. */
  sources?: CaseSource[]
}

export type ClassicCaseStudy = Omit<CaseStudy, 'title'>

const img = (
  file: string,
  width: number,
  height: number,
  caption: string,
  narrow?: boolean,
): CaseImage => ({
  src: `/case-studies/${file}`,
  width,
  height,
  caption,
  narrow,
})

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'fitloyalty',
    name: 'FitLoyalty',
    title: 'One product, many studio brands',
    classicTitle: 'Member retention tools for fitness studios',
    kicker: 'White-label SaaS · Own product · 2026',
    lead:
      "A retention platform for independent fitness studios: the owner sees who is about to drop out and what it costs, the members get an app in the studio's own brand.",
    role: 'Concept, product design, frontend',
    status: 'Working demo with simulated data',
    live: 'https://fit-loyality.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'Tailwind v4', 'Radix / shadcn', 'Motion', 'Recharts', 'Zod'],
    context: [
      "Independent boutique studios in the DACH region run on booking systems such as Eversports or Magicline, but have no simple way to see which members are drifting away before they cancel.",
      "FitLoyalty is my own product idea: a retention tool a studio can put its own brand on. This version is a working front end with simulated data, built to take into sales and design-partner conversations.",
    ],
    ownership: [
      "Solo — concept, product design and the whole front end: the landing page, the owner dashboard (overview, briefing, members, rewards, journeys, analytics, settings) and the member app.",
    ],
    outcome: [
      "A live demo of the full owner flow and the member app, in English and German, with a guided tour and a setup wizard. CI runs lint, typecheck, Vitest and the build on every push.",
      "Integrations with booking systems, WhatsApp, payments and wearables are not built yet — the demo data is simulated, and the product says so.",
    ],
    decisions: [
      {
        emphasis: "Numbers first, then today's actions.",
        text: 'Numbers first, then today\'s actions. The overview answers "who needs a touch today and how much revenue is at stake", and each row opens a ready message.',
      },
      {
        emphasis: 'Branding as a setting, not a fork.',
        text: 'Branding as a setting, not a fork. Studios set colour, app name and logo; the live preview shows the member app in their brand before they save.',
      },
      {
        emphasis: 'Privacy by design.',
        text: "Privacy by design. The churn check reads the studio's CSV in the browser, so member data never leaves the device.",
      },
      {
        emphasis: "Thresholds you can read.",
        text: "Thresholds you can read. The churn check flags members inactive for 14–29 days as the churn window and 30+ days as lapsed, so the owner can see exactly why someone is on the list.",
      },
    ],
    images: [
      img('fitloyalty/01-landing.webp', 2000, 1250, 'Landing page — sells the product with live mockups'),
      img('fitloyalty/02-overview.webp', 2000, 1250, "Owner dashboard — today's overview"),
      img('fitloyalty/03-members.webp', 2000, 1250, 'Members — search, sort and at-risk filters'),
      img('fitloyalty/04-trends.webp', 2000, 1250, 'Analytics — retention cohorts by signup month'),
      img('fitloyalty/05-briefing.webp', 2000, 1250, 'Morning briefing — ranked actions for the day'),
      img('fitloyalty/06-rewards.webp', 2000, 1250, 'Rewards — automated perks that bring members back'),
      img('fitloyalty/07-journeys.webp', 2000, 1250, 'Journeys — onboarding and win-back flows (preview)'),
      img(
        'fitloyalty/08-member-crop.webp',
        590,
        1160,
        'Member app (PWA)',
        true,
      ),
    ],
  },
  {
    slug: 'marswalk',
    name: 'marswalk',
    title: 'A website that sounds like the agency',
    classicTitle: 'Website, client portal and internal tools',
    kicker: 'marswalk media · Frontend Developer & Designer · Sep 2025 – now',
    lead:
      'One of two developers at a 50-person Vienna agency. Rebuilt the website from Webflow on Next.js and Sanity, in German and English: bold type, video everywhere, an interactive 3D footer, and case pages the team fills in themselves.',
    live: 'https://marswalk.media/',
    stack: ['Next.js App Router', 'Sanity', 'TypeScript', 'Vercel', 'Playwright', 'GitHub Actions'],
    decisions: [
      {
        emphasis: 'One component library shared with the client portal and internal tools.',
        text: 'One component library shared with the client portal and internal tools.',
      },
      {
        emphasis: 'About 300 tests run in CI before every build',
        text: 'About 300 tests run in CI before every build; I also led the SEO side of the migration.',
      },
      {
        emphasis: 'Also the internal tools the team runs on',
        text: 'Also the internal tools the team runs on: a content portal for clients and account managers (built almost from scratch), a community inbox for TikTok and Instagram comments, and the interface of our GEO tool. Not shown here, as they contain client data.',
      },
    ],
    images: [
      img(
        'marswalk/01-mockup.webp',
        2400,
        1160,
        'Home, services grid, a case brief and the interactive 3D footer',
      ),
    ],
  },
  {
    slug: 'piplet',
    name: 'Piplet',
    title: 'Making a complex process feel calm',
    classicTitle: 'AI video production dashboard',
    kicker: 'AI production tool · Client demo · 2026',
    lead:
      'A command centre for teams producing social-media ads with AI video: one brief becomes 5–10 variants, generated through different providers and tracked until they are ready to review.',
    role: 'Product design and frontend',
    status: 'Demo, providers simulated',
    live: 'https://piplet.vercel.app/dashboard',
    stack: ['Next.js Server Actions', 'TypeScript', 'Zod domain schemas', 'provider adapters'],
    context: [
      "Teams producing social-media ads with AI video juggle several providers, each with its own models, limits and prices. One brief often needs 5–10 variants, and jobs queue or fail unpredictably.",
    ],
    ownership: [
      "Product design and the front end of a client demo: dashboard, create flow, batch tracking, library, presets and settings, in English and Ukrainian.",
    ],
    outcome: [
      "A clickable demo with simulated providers, in-memory data and a deterministic job simulation, so every state — including failures and refunds — can be shown on a call.",
      "The path to production is written down (database, auth, real providers, background jobs, storage, billing); none of it is built yet.",
    ],
    decisions: [
      {
        emphasis: 'The form adapts to the model.',
        text: 'The form adapts to the model. Every field on the create screen comes from what the selected model can do, so the user never sees an option that will fail.',
      },
      {
        emphasis: 'Cost before commitment.',
        text: 'Cost before commitment. Live price and queue estimate update while the batch is configured.',
      },
      {
        emphasis: 'Every job has a visible state',
        text: 'Every job has a visible state — queued, processing, ready or failed — with retry and cancel, and credits are refunded automatically on failure.',
      },
      {
        emphasis: "Providers behind one interface.",
        text: "Providers behind one interface. Kling, fal and Runway adapters sit behind one provider interface and registry, each with its own concurrency limit, so a new provider does not touch the UI.",
      },
    ],
    images: [
      img('piplet/01-dash.webp', 1568, 780, 'Dashboard — credits, active queue, recent batches'),
      img('piplet/02-create.webp', 1512, 790, 'Create batch — capability-driven form with live cost (dark mode)'),
    ],
  },
  {
    slug: 'obrio',
    name: 'OBRIO',
    title: 'Who works on what, for 300+ people',
    classicTitle: 'Internal employee directory and org chart',
    kicker: 'Internal product, used daily · Contract · Jan – Jul 2025',
    lead:
      'An internal dashboard that helps employees understand a company organised by functions and product streams at the same time.',
    role: 'Product UX/UI, information architecture, frontend',
    access: 'Google SSO, company domain only (no public link)',
    note: 'Names and emails are blurred.',
    stack: ['Next.js', 'TypeScript', 'Google SSO'],
    context: [
      "OBRIO is organised by functions and by product streams at the same time. A plain org chart shows reporting lines, but not who works on which product.",
    ],
    ownership: [
      "Contract role, Jan – Jul 2025: product UX/UI, information architecture and the front end in Next.js and TypeScript, with Google SSO restricted to the company domain.",
    ],
    outcome: [
      "Used by 300+ employees to find people and understand the structure. The tool is internal, so names and emails in the screenshots are blurred.",
    ],
    decisions: [
      {
        emphasis: 'A matrix instead of a tree.',
        text: 'A matrix instead of a tree. Verticals × product streams show how the company actually works, not only who reports to whom.',
      },
      {
        emphasis: 'Three ways to find someone:',
        text: 'Three ways to find someone: the matrix, a classic org chart for hierarchy, and a searchable directory with filters by vertical, stream and grade.',
      },
      {
        emphasis: 'A shared vocabulary.',
        text: 'A shared vocabulary. A glossary explains internal terms for new joiners.',
      },
    ],
    images: [
      img('obrio/01-matrix.webp', 1568, 780, 'Matrix view'),
      img('obrio/02-org.webp', 1568, 780, 'Org chart'),
      img('obrio/03-dir.webp', 1568, 780, 'Team directory'),
    ],
  },
  {
    slug: 'appscanner',
    name: 'AppScanner',
    title: "Honest about what it doesn't know",
    classicTitle: 'Vienna rental search and comparison',
    kicker: 'Decisions with incomplete data · Personal tool · 2026',
    lead:
      'A personal tool for finding a flat in Vienna. Listings come with missing or contradicting costs, so the interface is built around confidence, not just numbers.',
    status: 'Private tool (no public link)',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Inngest', 'Vercel AI SDK', 'Playwright'],
    context: [
      "Flat hunting in Vienna means the same flat on several portals and costs that are missing or contradict each other. I built AppScanner for my own search.",
    ],
    ownership: [
      "Solo, full stack: the Next.js app, adapters for six portals, a Python fallback worker, background jobs, the cost and score logic, and the CI pipeline.",
    ],
    outcome: [
      "A private, single-user tool behind an owner-only login. Every change goes through CI: unit and integration tests on PostgreSQL, and Playwright end-to-end tests with axe accessibility checks.",
    ],
    decisions: [
      {
        emphasis: 'Known, likely, unknown.',
        text: 'Known, likely, unknown. Each cost shows whether it is confirmed by the listing, estimated from my profile, or still missing.',
      },
      {
        emphasis: 'A score you can argue with.',
        text: 'A score you can argue with. Every point in the 0–100 score is explained line by line.',
      },
      {
        emphasis: 'AI with receipts.',
        text: 'AI with receipts. Values extracted by a model must quote the source text, otherwise they are shown as "unclear" instead of a guess.',
      },
      {
        emphasis: "Polite crawling.",
        text: "Polite crawling. Fetching goes through a safe-fetch layer with a robots.txt parser and rate limiting; a separate worker handles the one portal that needs a real browser.",
      },
    ],
    images: [
      img('appscanner/01-dash.webp', 1512, 790, 'Dashboard — top matches and what needs action'),
      img('appscanner/02-detail.webp', 1512, 790, 'Listing — status, all-in cost, data completeness and score breakdown'),
    ],
  },
  {
    slug: 'tripweave',
    name: 'TripWeave',
    title: 'A trip the whole group can see',
    classicTitle: 'Group trip planner',
    kicker: 'Collaborative planning · Own product',
    lead:
      'A shared planner for group trips: itinerary, map, budget and documents in one place, with places imported straight from TikTok, Instagram and YouTube posts.',
    live: 'https://tripweave-six.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Leaflet', 'LLM APIs'],
    context: [
      "Group trips get planned across chats, spreadsheets and saved posts. TripWeave puts the itinerary, map, budget and documents in one place the whole group can see.",
    ],
    ownership: [
      "Solo product, design and build, developed with AI coding assistants: Next.js, PostgreSQL through Prisma on Supabase, Supabase auth and Leaflet maps.",
    ],
    outcome: [
      "Live and installable as a PWA with an offline page. Trips are shared by invite link with owner, admin and member roles.",
    ],
    decisions: [
      {
        emphasis: 'A board, not a spreadsheet.',
        text: 'A board, not a spreadsheet. Each day is a column, each plan a card with time, place, source and cost.',
      },
      {
        emphasis: 'Decide together.',
        text: 'Decide together. Anyone can suggest a place and the group votes before it goes into the plan.',
      },
      {
        emphasis: 'From saved post to plan.',
        text: 'From saved post to plan. Vision and text models turn a social post into a place on the map, with a fallback between providers.',
      },
      {
        emphasis: "Several models, one call.",
        text: "Several models, one call. The AI layer falls back across Groq, OpenRouter and Gemini, so imports and suggestions keep working when one provider is down or rate-limited.",
      },
    ],
    images: [
      img('tripweave/01-trip.webp', 2000, 1165, 'Trip page — ticket-style header and day-by-day board'),
      img('tripweave/02-suggested.webp', 2000, 1048, 'Suggested places — the group votes'),
      img('tripweave/03-explore.webp', 2000, 997, 'Explore — Social Spot Importer and saved places'),
    ],
  },
  {
    slug: 'flick',
    name: 'Flick',
    title: 'Running a home PC from the phone',
    classicTitle: 'Phone remote for a home PC',
    kicker: 'Own tool · Web app · 2026',
    lead:
      'Flick is a phone-first control panel for my home PC. One tap frees the memory Linux holds before a game, another brings Linux back for work. It also puts the PC to sleep, wakes it from the phone and sends it files. The same page is installed as an app on my MacBook.',
    role: 'Product owner — idea, decisions and testing',
    status: 'In use · private',
    access: 'Private, runs on my own PC',
    context: [
      'My Windows PC also runs Linux, with coding agents, databases and background services. That takes memory I want back before a game, and switching things off by hand could cut off work that was still running.',
      'I wanted one page that shows what is running, how much memory it takes and whether it is safe to stop.',
    ],
    ownership: [
      'The idea, the priorities and the trade-offs are mine: which programs each mode closes, what the PC waits for before it sleeps, and what to leave out. Remote screen and mouse control stayed out, because another tool already does that.',
      'An AI coding agent wrote the code and the tests to my direction. I tested sleep, power-off, restart and wake on the real PC.',
    ],
    decisions: [
      {
        emphasis: 'The page lives outside what it controls.',
        text: 'The page lives outside what it controls. Linux is one of the things Flick switches off, so the server runs on the Windows side and passes requests on to a small API inside Linux. The page works in both states.',
      },
      {
        emphasis: 'Nothing is cut off silently.',
        text: 'Nothing is cut off silently. Before Linux or the PC goes down, Flick checks for running agents, a backup, a game and an incoming file, and names what it finds. Sleep can wait until all of it has been quiet for a while. If a check fails, Flick assumes something is running.',
      },
      {
        emphasis: 'A sleeping PC cannot serve a page.',
        text: 'A sleeping PC cannot serve a page. The phone keeps a copy of Flick, so it still opens and offers a Wake button. An Android app sends the wake signal over the home Wi-Fi.',
      },
      {
        emphasis: '“Turn off” means hibernate.',
        text: '“Turn off” means hibernate. After a normal Windows shutdown the PC may not wake over the network. Flick shuts Linux down cleanly and then hibernates, so open programs come back too.',
      },
      {
        emphasis: 'Files go straight to disk.',
        text: 'Files go straight to disk. An upload is never held in memory, so a long video is fine. Names are cleaned, existing files are never replaced and a half-received file is removed.',
      },
      {
        emphasis: 'Private by default.',
        text: 'Private by default. Flick is reachable only from my own devices on Tailscale. Other websites cannot send it commands, and a link or text shared from the phone waits for a tap before it reaches the PC.',
      },
    ],
    features: [
      { name: 'Steam games', text: 'Installed games with their covers and sizes. Pick one, confirm, and it starts on the PC.' },
      { name: 'Sound and music', text: 'Volume, mute, pause and track controls for whatever the PC is playing.' },
      { name: 'Hardware', text: 'Graphics card temperature, load and power, processor load and free space on each drive. A nearly full drive is highlighted.' },
      { name: 'Notifications', text: 'A push message when the coding agents finish, when one needs an answer or when a service breaks.' },
      { name: 'Schedule', text: 'At night the PC can go to sleep after 20 quiet minutes. In the morning it can wake at a set time and start Linux.' },
      { name: 'Autostart', text: 'A switch for each background program that opens with Windows.' },
    ],
    wentWrong: [
      'The first version did not notice when the PC woke up. The phone kept saying the PC was going to sleep, then reported an error, although sleep had worked. Now the message clears as soon as the PC wakes, and the phone shows when the PC is asleep.',
      'On my Android phone Flick never appeared in the Share menu, even when installed as an app. I moved sharing to the HTTP Shortcuts app, which already sent the wake signal.',
    ],
    outcome: [
      'Flick has run on my PC since December 2026. On this 32 GB machine, about 19 GB is free with Linux off, compared with about 11.5 GB with it on. Switching Linux on or off takes roughly 20 seconds.',
      'The tests run the real server against a simulated Windows, so sleep timers, refused commands and broken uploads can be checked without touching the PC. The interface is in English and Russian, with a dark and a light theme.',
    ],
    stack: ['Node.js', 'JavaScript', 'PWA', 'Web Push', 'PowerShell', 'WSL', 'systemd', 'Tailscale'],
    images: [
      img('flick/01-overview.webp', 2000, 1250, 'Work mode in a laptop-size window, Play mode on a phone-size screen'),
      img('flick/02-light.webp', 2000, 1250, 'The laptop layout in the light theme'),
      img('flick/03-sleep.webp', 2000, 1250, 'Sleep now, after everything finishes, or on a timer'),
      img('flick/04-hardware.webp', 2000, 1250, 'Memory, hardware, sending to the PC, and Steam games'),
      img('flick/05-autostart.webp', 2000, 1250, 'Which programs start with Windows'),
      img('flick/06-phone.webp', 1600, 1000, 'Phone: main screen, apps, PC not answering'),
      img('flick/07-phone-panels.webp', 2000, 1250, 'Phone: light theme, sleep, links and files'),
    ],
  },
]

export const CASE_PDF = '/Oleksandr_Zabolotnyi_Case_Studies.pdf'

export const getCase = (slug: string) => CASE_STUDIES.find((item) => item.slug === slug)

const MARSWALK_CLASSIC: Partial<ClassicCaseStudy> = {
  kicker: 'Marswalk Media · Vienna · Sep 2025 — present',
  lead: 'I built the agency’s bilingual website and client content portal, and improved its tools for managing social channels and tracking brand visibility in AI search.',
  role: 'Frontend Developer & Designer',
  context: [
    'Marswalk Media’s public website ran on Webflow. The rebuild moved it to Next.js and Sanity, with German and English versions and case studies the agency team could publish itself.',
    'The work also covered tools for the agency’s clients and account managers: a content portal, an inbox for managing client social channels, and a tool for checking how brands appear in AI search.',
  ],
  ownership: [
    'Working directly with the CTO, I took the website from concept and design through development, launch, and maintenance. I led the technical SEO migration and built the client content portal almost from scratch.',
    'I redesigned the Community Inbox and added features, improved the GEO tool’s interface, and extended the component library used across the products. I worked directly with account managers to turn their feedback into requirements and shipped updates based on it. I also proposed and prototyped new product ideas for internal review.',
  ],
  decisions: [
    {
      emphasis: 'Plan the URL migration from search data.',
      text: 'Plan the URL migration from search data. I used Search Console to inform the 308 redirect map and added hreflang, a sitemap, JSON-LD, and server-rendered content that crawlers could read.',
    },
    {
      emphasis: 'Extend one component library.',
      text: 'Extend one component library. I added shared components for the website, client portal, and internal tools.',
    },
    {
      emphasis: 'Validate leads before delivery.',
      text: 'Validate leads before delivery. The multi-step inquiry form handles consent, validates on the server, and fails closed if delivery through Make fails.',
    },
    {
      emphasis: 'Check the migration in CI.',
      text: 'Check the migration in CI. About 300 Node contract tests cover rendering, SEO, redirects, lead delivery, and architecture rules.',
    },
  ],
  outcome: [
    'The bilingual site is in production, and the agency team can publish case studies in Sanity. Marswalk Media’s CTO reported that the site improved conversion and received positive feedback from clients and partners.',
    'Clients can see their content plans, recommendations, and collaboration details in the portal. Account managers can manage client social channels from the Community Inbox.',
  ],
  stack: ['Next.js 16', 'Sanity 5', 'React', 'TypeScript', 'Node.js', 'Vercel', 'Playwright', 'GitHub Actions'],
}

const JOBBER: ClassicCaseStudy = {
  slug: 'jobber',
  name: 'Jobber',
  classicTitle: 'Job-search assistant and tracker',
  kicker: 'Own product · Telegram Mini App and web · 2026',
  lead: 'A calm job-search assistant: it collects roles from many sources, scores them against my profile and keeps every application in one tracker. I run it as the product owner; AI coding agents write most of the code under my review.',
  role: 'Product owner — specs and key decisions',
  status: 'Live · invite-only',
  live: 'https://jobber-check.vercel.app/',
  context: [
    'A job search spreads across ATS boards, job sites and threads, with the same role posted several times and most listings irrelevant. Jobber collects them in one place and does the first pass for me.',
  ],
  ownership: [
    'I own the spec — SPEC.md is the contract, with invariants and a bug log — the priorities and every key decision, and I review what the agents write. The repo carries explicit rules for coding agents.',
  ],
  decisions: [
      {
        emphasis: "One pool, no duplicates.",
        text: "One pool, no duplicates. ATS boards (Greenhouse, Lever, Ashby, Workable, Personio and others), job boards and the HN “Who is hiring” thread feed one pool, de-duplicated by link and by company, title and place.",
      },
      {
        emphasis: "Cheap filter first, AI second.",
        text: "Cheap filter first, AI second. A rule-based prefilter runs before Gemini scores jobs in batches; my past skip decisions tune the scoring, and strong matches get a second check.",
      },
      {
        emphasis: "Drafts, never sends.",
        text: "Drafts, never sends. Cover letters and form answers stay drafts, and a fact guard flags any claim that nothing on my record backs up.",
      },
      {
        emphasis: "Built for agents too.",
        text: "Built for agents too. An agent API and an MCP server let my own AI agents list, add and update jobs; writes are opt-in.",
      },
  ],
  outcome: [
    'Live as a Telegram Mini App and on the web, for me and friends with an invite code. Telegram sign-in is verified, stored keys are encrypted, every table has row-level security, and AI use runs on daily budgets.',
  ],
  stack: ['Next.js', 'TypeScript', 'Supabase Postgres', 'Prisma', 'grammY', 'Gemini', 'MCP SDK', 'Vitest'],
  images: [],
}

const TANDEM: ClassicCaseStudy = {
  slug: 'tandem',
  name: 'Tandem',
  classicTitle: 'Multi-agent coding across devices',
  kicker: 'Developer tooling · Unofficial T3 Code fork',
  lead: 'Tandem is my T3 Code fork for multi-agent development. I plan on my MacBook, run heavy jobs on my PC over Tailscale, and follow up on Android.',
  role: 'Fork maintainer',
  status: 'Personal fork',
  access: 'GitHub · Android dev build',
  context: [
    'I wanted the MacBook to stay responsive while several coding agents, builds and test suites ran on my desktop PC. The work still needed a shared brief and acceptance criteria, a record of what agents had decided, and a way to see who was waiting for me.',
    'Tandem builds on T3 Code’s linked environments, mobile client and Git worktrees. In my setup, Tailscale connects the MacBook and Android phone to the Tandem server running in WSL on my Windows PC.',
  ],
  ownership: [
    'I design and maintain the fork, direct coding agents, and review and integrate their changes. My work spans the Project Board and its server API, task and work-in-progress transfers between machines, and Megathread’s worker dispatch and review controls.',
    'I adapted the Expo and React Native client for Android. It adds a live board with card details and status updates, a Workers panel that flags sessions awaiting input, a work-mode picker, and token usage per turn and per thread.',
  ],
  decisions: [
    {
      emphasis: 'Move the task and its unfinished work.',
      text: 'Move the task and its unfinished work. “Start on” sends the brief, acceptance criteria, notes and last handoff to the chosen machine. Offload moves an uncommitted patch and new files into a fresh remote worktree. Pull checks for conflicts before writing changes back to the local checkout. The task status stays on the source board.',
    },
    {
      emphasis: 'Approve the plan before agents start.',
      text: 'Approve the plan before agents start. Megathread proposes cards, models, a review depth and a token estimate. After approval, each worker gets an isolated Git worktree. The lead thread reviews and integrates the branches and runs final checks. Workers shows each job’s status, branch and token usage before I decide when to merge.',
    },
    {
      emphasis: 'Check whether a handoff still matches the code.',
      text: 'Check whether a handoff still matches the code. Clients subscribe to the same board service that agents access over MCP. The server stores Git hashes for files referenced in a handoff. When a later turn references the card, its prompt flags any changed or deleted file covered by those hashes.',
    },
    {
      emphasis: 'Go straight to the agent that needs input.',
      text: 'Go straight to the agent that needs input. The Android Workers panel shows which sessions are running or waiting. I can open the relevant thread to reply or approve a step, then check the brief or move the card on the connected board.',
    },
    {
      emphasis: 'Show where the context budget goes.',
      text: 'Show where the context budget goes. The usage panel breaks down prompt-cache reads and writes, the starting context and Claude advisor calls. Cache Guard is opt-in. It can warn before a large idle Claude session’s cache expires, keep it warm with capped pings, or request a handoff to resume in a fresh thread.',
    },
    {
      emphasis: 'Share Jcode daemons by model route.',
      text: 'Share Jcode daemons by model route. Tandem integrates Jcode through the Agent Client Protocol and reuses a daemon across sessions with the same provider, model and profile. Each session keeps its own workspace, and a project-local MCP bridge gives it access to the project board.',
    },
  ],
  note: 'Fork-specific RPCs and SQLite migrations stay separate from upstream. The server blocks agent launches in protected checkouts, and previews for linked environments can open in the browser on the machine running the work.',
  outcome: [
    'The PC handles parallel agent runs, builds and verification while I plan and review from the MacBook. I can answer an agent from Android and return to its branch and handoff. I used the linked WSL workstation to build and browser-test this portfolio.',
    'In a local comparison of five parallel Jcode sessions, shared daemons used about 1.05 GB of memory versus 3.3 GB with one daemon per session. The hybrid workflow and cache controls are merged into Tandem’s main branch. The Android extensions run in my personal development build.',
  ],
  stack: ['TypeScript', 'React', 'Electron', 'Expo', 'React Native', 'Effect', 'SQLite', 'MCP', 'WSL', 'Tailscale'],
  images: [],
  flow: {
    mark: '/projects/tandem-mark.png',
    markAlt: 'Tandem brand mark',
    sticker: { title: 'MacBook → WSL', caption: 'Android check-in' },
    label: 'Multi-agent development workflow from MacBook to PC, Android and review',
    caption: 'Workflow diagram showing where I plan, run and review agent work.',
    steps: [
      { short: 'Plan', host: 'MacBook · Project Board', title: 'Write the brief', text: 'Capture the goal and acceptance criteria on a task card.' },
      { short: 'Send', host: 'MacBook → PC · Tailscale', title: 'Choose where to run', text: 'Send the brief and handoff or offload unfinished changes to a remote worktree.' },
      { short: 'Run', host: 'Windows PC · WSL', title: 'Run agents in parallel', text: 'Megathread gives each worker a Git worktree. Builds and tests run on the PC.' },
      { short: 'Check in', host: 'Android · Tandem', title: 'Follow up from the phone', text: 'See workers, reply to prompts and update board cards.' },
      { short: 'Review', host: 'MacBook · Tandem', title: 'Review the work', text: 'Inspect branches, check results and read the workers’ handoffs.' },
    ],
  },
  sources: [
    { label: 'Tandem · Source code', url: 'https://github.com/InM1nd/t3code-jcode' },
    { label: 'Hybrid workflow & cache controls', url: 'https://github.com/InM1nd/t3code-jcode/pull/65', note: 'Merged change covering offload, handoff checks and cache telemetry.' },
    { label: 'Jcode · Routing and memory comparison', url: 'https://github.com/InM1nd/t3code-jcode/blob/aed4f8745b4eaaf518fe9eb01940a979aa098448/docs/internals/jcode-provider.md#isolation-daemon-per-provider-and-model', note: 'Daemon isolation and the five-session memory measurement.' },
    { label: 'Megathread · Work modes', url: 'https://github.com/InM1nd/t3code-jcode/blob/a0d8caa7f1718fd8ddcd9cce376cf17259f1492c/docs/user/work-modes.md', note: 'Worker dispatch, review profiles and usage.' },
    { label: 'Fork architecture', url: 'https://github.com/InM1nd/t3code-jcode/blob/a0d8caa7f1718fd8ddcd9cce376cf17259f1492c/docs/fork/isolation.md', note: 'RPC, persistence and upstream integration.' },
    { label: 'Desktop release · v0.1.17', url: 'https://github.com/InM1nd/t3code-jcode/releases/tag/v0.1.17' },
    { label: 'T3 Code · Upstream', url: 'https://github.com/pingdotgg/t3code' },
  ],
}

/** Match the order of the featured and catalog projects on the classic home. */
export function orderClassicCases(slugs: readonly string[]): ClassicCaseStudy[] {
  return slugs.map((slug) => {
    if (slug === JOBBER.slug) return JOBBER
    if (slug === TANDEM.slug) return TANDEM
    const study = getCase(slug)
    if (!study) throw new Error(`Missing classic case study: ${slug}`)
    return slug === 'marswalk' ? { ...study, ...MARSWALK_CLASSIC } : study
  })
}

export const caseNav = (slug: string) => {
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug)
  const total = CASE_STUDIES.length
  return {
    index,
    total,
    prev: CASE_STUDIES[(index + total - 1) % total],
    next: CASE_STUDIES[(index + 1) % total],
  }
}
