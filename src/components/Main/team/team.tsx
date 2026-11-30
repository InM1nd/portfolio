import Image from 'next/image'
import Sanya from '@/img/other/SANYA.jpg'
import { glow, glowStrong } from '@/components/pipboy/PipBoyShell'
import { EDUCATION, EXPERIENCE, LANGUAGES, PROOF, STACK } from '@/content/experience'

const Block = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <section>
    <h2 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-terminal-text/60">
      {label}
    </h2>
    {children}
  </section>
)

const Languages = () => (
  <Block label="LANGUAGES">
    <dl className="max-w-xs space-y-1 font-mono text-[12px]">
      {LANGUAGES.map(([name, level]) => (
        <div key={name} className="flex justify-between gap-2">
          <dt className="text-terminal-text/80">{name}</dt>
          <dd className="text-terminal-text/60">{level}</dd>
        </div>
      ))}
    </dl>
  </Block>
)

const Stack = ({ className }: { className: string }) => (
  <Block label="STACK">
    <div className={className}>
      {STACK.map(([group, items]) => (
        <p key={group} className="font-mono text-[12px] text-terminal-text/80">
          <span className="text-terminal-text/60">{group} </span>
          {/* nbsp keeps each "·" on the line of the word before it */}
          {items.replaceAll(' · ', '\u00a0· ')}
        </p>
      ))}
    </div>
  </Block>
)

const Team = () => (
  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:overflow-hidden">
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 p-4 md:grid-cols-[210px_1fr] md:gap-0 md:overflow-hidden md:p-5">
      {/* photo first on a phone — stack follows in the dossier so the name is still next */}
      <aside className="flex shrink-0 flex-col gap-4 md:min-h-0 md:pr-5">
        <div className="relative mx-auto aspect-[4/5] w-52 border border-terminal-green/35 md:mx-0 md:w-full md:max-w-[210px]">
          <Image
            src={Sanya}
            alt="Oleksandr Zabolotnyi"
            fill
            sizes="(max-width: 767px) 208px, 210px"
            className="object-cover"
            priority
          />
        </div>

        {/* photo + stack only — languages and education live in the dossier so the sidebar fits without scrolling */}
        <div className="hidden md:block">
          <Stack className="flex flex-col gap-1.5" />
        </div>
      </aside>

      {/* dossier column — the only pane that scrolls on desktop */}
      <div className="flex flex-col gap-5 md:min-h-0 md:overflow-y-auto md:border-l md:border-terminal-green/20 md:pl-5">
        <header>
          <h1
            className="font-mono text-2xl uppercase tracking-wide text-terminal-green md:text-3xl"
            style={glowStrong}
          >
            OLEKSANDR ZABOLOTNYI
          </h1>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-terminal-text/70">
            Frontend / product engineer · Vienna, AT
          </p>
          <p className="mt-2 max-w-2xl font-mono text-[13px] leading-relaxed text-terminal-text/80" style={glow}>
            Building for the web since 2021, based in Vienna. I own product UX and the
            implementation: a bilingual Next.js platform, client portals, and products I ship
            myself. On Android I ship with Expo and React Native. I also built Quizzley, an AI
            quiz platform used by 300+ users. Hands-on with PostgreSQL, MongoDB, Prisma, Docker,
            Vercel, and AI-assisted workflows. German A2.
          </p>
        </header>

        <Block label="SELECTED PROOF">
          <ul className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-1 border-l border-terminal-green/25 pl-3 sm:grid-cols-2">
            {PROOF.map((fact) => (
              <li key={fact} className="flex gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-terminal-text/80">
                <span aria-hidden="true" className="text-terminal-text/60">
                  ▸
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="EXPERIENCE">
          <ol className="space-y-3">
            {EXPERIENCE.map((job) => (
              <li key={`${job.company}-${job.from ?? job.role}`} className="border-l border-terminal-green/25 pl-3">
                {job.from && job.to && (
                  <p className="font-mono text-[11px] uppercase tabular-nums text-terminal-text/60">
                    {job.from === job.to ? job.from : `${job.from} — ${job.to}`}
                  </p>
                )}
                <p className="mt-0.5 font-mono text-sm uppercase tracking-wide text-terminal-text" style={glow}>
                  {job.role}
                </p>
                <p className="font-mono text-[12px] text-terminal-text">{job.company}</p>
                <ul className="mt-1 space-y-0.5">
                  {job.points.map((point) => (
                    <li key={point} className="font-mono text-[13px] leading-normal text-terminal-text/80">
                      <span className="text-terminal-text/60">— </span>
                      {point}
                    </li>
                  ))}
                </ul>
                {job.stack && (
                  <p className="mt-1 font-mono text-[11px] text-terminal-text/70">{job.stack}</p>
                )}
              </li>
            ))}
          </ol>
        </Block>

        <div className="md:hidden">
          <Stack className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2" />
        </div>

        <div>
          <Block label="HOW I WORK">
            <ul className="grid grid-cols-1 gap-1 font-mono text-[12px] text-terminal-text/80 sm:grid-cols-2">
              <li>— Own a feature end to end, from UX decision to production.</li>
              <li>— Type-safe frontend and reusable component systems.</li>
              <li>— Performance and rendering quality treated as features.</li>
              <li>— AI-assisted workflows where they actually save time.</li>
            </ul>
          </Block>
        </div>

        <Block label="EDUCATION">
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 font-mono text-[12px] sm:grid-cols-2">
            {EDUCATION.map(([title, place]) => (
              <li key={title}>
                <p className="text-terminal-text/80">{title}</p>
                <p className="text-terminal-text/60">{place}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Languages />
      </div>
    </div>
  </div>
)

export default Team
