# 0007: Several spots per log, red markers, and a body in the log

- **Date:** 2026-12-04
- **Step (taste.md):** 5 Hi-fi design (iteration)
- **Decided by:** me (several symptoms, red marking, see it in the log); AI proposed the build

## Context
One log held one area. The user asked how to record several symptoms, wanted each spot marked in red, and wanted to open a log and see where they marked themselves.

## Options
1. One log per symptom only (no change).
2. One log can hold several spots: "Add another spot" in the note step, each spot with its own severity, a read-only body in the log.

## Decision and why
Option 2. Symptoms often come together at one visit, and the GP needs to know which spot is worse. Colour is never the only cue: each spot is also listed by name and score under the body.

## How it works
- A log keeps `area` (names joined with " · ") and `severity` (the highest) so Summary, Browse and Share work unchanged. New fields `spots` (area, severity, position) and `body` hold the detail. Old logs have no `spots`, so they show one spot by name with a note that no position was saved.
- List-view picks have no position: listed, but no dot on the body.
- Privacy: positions stay on the device. Analytics gets only `spot_added` (a count) and `log_saved` with `spots` (a count).

## Evidence
Screenshots in `design/03-prototype/screenshots/2026-12-04-multi-spot/`. No user evidence yet: usability script tasks T3 and T4 test this.

## Known gaps
Back from the severity step restarts the body step (as before). A dot on the far side of the body is hidden until the person turns it.
