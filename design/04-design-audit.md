# Design audit: every screen against the references and taste.md (2026-12-12)

**Step:** 5 Hi-fi design, step 2 of the design pass. **Status: approved 2026-12-12 ("ok", with all recommendations). PR A (D1 to D3) merged, see decision 0015. PR B (D4, D7 to D10) built, see decision 0016. PR C (D5, D6, D14, micro-animations) built, see decision 0017. PR D (D11 to D13, D15 to D17) built, see decision 0018. The design pass is complete; not yet tested with people.**
**Method:** Playwright screenshots of the live build at 390x844 (`design/03-prototype/screenshots/2026-12-12-audit/`), checked against `research/11-design-references.md`, `research/12-reference-screens.md` and the taste.md design principles. AI-reviewed; a human has not signed off.
**Not covered:** real phones, motion (none exists), dark mode, the 360x640 and landscape layouts (checked last round for function, not for looks), the Data screen visuals (only its text was reviewed earlier), and the lower sections of Browse with many logs.

## Findings

Priority: **P1** = a defect or blocks the main task, **P2** = clutter or inconsistency, **P3** = polish.

| # | Screen | What I see (screenshot) | Principle / reference | Proposed change | Pri |
|---|---|---|---|---|---|
| D1 | Severity | The pixel-orb graphic takes about a quarter of the screen. With "When did it start?" and the emergency line added last round, the **Next button sits at the very bottom edge, cut off** (`05-severity`). | Hierarchy: one primary action, always reachable. Ada, Daylio keep the action in view | Shrink or remove the orb; make Next a sticky footer. Show the severity as a word (Mild, Moderate, Severe) beside the number, like Bearable and Apple Health | P1 |
| D2 | Summary | Three things stack above the content: "Log saved" bar, the feedback card, then Last logged. The log you came to see starts halfway down (`07-summary-3`). | Progressive disclosure; Apple Health leads with the content | Merge "Log saved" into the Last logged card as a short tick that fades after 3 s. Make the feedback card one slim row that expands on tap | P1 |
| D3 | Summary | The blue "+" button floats over the corner of the Last logged card and the stats row, while the nav pill sits over the stats cards (`07-summary-3`). Three layers fight for the same corner. | One primary action; consistency | Put "Log a symptom" in the middle of the nav bar (Daylio pattern), remove the floating button. Or a full-width button under the header | P1 |
| D4 | Summary | "Last logged" and "Recent" show the same log twice; "This month" and "All logs" repeat the same number early on (`10-summary-clean`). Visits "0" is a stat with no action. | Simple over complex; cut what doesn't earn its place | Remove the stats row. Replace with one plain sentence (Apple Health style): "3 logs this month. Chest most often." Drop the first Recent item when it is the Last logged | P2 |
| D5 | All | Labels, buttons, chips and cards use **monospace, capitals, wide letter-spacing**. It reads technical and cold, and wide-tracked capitals are slower to read. | taste.md: plain, calm, kind language; Daylio and Apple Health use sentence case | Keep mono for numbers and the step counter only. Use sentence case for labels and buttons. This is a visual-identity change: **your call** | P2 |
| D6 | Welcome | A DNA helix says nothing about symptom logging; it is the largest thing on the screen. Under the button, two grey paragraphs (`01-welcome`). | Recognition over recall; Daylio and Bearable show the product | Replace the helix with the real body (the product), or a small static preview. Keep one short privacy line; move the "test version" text behind a link to Your data | P2 |
| D7 | Log screen | After "Where you marked" and "History", the screen continues with note, start date, follow-up, visit date, GP, what the GP said, photo upload and delete: about 2.5 screens of optional fields (`08-entry`, `14-entry-scroll1`). | Progressive disclosure: ask only what is needed when needed | Group GP visit fields (date, GP, what they said, follow-up, files) under one collapsed "GP visit" section with a one-line summary. Delete moves into a "..." menu | P2 |
| D8 | Log: History | Three rows all read "12 Dec"; the bar chart has no labels or axis, so it says little (`08-entry`). | Apple Health, Bearable: time view with labels | Replace with a small calendar strip or dot timeline, labelled by date and a severity word. Show times if same day | P2 |
| D9 | Log: Where you marked | A small body sits beside one row with a large empty area under it (`08-entry`). | Grouping and spacing | Let the list fill the height, or put the body above the list at full width | P3 |
| D10 | Note panel | Four controls in one panel: note, mic, Add another spot, Next, plus "Not now". "Not now" is unclear: it cancels the spot (`04-note-tig`). | Recognition over recall | Rename to "Remove this spot". Keep "Next" as the only dark button | P3 |
| D11 | Body | The "01 / 03" counter and mono title add noise; "Drag to turn" shows forever (`03-body`). The body itself is clear and is a good hero. | Apple HIG: don't repeat hints | Drop the counter, show the drag hint only until the first drag | P3 |
| D12 | Share | The disabled, greyed "Visit details" checkbox looks broken. Empty space below the card (`13-share`). | Consistency; recognition | List always-included items as plain text with a tick icon, not a disabled checkbox | P3 |
| D13 | Browse | The month chip is a white box with square corners, offset from the card edge; rows are mono capitals ("NO VISIT") (`11-browse`). | Consistency | Match the chip to the card radius and padding. Show "No GP visit yet" in sentence case | P3 |
| D14 | All | Two shape languages: very round cards (about 32px) with tightly rounded rectangular buttons, a square floating button, a pill nav. | Consistency: design system tokens | One radius scale in `globals.css` tokens: cards, buttons, inputs, chips | P2 |
| D15 | Log | Date inputs read "mm/dd/yyyy" in this browser. A real Irish phone shows its own format; **not verified on a device**. The GP placeholder "Dr. Byrne" looks like a real name (`14-entry-scroll1`). | Content: plain; privacy (no real people in demo) | Check on a real iPhone. Change the placeholder to "e.g. your GP's name" | P3 |
| D16 | Find GP | Clear and usable. The dark "Use my location" button is as loud as the page title; list rows are good (`12-findgp`). | Hierarchy | Make it an outline button; keep as is otherwise | P3 |
| D17 | Profile | Large empty gap between the card and Continue; "Neutral / Female / Male" are small chips (`02-profile`). | Grouping and spacing | Move Continue up under the card, or make the three options a full-width segmented control | P3 |

