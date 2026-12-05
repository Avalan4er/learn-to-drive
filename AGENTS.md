# AGENTS.md

Offline PWA teaching Russian driving rules (ПДД). Russian UI and content. `localStorage` is the only database (`ltd.v1.progress`) — no backend, no accounts, no sync. Deploy: GitHub Actions → Pages under `/learn-to-drive/`.

## Commands

- `npm run lint` (Biome check; `npm run format` writes fixes), `npx tsc --noEmit`, `npm test`, `npm run test:coverage`. Biome excludes all `*.md`, build output dirs (`dist`, `coverage`, `playwright-report`, `test-results`, `.features-gen`), and tooling folders (`.opencode`, `.venv-tools`, `literature`, `.scratch`).
- `npm run test:coverage` fails below 90% branch coverage for `src/domain` and `src/storage` (thresholds in `vitest.config.ts`).
- `npm run coverage:content` counts ПДД clause/sign/marking coverage in `src/content/lessons` against the gitignored `literature/extract/pdd-fingers.txt`; full report lands in `.scratch/coverage-report.txt`.
- `npm run e2e` = build → `bddgen` → Playwright against `npm run preview` (`localhost:4173/learn-to-drive/`). Single scenario: `npx bddgen && npx playwright test <file> -g "<scenario>"`. Playwright owns port 4173 — kill any preview server started manually first.
- `npm run visual` / `npm run visual:update` — screenshot regression, **local only, never CI**. Baselines are gitignored and OS-suffixed (`*-win32.png`); re-baseline after any intentional UI change or they fail.
- CI runs lint → coverage → build → e2e (chromium installed in the workflow). Visual is not part of CI.

## Structure

- `src/domain` is pure: every import must stay inside that folder (enforced by `tests/domain/architecture.test.ts`). Time and RNG are function parameters, never read from globals — this is what makes the clock-based tests possible.
- Dependency direction `ui → app → domain`; `app` may also import `storage` and `content`; `ui` holds no business rules.
- All Russian UI text lives in `src/strings.ts`; lesson data and SVG assets in `src/content`. Tests mirror `src/` under `tests/` — never inside `src/`.
- Design tokens follow the Console theme (`docs/design/screens.md`): amber = the person (streak, primary control, current nav), cool blue = the instrument (readings, counts, progress fill). Fonts are self-hosted in `public/fonts/` (IBM Plex Sans + JetBrains Mono, latin + Cyrillic) — never load fonts from a CDN, the offline PWA would lose them.
- `tsconfig.json` excludes `tests/e2e` and `tests/visual`: Playwright files are run, not type-checked.
- `index.html` must stay at the repo root — Vite requires `<root>/index.html` as the build entry.
- `tasks/` holds the completed MVP plan (`tasks/plan.md`) and the content-extraction task doc — history, not current instructions.

## Content batches

- Register lessons and items in `src/content/lessons/index.ts`, set `themeId` and `order`, bump `contentVersion` (`src/content/version.ts`), and list every new asset id in `src/content/assets/LICENSE.md`.
- `tests/content/validate.test.ts` enforces: ≥2 forms of different kinds per item, 3–4 options with unique texts and exactly one `answerId`, image forms need `image` + `imageAlt` (alt describes the drawing, never the answer), every referenced asset file exists and is licensed. `assetPath` supports kinds `sign`, `scene`, `marking` only.
- Never name a book, author, or page in a tracked file. Reference extracts stay in gitignored `literature/`; shipped text is original paraphrase. Workflow and checklist: `docs/content/pipeline.md`, `docs/content/review-checklist.md`.
- Reading the reference PDFs uses the gitignored local venv `.venv-tools/` (Python 3.13, pypdf + pypdfium2 + pdfplumber): run `.venv-tools\Scripts\python.exe`, never the system `python`, and never add Python deps to `package.json`.
- Asset-vs-original renders and any other throwaway output go in `.scratch/` (gitignored) — never inside the repo tree, never in the system temp folder. The comparison itself is a mandatory pipeline step, and its result is recorded in the review report.

## Gotchas

- `npm run e2e` also audits every screen with axe-core (`tests/e2e/features/accessibility.feature`); the audit must stay violation-free, so new UI needs landmarks, visible focus and real labels.
- `playwright-bdd` step texts must be unique across all files in `tests/e2e/steps/`; a duplicate breaks generation.
- `tests/visual/screens.spec.ts` stubs `Math.random` with a fixed seed so option order is reproducible — do not remove it.
- Adding a lesson changes Today's state and the Themes counts: the e2e assertions («Новый урок: …», number of empty themes) and the visual baselines must be updated in the same change.
- Day-rollover scenarios use `context.clock.install()` + `fastForward`, never sleeps.
- Corrupt stored progress is moved to `ltd.v1.progress.corrupt.<ts>` and never silently wiped; keep that behaviour.
- Subagents: spawn one at a time and wait for its result before acting on it; never run agents in parallel with each other or with edits to the files it is reviewing.
- Non-ASCII commit messages go through `git commit -F .scratch/commit-msg.txt`, never inline `-m` — PowerShell mangles quoted Cyrillic text.
- Commit messages stay short: subject plus a few lines (what changed, coverage numbers, reviewer outcome). Never restate the paraphrased rule text — that lives in the lesson and `docs/content/reviews/batch<N>.md`.
