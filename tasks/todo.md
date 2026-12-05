# Task List: LearnToDrive MVP

Source plan: `tasks/plan.md`
Source spec: `docs/SPEC.md`
Status: approved 2026-11-28 — execution started (Phase 0 done, CI/Pages verification pending owner)
Replanned 2026-11-30: Phase 8 task 33 split into batches 33a–33n (one lesson per batch). Remaining: 33a–33n, 34, release approval.

Scope: `S` = 1–2 files, `M` = 3–5 files, `L` = 6+ (split before starting).

Execution: sequential; no parallel agents. Heavy tasks are delegated to one separate agent at a time.

## Phase 0: Setup

### Task 1: Repo, scaffold, `.gitignore`

**Description:** Initialize the empty repo, add `.gitignore` with `literature/`, scaffold Vite + React + TS with the Pages base path, and push.

**Acceptance:**
- [x] `.gitignore` covers `literature/`, `node_modules/`, `dist/`, `coverage/`, `playwright-report/`, `test-results/`.
- [x] `npm run build` passes; the app renders a placeholder.
- [x] `git ls-files literature` is empty; the initial commit is pushed to `Avalan4er/learn-to-drive`.

**Verify:** `npm run build`; `git ls-files literature`; repo page shows the commit.

**Dependencies:** none.

**Files:** `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `.gitignore`, `README.md`.

**Scope:** M (scaffold exception).

### Task 2: Quality tooling + smoke tests

**Description:** Add Biome, Vitest + RTL, and Playwright + `playwright-bdd`; one unit smoke test and one Gherkin smoke feature.

**Acceptance:**
- [x] `npm test` runs a passing unit test.
- [x] `npm run e2e` runs a passing Gherkin smoke scenario.
- [x] `npm run lint` passes.
- [x] `npm run visual` captures every screen; baselines stay local and gitignored.

**Verify:** the three commands.

**Dependencies:** 1.

**Files:** `biome.json`, `vitest.config.ts`, `playwright.config.ts`, `playwright.visual.config.ts`, `tests/App.test.tsx`, `tests/visual/screens.spec.ts`, `tests/e2e/features/smoke.feature`, `tests/e2e/steps/smoke.steps.ts`.

**Scope:** M.

### Task 3: CI/deploy skeleton + project skills

**Description:** Add GitHub Actions CI (build/test/lint) and Pages deploy; install the project skills (unslop, control-ui, pdf) into `.opencode/skills/`.

**Acceptance:**
- [x] CI runs on push/PR and passes.
- [x] Pages workflow builds and deploys — Pages source is GitHub Actions; the workflow runs green.
- [x] Skills are present and documented in README.

**Verify:** GitHub Actions runs; the Pages URL loads the placeholder.

**Dependencies:** 1, 2.

**Files:** `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `.opencode/skills/...`, `README.md`.

**Scope:** S/M.

### Checkpoint C0

- [x] Build, unit tests, lint pass locally; e2e smoke passes.
- [x] `literature/` is untracked (`git ls-files literature` empty).
- [x] CI and Pages verified remotely — Pages source is GitHub Actions; `https://avalan4er.github.io/learn-to-drive/` serves the current build.

## Phase 1: Discovery

### Task 4: Anki research report

**Description:** Write `docs/research/anki.md`: how Anki works, SRS mechanics, user stories, what to borrow/avoid.

**Acceptance:**
- [x] Covers the four sections with sources.
- [x] Recommends concrete SRS choices for this app.
- [x] Does not contradict the spec.

**Verify:** doc review.

**Dependencies:** 1.

**Files:** `docs/research/anki.md`.

**Scope:** S.

### Task 5: Duolingo research report

**Description:** `docs/research/duolingo.md`: lesson structure, gamification, user stories, what to borrow/avoid.

**Acceptance:**
- [x] Covers the four sections with sources.
- [x] Recommends lesson shape and gamification choices.
- [x] Does not contradict the spec.

**Verify:** doc review.

**Dependencies:** 1.

**Files:** `docs/research/duolingo.md`.

**Scope:** S.

### Task 6: Learning architecture + lesson types

**Description:** `docs/learning-architecture.md`: synthesize T4/T5 + spec; define the four forms, session shape, mastery, SRS constants; list open issues.

**Acceptance:**
- [x] Maps each spec learning rule to a lesson type.
- [x] Validates or flags the SRS constants.
- [x] No spec contradictions.

**Verify:** doc review; spec cross-check.

**Dependencies:** 4, 5.

**Files:** `docs/learning-architecture.md`.

**Scope:** S/M.

### Task 7: Driving rules lesson map

**Description:** working lesson map kept in `literature/lesson-map.md` (gitignored): 10 themes → MVP lessons → candidate items; backlog; no copied text.

**Acceptance:**
- [x] 3 MVP lessons identified (6 items each).
- [x] Every candidate verified against the reference material outside the repo.
- [x] No verbatim reference text; themes ordered.

**Verify:** doc review; spot-check facts locally, outside the repo.

**Dependencies:** 1.

**Files:** `literature/lesson-map.md` (gitignored).

**Scope:** M.

### Task 8: User stories

**Description:** `docs/design/user-stories.md`: first run, daily session, wrong answer, review day, export/import, offline.

**Acceptance:**
- [x] Stories map to spec screens.
- [x] Each has acceptance criteria.
- [x] No new scope.

**Verify:** doc review.

**Dependencies:** 6.

**Files:** `docs/design/user-stories.md`.

**Scope:** S.

### Task 9: Design sketches + screen path

**Description:** `docs/design/screens.md`: mobile-first wireframes for Today, Session, Summary, Themes, Settings; empty/error/feedback states; screen path diagram.

**Acceptance:**
- [x] All 5 screens with states.
- [x] Russian labels; screen path; accessibility notes.

**Verify:** doc review; compare with spec screens.

**Dependencies:** 8.

**Files:** `docs/design/screens.md`.

**Scope:** M.

### Checkpoint C1

