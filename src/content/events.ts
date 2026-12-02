/**
 * Community & events, newest first — rendered as ticket stubs on the classic site.
 * Add one from its public page: `npm run add-event -- <url> [--role Participant] [--kind "Build event"] [--note "…"]`
 */
export type Event = {
  date: string // YYYY-MM-DD
  name: string
  organizer: string
  kind: string // e.g. 'Build event', 'Meetup'
  role: 'Participant' | 'Speaker' | 'Attendee' | 'Organizer'
  note?: string
  url?: string // must respond — check before adding
  logo?: string // organiser's own logo in /public/events, shown masked on the sticker
}

export const EVENTS: Event[] = [
  {
    date: '2026-12-02',
    name: 'Vibe Code Wednesday · Roundtable 05',
    organizer: 'weXelerate Events',
    kind: 'Meetup',
    role: 'Attendee',
    url: 'https://luma.com/wexele-2fvj',
    logo: '/events/wexelerate.png',
  },
  {
    date: '2026-11-28',
    name: 'Codex Community Build: Vienna',
    organizer: 'Codex Events',
    kind: 'Build event',
    role: 'Participant',
    note: 'Certificate of participation',
    url: 'https://codex-events.com/events/codex-build-vienna-2026-11-28/0e4159af-7998-4f37-aa66-5ff9eb38d985',
    logo: '/events/codex.png',
  },
  {
    date: '2026-11-26',
    name: 'AI Builders Vienna',
    organizer: 'AI Builders Club',
    kind: 'Meetup',
    role: 'Attendee',
    url: 'https://aibuilders.club/',
    logo: '/events/aibuilders.png',
  },
]
