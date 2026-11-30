/** Community & events, newest first. Add one entry per event — the classic site renders them as ticket stubs. */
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
