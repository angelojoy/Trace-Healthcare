# 0012: The phone's Back button goes up one level

- **Date:** 2026-12-09
- **Step (taste.md):** 5 Hi-fi design, from the AI user test (F22, F20)
- **Decided by:** AI proposed; user asked for all findings to be fixed

## Context
Back left the app. Going back from Severity lost the typed spots and note.

## Decision and why
Each screen has a level (Welcome 0, Profile/Body/Severity/Home 1, Log/Data 2, Share/Edit 3), tracked with browser history. Steps on one level replace each other, so Back goes up a level. Severity Back keeps the draft. Chosen over a history entry per step to avoid long Back chains.

## Evidence
Scripted test: Back from a log goes to Summary then Welcome. Real phone swipe-back not tested.

## Outcome
Built.
