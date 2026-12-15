# Process log

Newest first. One entry per working session.

## 2026-12-15 — 05 Hi-fi: design pass D (polish) and end of the design pass
- **What we did:** Removed the step counter and showed the drag hint only until the first touch, plain tick for always-included Share items, clearer Browse wording, neutral GP placeholder, outline location button, full-width body choice on Profile.
- **Why:** Remaining audit items D11 to D13, D15 to D17.
- **Decisions:** `[decision]` Design pass D. **Decided by:** me approved the audit; AI built. Link: `decisions/0018-design-pass-d-polish.md`.
- **What failed:** none new. The e2e tap coordinates had to move because the Body header got shorter, which is expected, not a defect.
- **What we learned:** `[learning]` Anything that tests by screen position breaks when a header changes height; tap by area, not by pixel, if this grows.
- **Evidence:** `[metric]` 26/27 e2e (the 27th needs an analytics key), 10/10 layout checks, 13 unit tests. `[research]` Still AI review only: no real users have seen passes A to D.
- **Next:** merge, then test the new build with 2 to 3 real people (`research/usability-test-script.md`), compare PostHog before and after, then write the case study.
- **Tools used / where AI helped (and what a human verified):** Claude wrote and tested the changes. A human has not seen pass D on a phone.
- **Artifacts saved in:** `decisions/0018`, `design/03-prototype/screenshots/2026-12-12-audit/after-D-*`

## 2026-12-15 — 05 Hi-fi: design pass C (look and feel)
- **What we did:** Sentence case instead of monospace capitals, the real body on the Welcome screen instead of the helix, one control radius, micro-animations (screen slides, marker pop, severity nudge, history bars, button press), all off under Reduce Motion.
- **Why:** Audit items D5, D6, D14 and the motion plan, approved by the user.
- **Decisions:** `[decision]` Design pass C. **Decided by:** me approved; AI built. Link: `decisions/0017-design-pass-c-sentence-case-welcome-motion.md`.
- **What failed:** `[failure]` I told the user the failing "tap chest" test was flaky because the body rotates. It was not: my test tapped at the neck, not the chest. Fixed the coordinate; the claim was a guess I did not check. `[learning]` Diagnose a failing test before labelling it flaky. `[learning]` Putting the body on Welcome loads the 3D code earlier, so the "offline" test no longer fails the way it did (the body is already loaded); the test now blocks the 3D file instead.
- **Evidence:** `[metric]` 26/27 e2e (the 27th needs an analytics key), 10/10 layout checks, 13 unit tests, reduced-motion check passes. No real users yet.
- **Tools used / where AI helped (and what a human verified):** Claude wrote and tested the changes. A human has not seen pass C on a phone.
- **Artifacts saved in:** `decisions/0017`, `design/03-prototype/screenshots/2026-12-12-audit/after-C-*`

