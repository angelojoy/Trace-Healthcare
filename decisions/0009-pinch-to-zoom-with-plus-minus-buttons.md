# 0009: Pinch to zoom the body, with +/- buttons as an alternative

- **Date:** 2026-12-04
- **Step (taste.md):** 5 Hi-fi design (iteration)
- **Decided by:** me (pinch zoom at the start and after tapping); AI proposed the +/- buttons

## Context
Zoom was switched off in the 3D view. The user asked that people can zoom with two fingers, both at the start and after a spot is recorded.

## Options
1. Pinch only.
2. Pinch plus two buttons (+ and −).

## Decision and why
Option 2. taste.md says gesture features need a simple alternative. Zoom is limited so the camera cannot go inside the body or too far away. One finger still turns the body, and tapping still picks a spot. After a tap, rotation is off but zoom stays on.

## Evidence
`design/03-prototype/screenshots/2026-12-04-zoom/`. A real two-finger pinch was **not tested** (headless browser only: buttons and mouse-wheel zoom). To check on a phone.

## Outcome
Merged in PR #12. A bug fixed on the way: the camera kept pulling back to its spot after the move finished.
