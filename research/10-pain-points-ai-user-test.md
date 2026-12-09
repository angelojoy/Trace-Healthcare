# 10 · Pain points found by the AI user test (2026-12-09)

> **Simulated by AI, not real users.** Think of it as a pretend user test: an AI used the app as three fictional people. It finds likely problems fast, but real people must confirm them. I stepped through the live app (build of `main` after PR #14) as the three personas in [09-personas-v2-ireland.md](09-personas-v2-ireland.md), in a headless browser at 390x844 (iPhone-size) and 360x640 (small Android). I read the code for copy and logic, took screenshots and measured tap-target and text sizes. It finds likely problems fast. Real people must confirm or reject each one ([usability-test-script.md](usability-test-script.md)). Tools: Playwright, the repo code. Drafted by AI, to be checked by the researcher.

**Screens covered:** Welcome, Profile, Body, Note, Severity, Summary, Log (entry), Share. Screenshots in `design/03-prototype/screenshots/2026-12-09-walkthrough/` (`iphone-*`, `android-*`, `t-*`).

## How this list was built, and why it grew
The first pass (F1 to F10) only checked layout and what could be measured on the main path. The second (F11 to F20) compared the product with each persona's goals. The third (F21 to F24) ran systematic checks I should have run first. That is why the list grew in steps. **This file is now the single register.** Completeness is limited by method: a simulated test cannot find everything real people will. A real round with 2 to 3 people will add to it, and those are logged as new rows, not a new file.

### Coverage: what was checked
| Area | Method | Done |
|---|---|---|
| Main flow, 8 screens | Run-through at 390x844 and 360x640 | Yes |
| Tap-target size, text size | Measured in browser | Yes |
| Text contrast | Computed against the nearest solid background (welcome, body, summary) | Yes, **no failures** |
| Persona goals vs product | Compared goal by goal | Yes |
| Returning-user route | Run-through | Yes |
| Empty state, no-WebGL fallback, 80 logs | Run-through | Yes, fine |
| Accessible names | Scripted check on Summary | Yes, none missing |
| Keyboard focus | Tabbed on Summary | Partly (ring style seems present, not fully verified) |
| Browser Back button | Scripted | Yes (F22) |
| 200% text size | Forced larger root font | Yes (F23) |
| Landscape | Screenshot | Yes (F24) |
| Offline | Scripted | Yes (F21) |
| Reduced motion | Code search | Yes (F17) |
| Desktop width | Screenshot | Yes, fine |
| Voice, real touch and pinch, real iPhone Safari, screen reader | Not possible here | **No** (needs real devices) |

## Findings, ranked

Severity: **Major** (breaks trust or a task), **Moderate** (slows or confuses), **Minor**. "Checked" says how it was found. Fix is a proposal.

| # | Problem | Screen | Persona | Sev | Checked | Proposed fix |
|---|---|---|---|---|---|---|
| F1 | No way in the app to see what is stored or delete everything. The only wipe is the hidden `?reset` link; otherwise logs are deleted one by one. A health app should let people erase all of it. | Whole app | Lara, Maeve, Declan | Major | Code search: no privacy or "delete all" screen | A small "Your data" screen: what is stored (on this phone), what analytics sends, and a "Delete everything" button with confirm |
| F2 | Several tap targets are 32px tall, below the 44px rule in taste.md: Skip, List view, Change body, Not now (note), Not now (feedback), Copy summary. These are the escape and undo actions. | Profile, Body, Note, Summary, Share | Declan (thumb, gloves, bright light) | Major | Measured in browser | Make every ghost link at least 44px high |
| F3 | The Profile screen asks "Gender" with no reason. Its only effect is which body is shown (Female, Male, or neutral for Other and Prefer not to say). People will not guess that. | Profile | Lara | Moderate | Screenshot, `lib/profile.ts` | Replace with "Which body do you want to mark on?" (three bodies), say it can change any time, keep name optional, no gender label |
| F4 | On a small phone the note panel covers most of the body, and the tapped spot sits at the panel's edge. "Tap the body to move the spot" is hard when the body is mostly hidden. | Note | Declan (360x640) | Moderate | Screenshot `android-4-note` | Shrink the panel on small screens, or collapse it to a bar with an expand handle |
| F5 | Area names are coarse: an arm or leg is one area. A knee, a thigh and a shin all become "Right leg"; the logs and PDF say "Right leg". | Body, Log | Declan (knee), Maeve | Moderate | Code (`areaFor`) | Split arm and leg into upper and lower, add "Knee", "Shoulder", "Elbow" (needs mesh regions) |
| F6 | Share has "Your name" ticked by default, and "What the GP said" and the note too. taste.md says private by default. The line "Always included: date, GP, symptom area, seve…" is cut off. | Share | Lara, Maeve | Moderate | Code, screenshot `android-8-share` | Untick name by default, wrap the text, show a preview of what the PDF contains |
| F7 | Body text uses 11px for labels throughout (17 text items on Summary, 7 on the log). Hard to read outdoors for some people, and they may not scale with settings. | All | Declan | Moderate | Measured | 12px minimum, 14px for anything people must read to act on |
| F8 | The severity slider only has "1" and "10" at the ends, with no words. "How bad is it right now?" asks for a number with no anchor. | Severity | Declan, Maeve | Minor | Screenshot `iphone-5-severity` | Add "barely there" and "worst I can imagine" under the ends |
| F9 | "Change body" is a small link shown only before zoom, so someone shown the wrong body may not find it. | Body | Lara | Minor | Code, screenshot | After F3 the choice is made earlier, so keep the link but make it a proper button |
| F10 | "Continue with Google" is a disabled button that looks tappable, with "coming soon" in small text. | Welcome | Maeve, Lara | Minor | Screenshot | Remove it until it works |

## Second pass: more pain points (2026-12-09)

Checked: the returning-user route, empty states, no-WebGL fallback, accessibility names, reload, desktop width, and the product against each persona's goals. Same labels as above.

| # | Problem | Screen | Persona | Sev | Checked | Proposed fix |
|---|---|---|---|---|---|---|
| F11 | Returning users have no direct way to their logs. The Welcome screen has one button, "Log symptom". To see Summary you start a log and tap Close. After a GP visit, finding the log to add "what the GP said" takes a detour. | Welcome | Declan, Maeve | Major | Code and run-through | If logs exist, show "Open my logs" (or go to Summary) next to "Log symptom" |
| F12 | You can't log something that started earlier. "When" is always today and can't be changed, and there is no "how long" or "started" field. Dates and patterns are Maeve's whole goal. | Note | Maeve, Declan | Major | Code (`NoteSheet`) | Add "When did it start?" (Today, A few days ago, Pick a date), optional |
| F13 | No pattern view. Summary shows counts and the last log. Browse is a list grouped by date. Nobody can see "headaches over 3 months". | Summary, Browse | Maeve | Moderate | Screens | A per-symptom history: one area, all logs, severity over time |
| F14 | Data lives only in this browser. No backup or export. Clearing site data or changing phone loses everything. Possible extra risk: Safari may clear site data for sites not used for about a week unless added to the Home Screen (**not verified here**, needs a real iPhone). The app has a manifest but never suggests installing it. | Whole app | Maeve, Lara | Moderate | Welcome copy ("Google back-up is coming soon"), manifest | An "Export my data" file, and an "Add to Home Screen" hint on iPhone |
| F15 | No safety line. Logging 10/10 chest pain gives no guidance. taste.md says no medical advice, but a neutral "If this feels like an emergency, call 112" may be needed. This is a decision for you. | Severity | All | Moderate | Code search: no mention of 112 | A short line on the severity step when the score is 8 or more |
| F16 | Find GP covers only part of Ireland (the project log says about a fifth of practices) and the app no longer says so, so a search for someone's own GP can fail with no explanation. | Find GP | Declan, Maeve | Moderate | Project log, **not re-measured** | Say "This list is not complete" with a link to the HSE find-a-GP page |
| F17 | The 3D body keeps auto-rotating and bobbing even when the phone is set to reduce motion. taste.md requires respecting it. | Body | Lara (any motion-sensitive user) | Minor | Code search: no reduced-motion check in `HologramCanvas` | Turn off auto-rotate and bobbing when `prefers-reduced-motion` is set |
| F18 | Share works on one log at a time. A GP can't be given "my last three months" in one PDF. | Share | Maeve | Minor | Screen | Select several logs for one PDF |
| F19 | "What the GP said" can hold "come back in two weeks" but nothing reminds anyone. | Log | Declan | Minor | Code | An optional follow-up date with a reminder (needs notifications, so a later release) |
| F20 | Back from the Severity step restarts the Body step and loses the spots and note typed so far. | Severity | All | Minor | Run-through, already noted in decision 0007 | Keep the draft when going back |

## Third pass: systematic checks (2026-12-09)

| # | Problem | Screen | Persona | Sev | Checked | Proposed fix |
|---|---|---|---|---|---|---|
| F21 | **Blank white screen with no message when the network drops** while opening the body screen. The 3D part loads on demand; if that file fails, the whole app disappears. Declan in a surgery with poor signal would see nothing. | Body | Declan | Major | Scripted offline test, screenshot `t-offline-body.png` | Show a message with "Try again" and fall back to the list view; cache the app files so it works offline |
| F22 | **The phone's Back button leaves the app.** Opening a log and pressing Back goes to the previous site, not Summary. Android people press Back by habit, and a swipe back on iPhone does the same. | Whole app | Declan, Maeve | Moderate | Scripted | Give each step a browser history entry so Back goes one step back |
| F23 | **At 200% text size the Body screen breaks**: the heading wraps one word per line, "List view" and "Change body" are cut off at the screen edges, the note panel is not usable, and the Welcome screen scrolls sideways. | Body, Note, Welcome | Declan (and anyone who sets larger text) | Moderate | Forced larger root font, screenshots `t-zoom200-*` | Let headings wrap properly, make panels scroll, test at 200% |
| F24 | In landscape the Welcome screen's main button sits below the screen edge and needs scrolling. | Welcome | Anyone with a locked-landscape phone | Minor | Screenshot `t-landscape-welcome.png` | Allow the Welcome screen to scroll and show the button earlier |

## Overall ranking after the three passes
1. **Major:** F1 (no "Your data" or delete-all), F2 (small tap targets), F11 (returning-user route), F12 (can't say when it started), F21 (blank screen offline)
2. **Moderate:** F3, F4, F5, F6, F7, F13, F14, F15, F16, F22, F23
3. **Minor:** F8, F9, F10, F17, F18, F19, F20, F24

## What looked fine
- No horizontal overflow on 360px.
- The welcome screen says analytics measures how the app is used and "never what you log or write".
- "Skip" exists on the Profile screen, so nothing forces gender or name.
- The log, Share and Summary now sit on solid white.
- Logging takes few steps: Log symptom, tap, optional note, severity, saved.
- Text contrast: no text on Welcome, Body or Summary fell below 4.5:1 (3:1 for large text), measured against the nearest solid background.
- 80 logs in Browse render without trouble.
- With 3D unavailable, the body step falls back to the list of areas and still works.
- Empty states are clear ("Nothing logged yet. Tap where it hurts. It takes about ten seconds.").
- No unnamed buttons or fields on Summary. Logs survive a reload. On desktop the app shows as a centred phone-width column.

## Not checked (needs a real phone or real people)
- Whether thin limbs are easy to hit with a real finger (tap accuracy).
- Whether Safari clears saved data after a week unused (F14).
- Voice notes: the mic button only shows if the browser supports speech recognition. Not tested here.
- Whether people understand the 3D body, the red dots and the "Zoom out" button.
- Real contrast in bright light, screen readers, text scaling.
- Whether Lara's concerns match what trans people actually want. This is a hypothesis, not a finding.
- Real touch gestures (pinch, drag to turn).

## Next
Prioritise with the user (step 4), then fix the top items in small PRs (step 5).

## Status after the fixes (2026-12-09)
All 24 were worked on in one pass. "Fixed" means built and checked in a headless browser, not tested by real people.

| # | Status | Note |
|---|---|---|
| F1 | Fixed | Your data screen (decision 0011) |
| F2 | Fixed | Ghost links 44px; slider area 44px. Share checkbox input is 20px inside a 48px row |
| F3 | Fixed, needs approval | Decision 0010 |
| F4 | Fixed | Note panel scrolls and is smaller on short screens |
| F5 | Fixed | Decision 0013 |
| F6 | Fixed | Name unticked, text wraps |
| F7 | Fixed | 12px minimum |
| F8 | Fixed | "1 · Barely there" / "10 · Worst" |
| F9 | Fixed | Change body is an outline button |
| F10 | Fixed | Google button removed |
| F11 | Fixed | "Open my logs" on Welcome |
| F12 | Fixed | Optional start date |
| F13 | Fixed | History card per area |
| F14 | Partly | Backup and restore added. Safari clearing not verified |
| F15 | Fixed, wording needs approval | Decision 0014 |
| F16 | Partly | Neutral wording only; no HSE link, by earlier instruction |
| F17 | Fixed | Reduced motion stops rotation and bobbing |
| F18 | Fixed | Add other logs (summaries only, no extra photos) |
| F19 | Partly | Follow-up date plus calendar file; no push reminder |
| F20 | Fixed | Draft kept |
| F21 | Partly | Message and list fallback; no offline caching |
| F22 | Fixed | Decision 0012 |
| F23 | Fixed | Checked at 200% text |
| F24 | Fixed | Landscape button visible |

Still to do: real-phone test of pinch and edit, then re-test with 2 to 3 real people.