## What already works (keep)
- The 3D body as the hero of the logging flow; the tap-to-mark idea.
- White panels for legibility; red markers; the "Where you marked" pop-up.
- Plain privacy lines near the data; the emergency pointer.
- Find GP list layout.

## Micro-animations: proposal
Rules from Apple HIG and Material/SAP: purposeful, 150 to 300 ms, **never block input**, off or a plain fade under Reduce Motion, never the only signal (pair with text).

| Moment | Motion | Time | Reduced motion |
|---|---|---|---|
| Tap on the body | Marker pops in (scale 0.6 to 1) with a soft ring | 200 ms | Marker appears, no scale |
| Slider moves | Number nudges; word fades between Mild, Moderate, Severe | 120 ms | Instant |
| Log saved | Tick draws; Last logged card slides in from the top | 250 ms | Fade |
| Move between screens | Slide left/right by level (matches the Back model: deeper slides in from the right) | 250 ms | Cross-fade |
| Press on any button | Scale to 0.97 | 100 ms | None |
| History bars | Grow from the baseline | 300 ms | Static |
| Nav tab change | Active pill slides | 200 ms | Instant |

## Progress
- **PR A done:** D1 (severity footer, smaller orb, word), D2 (saved tick in card, feedback under the log), D3 (Log button in the nav, FAB removed; not in the middle, see decision 0015).

- **PR B done:** D4, D7, D8, D9, D10. **Correction to D10:** "Not now" did not cancel the spot; it skipped the note, and Next was hidden until a note was typed. Fixed with one always-visible Next. The "..." menu for Delete was not built (see decision 0016).

- **PR C done:** D5, D6, D14 and the motion list (minus the nav indicator slide). Also put white behind two loose texts.

- **PR D done:** D11, D12, D13, D15 (placeholder; date format unverified), D16, D17 (Continue kept at the bottom, see decision 0018).

## Suggested order (smallest safe steps)
1. **PR A, P1 fixes:** D1, D2, D3 (Severity and Summary). These are defects.
2. **PR B, simplify:** D4, D7, D8, D9, D10 (cuts and merges).
3. **PR C, look and feel:** D5, D6, D14 plus the micro-animations. D5 needs your decision first.
4. **PR D, polish:** D11 to D13, D15 to D17.
Each PR: before/after screenshots, a test pass, and a decision record. Re-test with 2 to 3 real people after C.

## Decisions I need from you
1. D5: move from mono capitals to sentence case? (I recommend yes; keep mono for numbers.)
2. D3: "Log a symptom" in the middle of the nav bar, or a full-width button on Summary? (I recommend the nav bar.)
3. D6: replace the helix with the real body? (I recommend yes.)
4. Go with the PR order above?