- [x] Research and design docs written and cross-checked against the spec.
- [x] Learning architecture and screen sketches approved by the owner.
- [x] Lesson map covers the 3 MVP lessons (18 items, themes 1/4/3); reference pages stay in the gitignored working map.

## Phase 2: Foundation

### Task 10: Domain types + SRS + tests

**Description:** Implement `src/domain/types.ts`, `srs.ts`, `rng.ts`; table-driven tests for all transitions, first correct, wrong reset, and the interval cap.

**Acceptance:**
- [x] Pure functions with injected `now`/RNG.
- [x] Tests cover every branch.
- [x] No imports outside `domain`.

**Verify:** `npm test -- srs`; architecture test.

**Dependencies:** 2, 6.

**Files:** `src/domain/types.ts`, `src/domain/srs.ts`, `src/domain/rng.ts`, `tests/domain/srs.test.ts`.

**Scope:** M.

### Task 11: Mastery + architecture test

**Description:** Implement `mastery.ts` (two forms on two local days), theme mastery; add `architecture.test.ts`.

**Acceptance:**
- [x] Tests for same-day passes, different-day passes, one form only, multiple passes.
- [x] Architecture test fails on forbidden imports.

**Verify:** `npm test -- mastery architecture`.

**Dependencies:** 10.

**Files:** `src/domain/mastery.ts`, `tests/domain/mastery.test.ts`, `tests/domain/architecture.test.ts`.

**Scope:** S/M.

### Task 12: Content schema + validation + seed lesson

**Description:** Define content types; add `validate.test.ts`; author lesson 1 (6 items, 2 forms each, original explanations, sources, SVG/placeholder assets).

**Acceptance:**
- [x] Validation enforces all spec invariants.
- [x] Seed lesson validates.
- [x] No copied text; assets exist with alt text.

**Verify:** `npm test -- content`; manual content review.

**Dependencies:** 2, 7.

**Files:** `src/content/types.ts`, `src/content/themes.ts`, `src/content/lessons/signs-1.ts`, `src/content/assets/...`, `tests/content/validate.test.ts`.

**Scope:** M.

### Task 13: Storage repository + tests

**Description:** `storage/` load/save progress, schema version, corrupt-data backup, export/import validation.

**Acceptance:**
- [x] Round-trip; corrupt data backed up; invalid import rejected; unknown IDs ignored.
- [x] Tests cover branches.

**Verify:** `npm test -- storage`.

**Dependencies:** 2, 10.

**Files:** `src/storage/progress.ts`, `src/storage/export.ts`, `tests/storage/progress.test.ts`.

**Scope:** M.

### Task 14: App shell + hash router + state

**Description:** Root, hash router, React context/reducer, load progress, screen state.

**Acceptance:**
- [x] Routes to 5 screens; reload preserves route.
- [x] State initializes from storage; build passes.

**Verify:** `npm run build`; manual navigation.

**Dependencies:** 10, 12, 13.

**Files:** `src/app/App.tsx`, `src/app/router.ts`, `src/app/state.tsx`, `src/main.tsx`.

**Scope:** M.

### Checkpoint C2

- [x] Domain, mastery, content, and storage tests pass.
- [x] App shell builds and routes.
- [x] Seed lesson validates.

## Phase 3: First lesson

### Task 15: Today screen + start session

**Description:** Today screen with streak/XP/due/next lesson/CTA; empty state; start session action.

**Acceptance:**
- [x] Renders correct states; CTA starts a session.
- [x] Russian strings; keyboard accessible.

**Verify:** RTL test; manual check.

**Dependencies:** 9, 14.

**Files:** `src/ui/screens/Today.tsx`, `tests/ui/Today.test.tsx`, `src/app/selectors.ts`,
`src/strings.ts`.

**Scope:** S/M.

### Task 16: Session player + feedback

**Description:** Question card, shuffled options, answer, instant feedback + explanation, progress, exit confirm.

**Acceptance:**
- [x] Correct/wrong feedback; options shuffled.
- [x] Keyboard; feedback announced; exit confirm.
- [x] No business logic in UI.

**Verify:** RTL test; manual check.

**Dependencies:** 12, 14, 15.

**Files:** `src/ui/screens/Session.tsx`, `tests/ui/Session.test.tsx`, `src/domain/session.ts`, `src/ui/assets.ts`.

**Scope:** M.

### Task 17: Summary screen

**Description:** Summary with correct/wrong, XP, streak, learned, next due; return home. Streak, learned and next-due lines arrive with task 22; V1 shows counts and XP.

**Acceptance:**
- [x] Accurate counts; persisted state; Russian; accessible.

**Verify:** RTL test; manual check.

**Dependencies:** 16.

**Files:** `src/ui/screens/Summary.tsx`, `tests/ui/Summary.test.tsx`.

**Scope:** S.

### Task 18: Gherkin e2e: first lesson

**Description:** Feature + steps: first run → start → answer 6 items → summary → reload → progress persists.

**Acceptance:**
- [x] Passes on a mobile viewport.
- [x] Stable selectors; no sleeps.

**Verify:** `npm run e2e`.

**Dependencies:** 17.

**Files:** `tests/e2e/features/first-lesson.feature`, `tests/e2e/steps/first-lesson.steps.ts`.

**Scope:** M.

### Checkpoint C3

- [x] First lesson playable end-to-end.
- [x] Progress persists across reload.
- [x] Gherkin scenario green.

## Phase 4: PWA + deploy

### Task 19: PWA manifest + service worker + offline

**Description:** Configure `vite-plugin-pwa`, manifest (Russian, standalone, icons), precache app/content/SVGs.

**Acceptance:**
- [x] Manifest installable; offline reload verified by the offline e2e.
- [x] `autoUpdate` applies updates on next launch — confirmed by the owner on the deployed URL.

**Verify:** `npm run build`; `npm run preview` + manual install/offline check.

**Dependencies:** 3, 18.

**Files:** `vite.config.ts`, `public/icon.svg`, `index.html`.

**Scope:** S/M.

