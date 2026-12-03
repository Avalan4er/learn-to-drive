# Release checklist

Run of 2026-11-29 against `docs/SPEC.md` success criteria. Every line is evidence, not intent.

| # | Criterion | Evidence |
|---|---|---|
| 1 | Static build → Pages, installs, loads offline | `npm run build`; deploy workflow publishes `/learn-to-drive/`; owner confirmed install on the live URL; offline reload covered by `tests/e2e/features/offline.feature`. Manifest + worker + fonts are precached (`dist/sw.js`). |
| 2 | First run: 6-item lesson, progress survives reload | `tests/e2e/features/first-lesson.feature` — completes, reload keeps state. |
| 3 | Wrong answer returns once in the same session; correct retry schedules the next day | `tests/e2e/features/daily-loop.feature` (wrong answer reappears); `tests/domain/session.test.ts` (retry inserted 4 positions later, once); `tests/domain/srs.test.ts` (correct grade → step 1 → 1 day). |
| 4 | Ladder 1d → 3d → 7d → 21d → 60d → 120d, wrong resets to 10 minutes | `tests/domain/srs.test.ts` table over `INTERVALS_MS`, incl. the cap. |
| 5 | Learned only at ≥2 forms on ≥2 local days; theme mastery = learned/total | `tests/domain/mastery.test.ts`; `tests/ui/Themes.test.tsx`; Themes screenshot. |
| 6 | Daily session ≤15 reviews + next lesson ≤6 new; empty state | `tests/domain/session.test.ts` (caps, gating, mismatch drop); Today empty state in `today-finished` screenshot. |
| 7 | Export → reset → import restores exactly; invalid import changes nothing | `tests/e2e/features/storage.feature`; `tests/storage/progress.test.ts` (round trip, malformed shapes rejected, corrupt data backed up). |
| 8 | MVP seed: 3 lessons, 18 items, ≥2 themes, ≥2 forms each, unique ids, images with alt | `tests/content/validate.test.ts` green; 18 items across themes signs / intersections / lights. |
| 9 | Pipeline produces schema-valid drafts + review report without touching app code | Batch 2 run: lessons 2–3 authored through `docs/content/pipeline.md`, review in `docs/content/reviews/batch2.md`; changes confined to `src/content` and docs. |
| 10 | Licensing: `literature/` absent, text paraphrased, assets licensed | `git ls-files literature` empty; `src/content/assets/LICENSE.md` lists every asset id; reviewer checked originality. |
| 11 | Domain and storage branch coverage ≥90%; daily-loop e2e on mobile viewport | `npm run test:coverage` exits 0 with thresholds in `vitest.config.ts` (domain 100%, storage 90.6% branches); `npm run e2e` at 360×640. |
| 12 | All UI Russian, keyboard operable, AA contrast | All strings in `src/strings.ts`; `tests/e2e/features/accessibility.feature` — axe-core clean on all screens and a keyboard-only question; contrast of the Console palette computed ≥4.5:1 text, ≥3:1 UI. |

## Commands of the run

`npm run lint`, `npx tsc --noEmit`, `npm test` (95), `npm run test:coverage`, `npm run build`, `npm run e2e` (10 scenarios), `npm run visual` (11 states). Visual baselines are local and OS-suffixed — CI does not compare them.

## Open before sign-off

- Screen reader (NVDA) pass: owner decision 2026-12-03 — does not block release; recorded as the V2 backlog in `docs/content/reviews/deferrals.md`. axe + keyboard scenarios stay automated in `npm run e2e`.
- Human release approval still required (`tasks/todo.md`, Definition of Done).
