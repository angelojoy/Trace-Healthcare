# 11 · Design references: how other apps and guidelines handle this (2026-12-10)

**Method:** desk research (web search, standard mode) on Apple's Human Interface Guidelines (HIG), Apple Health, Bearable, Daylio and motion guidance from Material and SAP Fiori. **Sample:** 5 searches. **AI-gathered; a human has not checked the sources.**
**Limits:** I read search summaries, store listings and design-system pages. I did **not** use the apps hands-on or study their screens, so nothing below is a screen-by-screen teardown. App-store text is marketing, not evidence. A hands-on pass of 3 to 4 apps is still to do.
Builds on `02-competitor-analysis.md` (what competitors do) by asking how they *look and behave*.

## What each source shows

| Source | What it says | Source type |
|---|---|---|
| Apple HIG, Motion | Excessive animation distracts; motion should be optional and minimised with Reduce Motion on; don't make people wait for an animation before they can act; use motion for status, feedback and direct manipulation. | [Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion.md) (primary) |
| App Store Connect, Reduced Motion criteria | Spinning, multi-axis or multi-speed motion should change when Reduce Motion is on; replace decorative animation with a dissolve, highlight fade or colour shift. | [Apple developer help](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria) (primary) |
| Apple Health, Symptoms | Logging uses words, not numbers: Not Present / Present, or Mild / Moderate / Severe. Review by day, week, month, 6 months, year. A symptom can be pinned to the Summary. | [how-to guide](https://www.idownloadblog.com/?p=833114), [MacRumors on iOS 13.6](https://www.macrumors.com/2020/06/09/ios-13-6-health-symptoms/) (secondary) |
| Other symptom apps | Many use a 0 to 10 scale with a colour-coded timeline; others stress speed ("tap what you feel, slide how intense"). | [App Store listings](https://apps.apple.com/app/id6761029972) (marketing) |
| Bearable | Aims to keep logging simple "even on days when fatigue, pain, migraine or brain fog make everything harder"; reviewers praise customisable symptoms, no ads, not overstimulating; automatic correlations are valued. | [App Store](https://apps.apple.com/app/bearable/id1482581097), [Google Play](https://play.google.com/store/apps/details?id=com.bearable) (reviews) |
| Daylio | Tap an icon to log, under a minute; a 2016 case report calls tap-to-record the key strength because people can log when struggling. Criticised for crowded or unclear icons and an unwelcoming sign-up screen. | [mHealth case report](https://pmc.ncbi.nlm.nih.gov/articles/PMC5344152), [review](https://makeheadway.com/blog/daylio-review/), [Wikipedia](https://en.wikipedia.org/wiki/Daylio) (mixed) |
| Motion timing | Material: vary duration by distance, mobile transitions about 300 ms, leaving elements shorter. SAP Fiori: small moves 150 to 250 ms, direct-manipulation feedback under 150 ms. No single standard for "200 to 300 ms". | [Material](https://m1.material.io/motion/duration-easing.html), [SAP Fiori](https://www.sap.com/design-system/fiori-design-web/v1-120/foundations/visual/motion-design) (primary) |

## Patterns worth borrowing (proposals, not yet applied)

1. **Words before numbers.** Apple Health asks Mild / Moderate / Severe. Our slider shows a bare 1 to 10 with end labels only. Idea: show a word beside the number (Mild, Moderate, Severe) that changes as the slider moves. We already use `severityWord()`.
2. **One job per screen, big targets, minimal typing** (Daylio, Bearable). Our logging flow is already short; Summary and the log screen are where things have piled up.
3. **Review over time at a glance** (Apple Health day/week/month, Bearable correlations). Our History card is a list of bars; a simple week/month/all switch may fit better. Do not add correlations: that edges toward interpretation (taste.md: no diagnosis).
4. **Calm, no ads, no noise** (Bearable's most-praised trait). Matches our privacy stance; keep it as a design rule.
5. **Motion that explains, not decorates** (HIG). Candidate moments: a spot drops onto the body, a saved-log confirmation, a screen change that shows direction. Each 150 to 300 ms, never blocking input, replaced by a fade or nothing under Reduce Motion, and never the only signal (pair with text).

## What to avoid
- Crowded or unclear icons (Daylio critique): our icon-only buttons already need accessible names; keep labels.
- Interpretation and scores (taste.md and decision 0014).
- Animation that makes people wait (HIG).

## Gaps and honesty
- Nothing here shows our users want these patterns; they are borrowed conventions.
- No hands-on screenshots yet. Next: open Apple Health, Bearable and Daylio, capture the logging and history screens, and add them under `design/references/` (check licence: screenshots of apps are for private study, do not publish them in the case study).
- Dates and details come from search summaries; confirm against the primary pages before quoting in the case study.

## Next (step 2 of the design pass)
Audit each Trace screen against this note and `taste.md` design principles: list what to cut, merge or simplify, then propose the micro-animations. Wait for approval before changing any UI.
