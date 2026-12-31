# Basic service content (seed/services)

Five draft records for the core services: passport, birth certificate, citizenship, change of name, business registration.

**Status: researched drafts, not verified.** Every file has `"verified": false`. They were compiled on 2026-12-18 from the sources listed in each file's `_research.sources`. Official pages were used where they exist (ICS passport page, Addis Ababa CRRSA birth registration page and directive, MoTRI). Fees and some steps come from secondary sources and are marked as such. Nothing here was checked with an office in person.

## How to verify (M2 and M4, before Run 4)

1. Open one file. Read `_research.openQuestions` first.
2. Check each document, fee and step against the official source, or by calling or visiting the office. The ICS free call line is 8133.
3. Fix anything that is wrong. Fill in fees, processing time, office address and hours where you find them. Keep a note of how you checked in `_research.checkedBy` and `_research.checkedOn` (add these keys).
4. Only when every section of the record is confirmed, set `"verified": true` and update `lastVerified` to the date you checked.
5. Records left as `verified: false` still work: the app shows an 'Unverified' badge.

## Rules

- Do not copy text from a source word for word. Summarize in your own words and keep the source URL.
- Never guess a fee. Use `null` when unknown. The app shows 'To be confirmed'.
- Amharic fields set to `null` fall back to English. Have a native speaker write the Amharic text.
- Keys that start with an underscore (`_research`) are notes for the team. The seed loader must ignore them.
- Office addresses and window numbers: Basic records hold only what is public. Window numbers belong to demo Premium data.

## Weakest records (check these first)

1. `change-of-name.json`: legal path is clear, practical steps and costs are not.
2. `citizenship.json`: no official document checklist or fee found. Decide first whether the team means naturalization, descent or the Origin ID.
3. `business-registration.json`: based on a 2023 summary. Laws and fees may have changed.
