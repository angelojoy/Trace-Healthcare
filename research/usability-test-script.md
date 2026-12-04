# Usability test script (moderated, 25 to 30 minutes)

Draft by AI, to be checked by the researcher (taste.md: AI never replaces research with users). Builds on `test-plan.md` and `tester-note.md`.

## Goal
Find out whether people can log a symptom on the body quickly and without help, whether the screens are legible, and whether they would use Trace after a GP visit.

## Setup
- **Who:** 5 people (5 finds most big problems). Mix of ages. At least 2 who see a GP regularly. Not friends who already know the app.
- **How:** one-to-one, in person or on a video call with screen share. The participant uses their own phone (Safari on iPhone, Chrome on Android) at https://trace-health-ie.vercel.app/
- **Record:** screen and voice, only with their consent. Keep recordings and raw notes private. Do not put them, or anyone's name, in this public repo. Use P1 to P5 and commit only summaries.
- **Fictional symptoms only.** Participants must not use real health details. Tell them to pretend.
- **Reset between people:** open the link with `?reset` on the participant's phone first, so the app is empty.
- **Moderator + note-taker** if possible. If you are alone, record and take notes afterwards.

## Before each session (checklist)
- [ ] Participant phone: open `https://trace-health-ie.vercel.app/?reset`. Welcome screen shows.
- [ ] Sound and screen recording tested. Consent form ready.
- [ ] This script, the data sheet (section 8) and a timer open.
- [ ] Optional: note the build you are testing (the date, or the latest commit on `main`).

## Timing
| Part | Minutes |
|---|---|
| 1 Welcome and consent | 3 |
| 2 Warm-up questions | 3 |
| 3 Tasks (5 core) | 14 |
| 4 Final questions | 4 |
| 5 SUS and close | 3 |
| Buffer | 1 to 3 |

## 1 Welcome and consent (read aloud)
"Thanks for helping. I'm testing an app called Trace, not you. You can't get anything wrong. If something is confusing, that's useful for me to know.

Please think aloud: say what you're looking at, what you expect, and what you're unsure about. I may not answer questions during the tasks. That's on purpose, so I can see what the app does on its own. I'll answer at the end.

Everything you enter is pretend. Please don't use real health details. The app keeps what you enter on your phone. I'll record the screen and your voice only to help me take notes. The recording stays private and I'll delete it after I've written my notes. You can stop at any time, for any reason.

Is it OK to record? Any questions before we start?"

Start the recording only after a clear yes.

## 2 Warm-up (3 min, also research evidence)
1. "Tell me about the last time you went to a GP, a dentist or a pharmacist. What did you do to prepare?"
2. "How do you remember what a doctor told you, or what your symptoms were?"
3. "Have you ever forgotten something important afterwards? What happened?"
4. "Do you use any app or notes for health things today?"

Write down quotes. Don't mention Trace yet.

## 3 Tasks (14 min, about 3 min each)
Read the scenario. Then stay quiet. Prompts only if they are stuck for more than 30 seconds: "What would you do next?" Never say where to tap.

**T1: Log a symptom on the body.**
"Imagine your right knee has hurt for three days. Use the app to record that."
- Success: an area is chosen, a note or skip, a severity is set, and "Log saved" shows.
- Watch for: do they find "Log symptom"; do they understand the body; do they see they can turn it; do they get the note and severity steps.

**T2: Change your mind.**
"You tapped the spot, but you meant a place a bit lower. Fix that."
- Success: they move the spot without losing their work or starting over.
- Watch for: do they try tapping again, the back arrow, or give up; what happens when the view zooms out.

**T3: A second symptom.**
"You also have a headache. Add that too."
- Success: the second symptom is recorded.
- Watch for: do they know whether to start again or add; is it clear that two symptoms are saved.

**T4: See where you marked it.**
"Find the log you made and show me where on your body you marked the pain."
- Success: they open the log and point to the marked spot.
- Watch for: can they find the log from Summary; is the marked spot easy to see (colour and a label); is it clear which spot belongs to which symptom.

