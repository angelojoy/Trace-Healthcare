# 0005: Solid white panels instead of glass

- **Date:** 2026-12-04
- **Step (taste.md):** 5 Hi-fi design (iteration)
- **Decided by:** me ("make the background or the canvas the content sits on white ... the glass seems to throw the users away and its not legible"); AI proposed the implementation

## Context
Content panels used a see-through "liquid glass" look. On the note panel the body's stripes showed through the text. The user found it distracting and hard to read.

## Options
1. Keep the glass and make it denser.
2. Make every content panel solid white with a thin border.

## Decision and why
Option 2. `taste.md` asks for text contrast of at least 4.5:1, and text over moving or striped detail can't promise that. Solid white gives dark text on white (about 13:1). The class names stay `glass` so no screen needed changes.

## Evidence
Before and after screenshots in `design/03-prototype/screenshots/2026-12-04-white-canvas/`. Not yet tested with users: the usability script has a prompt about how the text looks.

## Outcome
Applied to every panel. The glass design cost many iterations on 25 Nov (see the log), so this reverses that direction. Check it in the usability test.