## 2026-12-14 — 05 Hi-fi: design pass B (simplify)
- **What we did:** Pass A was merged by the user (PR #17). Built pass B: stats row replaced by one sentence, "Recent" renamed "Earlier" and no longer repeats the last log, GP visit fields collapsed into one section, a labelled History strip, Edit spots beside the body, one always-visible Next on the note step.
- **Why:** The audit found clutter and repetition (D4, D7 to D10).
- **Decisions:** `[decision]` Design pass B. **Decided by:** me approved the audit; AI proposed. Link: `decisions/0016-design-pass-b-simplify-summary-log-note.md`.
- **What failed:** `[failure]` My audit finding D10 was wrong: I assumed "Not now" cancelled the spot without reading the code. It skipped the note, and the real defect was that Next was hidden until you typed. Check the code before writing a finding. `[failure]` Opening PRs is blocked since the repo moved; the user opens and merges them.
- **Evidence:** `[metric]` 25/27 e2e (flaky tap, analytics needs a key), 10/10 layout checks, 13 unit tests. No real users yet.
- **Tools used / where AI helped (and what a human verified):** Claude wrote and tested the code. A human merged pass A and has not yet seen pass B on a phone.
- **Artifacts saved in:** `decisions/0016`, `design/04-design-audit.md`, `design/03-prototype/screenshots/2026-12-12-audit/after-B-*`

## 2026-12-12 — 05 Hi-fi: design audit and pass A
- **What we did:** Audited every screen against the reference apps and taste.md (`design/04-design-audit.md`, 17 findings), the user approved all recommendations, then built pass A: Severity footer and word, Summary reordered, Log button in the nav.
- **Why:** The user asked if the app was clean, intuitive and referenced against Apple Health and others. `[learning]` The audit found defects I had introduced last round (Next cut off on Severity; three layers over Summary), which the functional tests did not catch because they check that things exist, not how the screen looks.
- **Decisions:** `[decision]` Design pass A. **Decided by:** me approved; AI proposed. Link: `decisions/0015-design-pass-a-severity-summary-nav.md`.
- **What failed:** `[failure]` I shipped last round's changes without looking at the screens at full size. `[failure]` One e2e check ("tap chest") now returns THROAT because the body auto-rotates, so tap position depends on timing: a flaky test, not a regression, not yet fixed.
- **Evidence:** `[research]` Hands-on look at Bearable, Daylio, Ada, CareClinic and Apple Health marketing screenshots (`research/12-reference-screens.md`), not real use. `[metric]` 25 of 27 e2e checks and 10 of 10 layout checks pass; the 2 failures are the flaky tap and the analytics check that needs a key. 13 unit tests pass.
- **Tools used / where AI helped (and what a human verified):** Claude captured and judged screens and wrote the code. Not verified by a human on a real phone.
- **Artifacts saved in:** `design/04-design-audit.md`, `decisions/0015`, `design/03-prototype/screenshots/2026-12-12-audit/`

## 2026-12-10 — 05 Design pass, step 1: reference research
- **What we did:** Desk research on how Apple HIG, Apple Health, Bearable, Daylio and Material/SAP motion guidance handle logging, review and animation. Wrote `research/11-design-references.md` with sources, five borrowable patterns and the limits.
- **Why:** The user asked whether the app was clean and intuitive and whether we had checked Apple Health and other apps. The fixes round was driven by an AI persona test, not design references. `[failure]` I had not used any design references for the UI changes.
- **What we learned:** `[learning]` Apple Health logs severity in words (Mild, Moderate, Severe), ours is a bare number. `[learning]` Apple says motion must be optional and must not make people wait.
- **Evidence:** `[research]` Desk research, 5 searches, 2026-12-10, mostly secondary sources and app-store text. No hands-on use of the apps yet.
- **Tools used / where AI helped (and what a human verified):** Claude ran the searches and wrote the note. Not verified by a human.
- **Next:** Audit our screens against the note (cut, merge, simplify), then propose micro-animations. Propose, then wait.
- **Artifacts saved in:** `research/11-design-references.md`

## 2026-12-09 — 05 Hi-fi: fixes from the AI user test (F1 to F24)
- **What we did:** Built three fictional Irish personas, ran an AI-simulated walkthrough in three passes, merged one register (`research/10-pain-points-ai-user-test.md`, 24 findings), then fixed all of them in one pass: Back-button navigation, offline/error fallback, Your data screen, simpler Profile, optional start date, history, finer body areas, follow-up calendar file, multi-log Share, larger tap targets and text, reduced motion.
- **Why:** The user asked for personas, a test, and every pain point fixed. The AI cannot replace real users, so this is a desk check before testing with 2 to 3 real people.
- **Decisions:** `[decision]` Profile asks which body, not gender. **Decided by:** AI proposed, needs my approval. Link: `decisions/0010-profile-asks-which-body-not-gender.md`. `[decision]` Your data screen. Link: `decisions/0011-your-data-screen-backup-and-delete-all.md`. `[decision]` Back goes up a level. Link: `decisions/0012-back-button-goes-up-one-level.md`. `[decision]` Finer areas, start date, history, follow-up. Link: `decisions/0013-finer-areas-start-date-history-follow-up.md`. `[decision]` Emergency line, offline, Find GP. Link: `decisions/0014-safety-line-offline-and-find-gp.md`.
- **What failed:** `[failure]` The first test pass was narrow, so the list grew from 10 to 24 over three passes and the user objected. Fixed with a coverage table and one register. `[failure]` My own finding F16 recommended an HSE link, against the user's earlier instruction; handled neutrally.
- **What we learned:** `[learning]` Plan the test coverage before testing, so findings arrive in one go. `[learning]` Check findings against earlier user decisions before recommending.
- **Evidence:** `[research]` AI-simulated only (hypotheses), no real users. `[metric]` Headless checks: 27 + 10 scripted assertions pass, no tap target under 44px except two small inputs, no text under 12px, 13 unit tests pass. New events: welcome_open_logs, data_exported, data_restored, data_deleted, follow_up_set, follow_up_calendar (counts only).
- **Tools used / where AI helped (and what a human verified):** Claude wrote personas, ran Playwright, wrote the code and records. Not yet verified by a human: personas (Lara's especially), emergency wording, everything on a real phone.
- **Artifacts saved in:** `research/09`, `research/10`, `decisions/0010` to `0014`, `design/03-prototype/screenshots/2026-12-09-walkthrough/` and `2026-12-09-fixes/`

## 2026-12-04 — 05 Hi-fi design: legibility, multi-spot logs, zoom (PRs #10 to #13)
- **What we did:** Four rounds of app changes, each merged to `main`. (1) Solid white panels instead of glass, tapping while zoomed in moves the spot, a labelled "Zoom out" button (PR #10). (2) One log can hold several spots, each with its own 1 to 10 severity, red markers saved with the log, and a body in the log (PR #11). (3) Pinch to zoom, plus +/- buttons (PR #12). (4) Solid white behind all text on every screen, a small body in the log that enlarges in a pop-up, and "Edit spots" to change a saved log (PR #13). Also wrote a 25 to 30 minute usability test script.
- **Why:** The user found the glass hard to read, lost their work when they changed their mind about a tap, wanted several symptoms in one log, and wanted to see where they marked themselves.
- **Decisions:** `[decision]` White panels instead of glass. **Decided by:** me. Link: `decisions/0005-solid-white-panels-instead-of-glass.md`. `[decision]` Tap moves the spot; each spot has its own severity. **Decided by:** me ("each spot gets its own severity"); AI proposed the options. Link: `decisions/0006-tap-moves-the-spot-and-each-spot-has-its-own-severity.md`. `[decision]` Several spots per log, red markers, body in the log. **Decided by:** me; AI proposed the build. Link: `decisions/0007-several-spots-per-log-red-markers-on-a-body-in-the-log.md`. `[decision]` White behind all text; small enlargeable body; edit from the log. **Decided by:** me. Link: `decisions/0008-white-behind-all-text-and-enlargeable-body-in-the-log.md`. `[decision]` Pinch zoom with +/- buttons. **Decided by:** me (pinch); AI proposed the buttons. Link: `decisions/0009-pinch-to-zoom-with-plus-minus-buttons.md`.
- **What failed:** `[failure]` I made the panels white but did not check every screen, so labels, spot rows and inputs on the log screen stayed see-through. The user came back with a screenshot: "there should be a white background for wherever there's text and stuff because there's a legibility issue". `[failure]` I offered `/wrap-up` instead of running it, so none of this was in `process-log.md` for several days.
- **What we learned:** `[learning]` A global style change needs a pass over every screen before it is called done. `[learning]` Run `/wrap-up` at the end of each change, not only when asked. `[learning]` Gesture features get a simple alternative (taste.md), so pinch zoom shipped with buttons.
- **Evidence:** `[research]` none from users yet. The usability script (`research/usability-test-script.md`) tests these changes in tasks T2 to T4. Real two-finger pinch and the edit flow on a phone were **not tested**: only a headless browser was used. `[metric]` New events `spot_moved`, `zoom_out`, `spot_added`, `body_enlarged`, `spots_edited`, and `spots` on `log_saved` (counts only, no area or severity). No data read yet.
- **Tools used / where AI helped (and what a human verified):** Claude wrote the code, the test script and the records. Headless Playwright with software WebGL for before/after screenshots, `tsc`, build and 9 Vitest tests. A human reviewed and merged each PR. Not yet verified by a human: the usability script, and everything on a real phone.
- **Artifacts saved in:** `decisions/0005` to `0009`, `design/03-prototype/screenshots/2026-12-04-*`, `research/usability-test-script.md`, `research/test-plan.md`
- **Screenshots:** `design/03-prototype/screenshots/2026-12-04-white-canvas/`, `2026-12-04-multi-spot/`, `2026-12-04-zoom/`, `2026-12-04-white-text-and-edit/`

## 2026-11-25 — 06/07 Measure, and capture system (wrap-up)
- **What we did:** Checked the live site and PostHog, tested the live feedback card, read the earlier "Starting over step by step" transcript, wrote `project-timeline.md`, and built the capture system (`/wrap-up`, tags, `decisions/`, `case-study/outline.md`). Merged the PRs in the order #4, #5, #6, #7, #8.
- **Decisions:** `[decision]` Privacy copy discloses analytics. **Decided by:** AI proposed, I approved. Link: `decisions/0002-disclose-analytics-in-privacy-copy.md`. `[decision]` Keep raw transcripts out of the public repo. **Decided by:** AI decided; I approved the rule. Link: `decisions/0003-keep-raw-transcripts-out-of-the-public-repo.md`. `[decision]` Capture the process while working. **Decided by:** AI proposed, I approved. Link: `decisions/0004-capture-the-process-while-working.md`.
- **What failed:** `[failure]` Deleting the old branches from the sandbox was refused (HTTP 403), so the user must delete them on GitHub. `[failure]` Reading the old transcript was slow: each page was 1 to 4 MB, mostly tool output.
- **What we learned:** `[learning]` The user pushed back on reconstructing history: "no, how can we make this sustainable for the future". `[learning]` The user said of the live branch "but that app is the one i built", so the newer branch is the real app. `[learning]` The feedback card hides for good on a device once answered or dismissed, so feedback given before the PostHog key was set was lost.
- **Evidence:** `[metric]` PostHog EU, 25 Nov about 19:52 to 20:04 UTC: `app_open` 14 times by 11 people, `welcome_log_symptom` 1 person, `log_saved` 1 person, no `feedback_*` events. Some of the 11 may be previews or bots. `[metric]` The live feedback card, run in a headless browser with PostHog blocked, sent `feedback_ease`, `feedback_use` and `feedback_comment`. `[research]` The user said at 11:04 they had run user interviews, but the log says evidence is n=1 and `research/` has no interview notes. Not checked: whether a real feedback event reaches PostHog.
- **Tools used / where AI helped (and what a human verified):** PostHog connector, GitHub, Vercel, Playwright. AI read the transcript with two agents and wrote the files. A human approved each PR and changed the Vercel settings and clicked Redeploy.
- **Artifacts saved in:** `project-timeline.md`, `decisions/`, `case-study/outline.md`, `.claude/skills/wrap-up/`, `new-session-guide.md`
- **Screenshots:** none taken this session (no UI change apart from wording).

## 2026-11-25 — 06 Deploy: `main` is now the live source
- **What we did:** Found that the live site (https://trace-health-ie.vercel.app/) was built from the unmerged branch `claude/pensive-thompson-djxj50`, not `main`. Reverted the duplicate analytics and feedback code I had added to the old prototype (PR #4), merged the live app into `main` (PR #5), reworded the "no trackers" privacy claims, then set Vercel's Production Branch to `main` and redeployed.
- **Checked:** The live script changed from `index-BR_MQyX8.js` (old branch) to `index-CMCn05b4.js`. The new build has the reworded privacy text and the PostHog key baked in, so `VITE_POSTHOG_KEY` is set.
- **Not checked:** That events actually arrive in PostHog (look for `feedback_comment`, `feedback_ease`, `feedback_use` at eu.posthog.com).
- **What we learned:** (1) Work on an unmerged branch is invisible to a new session, so merge to `main` and log it. (2) Before saying something isn't built, check every branch (`git branch -r`), not just `main`. (3) Privacy claims must match what the code sends. (4) Two Vercel projects deploy this repo; confirm which one owns the domain and delete any duplicate.
- **Next:** Delete the old branches (`pensive-thompson`, `sharp-edison-1hpxed`, the `compassionate-johnson` ones). Then run the usability tests (step 7) and record date, method and sample size here.
- **Tools used / where AI helped (and what a human verified):** GitHub, Vercel, PostHog. AI did the git work and checked the live bundle. A human changed the Vercel settings and clicked Redeploy.

## 2026-11-25 — Privacy wording matches the analytics
- **What we did:** Reworded the "no trackers" claims in `app/src/screens/Settings.tsx` and `Onboarding.tsx` to say anonymous visits and button taps are counted, never symptoms or notes.
- **Why:** The app sends behaviour events to PostHog, so "no analytics or trackers" and "nothing is sent to a server" were no longer true. In a health app, a privacy claim has to match what the code does.
- **What we learned:** Those two screens belong to the earlier prototype, reachable only with `?old`. The live app's welcome screen (`app/src/trace/WelcomeScreen.tsx`) already had the accurate disclosure.
- **Still open:** `research/06-insights-and-requirements.md` still lists "no trackers" as a design principle. Revisit it in the case study.
- **Tools used / where AI helped (and what a human verified):** AI edited the copy. A human should read it.

## 2026-11-25 — Reverted the extra analytics and feedback code on main
- **What we did:** Removed the Vercel Analytics, the "Did this help?" prompt and the reworded onboarding line that PR #3 added to the old prototype on `main`. The README keeps the live URL.
- **Why:** The live app is built from `claude/pensive-thompson-djxj50`, which already has PostHog analytics and a feedback card. The PR #3 code duplicated it and never reached the live site.
- **What we learned:** Check every branch (`git branch -r`) before saying something isn't built. Work on unmerged branches is invisible to a new session. Keep `main` as the real app.
- **Next:** Merge `pensive-thompson` into `main` so new sessions start from the real app.
- **Tools used / where AI helped (and what a human verified):** Git revert, done by AI. A human reviews the PR.

## 2026-11-25 — 06 Deploy (feedback prompt)
- **What we did:** Built a one-question prompt on the Result screen, "Did this help you decide where to go?" (Yes / Somewhat / No). It fires the `feedback_result` event and is asked once per entry.
- **Why:** This answers "did it help them?" in `taste.md` step 7. The answer is one tap, so it fits the happy-path principle.
- **What we learned:** I assumed it already existed. It had only been planned in `taste.md` and the log, so check the code before assuming something was built.
- **Gap:** No free-text quotes yet (they need a backend or form tool). Qualitative quotes will come from usability tests.
- **Tools used / where AI helped (and what a human verified):** AI wrote the component. Build and 9 tests pass. A human still needs to check the event arrives in Vercel.
- **Artifacts saved in:** `app/src/components/Feedback.tsx`

## 2026-11-25 — 06 Deploy (measurement set up before launch)
- **What we did:** Added Vercel Web Analytics (`app/src/lib/analytics.ts`). It tracks visitors, `screen_view` (screen path only) and `entry_saved` (kind: episode, visit or check-in).
- **Why:** Cookieless, no accounts to manage, and the app is already on Vercel. A health app shouldn't send symptoms or other personal data to a third party, so events carry names and screen paths only.
- **What we learned:** The app uses hash routing, so automatic page views would miss navigation. That's why screens are tracked by hand. Custom events may need a paid Vercel plan. Check this in the dashboard.
- **Gap:** Analytics shows usage and drop-off only. Task success, SUS and trust (research/06) still need usability tests. A feedback prompt is not built yet.
- **Tools used / where AI helped (and what a human verified):** `@vercel/analytics`. AI wrote the code; build and 9 tests pass. A human still needs to enable Web Analytics in the Vercel dashboard and check events arrive.
- **Artifacts saved in:** `app/src/lib/analytics.ts`

## 2026-11-25 — 06 Deploy
- **What we did:** Recorded the live Vercel URL: https://trace-health-ie.vercel.app/
- **Why:** Step 6 needs something people can really use. The URL is also needed for usability tests and measurement.
- **What we learned:** Analytics and a feedback prompt still need to be set up before real users arrive.
- **Tools used / where AI helped (and what a human verified):** Vercel. AI only edited the docs.
- **Artifacts saved in:** `README.md`

## 2026-11-25 — 13 Favicon: back to the previous DNA heart
- **What we did:** The user preferred the earlier DNA heart (white tile, pixel squares, commit `5bcf04f`) over the rebuilt, cleaner version, so the icon files were restored from that commit. The rebuilt version stays in git history (`dcef04d`) if it is wanted later.
- **Colours check:** The icon uses blue `#1e88e5` (MUI blue 600) to indigo `#9fa8da` (MUI indigo 200) to orange `#ffa726` (MUI orange 400), and squares `#c5cae9` (MUI indigo 100). The squares match the app's pixel colour exactly. The DNA colours match the welcome-screen DNA. They are not the same as the app's interface accent, blue 800 `#1565c0`.
- **Known flaw:** the lump at the top dip the user circled earlier is back. Left as is, by choice.
- **Process note:** The user's choice of the less polished version is a design decision to record; reasons given: liked the look.
- **Artifacts saved in:** `app/public/` icon files

## 2026-11-25 — 12 Favicon polish: rebuilt the DNA heart cleanly
- **What we did:** The user circled the top dip of the DNA heart: the two strands collapsed into a lump with a small heart-shaped blob, and strand ends collided. Rebuilt the logo geometry instead of nudging it: a smoothed heart outline (rounded dip and tip), strands that pass over each other exactly at the dip and the tip (a whole number of twists, four), a masked white gap at each crossing so every strand is drawn once, and no leftover seams or flat cut ends. The strands are bolder (about 19 px on a 512 grid). Updated `favicon.ico`, 16, 32, 180, 192, 512 px PNGs and the vector `icon.svg` (60 KB).
- **What did not work (for the case study):** (1) Thin strands with seven twists chopped into pieces at every crossing. (2) Narrowing the twist only at the corners folded the strands. (3) Beaded "sausage" runs looked broken. (4) Keeping the original build and only changing the twist count still bunched up at the pointed corners. The fix that worked: fewer, bolder twists on a gently rounded heart, with crossings placed at the corners.
- **Lesson:** Detail has to be designed for the smallest size and for the weakest point of the shape (here, the pointed corners), not tuned afterwards.
- **Verified:** zoomed 4x on the dip and the tip: clean crossings with an even white gap; checked at 16, 32, 48 and 180 px on light and dark backgrounds.
- **Artifacts saved in:** `app/public/` icon files and `app/public/icon.svg`

## 2026-11-25 — 11 Favicon final: the DNA heart on a white tile
- **What we did:** After about fifteen favicon explorations, the user chose to go back to the polished DNA heart (two strands weaving into a heart, blue at the bottom to orange at the top) with the tile background white and the app's pixel squares kept. Replaced the pale Mist tile colour with white in the vector logo, rendered PNGs (16, 32, 180, 192, 512, plus `favicon.ico`) and added the vector `icon.svg` for modern browsers and the manifest.
- **Why:** The explorations moved through dotted hearts, network lines, pill rows, bristles, a helix, a person and a T mark. None beat the DNA heart that the user already liked; the user asked to return to it.
- **Lessons for the case study:** (1) Agree one direction before building variations. (2) Test every icon at 16 px early; most reference styles (fine lines, gradients, glow) do not survive that size. (3) Keep the chosen option and change one thing at a time.
- **Verified:** build passes; preview checked large, at real tab sizes on light and dark tabs, and as the 180 px home-screen icon.
- **Note:** At 16 px the fine strands blur into a small heart with a blue-to-orange gradient; the white tile blends into a light browser tab. Browsers cache favicons, so a new tab or hard refresh may be needed.
- **Artifacts saved in:** `app/public/` icons, `app/public/icon.svg`, `app/index.html`, `app/public/manifest.webmanifest`

## 2026-11-25 — 10 New web address
- **What we did:** The user renamed the Vercel domain to `trace-health-ie.vercel.app` (the first choice, `trace-health`, was taken by another project). Updated the link and the reset link in `research/tester-note.md`.
- **Note:** I could not open the new address from the build environment (network limits), so it has not been checked from here; the user should confirm it opens. If "Redirect old domain to new" was chosen in Vercel, links already shared still work.
- **Artifacts saved in:** `research/tester-note.md`

## 2026-11-25 — 09b Favicon on a white tile
- **What we did:** Changed the favicon and app icon tile from pale Mist to white (keeping the indigo squares, the DNA and the soft shadow) so the icon is easier to see. Regenerated `favicon.ico`, the 16 and 32 px PNGs, the 180 px Apple icon, and the 192 and 512 px icons.
- **Why:** User asked for a white background with the pixels so it can be seen properly.
- **Note:** On a light browser tab the white tile blends into the tab, so the DNA and squares appear to float; on a dark tab the tile stands out. Browsers cache favicons, so a new tab or hard refresh may be needed.
- **Verified:** build passes; preview checked at large size and at real tab sizes on light and dark strips.
- **Artifacts saved in:** `app/public/` icon files

## 2026-11-25 — 09 Favicon: the welcome-screen DNA on the app background
- **What we did:** After several favicon explorations (dotted heart, DNA heart, network heart, fluid helix), the user chose to use the same glossy 3D DNA as the welcome screen, placed on the app's background. Rendered the DNA from the app's own `DnaMark` scene on a transparent 2048px canvas (reduced motion, so a still pose), cropped it, and composed it on a rounded Mist tile with the faint indigo square pattern and a soft shadow. Exported `favicon.ico` (16, 32, 48), `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`; updated `index.html` and the manifest (icons, theme and background colour now Mist); removed the old teal `icon.svg`.
- **Why:** The earlier options did not feel right; the user wanted the same DNA symbol seen in the app, with the app background.
- **Process note:** The previews went to the user before anything was applied; this last step was applied because the user said "make that the favicon".
- **Verified:** build passes; every icon file and the manifest are served with the right content type.
- **Note:** Browsers cache favicons hard; a new tab, a hard refresh, or re-adding to the home screen may be needed to see it.
- **Domain:** The user's Vercel rename to `trace-health.vercel.app` failed because the name is taken by another project. Advised trying other names and choosing "Redirect old domain to new" so shared links keep working.
- **Artifacts saved in:** `app/public/` icons, `app/index.html`, `app/public/manifest.webmanifest`

## 2026-11-25 — 08 Every load starts at the welcome screen
- **What we did:** The app now starts at the welcome screen on every load or reload (Option B, chosen by the user). Saved logs, profile and photos are kept. For someone who already has a profile, "Log symptom" skips the name and gender screen and goes straight to the body; the close button there leads to Summary with their saved logs.
- **Why:** User wanted a reload to show the welcome page.
- **Trade-off flagged to the user:** Returning users no longer land on Summary; they reach it through the close button on the body screen. A visible "Open my log" button on the welcome screen is a possible follow-up if testers find that confusing (not built, not asked for).
- **Verified:** headless run: fresh load shows welcome, then name and gender, then the body; after saving a log and reloading, the welcome shows again with profile and logs still stored; returning "Log symptom" opens the body; close reaches Summary with the saved log; no console errors.
- **Artifacts saved in:** `app/src/trace/TraceApp.tsx`

## 2026-11-25 — 07 Removed the pastel colour wash
- **What we did:** Removed the pastel colour wash (indigo, light blue, pink, orange) from behind the app, at the user's request. The Mist background with the square pattern and the version 6 glass panels stay.
- **Why:** The wash was added without being asked for. The user asked "what do you think?" about making the white panels liquid glass; I should have proposed the idea and waited for approval. The user chose Mist, which has no pink or orange.
- **Process note:** Visual changes beyond what is asked get proposed first, with a recommendation, and wait for a yes.
- **Verified:** headless screenshots of welcome, note panel, severity 10 and summary show the plain Mist background; no console errors.
- **Artifacts saved in:** `app/src/trace/TraceApp.tsx`, `app/src/globals.css` (`ColorWash.tsx` deleted)

## 2026-11-25 — 06z Liquid glass: colour-fringe version applied
- **What we did:** User picked version 6 (colour fringe) from the liquid glass options. Every glass panel now uses it: very light white, a little blur, a blue tint on the left edge and an orange tint on the right edge, a bright top edge and a soft shadow. Lists use the same look without blur. The note panel (text over the striped body) gets a stronger blur and a bit more white so the small labels stay readable.
- **Why:** Matches the user's preferred liquid glass look from the comparison page.
- **Verified:** headless screenshots at 2x of welcome, name and gender, note panel and summary; no console errors. Text contrast over the note panel checked by eye; small labels read clearly.
- **Open:** If true edge bending is wanted later, the lens version (4) is the cross-browser way; real-phone performance check of blur plus colour wash; design system page still shows the old dark theme.
- **Artifacts saved in:** `app/src/globals.css`, `app/src/trace/NoteSheet.tsx`

## 2026-11-25 — 06y Liquid glass: colour wash behind the panels, true circle for severity
- **What we did:** (1) The severity ball is now a true circle (the ragged outline is gone); a thin rim of squares keeps the circle readable even at 1, and at 10 the disc is nearly solid. (2) Added a slowly drifting pastel colour wash (indigo, light blue, pink, orange from the Mist family) behind the square pattern. Glass panels are more transparent and saturate and blur the colour behind them, with a sheen and bright rim, so every panel now reads as liquid glass, not as a white card. Lists use a no-blur version for speed. (3) Built `design/liquid-glass-options.html`: six versions on the same background, including real edge bending (one using a browser filter that only Chrome and Edge have, one drawn by us that works on iPhone).
- **Why:** User liked the note panel over the body as liquid glass; the other panels sat on a plain pale background and looked like flat white cards. Glass only looks like glass when there is colour and detail behind it. The earlier version was frosted glass, not liquid glass (no bending at the edges).
- **Learning:** Real "bending" of the background cannot be done with CSS alone on iPhone Safari; it needs either a Chromium-only filter or drawing the bent background ourselves.
- **Verified:** headless screenshots at 2x of welcome, summary, severity 1 and 10, hologram, note, browse and Find GP; no console errors. The options page renders all six versions with no errors.
- **Open:** Pick a glass version (and where it applies); real-phone check of blur and wash performance; design system page still dark.
- **Artifacts saved in:** `app/src/trace/ColorWash.tsx`, `SquareField.tsx`, `app/src/globals.css`, `design/liquid-glass-options.html`

## 2026-11-25 — 06x Glass panels and a severity ball
- **What we did:** Added a frosted "liquid glass" look (translucent white, blurred backdrop, bright top edge, soft shadow) wherever text or the body sits over the page pattern: headers, the welcome card, the name and gender card, the body hologram panel, the note panel, the severity heading and slider panel, the floating nav, and search and form fields. List rows use a lighter version without blur so long lists stay smooth on a phone. Corners are softer everywhere (one token). The square-pattern background moves a bit more (about 10 redraws per second, larger drift) but stays faint so it does not compete with text.
- **Severity:** The square field is now a ball of squares in the middle of the screen. At 1 it is a faint, calm sphere; as the number rises it fills in, the squares flicker faster, the edge turns ragged and a warm tint appears. The number and slider sit in a glass panel below.
- **Why:** User wanted text to stay readable over the background, a glass feel like the reference, and the severity visual centred.
- **Verified:** headless screenshots at 2x of welcome, name and gender, hologram, zoom and note, severity 1, 5 and 10, summary; no console errors.
- **Open:** Real-phone check of blur performance and the ball animation; design system page still shows the old dark theme; photo resizing.
- **Artifacts saved in:** `app/src/globals.css`, `app/src/trace/SquareField.tsx`, screens under `app/src/trace/`

## 2026-11-25 — 06w Navigation icons
- **What we did:** Swapped the three bottom icons for ones that say what each tab does: a house for Summary, a stethoscope for Find GP, a magnifying glass for Browse. Labels stay under each icon in the floating pill.
- **Why:** User asked whether the icons changed; the earlier heart, map pin and grid did not describe the tabs well.
- **Verified:** headless screenshot of each active state at 2x; no console errors.
- **Artifacts saved in:** `app/src/trace/BottomNav.tsx`

## 2026-11-25 — 06v Mist theme, square-pattern background, location help
- **What we did:** Switched the whole app from the dark theme to **Mist** (MUI blueGrey 50 background, blueGrey 900 text, blue 800 accent), chosen by the user from the 10 options. Replaced the animated circles with a quiet dithered grid of small squares as the page background (like the user's reference): densest in the top corner, almost gone by the middle so text stays readable, drifting very slowly (static with reduced motion). The severity screen uses the same square language: a few faint squares at 1, filling in from the right and getting denser up to 10. The hologram body is now blue contour lines on the light background with an orange tap cross (no glow, since glow does not show on light colours); the welcome DNA is blue to orange; the fallback glow shape is blue.
- **Location:** The app now checks whether location is switched on for the site. If it is off, it shows step-by-step instructions for iPhone (Safari) and Android (Chrome) and a Try again button, and carries on by itself if the person turns it on while the screen is open. Browsers cannot switch location on from inside a web page, so the instructions are the way.
- **Why:** User did not like the animated circles, wanted a calmer lighter look, and wanted people to be able to enable location.
- **Verified:** headless screenshots at 2x of welcome, hologram, zoom and note, severity 1, 5 and 10, summary and Find GP in the denied state; no console errors.
- **Open:** `design/design-system.html` still shows the old dark theme and needs updating; the animated colour wash from the palette page was replaced by the square pattern (no colour animation); photo resizing; what the user saw when location failed.
- **Artifacts saved in:** `app/src/globals.css`, `app/src/trace/SquareField.tsx`, `HologramCanvas.tsx`, `GpScreen.tsx`

## 2026-11-25 — 06u Feedback round 1: copy, interaction and severity changes; colour options
- **What we did (from the user's review of the live app):**
  - Name field says "Enter your name"; removed the "sets the body" helper line.
  - Tapping outside the note panel while zoomed in zooms back out (the Back button still exists).
  - Removed the X/Y coordinates and the "voice is processed by your browser's speech service" line; the button after typing now says "Next".
  - Severity is now a number from 1 to 10 (big number, slider from 1 to 10); older logs on the 0-4 scale convert automatically (1, 3, 5, 8, 10). Browse and the PDF show "6/10".
  - The letters visual is replaced by a calm field of dots that fills in from the right as severity rises (few faint dots at 1, dense at 10), using the theme accent.
  - Confirmation copy is now "Log saved".
  - Feedback card is tinted in the accent colour so it stands out, and says answers are anonymous, go to the person testing the app, and are stored with PostHog on EU servers.
  - Navigation is a floating pill with icon and label (like the Apple Health reference); screens have bottom padding so content scrolls clear of it.
  - Find GP: removed the partial-list notice, the HSE link and the new-patient/gender note; kept only the required OpenStreetMap credit. Location now gives specific messages (blocked, unavailable, timed out) and gives up after 20 s instead of hanging.
- **Decisions to revisit:** (1) Removing the partial-list notice means the app no longer says the list covers only about a fifth of practices; the tester note still does. (2) Removing the speech-service line removes the only in-app mention that voice goes to the browser vendor.
- **Colour:** produced 10 light MUI-based options with an animated pastel wash (`design/palette-options.html`); waiting on the user's pick before changing the theme.
- **Verified:** headless run covering every change above (legacy severity 3 shows as 8/10; denied-location message appears; no console errors).
- **Open:** Why "Use my location" failed for the user (needs what they saw); the theme swap and animated background; photo resizing.
- **Artifacts saved in:** `app/src/trace/*`, `design/palette-options.html`

## 2026-11-25 — 06t Fix: visible box around the 3D canvases
- **What we did:** The welcome DNA and the body hologram canvases had a solid `#212121` background drawn by WebGL, which some screens render a slightly different shade from the page, so a faint box showed. Made both canvases transparent so the page colour shows through. Removed the small bloom from the DNA (it was the only thing that needed the solid background); the body hologram keeps its bloom.
- **Why:** User spotted a box around the DNA on their device.
- **Verified:** headless pixel check: canvas corner and page background are the same colour; screenshots of the welcome screen and the hologram look right.
- **Learning:** Solid WebGL backgrounds can mismatch CSS colours on colour-managed displays; transparent canvases avoid it.
- **Artifacts saved in:** `app/src/trace/DnaMark.tsx`, `app/src/trace/HologramCanvas.tsx`

## 2026-11-25 — 06s Reset link
- **What we did:** Opening the app with `?reset` (for example `/?reset`) now wipes everything it saved on the phone (profile, logs, feedback state, attached photos) and starts at the welcome screen. The `?reset` part is removed from the address afterwards. The anonymous analytics id is kept so a reset does not look like a new person in the numbers.
- **Why:** The welcome screen only shows to people with no saved profile, so the person building the app (and testers who want to start over) could not see it again without digging in browser settings.
- **Verified:** headless run: saved data present, `/?reset` shows the welcome screen, saved keys and photo database cleared, unrelated keys and the analytics id kept, other URL parameters kept; no console errors.
- **Artifacts saved in:** `app/src/main.tsx`, `research/tester-note.md`

## 2026-11-25 — 06r Severity visual: light at mild, builds with severity
- **What we did:** Reworked the severity letters. Very mild is now light: a few faint, small letters loosely drifting, with no fixed shape. Each step up adds more letters (they fade in one by one), makes them bigger and brighter, moves them faster, scatters them further and warms the colour from teal to orange. Everything eases between levels.
- **Why:** User feedback: the clean helix at very mild was too rigid and heavy; the intensity should start light and keep increasing.
- **Decisions:** Kept the letters of the severity word and a faint spiral underneath, but the loose scatter means it reads as a cloud, not a structure. The word label stays under the picture so the picture is never the only signal.
- **Verified:** headless screenshots at all five levels show a smooth build from near-empty to dense; no console errors.
- **Open:** Real-phone frame rate; whether the word or a fixed word (TRACE) reads better.
- **Artifacts saved in:** `app/src/trace/LetterHelix.tsx`

## 2026-11-25 — 06q DNA on the welcome screen, letter helix on severity
- **What we did:** Welcome screen: replaced the glow ball with a glossy 3D double helix in the brand colours (teal at the bottom to amber at the top, with rungs), built in code with three.js (no model file), slowly turning; the old glow shape is the fallback while it loads and when 3D is unavailable. Severity screen: replaced the glow shape with a helix made of letters that spell the chosen severity word; as severity rises the letters drift away from the helix, fan out and jitter (very mild is a clean spiral, very severe is scattered and warmer in colour). Plain 2D canvas, no WebGL.
- **Why:** User references (glossy DNA, lettered helix, numbered helix, stone-and-glow). The letter helix makes the severity slider a felt, visual change instead of a label; the DNA gives the welcome screen an identity.
- **Decisions:** Used the glossy reference for the welcome DNA rather than the stone texture. Severity is still shown as a word, so colour and scatter are never the only signal. Respects reduced motion (static drawing). DNA imagery does not mean genetic data: copy still says symptoms, doctors, prescriptions.
- **Tuning:** First version had too many letters, so the mild state looked like a dense column; reduced the count and turns until the helix reads clearly.
- **Verified:** headless screenshots at very mild, moderate and very severe; no console errors.
- **Open:** Test frame rate of the severity canvas on a real phone; stone-texture variant of the DNA if wanted; numbered rungs (Anthrogen idea).
- **Artifacts saved in:** `app/src/trace/DnaMark.tsx`, `app/src/trace/LetterHelix.tsx`

## 2026-11-25 — 06p Tester note
- **What we did:** Wrote `research/tester-note.md`: a short message to send with the link, six tasks (about 5 minutes) taken from the flows, what is and is not measured, known limits (partial GP list, optional location and mic, recent browsers), a contact line, and a pre-send checklist.
- **Why:** Testers need a clear, honest brief, and the privacy promise must match what the app actually sends.
- **Decisions:** Tasks mirror flows A to E and the events in the test plan. The note says plainly that symptoms, notes, GP names, photos and search words never leave the phone. Placeholders left for the tester's name and the researcher's contact (not filled in on the user's behalf).
- **Open:** Set `VITE_POSTHOG_KEY`, turn off Vercel Authentication, try it on a real phone, then run 5 to 8 testers and record date, method and sample size here.
- **Artifacts saved in:** `research/tester-note.md`

## 2026-11-25 — 06o In-app feedback prompt and measurement clean-up
- **What we did:** Added a feedback card on Summary after the first saved log: "How easy was it to log that?" (1-5), "Would you use this after a GP visit?" (1-5), then an optional comment. Can be dismissed ("Not now") and reopened from a link on Summary. Added a one-line test notice on the welcome screen. Updated `research/test-plan.md`.
- **Why:** The case study needs "did it help" evidence: ease and intent scores, plus quotes.
- **Privacy fix:** Found that analytics was also sending the body area, the severity value and the chosen body view. Removed them, so events are behaviour only. The only free text sent is the optional feedback comment, which asks people not to include health details.
- **Bug fix:** Leaving the hologram screen disposed the 3D context and fired a false "webgl_unavailable" event on every log. Now only a context loss while the screen is visible counts.
- **Verified:** headless run with analytics intercepted: events correct, scores 4 and 5 and the comment captured, no area/value/view properties, card stays gone after finishing and after reload, dismiss then reopen link works; no console errors.
- **Open:** Needs `VITE_POSTHOG_KEY` in Vercel or scores go nowhere. Photo resizing. Share sheet on real phones. A contact line for testers.
- **Artifacts saved in:** `app/src/trace/FeedbackCard.tsx`, `app/src/lib/feedback.ts`

## 2026-11-25 — 06n Delete a log (with undo)
- **What we did:** Added "Delete this log" at the bottom of Entry detail. The log leaves the list immediately and a bar on Summary or Browse offers Undo for 10 seconds. Photos are kept until the time is up, then removed. On every app start, photos whose log no longer exists are purged (covers closing the tab during the undo window).
- **Why:** Testers will log mistakes; prescription photos are hard to recreate, so deletion must be forgiving. Also a privacy point: deleted means gone from the phone.
- **Decisions:** Undo bar instead of a confirmation dialog (fewer taps, recoverable). The delete button is outlined, not filled, and sits away from the main actions.
- **Verified:** headless run: delete, toast, undo restores the entry and its photo; waiting 10 s removes the photo; orphaned photos purged on reload; no console errors.
- **Open:** Resize photos at capture; test the share sheet on real phones; HSE API reply; measure with real testers.
- **Artifacts saved in:** `app/src/trace/TraceApp.tsx`, `EntryScreen.tsx`, `app/src/lib/entries.ts`, `app/src/lib/files.ts`

## 2026-11-25 — 06m Share pack for claims
- **What we did:** Built Share visit (a share icon on Entry detail). The person ticks what to include (visit details always; name, symptom note, what the GP said, each file), then taps Share (phone share sheet, with the PDF and any PDF attachments as files), Save PDF, or Copy summary. The PDF is made on the phone: one summary page, then each selected photo on its own page (photos are resized to 1600 px and compressed).
- **Why:** Insurance claims were part of the original problem (a partner needing the prescription and visit details to claim).
- **Decisions:** Nothing is uploaded; the user chooses where it goes. Name is opt-in per share. PDF attachments cannot be merged into the PDF client-side, so they are sent as separate files. jsPDF (MIT) is loaded only when a PDF is made. This also resizes photos for the PDF, but stored originals are not resized yet.
- **Verified:** headless run: rows shown, PDF downloads (valid, 2 pages with a photo; 1 page when the photo is unticked and the GP note removed), copy summary text correct, no console errors. The native share sheet cannot be tested in a headless browser; test on a phone.
- **Research:** HSE Health Directory API (doctors and locations) is available on request per HIQA and eHealth Ireland; no public application form found. Plan: email eHealth Ireland.
- **Open:** Test share sheet on iPhone and Android; photo resizing at capture; delete entry; HSE API request.
- **Artifacts saved in:** `app/src/trace/SharePack.tsx`, `app/src/lib/sharepack.ts`

## 2026-11-25 — 06l Find GP data loaded (OpenStreetMap, partial)
- **What we did:** User exported Irish doctor data from Overpass Turbo (661 raw records; the GeoJSON and JSON exports held the same data). Converted with `tools/make_gp_data.py` to `app/public/data/gp-sites.json`: 524 practices (dropped nameless entries, dentists, podiatrists, physios and non-GP specialists). 199 have a phone, 190 a website, 339 an address. Raw file kept in `data/raw/`.
- **Finding (important for the case study):** 524 of about 2,500 practices the HSE lists is roughly 21% coverage. Dublin is the best covered (75 with Dublin in the address); most counties have only a handful.
- **Decision:** Ship it with honesty built in: a visible "Partial list: 524 of about 2,500" note, "Nearest in this list" wording instead of "nearest", and a standing link to HSE Find a GP. Not claiming completeness. Completing it needs a paid or licensed source (Google Places with a billing account, or the HSE Health Directory API on request).
- **Verified:** headless run with the real file and a Dublin location: nearest practices are in central Dublin, search by town works, no console errors.
- **Open:** Decide whether to pursue fuller data; share pack for claims; photo resizing; delete entry.
- **Artifacts saved in:** `app/public/data/gp-sites.json`, `data/raw/overpass-ie-doctors-2026-11-25.json`

## 2026-11-25 — 06k Find GP (screen built, data pending)
- **What we did:** Built the Find GP tab: "Use my location" (sorts nearest first, location never leaves the phone), search by practice name or town, Call / Directions / Website links, "Show more", a footer saying what the list cannot tell you (new-patient availability, doctor gender) with a link to HSE Find a GP, and OpenStreetMap attribution. Added `tools/make_gp_data.py` to turn a raw OpenStreetMap export into `app/public/data/gp-sites.json`. Allowed geolocation in `vercel.json` (it was blocked).
- **Why:** The last tab; helps people find a practice, and shows honestly what public data can and cannot do.
- **Research update:** The HSE "Family Practice (GP) Sites" dataset is no longer in the data.gov.ie catalogue (checked live: dataset page 404, searches empty). OpenStreetMap is the free fallback. This environment's connection to the Overpass server is reset, so the user exports the data from overpass-turbo.eu and uploads it to the repo.
- **Decisions:** No fake data in the app: until the real file exists the tab shows an honest "not available yet" state with the HSE link. The data ships as a static file so nothing about the user is sent anywhere to load it. No Eircode search (needs a paid geocoder); name or town search instead.
- **Verified:** headless run with a synthetic fixture kept only in scratch (never committed): converter drops dentists, specialists and nameless entries; sorting by distance; search; tel link; geolocation; no-data state; no console errors.
- **Open:** Real data file; check its completeness against HSE's ~2,500 practices; share pack for claims; photo resizing; delete entry.
- **Artifacts saved in:** `app/src/trace/GpScreen.tsx`, `app/src/lib/gps.ts`, `tools/make_gp_data.py`

## 2026-11-25 — 06j Browse and search
- **What we did:** Built Browse: a month-grouped timeline of every log, a search bar (symptom, area, GP name, notes, what the GP said, severity words), result count with "first logged" date when something recurs, file counts per entry, and tap-through to Entry detail. Search text survives going to an entry and back.
- **Why:** This is the "it happened again" payoff from the flows: search "headache" and see every time, who treated it and what worked.
- **Decisions:** Search runs on the phone. Analytics records only the length of a search and the number of results, never the words. Matching is all-words, case-insensitive substring.
- **Verified:** headless run with four seeded entries across three months: grouping, "headache" gives 3 results with first date, GP name and severity searches work, no-match message, clear button, back from an entry keeps the query; no console errors.
- **Open:** Find GP (HSE data), share pack for claims, photo resizing, delete entry, filters (with visit, with files).
- **Artifacts saved in:** `app/src/trace/BrowseScreen.tsx`

## 2026-11-25 — 06i Entry detail + GP data research
- **What we did:** Built Entry detail: visit date, GP (free text with last-used suggestions), what the GP said, and prescription or receipt photos or files. Everything saves as you type (no Save button). Photos are stored in the phone's IndexedDB, never uploaded. Summary rows and the Last logged card now open it; the Visits count is live; a prompt "Add GP visit details" shows until a visit is recorded. Researched GP location data for Find GP.
- **Why:** This is the part that solves the original problem (remembering what each GP said and keeping prescriptions for claims).
- **Decisions:** GP is free text, not a managed list (user agreed). Share/export deferred until Browse exists. Photos are not resized yet.
- **Research (desk, Nov 2025):** No open GP-search API in Ireland. HSE "Family Practice (GP) Sites" dataset on data.gov.ie has GPS coordinates but is a 2022 snapshot. The HSE Health Directory Doctors/Locations API is available on request, not open. OpenStreetMap is free but patchy. Google Places gives the best data but needs a billing account. None gives GP gender or whether a practice takes new patients.
- **Verified:** headless run: open entry, fill fields, attach a file, back (Visits becomes 1), reload (all kept, thumbnail kept), no console errors.
- **Open:** Browse and search, Find GP, share pack for claims, photo resizing, delete entry.
- **Artifacts saved in:** `app/src/trace/EntryScreen.tsx`, `app/src/lib/files.ts`, `app/src/lib/entries.ts`

## 2026-11-25 — 06h Summary screen and icon nav
- **What we did:** Built the Summary home (last logged, this month and all-time counts, recent list, empty state, "+" button, saved confirmation) and the three-icon bottom nav (Summary, Find GP, Browse). After a save, people land on Summary. The hologram screen gained a Close button so people can leave without logging. Returning users open on Summary.
- **Why:** It completes the first loop (log, save, see it) and is where people land most often.
- **Decisions:** Find GP and Browse are honest placeholders until built. Recent rows are not tappable until Entry detail exists. "Visits" count left out until GPs can be recorded. Severity always shows a word plus a coloured marker. The old separate "Saved" screen was replaced by a confirmation on Summary.
- **Verified:** headless run: welcome, profile, close to empty state, log, save, Summary with confirmation, second log via "+", Browse placeholder, Summary again; 2 entries stored; no console errors.
- **Open:** Entry detail (date, GP, what the GP said, photo or file), Browse and search, Find GP.
- **Artifacts saved in:** `app/src/trace/SummaryScreen.tsx`, `BottomNav.tsx`, `dates.ts`, `TraceApp.tsx`

## 2026-11-25 — 06g Welcome screen
- **What we did:** Built the welcome screen (bracket frame, pulsing glow mark, "Remember every visit.", Log symptom, Continue with Google). New users see it first, then name and gender, then the hologram. Returning users go straight to the hologram.
- **Why:** First screen of the happy path (wireframe 1).
- **Decisions:** "Continue with Google" is shown but disabled, with a line saying back-up is coming soon, because real Google sign-in needs a backend (Supabase) we have not set up. No dead buttons: the filled primary button is the one that works. "Log symptom" leads to name and gender (skippable) so the body choice is never skipped by accident. Wireframe flow B (guest) now includes that skippable step.
- **Verified:** headless run: welcome, profile, skip, hologram; reload skips welcome; no console errors.
- **Open:** Real Google sign-in (Supabase, EU region), then Summary, Entry, Browse, Find GP.
- **Artifacts saved in:** `app/src/trace/WelcomeScreen.tsx`

## 2026-11-25 — 06f Name and gender screen drives the hologram body
- **What we did:** Built the name and gender screen (first screen for new users). Gender picks the body: Female = female, Male = male, Other / Prefer not to say / Skip = neutral. Saved on the phone (`trace.profile`). Added a "Change body" control on the hologram screen (Female / Male / Neutral). The `?body=` test switch is gone.
- **Why:** User: the body should be established at the start from the gender choice, and be changeable later.
- **Decisions:** Gender is asked as a plain optional choice with one line saying why; the body can be changed independently from the gender label. Analytics records only whether a name or gender was given, never the values.
- **Verified:** headless run: profile, female body, change to male, reload keeps the choice, no console errors.
- **Open:** Welcome screen (Google / Log symptom), Summary, Entry, Browse, Find GP. A profile/settings screen to change name and gender later.
- **Artifacts saved in:** `app/src/lib/profile.ts`, `app/src/trace/ProfileScreen.tsx`, `app/src/trace/BodyScreen.tsx`

## 2026-11-25 — 06e Deploy: first Vercel attempt
- **What we did:** Imported the repo into Vercel. First build failed: `cd app: No such file or directory`.
- **Why:** Vercel built `main`, which has no `app/` folder; the work lives on the feature branch.
- **Fix:** Set the Vercel Production Branch to the feature branch and pushed a new commit to trigger a build (redeploying the failed `main` build would have repeated the failure).
- **Learnings:** Redeploy reuses the old deployment's source, so a branch change needs a new push. Preview links are protected by default; turn off Vercel Authentication before sharing with testers.
- **Tools used / where AI helped (and what a human verified):** Claude reproduced the build from a clean checkout (it passed) and read the log the user pasted; the user changed the Vercel settings and confirmed.

## 2026-11-25 — 06d Hologram v4: clean face via mesh segmentation
- **What we did:** Replaced the geometric mouth hack with Anny's own face segmentation: the exporter now drops the mouth cavity, tongue and eye sockets (`mouth_cavity`, `tongue`, `eye_cavity.*`, `eye_back.*`) before conversion. Eyeball fronts stay. Orphan vertices are removed. Bodies shrank to ~500 KB each (12.5k verts).
- **Why:** User asked whether clean figures can come straight from MakeHuman. Anny is built from MakeHuman's data and exposes its labelled mesh parts, so removing the cavities at source is cleaner than hand-cleaning in Blender or guessing in code.
- **Learnings:** The MakeHuman desktop app is a GUI and cannot be driven from here. The labelled mesh parts in Anny give the same result without it.
- **Open:** Muscle/anatomical detail (the reference shows more), real-phone frame rate, wiring body choice to the profile screen.
- **Artifacts saved in:** `tools/export_anny_bodies.py`, `tools/make_body_glb.py`, `app/public/models/`

## 2026-11-25 — 06c Hologram v3: adult female, male and neutral bodies
- **What we did:** Ran the Anny generator (PyPI `anny`, Apache-2.0, free, CPU only) in a scratch environment via `tools/export_anny_bodies.py` to produce adult female, male and neutral bodies (age 0.667). Converted each with `tools/make_body_glb.py` (relative heights kept, eyes, tongue and most of the mouth interior removed). `?body=female|male|neutral` selects the body until the profile screen exists.
- **Why:** The single baked body in the npm package was child-like. The name/gender screen already offers three options.
- **Decisions:** male = gender 0, female = gender 1, neutral = 0.5. Face lines are softened in the shader. No cost: everything used is open source and run locally.
- **Learnings:** The default rig puts all head vertices on one bone, so the mouth interior had to be found by geometry. Some mouth noise remains.
- **Open:** Face polish (mouth/eyes), test frame rate on a real phone, wire body choice to the profile screen.
- **Tools used / where AI helped (and what a human verified):** Claude generated and converted the meshes and checked screenshots; human to judge the final look.
- **Artifacts saved in:** `tools/`, `app/public/models/body-{female,male,neutral}.glb`

## 2026-11-25 — 06b Hologram v2: real body model + hologram shader
- **What we did:** Replaced the stacked shapes with a real human body mesh (Anny, Apache-2.0, built on MakeHuman CC0 assets) converted to GLB by `tools/make_body_glb.py` (13k verts, 535 KB, per-vertex body-region tags). New hologram shader: ~200 fine contour lines, glowing rim, slow scan sweep, bloom, and glowing lines that wrap the surface around a tap (from the rock reference). Camera zooms out further and aims below the tap so it clears the note panel.
- **Why:** User: stacked shapes are not professional; wants the look of the two-body hologram reference at the same detail.
- **Decisions:** Procedural shapes dropped. Attribution in `app/public/models/ATTRIBUTION.md`. Eyes and tongue removed from the mesh (they read as noise). Body regions come from the skinning weights, so taps map to real anatomy (head, neck, chest, abdomen, hip, arm, forearm, hand, leg, foot, with left/right and front/back).
- **Learnings:** The only body in the `anny-js` package is one baked neutral, young-looking body (gender 0.5, age 0.3). Adult female, male and neutral need the Anny generator (PyPI `anny`, needs PyTorch). The permission check blocked running that package in a scratch environment, so it waits on the user. Fine lines only read on high-density screens (checked at 2x); at 1x they fade on purpose to avoid shimmer.
- **Open:** Adult female/male/neutral bodies; face/mouth interior still looks odd on the neutral body; test on a real phone for frame rate.
- **Tools used / where AI helped (and what a human verified):** Claude found the model via web search, wrote the converter and shader, and checked with headless-browser screenshots; human to judge the look and test on device.
- **Artifacts saved in:** `tools/make_body_glb.py`, `app/public/models/`, `app/src/trace/HologramCanvas.tsx`

## 2026-11-25 — 06 Hi-fi build: screens 3 to 5 (hologram, note, severity)
- **What we did:** Built the first real screens in `app/src/trace/`: 3D hologram (three.js, procedural body, rotate, tap-to-zoom, marker), note pop-up (X/Y, area, when, note, voice, "Almost there"), severity screen, and a placeholder "Saved" screen. Entries save to the phone (localStorage). Added `track()` analytics wrapper (PostHog, behaviour only) and `research/test-plan.md`.
- **Why:** These screens carry the most risk and are the core of the product. Measurement must exist before launch.
- **Decisions:** Procedural body (no model download) so taps map to named regions and the 3D cannot fail on a missing asset. WebGL check and context-loss fallback switch to List view. Voice uses the browser speech API and is hidden where unsupported. Slider thumb enlarged to meet the 44px rule. Hosting: Vercel (already configured). Supabase deferred until we need sign-in and backup.
- **Learnings:** The body is a stylised stand-in; a real model is a later swap. Camera aims below the tapped point so the marker stays clear of the note panel.
- **Open:** Welcome and name/gender screens, Summary, Entry, Browse, Find GP. Real body model. Chunk size warning (3D is lazy-loaded already).
- **Tools used / where AI helped (and what a human verified):** Claude wrote the code and drove a headless browser through the flow with screenshots; human to test on a real phone.
- **Artifacts saved in:** `app/src/trace/`, `app/src/lib/`, `research/test-plan.md`

## 2026-11-25 — 05d Tooling: shadcn + MUI palette
- **What we did:** Switched the design system to MUI palette values (grey 900/600/500/100, teal A200, green/amber/deep-orange 300). Set up Tailwind v4 + shadcn/ui (Base UI flavour) in `app/` with Trace tokens in `src/globals.css` (dark only, 2px radius, Geist + Geist Mono). Added button, input, textarea, label, toggle-group, slider, drawer, card. Preview at `/?kit`.
- **Why:** Decide the component foundation before hi-fi so the design and the build share one set of tokens.
- **Decisions:** MUI is a colour source only (no MUI components). shadcn "accent" is a hover surface, so our teal lives in `--highlight` and `--ring`. `--border` (grey 600, 3.5:1) for controls, `--line` (grey 800) for decorative frames. Gender gains "Other". Keep "List view" on the hologram screen. Guest mode confirmed ("Log symptom").
- **Learnings:** The shadcn CLI needs ui.shadcn.com, blocked in the default cloud environment, so a personal environment `trace-healthcare` was created that allows it. The CLI generated `import ... from "cn"` (wrong package); replaced with clsx + tailwind-merge.
- **Open:** Slider thumb is 12px (below the 44px target rule) and needs a custom style in hi-fi. Old screens in `app/src/screens` are from the earlier attempt and still use `styles.css`.
- **Tools used / where AI helped (and what a human verified):** Claude ran the setup and a Playwright screenshot of the kit; human to review look.
- **Artifacts saved in:** `app/src/globals.css`, `app/src/Kit.tsx`, `design/design-system.html`

## 2026-11-25 — 05c Wireframes v3 (flows) + design system v2
- **What we did:** Polished wireframes into 5 user flows (A first log, B guest quick log, C after the GP visit, D it happened again, E find a GP) built from 14 screens. Restyled the design system to a dark "HUD" direction from two references (Matteron: bracket frames, counters, mono labels, teal glow; Archetype: info panel with X/Y and label/value rows). Archived v1/v2 wireframes and v1 design system in `design/archive/`.
- **Why:** User feedback: simplify copy, adopt the modern futuristic look, use the Archetype panel for the note pop-up, and test how the flow works across several paths.
- **Decisions:** "Log symptom" replaces email sign-in (guest mode, data on device until backed up with Google). Name + gender only, no explanation text. Hologram heading "Tap to log". Note button reads "Almost there". Note pop-up = X/Y, Area, When, Note + mic. Single dark theme, near-square corners, mono caps labels, teal for attention only. Contrast re-checked (WCAG AA).
- **Open:** Is guest-only (no email sign-in) right? Add "Other" to gender? Keep or drop "List view" on the hologram screen?
- **Tools used / where AI helped (and what a human verified):** Claude built wireframes and tokens; contrast computed with a script. Human to review style and flows.
- **Artifacts saved in:** `design/wireframes-lofi.html`, `design/design-system.html`, `design/archive/`

## 2026-11-25 — 05b Wireframes v2 + design system v1
- **What we did:** Updated wireframes (v2) and created the design system (`design/design-system.html`). Added "Design & UI principles" to `taste.md` (user request).
- **Why:** Feedback on v1: gender question needs care, nav doesn't belong on the hologram screen, hologram must be 3D (rotate + tap-to-zoom + note), comforting confirm button, severity screen should copy the Apple mood layout, nav should be icons.
- **Decisions:** "Gender" became an optional "body view" (Female / Male / Neutral) with a reason and Skip. Google and email are different sign-ins (email = magic link). Hologram screen has no tab bar and offers a list alternative for accessibility. Voice is added to the note sheet, never the only input. Button copy: "Noted. Take care." Teal palette, Fraunces + Inter, IBM Plex Mono for the hologram only. Contrast checked (WCAG AA).
- **Open:** 3D body model source and voice-to-text approach (see chat).
- **Tools used / where AI helped (and what a human verified):** Claude wrote wireframes and tokens; contrast ratios computed with a script. Human to review taste and wording.
- **Artifacts saved in:** `design/wireframes-lofi.html`, `design/design-system.html`

## 2026-11-25 — 05 Low-fi wireframes (v1)
- **What we did:** Built 9 low-fi screens (`design/wireframes-lofi.html`): welcome, about you, body log, zoom, how it feels, summary, entry detail, find GP, browse/search.
- **Why:** Check the flow before hi-fi. MVP goes to testers today.
- **Decisions:** Country = Ireland. Nav = Summary / Find GP / Browse (from Apple Health). Share lives inside the entry. "How it feels" slider after picking a symptom (Apple Health mood UI). Welcome screen modelled on Ada, with skip. Overview = Summary tab.
- **References:** Ada (welcome), Apple Health (nav, mood slider), Bearable-style insight cards.
- **Tools used / where AI helped (and what a human verified):** Claude built wireframes in HTML; human to review flow.
- **Artifacts saved in:** `design/wireframes-lofi.html`

## 2026-11-25 — 04 User flow (draft v1)
- **What we did:** Drafted a 5-screen happy path: sign in, profile, hologram body log, home (Log / Find GP tabs + search), entry detail (date, GP, notes, photo).
- **Why:** User wants a 1-tap log via a hologram body that zooms to body areas.
- **Decisions:** Log before login if possible; ask location only at Find GP; build hologram look in 2D first (tap accuracy risk in 3D); Find GP v1 = nearby clinics, not symptom-matched; add "what the GP said" notes field.
- **Open:** Country (decides GP data source and insurance export). Mobbin search blocked (paid plan), inspiration to be gathered manually.
- **Tools used / where AI helped (and what a human verified):** Claude drafted flow; human to verify with 3-5 user chats.
- **Artifacts saved in:** `design/` (next: flow diagram)

## 2026-11-25 — 02 Problem framing (restart)
- **What we did:** Restarted from step 1. Captured the origin story and drafted problem statement, core features, happy paths, and a stress test (all assumptions, not yet validated).
- **Why:** Idea came from one person (partner seeing multiple GPs, forgetting symptoms, what each GP said, and prescriptions needed for insurance claims).
- **What we learned:** Evidence is n=1. Need primary research before design. Core objects: Symptom entry, Visit, Document (prescription/receipt). Product = a searchable timeline.
- **Tools used / where AI helped (and what a human verified):** Claude drafted the framing; human to verify with real users.
- **Artifacts saved in:** `research/` (next: interview guide)

## YYYY-MM-DD — <step, e.g. 06 Deploy>
- **What we did:**
- **Why:**
- **Decisions:** `[decision]` what was decided. **Decided by:** me / AI proposed, I approved / AI. Link: `decisions/NNNN-...md`
- **What failed:** `[failure]` what did not work, in the user's words if they said it.
- **What we learned:** `[learning]`
- **Evidence:** `[research]` / `[metric]` data, quotes, screenshots (path), or "none yet".
- **Tools used / where AI helped (and what a human verified):**
- **Artifacts saved in:** `<folder>`
