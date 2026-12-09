# Case study outline (living)

Updated every session by `/wrap-up`. Sections follow `taste.md` step 8. Each section links to the evidence behind it. A claim without evidence is marked as a gap.

Live app: https://trace-health-ie.vercel.app/

| Section | Evidence so far | Status and gaps |
|---|---|---|
| **Problem** | `research/00-brief.md`; `process-log.md` "02 Problem framing" | Origin is one person's experience (n=1). Needs a clear problem statement validated with users. |
| **Research** | `research/01-desk-research.md` (30 findings), `02-competitor-analysis.md`, `03-proto-personas.md`, `07-research-instruments.md` | Desk research only. A message said interviews were done, but there are no notes. Add dates, sample size and notes, or call it desk research. |
| **Insights** | `research/04-affinity-map.md`, `05-user-journeys.md`, `06-insights-and-requirements.md` | Affinity map and journeys exist. Drop-off points should be checked against real usage. |
| **Process** | `process-log.md`, `project-timeline.md`, `decisions/` (0001 to 0014) | Rich log. Who decided vs AI is now recorded per decision. |
| **Solution** | Live app; `design/design-system.html`; `design/wireframes-lofi.html`; `design/03-prototype/screenshots/` | Before/after screenshots for 4 Dec: `2026-12-04-white-canvas/`, `2026-12-04-multi-spot/`, `2026-12-04-zoom/`, `2026-12-04-white-text-and-edit/`. Decisions: 0005 to 0009 (white panels, multi-spot logs, pinch zoom). `process-log.md` "2026-12-04". Fixes round 9 Dec: `research/10-pain-points-ai-user-test.md` (24 findings, status table), decisions 0010 to 0014, screenshots `2026-12-09-walkthrough/` and `2026-12-09-fixes/`. AI-simulated only: say so in the case study. Keep adding dated before/after screenshots. |
| **Results** | PostHog (EU) events; feedback card | Usability script ready (`research/usability-test-script.md`), no sessions run yet. Not yet: no feedback events, no usability tests, no dashboard. 11 app opens and 1 symptom saved on 25 Nov. Needs before vs after, task success, quotes. |
| **Reflection** | `project-timeline.md` section 6 (lessons), section 10 | Write after results exist. |

## Open gaps
- Primary research evidence (interviews or usability tests).
- Results data from PostHog and the feedback card.
- Welcome-screen drop-off (11 opened, 1 started logging).
- Delete the old branches on GitHub (the sandbox cannot) and resolve the duplicate Vercel project.
- Confirm a real feedback event reaches PostHog (answer the card once in a private window).
- Reword "no trackers" in `research/06-insights-and-requirements.md` when writing the case study.
- Run the usability test (script ready) and try pinch zoom and Edit spots on a real phone.
- Set the repo About website to the live link (it still shows the old address).
- Last updated by `/wrap-up` on 2026-12-04.