### Task 20: GitHub Pages deploy + verify

**Description:** Configure the base path and deploy workflow, enable Pages, verify the live URL.

**Acceptance:**
- [x] Push to `main` deploys.
- [x] Live URL loads; assets resolve under `/learn-to-drive/`.

**Verify:** Actions run; URL check.

**Dependencies:** 3, 19.

**Files:** `.github/workflows/deploy.yml`, `vite.config.ts`, `README.md`.

**Scope:** S.

### Task 21: Offline e2e + PWA check

**Description:** Gherkin scenario: load, wait for the service worker, go offline, reload, app loads; Lighthouse PWA/installability check.

**Acceptance:**
- [x] Offline reload passes.
- [x] Lighthouse PWA installable; no console errors — confirmed by the owner on the deployed URL.

**Verify:** `npm run e2e`; Lighthouse.

**Dependencies:** 19, 20.

**Files:** `tests/e2e/features/offline.feature`, `tests/e2e/steps/offline.steps.ts`, `playwright.config.ts`.

**Scope:** S.

### Checkpoint C4

- [x] Deployed PWA installs — confirmed by the owner on the live URL.
- [x] Offline reload works.
- [x] No console errors on load (e2e scenario asserts console + page errors).

## Phase 5: Daily loop

### Task 22: Session composition + in-session retry

**Description:** Build the daily session: due reviews (cap 15) + next lesson (6 new); wrong answers reinsert once after 4 items.

**Acceptance:**
- [x] Tests for due ordering, caps, new gating, reinsert, empty state.
- [x] E2E wrong answer reappears.

**Verify:** `npm test -- session`; e2e.

**Dependencies:** 11, 16.

**Files:** `src/domain/session.ts`, `tests/domain/session.test.ts` (queue held in `src/ui/screens/Session.tsx`).

**Scope:** M.

### Task 23: Mastery UI + Themes screen

**Description:** Wire learned/mastery calculations to the UI; Themes list with progress bars.

**Acceptance:**
- [x] Item learned only at 2 forms / 2 days; theme mastery correct.
- [x] Read-only; Russian.

**Verify:** RTL test; manual check.

**Dependencies:** 11, 14, 22.

**Files:** `src/ui/screens/Themes.tsx`, `tests/ui/Themes.test.tsx`, `src/app/selectors.ts`.

**Scope:** M.

### Task 24: Settings + export/import/reset + corrupt data

**Description:** Settings screen: export JSON, import with validation, reset double-confirm, about/sources; corrupt-data notice.

**Acceptance:**
- [x] Export/import round-trip; invalid import rejected.
- [x] Reset requires confirmation; corrupt data backed up; tests.

**Verify:** RTL test; manual check.

**Dependencies:** 13, 14.

**Files:** `src/ui/screens/Settings.tsx`, `tests/ui/Settings.test.tsx`, `src/storage/export.ts`, `src/app/state.tsx`.

**Scope:** M.

### Task 25: E2E daily loop scenarios

**Description:** Gherkin: wrong-answer retry, day rollover via clock, export → reset → import.

**Acceptance:**
- [x] Scenarios pass on mobile; no sleeps; stable selectors.

**Verify:** `npm run e2e`.

**Dependencies:** 18, 22, 23, 24.

**Files:** `tests/e2e/features/daily-loop.feature`, `tests/e2e/features/storage.feature`, `tests/e2e/steps/daily-loop.steps.ts`, `tests/e2e/steps/storage.steps.ts`.

**Scope:** M.

### Checkpoint C5

- [x] Daily loop works end-to-end.
- [x] Wrong-answer retry and day rollover pass.
- [x] Export/import round-trip passes.

## Phase 6: Content pipeline

### Task 26: Content-extraction skill + pipeline docs

**Description:** `.opencode/skills/content-extraction/SKILL.md` + `docs/content/pipeline.md`: extraction, paraphrase, item drafting, asset selection, validation, review handoff.

**Acceptance:**
- [x] Step-by-step workflow; no-copy rules.
- [x] Output contract; review checklist; usable by a fresh agent.

**Verify:** doc review; dry-run instructions.

**Dependencies:** 7, 12.

**Files:** `.opencode/skills/content-extraction/SKILL.md`, `docs/content/pipeline.md`, `docs/content/review-checklist.md`.

**Scope:** M.

### Task 27: Extract/draft lessons 2–3 + assets

**Description:** Run the pipeline on the lesson map; author 12 items across 2 lessons with 2 forms each, original explanations, sources, SVG/placeholder assets.

**Acceptance:**
- [x] 12 items validate; facts checked against the ПДД clauses outside the repo.
- [x] No verbatim text; assets exist with alt text; integrated in curriculum order.

**Verify:** `npm test -- content`; manual review.

**Dependencies:** 26.

**Files:** `src/content/lessons/...`, `src/content/assets/...`, `src/content/themes.ts`.

**Scope:** M.

### Task 28: Review agent + fixes + integrate

**Description:** Run a separate review agent with the local PDFs; produce `docs/content/reviews/<batch>.md`; fix or reject issues; integrate approved items.

**Acceptance:**
- [x] Every item reviewed; report has pass/fail + issues.
- [x] No copied text; fixes applied; content validation green.

**Verify:** review report; `npm test -- content`.

**Dependencies:** 27.

**Files:** `docs/content/reviews/...`, `src/content/lessons/...`, `src/content/assets/...`.

**Scope:** M.

### Task 29: Licensing audit + content validation

**Description:** Audit all shipped text/assets for originality and licensing; record licenses in `src/content/assets/LICENSE.md`; confirm `literature/` is absent from the repo.

**Acceptance:**
- [x] No verbatim reference text; no scanned or traced images.
- [x] Every third-party asset licensed; `git ls-files literature` empty; validation green.

**Verify:** audit checklist; git command; `npm test`.

**Dependencies:** 28.

**Files:** `src/content/assets/LICENSE.md`, `docs/content/reviews/...`, `README.md`.

**Scope:** S/M.

### Checkpoint C6

