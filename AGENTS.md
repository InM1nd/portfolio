# Project rules

Personal portfolio of Oleksandr Zabolotnyi — full-stack product engineer, Vienna.
It exists to get him hired. Every decision below serves that, not decoration.

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind 3 · static export to Vercel.

The site has **two versions** that share one content layer:

| Version | Route | Look | Indexed |
|---|---|---|---|
| **Classic** (default) | `/`, `/projects/[slug]` | Retro-futurist field manual: cream paper, five-stripe swoosh, wide grotesque | yes |
| **Legacy terminal** | `/terminal/**` | Pip-Boy green CRT, kept as-is for the future | no (`noindex`, canonical → classic) |

The **field console** (drawer → full screen, JD scanner) is part of the classic version, not the legacy terminal.

---

## 1. Content honesty — the rule that overrides everything

**Never invent a fact about this person.** Not a metric, not a status, not a date, not a
capability. This portfolio previously shipped fake telemetry (`DIST: 64.20%`, `STATUS: 45%`),
invented cities per project, and a claim of holding an Austrian work permit. All of it was
removed. Do not reintroduce any of it.

Sources of truth, in order: the user's own statements in conversation → their CV → live
verification (`curl` the URL, check the repo). If a number is not in one of those, it does not
go on the page.

- Verified metrics that may be used: OBRIO "300+ employees", Quizzley "300+ users",
  Marswalk "~300 contract tests in CI". Never Marswalk traffic or visitor numbers.
