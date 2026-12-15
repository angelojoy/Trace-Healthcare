# 0016: Design pass B: simplify Summary, the log screen and the note step

- **Date:** 2026-12-14
- **Step (taste.md):** 5 Hi-fi design (iteration), from `design/04-design-audit.md` (D4, D7, D8, D9, D10)
- **Decided by:** me approved the audit ("ok"); AI proposed and built

## Decision and why
- **Summary (D4):** the three stat boxes are replaced by one plain sentence ("3 logs this month, 1 with a GP visit."). "Recent" becomes "Earlier" and no longer repeats the Last logged entry. Cuts repetition, follows the Apple Health pattern of sentences over numbers.
- **Log screen (D7):** visit date, GP, what the GP said, follow-up and prescription/receipt now sit in one collapsed "GP visit" section with a one-line summary. It opens by itself if a visit or follow-up exists. "When it started" stays outside. Delete is now a quiet text button at the bottom, not a full card. I did not build the "..." menu from the audit: it adds a menu to manage for one rare action.
- **History (D8):** the unlabelled bar chart becomes a strip of numbered boxes with a colour bar and date, plus rows with date and time, a severity word and the number.
- **Where you marked (D9):** Edit spots moves beside the body, so the card is shorter.
- **Note step (D10):** the audit said "Not now" cancels the spot. **That was wrong**: it skipped the note and carried on, and "Next" only appeared once something was typed, so someone with no note had a faint link as their only way forward. Now there is one "Next" button, always visible; the note stays optional.

## Evidence
Before/after screenshots in `design/03-prototype/screenshots/2026-12-12-audit/` (`after-B-*`). 25/27 e2e (same flaky tap and analytics check as before), 10/10 layout checks, 13 unit tests. Not tested with real people or on a phone.

## Outcome
Built on `claude/compassionate-johnson-0w8048`. Analytics: `note_added` now fires only when a note was written.