- [x] Curriculum content validates: 13 lessons, 78 items, all 10 themes have content (`contentVersion` `2026.11-batch13`).
- [x] Every batch has a review report (`docs/content/reviews/batch3.md` … `batch12.md`).
- [x] Every lesson fact-checked by a fresh-context agent against `literature/extract/`, verdicts in `docs/content/reviews/fact-check.md`.
- [x] Licenses recorded; `literature/` untracked.

## Phase 7: Polish + release

### Task 30: Accessibility pass

**Description:** Keyboard/focus/contrast, ARIA, alt text, reduced motion, feedback announcements; test at 360px and desktop.

**Acceptance:**
- [x] Keyboard operable; AA contrast; feedback announced.
- [x] No layout breaks at 360px/768px; alt text complete.
- Screen reader (NVDA) pass not run — recorded as untested, not verified. axe-core + keyboard scenarios are automated in e2e.

**Verify:** manual keyboard/screen-reader spot check; axe/Lighthouse.

**Dependencies:** 9, 25.

**Files:** `src/ui/...`, `src/ui/styles/...`, `tests/e2e/features/accessibility.feature`.

**Scope:** M.

### Task 31: UI polish + unslop review

**Description:** Apply the unslop UI review: spacing, typography, hierarchy, motion, Russian copy; compare against the design sketches.

**Acceptance:**
- [x] Matches the approved sketches; no generic/AI slop.
- [x] Consistent tokens; no one-off styles.
Theme: Console (Hallmark) — graphite ground in three steps, hairline panels, amber for the person, cool blue for the instrument, mono for measured numbers. Host Grotesk/Atkinson Mono have no Cyrillic, so IBM Plex Sans + JetBrains Mono stand in, self-hosted for offline.

**Verify:** visual review; design doc cross-check.

**Dependencies:** 9, 30.

**Files:** `src/ui/screens/...`, `src/ui/components/...`, `src/ui/styles/...`.

**Scope:** M.

### Task 32: Final e2e/coverage + release checklist

**Description:** Run the full suite, coverage, build, and deploy; verify every spec success criterion; write the release checklist.

**Acceptance:**
- [x] `npm test`, `npm run e2e`, `npm run build`, `npm run lint` pass.
- [x] Domain/storage branch coverage ≥90%.
- [x] All 12 spec success criteria checked — `docs/release-checklist.md`.

**Verify:** full command run; manual URL/PWA check.

**Dependencies:** 21, 25, 29, 31.

**Files:** `docs/release-checklist.md`, `README.md`, test files.

**Scope:** S/M.

### Checkpoint C7

- [x] All spec success criteria met — see `docs/release-checklist.md`.
- [x] Deployed PWA works offline.
- [ ] Release checklist signed off — waiting on human approval.

## Phase 8: Close the knowledge gaps

### Task 33: Coverage gate for the uncovered ПДД chapters

**Description:** Umbrella task, no code. Counted by `npm run coverage:content` (report in `.scratch/coverage-report.txt`; needs the gitignored `literature/extract/`). Measured 2026-12-01: 76 of 198 clauses (38%). Batches 33a–33n teach the 63 clauses of the zero-coverage chapters (3 спецсигналы, 4 пешеходы, 5 пассажиры, 15 ж/д переезды, 16 автомагистрали, 18 маршрутные ТС, 19 световые приборы, 20 буксировка, 21 учебная езда, 23 грузы, 24 велосипедисты/мопеды/СИМ, 25 гужевые повозки, 26 нормы времени) plus the near-zero chapters 8, 9, 11, 14, 22 — projected ~156 of 198 (~79%) after 33n; tasks 33o–33t take the rest to 198/198. Theme grouping kept as approved: lights ← 3/19, intersections ← 14/4/15/18, maneuvers ← 8/9/11/20, documents ← 22/5/23/21/26, speed ← 16; chapter 24 needs an owner decision (see `tasks/plan.md`, Open Questions).

**Acceptance:**
- [ ] Clause coverage = 100% of действующих clauses. Repealed clauses (marked «Утратил силу» or «Исключен») are excluded from the denominator in `scripts/coverage-report.mjs`, so the bar is 198 clauses, not 201 (§ 19.8, § 19.9, § 1.5(1); owner decision 2026-11-30, recorded in `docs/content/reviews/deferrals.md`).
- [ ] Every chapter has at least one lesson, or an explicit deferral with a reason in `docs/content/reviews/deferrals.md`. Chapter 1 «Общие положения» is no longer deferred: lesson `l19-terms` (task 33o) teaches its terminology.
- [ ] Appendix gaps (signs 6.x/7.x, vertical markings 2.x, plates beyond the 8 taught) recorded as the V2 backlog in that same file, not silently ignored.

**Verify:** `npm run coverage:content`, `npm test`, `npm run e2e`, `npm run visual`.

**Dependencies:** 26, 29.

**Scope:** gate only — the work lives in 33a–33n.

### Rules for every batch 33a–33n

Unchanged from `docs/content/pipeline.md`: facts picked from `literature/lesson-map.md`; original paraphrase, no book/author/page in any tracked file; every fact checked against its ПДД clause outside the repo before writing; lesson 4–8 items, ≥2 forms of different kinds per item, 3–4 options with unique texts and exactly one `answerId`; image forms need `image` + truthful `imageAlt`; assets drawn to GOST shapes and compared with the original figure side by side (renders in `.scratch/`); each asset id added to `src/content/assets/LICENSE.md`; lesson registered in `src/content/lessons/index.ts` with `themeId` and `order`; `contentVersion` bumped; review report `docs/content/reviews/batch<lesson#>.md`; verdict appended to `docs/content/reviews/fact-check.md`; one commit per batch.

Verify each batch: `npm test -- content`, `npx tsc --noEmit`, `npm run lint`, `npm run visual` (read the new screenshots), `npm run visual:update`, `npm run coverage:content`.

