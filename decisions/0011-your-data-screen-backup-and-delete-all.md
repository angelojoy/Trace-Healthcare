# 0011: A 'Your data' screen with backup, restore and delete all

- **Date:** 2026-12-09
- **Step (taste.md):** 5 Hi-fi design, from the AI user test (F1, F14)
- **Decided by:** AI proposed; user asked for all findings to be fixed

## Context
No way to see what is stored or erase everything except the hidden ?reset link. Data lives only in the browser, so clearing it or changing phone loses everything.

## Decision and why
Add a Your data screen (icon on Summary): where data is stored, what analytics counts, Save a backup (JSON incl. photos), Restore from a backup (merges by id), Delete everything with confirm. Health data should be erasable and portable (GDPR). No server copy is made.

## Evidence
F1, F14. Safari clearing site data is **not verified**; the screen says it 'can'.

## Outcome
Built and checked in a headless browser: backup, restore (+1 log), delete wipes data.
