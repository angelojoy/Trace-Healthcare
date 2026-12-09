# 0010: Profile asks which body to mark on, not gender

- **Date:** 2026-12-09
- **Step (taste.md):** 5 Hi-fi design (iteration), from the AI user test (F3, F9)
- **Decided by:** AI proposed; **needs the user's approval** (it reverses part of an earlier user decision)

## Context
The Profile screen asked 'Gender' (with Other and Prefer not to say). Its only effect was which body is shown. The AI test persona Lara (hypothesis) found it a question with no stated reason.

## Options
1. Keep the gender question.
2. Ask 'Choose a body to mark on' (Neutral, Female, Male; default Neutral), no gender label stored.

## Decision and why
Option 2 (built). Collect only what is needed (taste.md privacy). The stored gender is now always null. **Flag:** the user earlier chose to offer gender options, so this is theirs to confirm or revert.

## Evidence
`research/10-pain-points-ai-user-test.md` F3, F9. AI-simulated, not real users.

## Outcome
Built on the fixes branch. Not yet reviewed by the user.