New lessons append at `order` ≥14, so the Today «Новый урок: …» e2e assertion stays green; `themes.png` is re-baselined in every batch (theme item counts change). Execution stays sequential: one batch at a time, reviewer agent per batch.

### Task 33a: Lesson «Спецсигналы» (ПДД 3)

**Description:** 6 items over chapter 3: priority needs the flashers plus the special sound signal (3.1), yielding and clearing the lane, no overtaking (3.2), a stopped special vehicle (3.3), when the yellow/orange flasher is mandatory and that it gives no priority (3.4), deviation from signs and marking during road works (3.5), white flasher only during an attack (3.6). Theme `lights`, `order` 14, lesson file `l14-special-signals.ts`.

**Acceptance:** chapter 3 clauses taught ≥5; assets compared with the originals; validation green.

**Verify:** the batch commands above.

**Dependencies:** 26, 29. **Scope:** M.
**Status:** done 2026-11-30 — chapter 3 taught 6/6, total coverage 61/201 (30%); fresh-context reviewer returned 2 blocking + 5 minor findings, all fixed in this batch (`docs/content/reviews/batch14.md`).
**Files:** `src/content/lessons/l14-special-signals.ts`, `src/content/assets/scenes/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch14.md`.

### Task 33b: Lesson «Внешние световые приборы» (ПДД 19)

**Description:** 8 items: ближний/дальний в тёмное время, ДС на неосвещённой дороге и в городе, ПТФ and when they are allowed, габариты instead of ближний, обозначение мопеда/велосипеда/СИМ, движение в туман. Theme `lights`, `order` 15.

**Acceptance:** chapter 19 clauses taught ≥8; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33a. **Scope:** M.
**Files:** `src/content/lessons/l15-lights-driving.ts`, `src/content/assets/{scenes,signs}/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch15.md`.

**Status:** done 2026-11-30 — chapter 19 taught 9/11 (19.8 repealed and 19.9 removed stay uncovered), total coverage 70/201 (35%); 7 new scene assets compared with the light-device figure; fresh-context reviewer returned 4 blocking + 12 minor findings, all fixed in this batch (`docs/content/reviews/batch15.md`). Night lamps of мопеды/СИМ (§ 19.1) deferred to 33k.

### Checkpoint C8 (after 33a–33b)

- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run e2e` green; `themes.png` re-baselined.
- [x] Chapters 3 and 19 are no longer zero-coverage.

### Task 33c: Lesson «Пешеходные переходы и места остановок» (ПДД 14)

**Description:** 6 items: уступить пешеходам, наземный/подземный/надземный переход, места остановок и где пассажиры пересекают проезжую часть. Theme `intersections`, `order` 16.

**Acceptance:** chapter 14 clauses taught ≥5; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33b. **Scope:** M.
**Files:** `src/content/lessons/l16-pedestrian-crossings.ts`, `src/content/assets/scenes/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch16.md`.

**Status:** done 2026-12-01 — chapter 14 taught 7/7, total coverage 76/198 действующих clauses (38%); 7 new scene assets compared with figs. 134–138; fresh-context reviewer returned 2 blocking + 12 minor findings, all fixed in this batch (`docs/content/reviews/batch16.md`).

### Task 33d: Lesson «Обязанности пешеходов» (ПДД 4)

**Description:** 8 items, one per clause of chapter 4: где идти без тротуара и навстречу транспорту, пешая колонна и группы детей, где переходить дорогу (переход, перекрёсток, вне перехода), сигналы регулировщика и пешеходного светофора, оценка перехода и выход из-за препятствия, островок безопасности, спецсигналы, посадочная площадка. Theme `intersections`, `order` 17.

**Acceptance:** chapter 4 clauses taught 8/8 (100%); assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33c. **Scope:** M.
**Files:** `src/content/lessons/l17-pedestrians.ts`, assets if image forms need them, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch17.md`.

**Status:** done 2026-12-01 — chapter 4 taught 8/8, total coverage 84/198 действующих clauses (42%); 7 new scene assets compared with figs. 29 and 30; fresh-context reviewer returned 5 blocking + 11 minor findings, all fixed in this batch (`docs/content/reviews/batch17.md`).

### Task 33e: Lesson «Ж/д переезды и маршрутные ТС» (ПДД 15 + 18)

**Description:** 8 items: stop before a crossing with a stop line or a closed barrier, what forbids crossing, трамвай priority on перекрёсток (помеха справа does not apply to маршрутные ТС). Theme `intersections`, `order` 18.

**Acceptance:** chapters 15 and 18 clauses taught ≥7; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33d. **Scope:** M.
**Files:** `src/content/lessons/l18-railroad-route.ts`, `src/content/assets/scenes/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch18.md`.

**Status:** done 2026-12-01 — chapter 15 taught 5/5, chapter 18 taught 3/3, total coverage 92/198 действующих clauses (46%); 7 new scene assets compared with figs. 139–144 and 152–157; fresh-context reviewer returned 1 blocking + 7 minor findings, all fixed in this batch (`docs/content/reviews/batch18.md`).

### Checkpoint C9 (after 33c–33e)

- [x] Tests, lint, build, e2e green; `themes.png` re-baselined.
- [x] Chapters 4, 14, 15, 18 are no longer zero-coverage.

### Task 33f: Lesson «Начало движения и маневрирование» (ПДД 8)

**Description:** 8 items: сигнал поворота — when it is given and when it may be silent, перестроение, разворот and where it is forbidden, задний ход only outside населённых пунктов при... , вход в дорогу from АЗС/двор, moving off after stopping. Theme `maneuvers`, `order` 19.

**Acceptance:** chapter 8 clauses taught ≥8; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33e. **Scope:** M.
**Files:** `src/content/lessons/l19-maneuvering.ts`, `src/content/assets/scenes/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch19.md`.

**Status:** done 2026-12-01 — chapter 8 taught 12/12 (was 1/12), total coverage 103/198 действующих clauses (52%); 7 new scene assets compared with figs. 55, 62, 63/67, 65/66, 72, 74, 79 and three reused; fresh-context reviewer returned 3 blocking + 6 minor findings, all fixed in this batch (`docs/content/reviews/batch19.md`).

