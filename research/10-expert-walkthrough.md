# 10 · Expert walkthrough (AI), 2026-12-09

> **This is not user testing.** I stepped through the live app (build of `main` after PR #14) as the three personas in [09-personas-v2-ireland.md](09-personas-v2-ireland.md), in a headless browser at 390x844 (iPhone-size) and 360x640 (small Android). I read the code for copy and logic, took screenshots and measured tap-target and text sizes. It finds likely problems fast. Real people must confirm or reject each one ([usability-test-script.md](usability-test-script.md)). Tools: Playwright, the repo code. Drafted by AI, to be checked by the researcher.

**Screens covered:** Welcome, Profile, Body, Note, Severity, Summary, Log (entry), Share. Screenshots in `design/03-prototype/screenshots/2026-12-09-walkthrough/` (`iphone-*`, `android-*`).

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

## What looked fine
- No horizontal overflow on 360px.
- The welcome screen says analytics measures how the app is used and "never what you log or write".
- "Skip" exists on the Profile screen, so nothing forces gender or name.
- The log, Share and Summary now sit on solid white.
- Logging takes few steps: Log symptom, tap, optional note, severity, saved.

## Not checked (needs a real phone or real people)
- Voice notes: the mic button only shows if the browser supports speech recognition. Not tested here.
- Whether people understand the 3D body, the red dots and the "Zoom out" button.
- Real contrast in bright light, screen readers, text scaling.
- Whether Lara's concerns match what trans people actually want. This is a hypothesis, not a finding.
- Real touch gestures (pinch, drag to turn).

## Next
Prioritise with the user (step 4), then fix the top items in small PRs (step 5).
