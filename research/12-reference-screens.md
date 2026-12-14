# 12 · Reference screens: teardown of competitors and Apple Health (2026-12-10)

**Method:** hands-on look at official screenshots: Bearable (10), Daylio (10), Ada (4), CareClinic (10) from their App Store listings (Ireland store), and Apple Health from apple.com's Health page. I viewed Bearable's first 8, Daylio's first 8, all 4 Ada, CareClinic's first 8 and one Apple Health image.
**Limits:** these are the developers' **marketing images, the best case**, not real use, empty states, errors or animation. Apple Health has no store listing; its image shows Summary and a heart-rate page, **not the symptom logging screens**, so Apple's symptom flow is still known only from [the how-to guide](https://www.idownloadblog.com/?p=833114). The images are copyrighted and kept out of the repo (`design/references/README.md`). AI-read; a human has not checked the observations. Complements `11-design-references.md`.

## What each app shows

**Bearable** ([App Store](https://apps.apple.com/app/bearable/id1482581097))
- Today is a stack of cards (Mood, Symptom score, Factors, Sleep, Meds, Food), each with a one-line summary. One colour per category (orange mood, red symptoms, purple sleep).
- Logging mood: nine numbered squares, then feeling words as chips, an optional note, **one "Done" button**.
- Logging a symptom: each symptom is a row with a **four-step severity bar** whose steps carry words (e.g. "Mild", "Severe"); symptoms grouped (Mental, Physical); "Add symptoms" at the end.
- Review: a ranked "Impacts" list with bars, a calendar of coloured dots, a 30-day symptom chart with percentages. Dense but one card style throughout.

**Daylio** ([App Store](https://apps.apple.com/app/id1194023242))
- Logging is **one question per screen**: "How are you?" with five large faces and one-word labels (rad, good, meh, bad, awful); then an icon grid of activities, each with a label, grouped, with a **Save tick top right**.
- Entries are a timeline of cards. Review: a mood line chart, a mood count dial and **"Year in Pixels"** (one coloured square per day). Colour equals mood.
- Has a PIN lock, sold as "Locked & Private".

**Ada** ([App Store](https://apps.apple.com/app/id1099986434))
- Home: a greeting and **one dark primary button** ("Start symptom assessment"), three tabs.
- Assessment: a chat-like **single question per screen**, large text, right-aligned pill answers ("Myself", "Someone else"), a small "Previous" link and a close X. The report uses plain sentences ("can usually be managed at home", "5 out of 10 people...").

**CareClinic** ([App Store](https://apps.apple.com/app/id1455648231))
- A long Check-in list (Diary, Medications, Symptoms, Measurements, Nutrition, Fluids, Activity, Factors, Sleep) with counts. Charts, correlations, reminders, care plans, dark mode.
- Inputs: chips for factors, a **0 to 10 slider with a number and +/- stepper**, a time wheel. Powerful but busy: the screens we should *not* resemble.

**Apple Health** ([apple.com/ios/health](https://www.apple.com/ios/health/))
- Summary: **pinned cards** (title, one big value, tiny trend graph) on a soft background, a sidebar of categories including Symptoms. One accent colour per category.
- Highlights are **sentences, not tables** ("Your heart rate was 64 to 189 beats per minute during your recent workout"). The Cycle Tracking card shows "Fatigue and Headache, Yesterday": a logged symptom summarised as plain text.

## Patterns that repeat across apps

| Pattern | Seen in | Trace today (to confirm in the audit) |
|---|---|---|
| One question per screen, one clear primary action | Daylio, Ada, Bearable | Mostly yes (Body, Severity). Log screen has many equal-weight cards |
| Severity as words on a bar or faces | Bearable, Daylio, Apple Health | Number 1 to 10 with end labels |
| Review as a calendar or colour grid, not a list | Daylio, Bearable | List with bars (History) |
| One colour per category | Bearable, Apple Health | Red markers only |
| Cards that summarise in a plain sentence | Apple Health, Bearable | Counts and a "Recent" list |
| Visible escape: close X, "Previous" link | Ada | Back and close icons; keep |
| Privacy cue near the data | Daylio (PIN) | "Your data" screen, one level down |
| Clutter as the trade-off of features | CareClinic | We added several features last round |

## What this changes in the proposal (none applied yet)
1. **Severity in words:** keep the slider, but show the word (Mild, Moderate, Severe) next to the number, as Bearable and Apple Health do.
2. **History as a small calendar strip** (Daylio, Bearable) instead of only a bar list.
3. **Summary as a few plain-sentence cards** (Apple Health): "Chest, 3 logs, last 2 days ago".
4. **One primary action per screen:** audit the log screen against Daylio's and Ada's focus.
5. **Do not copy** CareClinic's breadth or Bearable's correlations (no interpretation, taste.md).

## Next
Step 2: audit each Trace screen against these patterns and `taste.md`, with screenshots of our own screens beside them. Propose cuts and micro-animations, then wait for approval.
