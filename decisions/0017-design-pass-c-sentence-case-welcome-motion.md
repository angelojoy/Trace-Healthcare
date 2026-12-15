# 0017: Design pass C: sentence case, real body on Welcome, one control radius, micro-animations

- **Date:** 2026-12-15
- **Step (taste.md):** 5 Hi-fi design (iteration), from `design/04-design-audit.md` (D5, D6, D14 and the motion plan)
- **Decided by:** me approved all three recommendations ("ok" on 2026-12-12); AI built

## Decision and why
- **Sentence case (D5):** labels, buttons and chips no longer use monospace capitals with wide spacing. Monospace stays only for numbers: the big severity number, the history numbers and the step counter. Text under 14px moved up to 14px, except the bottom-bar labels (12px). Calmer and faster to read; matches Apple Health and Daylio.
- **Welcome (D6):** the DNA helix is replaced by the real body (still, no controls), because it is the product. The two grey paragraphs became one short white note. The helix component was deleted.
- **One radius (D14):** all controls (buttons, inputs, chips, rows) share one token (`--radius-sm` is now the control radius, 0.875rem); cards stay at 1.5rem. Previously buttons were tight, cards very round, and several boxes square.
- **White behind loose text:** the Welcome header words and the "Share feedback on this test" link now sit on white, as you asked earlier.
- **Motion (100 to 300 ms, never blocks input):** screens slide in from the right going deeper and from the left going up (matching the Back button), fade on same-level steps; a marker pops in when you tap the body; the severity number nudges and the word fades as the slider moves; History colour bars grow; buttons scale to 0.97 on press. All of it is off under Reduce Motion (checked: no animation applied).

## Not built
Active-tab indicator sliding in the bottom bar (needs layout measuring for little gain), the saved-tick drawing animation (the existing fade covers it).

## Evidence
Before/after screenshots `design/03-prototype/screenshots/2026-12-12-audit/after-C-*`. Reduced-motion check: with "no-preference" the screen wrapper animates (`t-slide-fwd`, 0.25s); with "reduce" it is `none`. 26/27 e2e (the 27th needs an analytics key), 10/10 layout checks, no tap target under 44px except the two known inputs, 13 unit tests. Not tested on a real phone or with people.

## Outcome
Built on `claude/compassionate-johnson-0w8048` (this branch also still carries pass B until it is merged).