- Marswalk is shown as **Sep 2025 — present** (owner's decision; matches the CV), even though the
  published Dienstzeugnis and recommendation letter give the end date 31.10.2026 — the owner chose this.
- Written references live in `REFERENCES` (`src/content/profile.ts`); quotes are verbatim, the PDFs in
  `public/docs/` are the originals. Marswalk duties come from those letters: website, Content Portal
  (almost from scratch), Community Inbox redesign, GEO tool UI, shared component library.
- Quizzley generates quizzes with LangChain + **Gemini** (not OpenAI); "300+ users" rests on the CV.
- Status labels must be true: `LIVE` / `DEMO` / `NDA` / `PRIVATE` / `FORK` / `ARCHIVED`.
  FitLoyalty is `DEMO` because its own site says "all data simulated" — not `LIVE`.
  T3 Code and Cyclop are `FORK`s of other people's repos — describe only the features in his own
  commits, never present them as his originals. Codebase Memory Plus has no licence file, so it is
  not "open source" / "MIT" until one is added.
- Jobber: he is the product owner; AI coding agents write most of the code under his review.
  Say exactly that. The repo is private and there is no screenshot — it gets an art placeholder.
- DeskBeam: his own project, same wording as Jobber (product owner; AI agents write most of the code under
  his review). It works only together with Cyclop Enhanced on the Mac — always say so. Its screenshots show
  the real apps with a demo Mac picture and demo device names. No screen-to-screen latency figure: not measured.
- Cortex: his own project, same wording as Jobber (product owner; AI agents write most of the code under his
  review). Screenshots use the app's demo data — say so. The 273 notes / 376 links count is from 28 Dec 2026; keep it dated.
  MIT licence since 28 Dec 2026. Secrets: never "secure" or "audited" — state the limits.
- Karten, Buzzle and Grabbit: same wording as Jobber (product owner; AI agents write most of the code under his
  review). None is on Google Play. Screens are rendered from the apps' own code with sample data; Grabbit's come
  from its browser preview with demo posts. Grabbit sends post text and pictures to an AI provider — never write
  that everything stays on the phone.
- Never add a live link without checking it responds. Dead links are worse than omissions.
- No self-rated skill bars, no "CLEARANCE: EXPERT", no seniority claims the CV doesn't make.
- The site must not contradict the CV. Experience starts 2021, not 2020.
- **JD scanner:** its skill dictionary maps only to projects that actually use the skill.
  Requirements not on his record are shown as gaps ("I won't claim it"), never hidden or upgraded.
  German is A2 — if a JD requires fluent German it is reported as a gap.
  The scan runs in the browser; the JD text leaves it only when the visitor presses Send. Shared
  `#report=…` links carry the result, never the JD, and `decodeResult` whitelists every field —
  a crafted link must not be able to put a claim on this domain. Self-check: `npx jiti scripts/check-scan.ts`.

---

## 2. Routing and prerender (both versions)

**Sections and tabs are routes or anchors, never state.** `{tab === 'work' && <Work/>}` throws
away indexable URLs and per-route metadata.

**Never put `ssr: false` on anything that carries content.** The whole app once rendered an
empty `<body>` because `ClientPageTransition` wrapped everything in `dynamic(..., {ssr:false})`.
`ssr: false` is allowed only for decoration (`FaultyTerminal`, `CRTEffect`) and for the field
console, which is an on-demand tool, not page content.

Content must not be gated behind an effect or a timer — a boot animation or a reveal renders
*over* already-rendered markup, never *instead of* it. Scroll reveals hide content only under
`html.js`, so no-JS and crawlers see everything.

The two versions have separate layouts under one bare root layout. **Switch between them with a
full page load** (`<a href>`, not `next/link`): each version's CSS is global once loaded, and a
client-side hop would carry one version's styles into the other.

Verify after any render-path change:

```bash
npm run build
python3 -c "import re;h=open('out/index.html',encoding='utf8').read();b=re.sub(r'<script.*?</script>','',h.split('<body',1)[1],flags=re.S);print(len(re.sub(r'\s+',' ',re.sub(r'<[^>]*>',' ',b)).strip()))"
# the classic home must print thousands of chars of real text. ~40 means prerender is broken.
```

---

## 3. Classic version — visual language

Retro-futurist field manual (cassette futurism). Style comes from a few strong signals, not from
piling on decoration.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#EAE6DF` | page, with a subtle grain |
| `--card` / `--paper` | `#F7F5F0` / `#F2EFE9` | panels |
| `--ink` | `#1A1A1A` | text, 1.5–2px borders, hard offset shadows |
| `--muted` | `#57534C` | secondary text (passes AA on `--bg`) |
| stripes | `#D7452E` `#F07C28` `#F2B33D` `#2E6F73` `#1A1A1A` | the swoosh, reveals, status, accents |
| `--teal-ink` | `#245A5E` | teal used as **text** |

- **Contrast:** orange and mustard are fills only — never text on the cream background. Teal as
  text uses `--teal-ink`. Every text node must measure ≥ 4.5:1 (large display text ≥ 3:1).
- **Type:** Archivo (wide, `wdth` 112–125, uppercase) for display; Inter for body;
  Space Mono uppercase for labels and meta. Nothing smaller than 10px; body 15–17px.
- **Signals that each do a job:** the five-stripe swoosh (hero frame), status tabs on screenshots
  (LIVE / DEMO / NDA), the control card with big action buttons, the timeline, ticket-stub events,
  the sidebar status / QR / console device.
- **Motion:** swoosh draws on load, screenshots reveal through stripe blinds, timeline bars grow.
  Everything honours `prefers-reduced-motion` and ends in its final state when motion is off.
- **"What it does" tiles** (`tiles` in `case-studies.ts`, drawings in `components/classic/tiles/`): static SVG plus
  the shared `mo-*` keyframes, no client JS. The first tile is the big dark one, so the count must be a multiple of 3
  (6 or 9). Schematic only, never a fake screen; label and text carry the facts and follow §1. Motion must show the
  feature itself (cause, then result) and match how the product really works — check its source; otherwise leave the tile still. The still picture must
  be complete without motion, and must read at about 100px wide (phones). `ft-line` never fills — use `ft-o` for a filled shape.
- **Layout:** the page scrolls normally. The sidebar is sticky and must fit the viewport without
  its own scrollbar — it sheds parts on short screens (status rows first, QR last).
- Screenshots are real captures of the live product, in real colour, never tinted. Projects with
  no public screen get the ring-art placeholder, never a fake UI.

## 4. Legacy terminal — visual language (`/terminal` only)

Retro terminal / Fallout Pip-Boy, kept as it was. These rules apply **only** under `/terminal`:

- One screen: `PipBoyShell` owns `h-[100dvh] overflow-hidden`; exactly one node per page carries
  `min-h-0 flex-1 overflow-y-auto`. Below 500px of viewport height the shell lets go:
  `[@media(max-height:500px)]` (note: `max-[500px]` is a **width** query — that bug shipped once).
- Font: Share Tech Mono only. Text uses `terminal-text` (#8FDCC2) with 60% opacity as the floor.
- One outer border, hairline dividers inside; no frame-in-frame; tinted glass over the WebGL world.

---

## 5. Layout

```
src/content/                  single source of truth for both versions
  profile.ts                  hero, at-a-glance, status, contacts
  projects.ts                 all projects (+ featured order, kind web/mobile)
  experience.ts               roles and study, with months for the timeline
  events.ts                   community & events (ticket stubs) — add with `npm run add-event -- <luma url>`
  skills.ts                   JD-scanner dictionary → project ids
src/lib/case-studies.ts       case-study copy and images
src/app/(classic)/            classic layout, home, /projects/[slug]
src/app/terminal/             legacy layout (PipBoyShell, boot, WebGL) and its pages
```

Project content lives in the content layer and nowhere else. There were once six near-identical
135-line component files per project; they were collapsed into data + one renderer. Do not
recreate them.

---

## 6. Before saying anything is done

```bash
npm run build          # must exit 0
npx tsc --noEmit       # must be clean
```

Plus: load every route in a browser, confirm 0 console errors, no horizontal scroll at
1440×900, 1280×800, 768×1024 and 390×844, and (under `/terminal`) the one-screen measurement:

```js
document.documentElement.scrollHeight > window.innerHeight + 2  // /terminal: must be false
document.documentElement.scrollWidth  > window.innerWidth       // everywhere: must be false
```

`next build` passing proves it compiles and prerenders — it does **not** prove the page hydrates,
fits, or reads well. Those need the browser.

Compress images before committing: `sips -s format jpeg -s formatOptions 75 -Z 1200`.
Brand images (favicon, app icons, per-case social previews in `public/og/cases/`) come from
`npm run gen-images` — rerun it after changing a case study's title, and commit the PNGs.
Dependencies: add nothing that a few lines of CSS can do.

---

## 7. Deployment

Single canonical URL: **https://inm1nd.vercel.app** — static export (`output: 'export'`), plus one
Vercel Function, `api/report.ts` (root `api/`, CommonJS via `api/tsconfig.json`). Everything else stays static.
GitHub Pages is dead and must stay dead. Do not reintroduce `basePath`, `gh-pages`, or a Pages workflow.

`sitemap.ts` and `robots.ts` need `export const dynamic = 'force-static'`. The sitemap lists only
classic URLs. Redirects for retired routes live in `vercel.json` — Next's `redirects()` does not
run under static export.

---

## 8. Known traps

- **Global anchor rule.** The link rule in `globals.css` is wrapped in `:where()` so it has the
  specificity of a bare `a`. Keep it that way.
- **One mail path only.** Contact channels are `mailto:` / external links. The single exception is the
  JD scanner's "Send to Oleksandr": `api/report.ts` mails the owner via Gmail SMTP (nodemailer,
  env `GMAIL_USER` + `GMAIL_APP_PASSWORD`, optional `MAIL_TO` recipient, in Vercel). It re-runs the scan and the junk filter
  server-side, checks Origin, honeypot, timing, size and rate. Do not add EmailJS, Formspree or a
  second send path.
- **Class-name collisions** in plain CSS: the console's `.ok` text colour once turned report lamps
  unreadable, and a `.tl` helper broke the timeline. Prefix component classes.
- `PORTFOLIO_ANALYSIS.md` and `PIPBOY_PLAN.md` describe the legacy terminal.
  **`REDESIGN_PLAN.md` is obsolete** — don't take direction from it.