**T5: Add what the GP said.**
"Yesterday a GP said it's a strain, to rest, and to come back in two weeks. Record that against your knee log. Add the GP's name, any name you like."
- Success: GP name, date and what they said are saved on the log.
- Watch for: where they look first; terms they don't understand.

**Optional if time:** T6 "Find your knee log again using Browse and search." T7 "Make a PDF to show your GP." T8 "Find a GP near you."

After each task ask: **"Overall, how easy or difficult was that? 1 is very difficult, 7 is very easy."** (Single Ease Question.) Then: "What made you say that?"

Also watch, without asking:
- Is text easy to read on every screen (hesitating, squinting, holding the phone closer)? If you see it, ask afterwards: "What did you think of how the text looked on that screen?"

## 4 Final questions (4 min)
1. "In your own words, what is this app for?"
2. "What was the easiest part? What was the most confusing?"
3. "Where do you think what you typed is stored?" (checks they understood the privacy message)
4. "How much would you trust Trace with your health notes? 1 is not at all, 5 is completely. Why?"
5. "Would you use this after a GP visit? 1 is never, 5 is definitely. Why or why not?" (the same question the app asks)
6. "What's one thing you'd change?"

## 5 SUS and close (3 min)
Ask for each statement: 1 = strongly disagree, 5 = strongly agree.
1. I think I would like to use this app frequently.
2. I found the app unnecessarily complex.
3. I thought the app was easy to use.
4. I think I would need help from a technical person to use it.
5. I found the various functions in the app well integrated.
6. I thought there was too much inconsistency in the app.
7. I imagine most people would learn to use it very quickly.
8. I found the app very awkward to use.
9. I felt very confident using the app.
10. I needed to learn a lot before I could get going.

Score: odd items score (answer minus 1), even items score (5 minus answer). Add the 10 scores and multiply by 2.5 (0 to 100). Target from `research/06`: 75 or more.

Close: thank them. Remind them everything was pretend. Open `?reset` on their phone to clear it. Stop the recording. Write notes within 10 minutes.

## 6 Moderator rules
- Don't lead ("Did you find the red dot?"). Ask "What do you see?"
- Silence is fine. Count to five before you speak.
- If they ask "Is this right?", answer "What would you expect?"
- Don't defend the design. Don't explain a screen until the task is finished.
- Note exact words. Note what they did, not only what they said.

## 7 Success targets (proposals, agree them before the first session)
| Measure | Target |
|---|---|
| T1 completed without help | at least 4 of 5 |
| T2 and T3 completed without help | at least 4 of 5 |
| T4 (find the marked spot) | at least 4 of 5 |
| Median time for T1 | agree a number after the first two sessions |
| Single Ease Question (average per task) | 5.5 or more |
| SUS (average) | 75 or more |
| Trust and "would use" (average) | 4 or more out of 5 |

## 8 Data sheet (one row per task per participant)
| P | Age band | Phone | Task | Success (yes / partial / no) | Time (s) | Errors or detours | Ease (1 to 7) | Key quote |
|---|---|---|---|---|---|---|---|---|

Per participant: SUS score, trust (1 to 5), would use (1 to 5).

## 9 Problem log
| # | Problem | Seen in (P and task) | Severity | Proposed fix |
|---|---|---|---|---|

Severity: **Critical** (stops the task), **Major** (big delay or error), **Minor** (small annoyance).

## 10 After the round
1. Count success per task and the average of the scores.
2. Group the problems and rank them by severity and how many people hit them.
3. Add to `process-log.md`: date, method, sample size, the numbers, the top 3 problems, and what you decided.
4. Add one decision record in `decisions/` for each change you make because of the test.
5. Update `case-study/outline.md` (Results and Research sections).
6. Keep before-and-after screenshots for the case study.
7. Compare with PostHog: funnel `app_open`, `area_selected`, `severity_set`, `log_saved`.
