# 0014: Emergency line, offline fallback, and Find GP wording

- **Date:** 2026-12-09
- **Step (taste.md):** 5 Hi-fi design, from the AI user test (F15, F21, F16)
- **Decided by:** AI proposed; **wording of the emergency line is the user's call**

## Decision and why
- F15: at severity 8+ show 'If this feels like an emergency, call 112 or go to your nearest emergency department. Trace can't give medical advice.' It is a pointer, not advice.
- F21: an error boundary shows a message and falls back to the list; the app-level boundary offers Try again. **No service worker** was built, so the app is still not usable fully offline.
- F16: the user earlier said to remove the 'partial list' copy and not promote HSE Find a GP, so only the neutral line 'You can still type your GP's name on any log' was added. The HSE link from the finding was deliberately not added.

## Outcome
Built. Emergency wording and F16 handling await the user's approval.
