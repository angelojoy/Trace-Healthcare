# 0006: Tapping moves the spot; each spot gets its own severity

- **Date:** 2026-12-04
- **Step (taste.md):** 5 Hi-fi design (iteration)
- **Decided by:** me (the behaviour and "each spot gets its own severity"); AI proposed the options

## Context
While zoomed in, Back and tapping outside the panel both zoomed out, and a new tap on the body was ignored. A user who changed their mind had to start again. The user also asked how to log several symptoms and wanted the spot marked in red and visible in the log.

## Options
1. Keep the zoom-out on Back and tap-outside.
2. A tap moves the spot and only a labelled "Zoom out" button zooms out. Later, one log can hold several spots.
3. For several spots: one shared severity, or one per spot.

## Decision and why
Option 2, with a severity per spot. The user's words: "it should click on another spot rather than zooming out". A GP needs to know which spot is worse, so one score per log loses information.

## Evidence
`before-4-after-second-tap.png` shows the old behaviour (the second tap zoomed out to "Tap to log"). `after-4-after-second-tap.png` shows the spot moved to the right arm and the view still zoomed in. None from users yet: the usability script tasks T2 and T3 test this.

## Outcome
PR 1 (this change): tap moves the spot, "Zoom out" button. PR 2 (planned): several spots per log, a severity for each, red marker saved with the log and shown on a small body in the log. Old logs and list-view picks have no position, so they will show the area name only.
