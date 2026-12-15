# 0018: Design pass D: polish

- **Date:** 2026-12-15
- **Step (taste.md):** 5 Hi-fi design (iteration), from `design/04-design-audit.md` (D11 to D13, D15 to D17)
- **Decided by:** me approved the audit ("ok" on 2026-12-12); AI built

## Decision and why
- **Body (D11):** the "01 / 03" counter is removed. The hint reads "Drag to turn, tap where it hurts" until the first touch, then "Tap where it hurts". The title is now readable size.
- **Share (D12):** the always-included row is plain text with a tick, not a greyed disabled checkbox that looked broken. Choices stay as checkboxes.
- **Browse (D13):** "No visit" reads "No GP visit yet". The month chip was fixed in pass C.
- **GP field (D15):** placeholder is "Your GP's name", not a name that looked real.
- **Find GP (D16):** "Use my location" is an outline button, so it no longer outranks the page.
- **Profile (D17):** the three body choices are one full-width control. I kept Continue at the bottom, not under the card as the audit said: the primary action sits in thumb reach (taste.md, platform).

## Not changed
- **Date format (D15):** date fields show the phone's own format. My test browser shows mm/dd/yyyy; an Irish phone will show dd/mm/yyyy. **Not verified on a device.**
- **Share checkbox:** the input is 20px but its 48px row is the touch target.

## Evidence
Screenshots `design/03-prototype/screenshots/2026-12-12-audit/after-D-*`. 26/27 e2e (the 27th needs an analytics key), 10/10 layout checks, 13 unit tests. The e2e tap coordinates moved with the shorter Body header. Not tested on a phone or with people.

## Outcome
Built on `claude/compassionate-johnson-0w8048`. This completes the design pass A to D.
