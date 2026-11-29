# Task List: LearnToDrive MVP

Source plan: `tasks/plan.md`
Source spec: `docs/SPEC.md`
Status: approved 2026-11-28 — execution started (Phase 0 done, CI/Pages verification pending owner)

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

### Task 33: Lessons for the uncovered ПДД chapters

**Description:** Extract and ship the source material our 78 items do not teach yet. Counted by `npm run coverage:content` (report in `.scratch/coverage-report.txt`; needs the gitignored `literature/extract/`).

Chapters 1–26: 55 of 201 clauses taught (27%).

- Zero coverage (63 clauses): 3 спецсигналы (6), 4 пешеходы (8), 5 пассажиры (2), 15 ж/д переезды (5), 16 автомагистрали (3), 18 приоритет маршрутных ТС (3), 19 внешние световые приборы (11), 20 буксировка (5), 21 учебная езда (6), 23 перевозка грузов (5), 24 велосипедисты/мопеды/СИМ (13), 25 гужевые повозки (6), 26 нормы времени (4).
- Near zero: 8 начало движения и маневрирование (1/12 — сигналы поворота, перестроение, разворот, задний ход), 9 расположение на дороге (2/13), 14 пешеходные переходы (1/7 — «уступить пешеходам»), 22 перевозка людей (1/10), 1 общие положения (1/7), 11 обгон (3/7).
- Appendices: signs 20/239 drawn or named (12 assets) — nothing from 6.x информационные and 7.x сервисные; plates 8.x 8/71; markings 9 of 33 families, vertical 2.x 0/7.

Group the new lessons into existing themes (lights ← 3.x/19.x; intersections ← 14.x/15.x/18.x; maneuvers ← 8.x/9.x/11.x/20.x; documents ← 5.x/22.x/23.x/21.x; speed ← 16.x/24.x) and add a new theme only where a group does not fit.

**Acceptance:**
- [ ] Every zero-coverage chapter group has at least one lesson, or is explicitly deferred with a reason in `docs/content/reviews/`.
- [ ] Overall clause coverage ≥60% (`npm run coverage:content`).
- [ ] New lessons registered (`themeId`, `order`), `contentVersion` bumped, assets licensed, batch review report written.
- [ ] Content validation green; adding a lesson updates Today/Themes e2e assertions and visual baselines in the same change.

**Verify:** `npm run coverage:content`, `npm test`, `npm run e2e`, `npm run visual`.

**Dependencies:** 26, 29.

**Files:** `src/content/lessons/...`, `src/content/assets/...`, `src/content/lessons/index.ts`, `src/content/version.ts`, `src/content/assets/LICENSE.md`, `docs/content/reviews/...`.

**Scope:** L (one batch per chapter group, in the order above).

### Task 34: «Сообщить об ошибке» → prefilled GitHub issue

**Description:** A link on each question in the session that opens a new GitHub issue prefilled with the lesson data, so a learner can report a wrong fact without leaving the app. The smallest version is one `<a>` whose `href` is built by `encodeURIComponent`: `https://github.com/Avalan4er/learn-to-drive/issues/new?labels=content-bug&title=…&body=…` — no backend, no stored state, nothing sent anywhere else (the PWA stays offline-capable; the link simply isn't usable without network).

Body carries: lesson id + title, item id + concept, the prompt, all option texts, the stored `answerId`, `imageAlt` when the form has an image, and `contentVersion`.

**Acceptance:**
- [ ] Link present on the question screen, real `<a>` with visible focus and a Russian label in `src/strings.ts`; axe audit stays violation-free.
- [ ] Prefilled title/body contain the ids and texts above (asserted on the rendered `href` in `tests/ui/Session.test.tsx`).
- [ ] `content-bug` label created in the repo (GitHub ignores unknown labels).

**Verify:** unit test on the href; `npm run e2e` (accessibility scenario); manual click-through to a draft issue.

**Dependencies:** 16, 30.

**Files:** `src/ui/screens/Session.tsx`, `src/strings.ts`, `tests/ui/Session.test.tsx`.

**Scope:** S.

## Final Definition of Done

- [x] All spec success criteria met (`docs/release-checklist.md`).
- [x] `literature/` untracked; no copied text/images.
- [x] Deployed PWA works offline.
- [x] Review reports and licenses recorded.
- [ ] Human release approval.
