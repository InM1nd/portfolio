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
}

export const EVENTS: Event[] = [
  {
    date: '2026-11-28',
    name: 'Codex Community Build: Vienna',
    organizer: 'Codex Events',
    kind: 'Build event',
    role: 'Participant',
    note: 'Certificate of participation',
    url: 'https://codex-events.com/events/codex-build-vienna-2026-11-28/0e4159af-7998-4f37-aa66-5ff9eb38d985',
  },
]