### Task 33g: Lesson «Расположение ТС на дороге» (ПДД 9)

**Description:** 6 items picked from the 11 gaps: which lanes are used for each maneuver, встречный разъезд при obstacle, трамвай's position, запреты на встречную полосу. Theme `maneuvers`, `order` 20.

**Acceptance:** chapter 9 clauses taught ≥6; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33f. **Scope:** M.
**Files:** `src/content/lessons/l20-lane-position.ts`, `src/content/assets/{scenes,markings}/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch20.md`.

**Status:** done 2026-12-01 — chapter 9 taught 13/13 (was 2/13), total coverage 114/198 действующих clauses (58%); 8 items teach all 11 gaps, 6 new scenes compared with figs. 18/19, 81/82, 83/84, 85, 89 and three reused; fresh-context reviewer returned 4 blocking + 4 minor findings, all fixed in this batch (`docs/content/reviews/batch20.md`).

### Task 33h: Lesson «Обгон и буксировка» (ПДД 11 gaps + 20)

**Description:** 8 items: where обгон forbidden, опережение, встречный разъезд when an obstacle blocks your lane, буксировка — who tows whom, where towing is forbidden, signaling by hand when lights are off. Theme `maneuvers`, `order` 21.

**Acceptance:** chapters 11 and 20 clauses taught ≥8; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33g. **Scope:** M.
**Files:** `src/content/lessons/l21-overtaking-towing.ts`, `src/content/assets/scenes/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch21.md`.

**Status:** done 2026-12-02 — chapter 11 taught 7/7 (was 3/7), chapter 20 taught 5/5 (was 0/5), total coverage 123/198 действующих clauses (62%); 8 items, 8 new scenes compared with figs. 92, 94, 98, 99/100, 159/160, 161 and one reused; fresh-context reviewer returned 1 blocking + 9 minor findings, all fixed in this batch (`docs/content/reviews/batch21.md`).

### Checkpoint C10 (after 33f–33h)

- [x] Tests, lint, build, e2e green; `themes.png` re-baselined.
- [x] Chapters 8, 9, 11, 20 are no longer zero/near-zero coverage.

### Task 33i: Lesson «Перевозка людей и пассажиров» (ПДД 22 gaps + 5)

**Description:** 8 items: перевозка in a легковой car beyond allowed seats, ремни and where they are mandatory, passengers in a автобус/маршрутное ТС, перевозка in the кузов, обязанности пассажиров. Theme `documents`, `order` 22.

**Acceptance:** chapters 22 and 5 clauses taught ≥8; validation green; coverage reaches ≥60% (`npm run coverage:content`).

**Verify:** the batch commands above.

**Dependencies:** 33h. **Scope:** M.
**Files:** `src/content/lessons/l22-carrying-people.ts`, assets if image forms need them, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch22.md`.

**Status:** done 2026-12-03 — chapter 22 taught 10/10 (was 1/10), chapter 5 taught 2/2 (was 0/2), total coverage 134/198 действующих clauses (68%); 8 items, 5 new scenes compared with figs. 163 and 164 plus one reused; fresh-context reviewer returned 3 blocking + 12 minor findings, all fixed in this batch (`docs/content/reviews/batch22.md`).

### Task 33j: Lesson «Перевозка грузов и учебная езда» (ПДД 23 + 21)

**Description:** 8 items: mass/size limits and signs/разметка for oversized loads, крепление and закрытие кузова, учебная езда: на каких ТС and where forbidden, «У» знак. Theme `documents`, `order` 23.

**Acceptance:** chapters 23 and 21 clauses taught ≥8; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33i. **Scope:** M.
**Files:** `src/content/lessons/l23-cargo-and-training.ts`, `src/content/assets/{scenes,signs}/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch23.md`.

**Status:** done 2026-12-03 — chapter 23 taught 5/5 (was 0/5), chapter 21 taught 6/6 (was 0/6), total coverage 145/198 действующих clauses (73%); 8 items, 5 new scenes compared with figs. 162 and 165; fresh-context reviewer returned 3 blocking + 14 minor findings, all fixed in this batch (`docs/content/reviews/batch23.md`).

### Checkpoint C11 (after 33i–33j) — the coverage bar

- [x] Coverage ≥60% recorded in `docs/content/reviews/deferrals.md` with the report output.
- [x] Full suite green: `npm test`, `npm run test:coverage`, `npm run build`, `npm run lint`, `npm run e2e`.
- [x] Owner review before 33k–33n, which only satisfy the "every chapter covered" criterion. Answered 2026-12-03: chapters 24/25/26 go into a new theme «Другие участники движения», the NVDA pass is a V2 follow-up (`docs/content/reviews/deferrals.md`, `docs/release-checklist.md`).

### Task 33k: Lessons «Велосипедисты, мопеды и СИМ» (ПДД 24)

**Description:** Two lessons of 8 items each (`order` 24 and 25) covering the 13 clauses: where each may ride, тротуар/проезжая часть rules, перестроение и встречный разъезд for them, groups and колонна, distance between СИМ, запреты. Theme: `speed`, or a new theme «Другие участники движения» — owner decision, see `tasks/plan.md`.

**Acceptance:** chapter 24 clauses taught ≥12; both lessons registered and validated; assets compared for image forms.

**Verify:** the batch commands above, once per lesson (batch24, batch25).

**Dependencies:** 33j + the theme decision. **Scope:** M ×2.
**Files:** `src/content/lessons/l24-bicycles.ts`, `src/content/lessons/l25-mopeds-sim.ts`, `src/content/themes.ts` (only if a new theme), `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch24.md`, `docs/content/reviews/batch25.md`.

**Status:** done 2026-12-04 — chapter 24 taught 13/13 (was 0/13), total coverage 158/198 действующих clauses (80%); two lessons of 8 items in the new theme `others` (orders 24 and 25), 11 new scenes plus `sim-edge` added after the review, compared with the clause text since chapter 24 prints no figures; fresh-context reviewer returned 4 blocking + 14 minor findings, all fixed in this batch (`docs/content/reviews/batch24.md`, `docs/content/reviews/batch25.md`).

### Task 33l: Lesson «Гужевые повозки» (ПДД 25)

**Description:** 6 items: where a повозка may ride, встречный разъезд, провоз имущества on a vehicle, запреты. Theme: the same one chosen for 33k. `order` 26.

**Acceptance:** chapter 25 clauses taught ≥5; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33k. **Scope:** M.
**Files:** `src/content/lessons/l26-horse-vehicles.ts`, assets, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch26.md`.

