/**
 * Community stickers, followed by dated events (newest first).
 * Add one from its public page: `npm run add-event -- <url> [--role Participant] [--kind "Build event"] [--note "…"]`
 */
export type Event = {
  date?: string // YYYY-MM-DD. Omit for a recurring community.
  name: string
  organizer: string
  kind: string // e.g. 'Build event', 'Meetup'
  role: 'Participant' | 'Speaker' | 'Attendee' | 'Organizer' | 'Regular attendee'
  note?: string
  url?: string // must respond — check before adding
  logo?: string // organiser's own logo in /public/events, shown masked on the sticker
}

export const EVENTS: Event[] = [
  {
    name: 'Vibe Code Wednesday',
    organizer: 'weXelerate',
    kind: 'Community',
    role: 'Regular attendee',
    url: 'https://www.meetup.com/vibe-code-wednesday-every-wednesday-at-wexelerate/',
    logo: '/events/wexelerate.png',
  },
  {
    date: '2026-12-22',
    name: 'Claude Conversation Vienna',
    organizer: 'Claude Community',
    kind: 'Community',
    role: 'Attendee',
    note: 'First in Vienna',
    logo: '/events/claude.png',
  },
  {
    date: '2026-12-18',
    name: 'Grok Build Hackathon Vienna',
    organizer: 'SpaceXSI',
    kind: 'Hackathon',
    role: 'Participant',
    logo: '/events/spacexsi.png',
  },
  {
    date: '2026-12-12',
    name: 'Cafe Compute: Vienna',
    organizer: 'Codex Events',
    kind: 'Meetup',
    role: 'Attendee',
    logo: '/events/codex.png',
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
