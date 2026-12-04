# 0008: White behind all text, and a small enlargeable body in the log

- **Date:** 2026-12-04
- **Step (taste.md):** 5 Hi-fi design (iteration)
- **Decided by:** me (white behind text, small preview that enlarges, edit option); AI proposed the build

## Context
After PR #10 the panels were white, but the log screen still put labels, spot rows and see-through inputs straight on the pixel background. The user flagged it again with a screenshot, and asked for a smaller body in the log that enlarges on tap, with a way to edit.

## Decision and why
- Every block of text or fields now sits on a solid white card. Inputs and text areas are solid white. The feedback card and the location card are white too. Small labels that sit between cards get a white chip. Reason: legibility (WCAG contrast against a busy background).
- The log shows a small body preview next to the spot list. Tapping it opens a pop-up with a large body that turns and zooms, with a list of spots and an "Edit spots" button.
- "Edit spots" reopens the body step with the saved spots, then the severity step, and saves back to the same log.

## Lesson
I changed only the shared panel class and did not check every screen. Next time a global style change gets a pass over all screens before it is called done.

## Evidence
`design/03-prototype/screenshots/2026-12-04-white-text-and-edit/`. No user test yet: usability tasks T2 to T4 cover it.