**Status:** done 2026-12-05 — chapter 25 taught 6/6 (was 0/6), total coverage 164/198 действующих clauses (83%); 7 items in theme `others`, order 26, 6 new scenes compared with the clause text since chapter 25 prints no figures; fresh-context reviewer returned 0 blocking + 3 minor findings, all fixed in this batch (`docs/content/reviews/batch26.md`).

### Task 33m: Lesson «Движение по автомагистралям» (ПДД 16)

**Description:** 6 items: what is allowed on a автомагистраль, разворот/задний ход/остановка вне остановочных площадок, съезд and вход only where designated, учебная езда forbidden, трамвай/гужевые prohibition. Theme `speed`, `order` 27.

**Acceptance:** all 3 clauses of chapter 16 taught; assets compared; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33l. **Scope:** M.
**Files:** `src/content/lessons/l27-highways.ts`, `src/content/assets/{scenes,signs}/…`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch27.md`.

**Status:** done 2026-12-05 — chapter 16 taught 3/3 (was 0/3), total coverage 167/198 действующих clauses (84%); 6 items in theme `speed`, order 27, 5 scenes plus the sign plate compared with рис. 146–150; fresh-context reviewer returned 0 blocking + 5 minor findings, all fixed or recorded in this batch (`docs/content/reviews/batch27.md`).

### Task 33n: Lesson «Нормы времени управления» (ПДД 26)

**Description:** 6 items: тафограф on which ТС, режим труда и отдыха, записи and their storage, запреты для водителей грузовиков и автобусов. Theme `documents`, `order` 28.

**Acceptance:** chapter 26 clauses taught ≥4; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33m. **Scope:** M.
**Files:** `src/content/lessons/l28-driving-hours.ts`, assets, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/batch28.md`.

**Status:** done 2026-12-05 — chapter 26 taught 4/4 (was 0/4), total coverage 171/198 действующих clauses (86%); 6 items in theme `documents`, order 28, 2 new scenes compared with the clause text since chapter 26 prints no figures; fresh-context reviewer returned 0 blocking + 1 minor finding, fixed in this batch, 1 nit recorded (`docs/content/reviews/batch28.md`).

### Checkpoint C12 (after 33k–33n)

- [x] Every chapter has lessons or a written deferral in `docs/content/reviews/deferrals.md`.
- [x] Coverage after 33n recorded there (171 of the 198 действующих clauses, 86%); licenses recorded; `git ls-files literature` empty.
- [x] `npm test`, `npm run lint`, `npm run build`, `npm run e2e`, `npm run visual` green; `themes.png` re-baselined.

### Tasks 33o–33t: cover the clauses left after 33n (goal 100%)

Owner decision 2026-11-30: coverage goes to 100% of действующих clauses, not the 60% bar. Repealed clauses of chapter 19 stay excluded. Same batch rules as 33a–33n: one lesson per batch, reviewer agent per batch, one commit.

### Task 33o: Lesson «Термины и определения» (ПДД 1)

**Description:** 6 items: кто такие участники движения и обязан знать Правила (1.3), правостороннее движение и встречная полоса (1.4), безопасные действия и отсутствие помех (1.5), ответственность за нарушение (1.6), что такое перекрёсток/остановка/стоянка among the definitions of 1.2, что устанавливает 1.1. New theme `rules` («Правила и термины»), `order` 29, file `l29-terms.ts`.

**Acceptance:** chapter 1 clauses taught ≥5; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33n. **Scope:** M.
**Files:** `src/content/themes.ts`, `src/content/lessons/l29-terms.ts`, `src/strings.ts` if theme copy appears there, assets, `src/content/lessons/index.ts`, `src/content/version.ts`, `docs/content/reviews/batch29.md`.

**Status:** done 2026-12-05 — chapter 1 taught 6/6 (was 1/6), total coverage 176/198 действующих clauses (89%); 6 items in the new theme `rules` (order 12), lesson order 29, no new assets (six reused licensed scenes, alts re-verified against the SVGs); fresh-context reviewer returned 0 blocking + 1 minor finding, fixed in this batch, 1 nit recorded (`docs/content/reviews/batch29.md`).

### Task 33p: Lesson «Обязанности водителей: что осталось» (ПДД 2 gaps)

**Description:** 6 items for the clauses of chapter 2 not taught yet (check `npm run coverage:content` chapter 2 list before authoring). Theme `documents`, `order` 30.

**Acceptance:** chapter 2 taught 18/18; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33o. **Scope:** M.

**Status:** done 2026-12-05 — chapter 2 taught 18/18 (was 12/18), total coverage 182/198 действующих clauses (92%); 8 items in theme `documents`, order 30, no new assets (six reused licensed scenes); fresh-context reviewer returned 1 major + 1 minor + 2 nits: the 2.3 condensation rewritten, the dangling trailer phrase fixed, patrol prompts state the permanent-patrol condition, and the pre-existing wrong 2.3.2/2.3.3 coverage entries repointed at the new `doc.med-exam`/`doc.provide-vehicle` items (`docs/content/reviews/batch30.md`).

### Task 33q: Lesson «Светофор и регулировщик: что осталось» (ПДД 6 + 7 gaps)

**Description:** items for the untaught clauses of chapter 6 (6 clauses) plus the remaining clause of chapter 7. Theme `lights`, `order` 31.

