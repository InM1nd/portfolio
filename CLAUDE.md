Project rules live in [AGENTS.md](./AGENTS.md). Read it before changing anything.

Three rules break the project if ignored:
1. Never invent facts about the person — no metric, status or claim without a source. The JD scanner reports gaps, it never claims them.
2. Sections are routes or anchors, not state. Never `ssr: false` on content; switch between the classic and `/terminal` versions with a full page load.
3. Classic (`/`) scrolls normally with a sticky sidebar that fits the viewport; only the legacy `/terminal` keeps the one-screen rule. Verify by measurement.
