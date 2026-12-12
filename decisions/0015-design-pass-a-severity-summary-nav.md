# 0015: Design pass A: severity, summary and navigation defects

- **Date:** 2026-12-12
- **Step (taste.md):** 5 Hi-fi design (iteration), from `design/04-design-audit.md` (D1, D2, D3)
- **Decided by:** me approved the audit and its recommendations ("ok"); AI proposed and built

## Context
The audit found the Severity screen's Next button cut off at the bottom edge on an 844px phone, three items stacked above the log on Summary, and the floating "+" overlapping cards.

## Decision and why
- **Severity:** shrink the pixel orb (kept, because it reflects severity), show a word (Mild, Moderate, Severe) under the number, put the emergency line directly under the slider, and pin Next in a footer so it is always visible.
- **Summary:** the "Log saved" bar becomes a "Saved" tick inside the Last logged card that fades after about 3.5 s. The feedback card now sits under Last logged instead of above it. It is **not collapsed or hidden**, so feedback response is not reduced (step 7 measurement).
- **Navigation:** the floating "+" is replaced by a labelled "Log" button at the end of the bottom bar, on every tab. I could not put it in the middle: with three tabs there is no centre slot, and a fourth tab would be invented only to make room.

## Evidence
Before/after screenshots in `design/03-prototype/screenshots/2026-12-12-audit/` (`after-A-*`), at 390x844 and 360x640. No tap target under 44px except the slider's hidden range input (26px; its 44px track is the touch area). Real phones not tested; no users involved.

## Outcome
Built on `claude/compassionate-johnson-0w8048`, PR to follow. The Log button is a new target for the analytics event `log_started` (`from` is the current tab name, not only `summary`).