**Acceptance:** chapters 6 and 7 taught 16/16 and 3/3; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33p. **Scope:** M.

**Status:** done 2026-12-05 — chapters 6 and 7 taught 16/16 and 3/3 (were 10/16 and 2/3), total coverage 189/198 действующих clauses (95%); 7 items in theme `lights`, order 31, no new assets (seven reused licensed scenes); fresh-context reviewer returned 1 major + 2 minor + 3 nits: the tow-scenario prompt rewritten as a hypothetical, the broken distractor and the two scene-assertion prompts fixed, «Х-образные» unified to Cyrillic, and the regulator raised-hand gesture recorded as incidental to the 6.12 question (`docs/content/reviews/batch31.md`).

### Task 33r: Lesson «Остановка и стоянка: что осталось» (ПДД 12 gaps)

**Description:** items for the untaught clauses of chapter 12 (2 clauses). Theme `maneuvers`, `order` 32.

**Acceptance:** chapter 12 taught 8/8; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33q. **Scope:** S.

**Status:** done 2026-12-05 — chapter 12 taught 8/8 (was 6/8), total coverage 191/198 действующих clauses (96%); 4 items in theme `maneuvers`, order 32, no new assets (three reused licensed scenes); fresh-context reviewer returned 1 major (three verbatim-copied explanations) + 2 nits: the explanations were restructured in place, the nits recorded (`docs/content/reviews/batch32.md`).

### Task 33s: Lesson «Проезд перекрёстков: что осталось» (ПДД 13 gaps)

**Description:** items for the untaught clauses of chapter 13 (5 clauses). Theme `intersections`, `order` 33.

**Acceptance:** chapter 13 taught 14/14; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33r. **Scope:** M.

**Status:** done 2026-12-05 — chapter 13 taught 14/14 (was 9/14), total coverage 196/198 действующих clauses (99%); 5 items in theme `intersections`, order 33, no new assets (five reused licensed scenes); fresh-context reviewer returned 2 blockers + 4 minors + 2 nits: the five near-verbatim explanations were rewritten from understanding, the green-arrow scenario (which showed a green arrow under a green main — the state where 13.5 imposes no duty) was rebuilt as a contrast question, the four scene-assertion prompts were tied to what the drawings show, and the 13.5 text prompt now carries its yellow/red condition (`docs/content/reviews/batch33.md`).

### Task 33t: Lesson «Жилая зона: что осталось» (ПДД 17 gaps)

**Description:** items for the untaught clauses of chapter 17 (2 clauses). Theme `speed`, `order` 34.

**Acceptance:** chapter 17 taught 4/4; validation green.

**Verify:** the batch commands above.

**Dependencies:** 33s. **Scope:** S.

**Status:** done 2026-12-05 — chapter 17 taught 4/4 (was 2/4), total coverage 198/198 действующих clauses (100%), Checkpoint C13 met; 4 items in theme `speed`, order 34, no new assets (four reused licensed scenes); fresh-context reviewer returned 2 minors + 1 nit: the near-verbatim option reworded and the mass condition moved into the heavy-vehicle prompt; the scene nit judged acceptable per precedent (`docs/content/reviews/batch34.md`).

### Checkpoint C13 (after 33o–33t) — coverage 100%

- [x] `npm run coverage:content`: every chapter at 100% of its действующих clauses, total 198/198.
- [x] `docs/content/reviews/deferrals.md` records the repealed-clause exclusion and the appendix V2 backlog.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run e2e`, `npm run visual` green; baselines re-baselined.

### Task 34: «Сообщить об ошибке» → prefilled GitHub issue

**Description:** A link on each question in the session that opens a new GitHub issue prefilled with the lesson data, so a learner can report a wrong fact without leaving the app. The smallest version is one `<a>` whose `href` is built by `encodeURIComponent`: `https://github.com/Avalan4er/learn-to-drive/issues/new?labels=content-bug&title=…&body=…` — no backend, no stored state, nothing sent anywhere else (the PWA stays offline-capable; the link simply isn't usable without network).

Body carries: lesson id + title, item id + concept, the prompt, all option texts, the stored `answerId`, `imageAlt` when the form has an image, and `contentVersion`.

**Acceptance:**
- [x] Link present on the question screen, real `<a>` with visible focus and a Russian label in `src/strings.ts`; axe audit stays violation-free.
- [x] Prefilled title/body contain the ids and texts above (asserted on the rendered `href` in `tests/ui/Session.test.tsx`).
- [ ] `content-bug` label created in the repo (GitHub ignores unknown labels).

**Verify:** unit test on the href; `npm run e2e` (accessibility scenario); manual click-through to a draft issue.

**Dependencies:** 16, 30.

**Files:** `src/ui/screens/Session.tsx`, `src/strings.ts`, `tests/ui/Session.test.tsx`, `src/ui/report-issue.ts`, `src/index.css`.

**Scope:** S.

**Status:** done 2026-12-05 (code) — `buildReportUrl` in `src/ui/report-issue.ts` builds the prefilled `issues/new` link (labels=content-bug; body carries lesson id+title, item id+concept, prompt, all option texts, answerId, imageAlt and contentVersion); a quiet `<a>` sits under every question prompt with a Russian label and a 24px focus ring; href asserted in `tests/ui/Session.test.tsx`; lint/tsc/97 unit tests and the e2e axe audit green, session visual baselines re-captured. **Remaining manual step:** create the `content-bug` label in GitHub (Settings → Labels → New label) — `gh` is not installed here and the link degrades gracefully without it (GitHub drops unknown labels).

## Final Definition of Done

- [x] All spec success criteria met (`docs/release-checklist.md`).
- [x] `literature/` untracked; no copied text/images.
- [x] Deployed PWA works offline.
- [x] Review reports and licenses recorded.
- [x] Human release approval. — approved 2026-12-05; 25 commits (knowledge-gap batches 33a–33t + Task 34) pushed to `origin/main` at `84ae822`, deploy workflow triggered. Post-release to-do: create the `content-bug` label in GitHub.
