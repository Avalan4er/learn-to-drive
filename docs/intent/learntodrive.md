# Statement of Intent — LearnToDrive

Confirmed 2026-11-28.

- **Outcome:** A personal PWA that teaches Russian driving rules from zero for real understanding — short daily lessons built from the local reference material, active recall + spaced repetition, knowledge that transfers to real road situations.
- **User:** You — never driven, no exam deadline, studying now and refining over time.
- **Why now:** No deadline; foundation early instead of cramming later.
- **Success (in-app):** An item is "learned" only after correct answers in at least two different forms (e.g., image→meaning, then scenario→action) on different days. Theme mastery = all its items at that bar. XP/streak is the habit engine, not the proof.
- **Learning model:** Anki-style SRS at item level. Wrong → returns later in the same session and tomorrow. Correct → interval grows (1d → 3d → 7d → 21d…). Repeated failures get extra exposure and a fresh explanation. Daily session = due reviews + a few new items in curriculum order. Options shuffled every time.
- **Constraint:** PWA on GitHub Pages, localStorage as the only database — one device, no accounts, no sync, offline-capable. Russian UI and content.
- **Content:** The local reference material drives the curriculum (themes → lessons). The official ticket bank is optional practice, not the source of truth.
- **Lesson:** 3–5 min, ~6 items, mixed media — image-first for signs/markings/intersections, text-first for speed limits, procedures, fines. Instant one-line feedback.
- **Out of scope:** exam-first design, backend/accounts/sync, social/leaderboards, native app, other languages, admin CMS.

## Open practical question

Where lesson images come from: extract from the provided PDFs vs. recreate as SVG vs. generate. To be settled in the spec.
