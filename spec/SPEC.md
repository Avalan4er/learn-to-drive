# Spec: LearnToDrive — V1 (MVP)

Status: approved 2026-11-28
Date: 2026-11-28
Intent: `docs/intent/learntodrive.md`

## Objective

A personal, offline-first PWA that teaches Russian driving rules from zero for real understanding.

- **User:** the owner — never driven, no exam deadline, learning for later.
- **Problem:** reference material explains but doesn't test; ticket apps drill for the exam and forget. Neither produces durable, transferable knowledge.
- **Approach:** short daily lessons (3–5 min) built from the local reference material; active recall with item-level spaced repetition; mastery proven by answering the same fact in different forms on different days.
- **MVP done:** the daily loop works end-to-end with a small seed curriculum produced by a documented extraction pipeline, installs as a PWA, works offline, and is usable every day. The pipeline — not a large hand-authored course — is the scalable deliverable.

The research and design phases in `IDEA.md` remain plan tasks; this spec is the product contract they feed.

## Assumptions (correct before approval)

1. Personal single-user app; not a public product.
2. TypeScript + React + Vite; no routing, state, or UI libraries.
3. Russian-only UI and content; no i18n framework.
4. Curriculum ships in the bundle; only progress lives in localStorage.
5. Images are local SVG (signs from an open licensed set or drawn; top-down scenes drawn), never extracted from the PDFs.
6. E2E uses Gherkin via `playwright-bdd`.
7. No reminders or notifications in V1.
8. MVP seed: 3 lessons × 6 items = 18 items across at least 2 themes; the extraction pipeline scales beyond it.
9. Repository: `https://github.com/Avalan4er/learn-to-drive`; Pages will be enabled by the owner.
10. The local reference folder `literature/` is gitignored and never shipped; all shipped text is original paraphrase and all images are original or openly licensed. No scans, 3D art, or traced illustrations are copied.

## Tech Stack

- TypeScript 5+ (strict), React 19+, Vite 7+ — latest stable at install
- `vite-plugin-pwa` (Workbox) for manifest + service worker
- Vitest + React Testing Library for unit/component tests
- Playwright + `playwright-bdd` for Gherkin e2e
- Biome for lint + format
- No backend, no routing library, no state library, no UI kit
- Content: typed TS modules + local SVG assets, bundled at build
- Hosting: GitHub Pages via GitHub Actions — `https://avalan4er.github.io/learn-to-drive/`

Why this stack: the smallest one that meets PWA, offline, unit tests, and e2e. Routing is a ~20-line hash router; state is React context + reducer; the domain is framework-free.

## Commands

```bash
npm ci                  # install locked deps
npm run dev             # Vite dev server
npm run build           # tsc -b && vite build
npm run preview         # preview the production build
npm test                # Vitest: unit + content validation
npm run test:watch      # Vitest watch
npm run test:coverage   # coverage for domain + storage
npm run e2e             # Gherkin e2e (playwright-bdd)
npm run visual          # screenshot regression per screen (local, baselines gitignored)
npm run visual:update   # rewrite local baselines after an intentional UI change
npm run lint            # Biome check
npm run format          # Biome format --write
```

Deploy: push to `main` → `.github/workflows/deploy.yml` builds and publishes to Pages.

## Project Structure

```
literature/                 local reference material and working notes - gitignored, never shipped
docs/intent/                confirmed intent
docs/adr/                   architecture decisions (only when a decision changes)
docs/content/reviews/       extraction review reports (original wording only)
spec/                       this spec + future delta specs
src/
  domain/                   pure logic: srs.ts, session.ts, mastery.ts, types.ts, rng.ts
  content/
    themes.ts               theme list + order
    lessons/                lesson + item data, grouped by theme
    assets/signs/           SVG sign library
    assets/scenes/          SVG scene diagrams
    assets/LICENSE.md       third-party asset sources and licenses
  storage/                  progress repository, migrations, export/import
  ui/
    screens/                Today, Session, Summary, Themes, Settings
    components/             shared widgets, added when screens need them
    assets.ts               asset id -> built URL
  index.css                 design tokens + global styles
  app/                      root, hash router, state, session orchestration
  strings.ts                all Russian UI strings
  main.tsx
tests/                      unit + component tests, mirroring src/ (`tests/domain/srs.test.ts`)
e2e/features/               Gherkin features
e2e/steps/                  step definitions
visual/                     Playwright screenshot regression (baselines gitignored)
public/                     favicon, PWA icons
.github/workflows/deploy.yml
```

Project-local agent skills (unslop, control-ui, pdf, content-extraction) live in `.opencode/skills/` and are tooling, not shipped code. `content-extraction` documents the pipeline.

## Architecture

Dependency rule: `ui → app → domain`; `app` may import `storage` and `content`; `domain` imports nothing outside `domain`.

- `domain` — pure functions. Time and RNG are parameters. No React, storage, or content imports.
- `content` — data + assets + validation. No logic.
- `storage` — localStorage adapter, schema migrations, import/export.
- `app` — composition: loads progress, builds sessions, dispatches answers, persists.
- `ui` — screens and dumb components; no business rules.

`tests/domain/architecture.test.ts` asserts the import rule.

Implementation is sliced by module (domain → storage → content → UI → PWA); each slice gets its own plan and tasks, and any post-V1 change gets a delta spec under `spec/`.

## Data Model

### Content

```ts
type ThemeId = string;
type LessonId = string;
type ItemId = string;

type Theme = { id: ThemeId; title: string; order: number; description: string };

type Lesson = {
  id: LessonId;
  themeId: ThemeId;
  title: string;
  order: number;
  itemIds: ItemId[];
};


type Item = {
  id: ItemId;
  lessonId: LessonId;
  concept: string;       // "Знак 3.1 «Въезд запрещён»"
  explanation: string;   // one line, shown after every answer
  forms: Form[];         // >= 2
};

type ImageRef =
  | { kind: "sign"; id: string }
  | { kind: "scene"; id: string }
  | { kind: "marking"; id: string };

type Option = { id: string; text?: string; image?: ImageRef; alt?: string };

type Form = {
  id: string;
  kind: "image-to-text" | "text-to-image" | "scenario" | "text";
  prompt: string;
  image?: ImageRef;      // prompt image for image-to-text / scenario
  imageAlt?: string;     // required with image: shape description, not the answer
  options: Option[];     // 3–4
  answerId: string;
};
```

Invariants, enforced by `src/content/validate.test.ts`:

- IDs unique and stable; never reused after release.
- Every item has ≥2 forms, with different kinds where possible.
- Every form has 3–4 options, exactly one `answerId`, no duplicate option text; every option has text or an image.
- Every item has a non-empty, original explanation (not copied from reference material).
- Every referenced SVG exists; every image has alt text and a recorded license/source.
- No shipped string or image is a verbatim copy of reference material.
- Every lesson has 4–8 items; every item is reachable in curriculum order; a theme may be empty until its content batch lands.

### Progress

```ts
type ItemProgress = {
  itemId: ItemId;
  step: number;                       // 0..6
  dueAt: number;                      // epoch ms
  lapses: number;
  passes: Record<string, number>;     // formId -> latest correct timestamp
};

type Progress = {
  schemaVersion: 1;
  contentVersion: string;
  items: Record<ItemId, ItemProgress>;
  streak: { current: number; lastStudyDate: string }; // YYYY-MM-DD, local
  xp: number;
  sessionsCompleted: number;
};
```

## Learning Rules

### Scheduling (item-level, Anki-style)

```ts
const INTERVALS_MS = [10m, 1d, 3d, 7d, 21d, 60d, 120d];

correct: step = min(step + 1, 6); dueAt = now + INTERVALS_MS[step];
wrong:   step = 0;                dueAt = now + INTERVALS_MS[0]; lapses++;
```

- A new item starts at step 0; its first correct answer moves it to 1 day.
- A correct answer records the form's latest pass timestamp.
- Options are shuffled on every display.

### Learned / mastery

- An item is **learned** when it has correct answers in ≥2 different forms on ≥2 different local days.
- Theme mastery = learned items / total items.
- A lucky tap cannot learn an item: it needs a second form on another day.

### Session composition

- Reviews: items with `dueAt <= now`, oldest first, capped at 15.
- New: the next lesson in curriculum order; only its items without progress; capped at 6.
- A new lesson is added only when reviews < 15.
- Order: reviews block, then the new lesson block.
- Wrong answer: reinsert the item 4 positions later (or at the end) for one retry. An item is reinserted at most once per session.
- Empty state when nothing is due and no new items remain.

### Gamification

- Streak: consecutive local days with ≥1 answered item.
- XP: +1 per correct answer, +5 per completed session.
- No hearts, lives, leagues, or streak freezes in V1.

## Screens

1. **Today** — streak, XP, due count, next lesson title, primary CTA. Empty state: "На сегодня всё" + next review time.
2. **Session** — one item at a time; prompt + image/options; instant feedback with the one-line explanation; progress bar; exit with confirm.
3. **Summary** — correct/wrong, XP earned, streak, items learned, next due; "Готово".
4. **Themes** — curriculum order, learned/total per theme, progress bars. Read-only in V1.
5. **Settings** — export JSON, import JSON, reset (double confirm), about.

First run: no separate onboarding; Today shows the empty state and "Начать первый урок".

Accessibility baseline: keyboard operable, visible focus, AA contrast, `role="status"` for feedback, alt text for every image. Prompt images use neutral alt that does not leak the answer.

## Content

### Themes and order

1. Дорожные знаки
2. Дорожная разметка
3. Светофоры и регулировщик
4. Перекрёстки и приоритет
5. Скорость и дистанция
6. Обгон, остановка, стоянка
7. Парковка
8. Документы и обязанности
9. Остановка инспектором
10. ДТП и неисправности

MVP seed: 3 lessons × 6 items = 18 items across at least 2 themes. Each item: ≥2 forms and an original one-line explanation. The pipeline can add lessons without app changes.

### Forms

- `image-to-text` — show a sign/scene, choose the meaning or action.
- `text-to-image` — show a prompt, choose the sign/scene.
- `scenario` — show a top-down scene, choose who goes / what to do.
- `text` — text-only facts (speed, distance, procedures).

### Images

- Signs: reuse an up-to-date open set with a compatible license if one exists (record the source); otherwise draw from ГОСТ. Local SVG named by GOST number (`3.1.svg`), alt = sign name.
- Markings: local SVG diagrams.
- Scenes: top-down SVG from a shared template (road, lanes, vehicles, signs, lights).
- No scans, 3D renders, photos, or traced illustrations from reference material.

Why: correctness, consistency, licensing, and offline size. Authoring effort is the main content risk; start with only the assets the seed lessons need.

### Licensing

- The local reference material is read only. `literature/` is gitignored and never shipped.
- Facts are extracted; wording is rewritten. No sentence from reference material is reproduced.
- No image is copied or traced from reference material. Signs come from an open licensed set or are drawn; scenes are drawn.
- Record the source and license for every third-party asset in `src/content/assets/LICENSE.md`.
- Sourcing (which reference and page a fact came from) stays in the gitignored working map; it is never shipped or shown in the UI.

### Extraction workflow

1. Extract candidate facts per theme from the local reference material, keeping page references in the gitignored working map (extraction agent + `pdf` and `content-extraction` skills).
2. Deduplicate and balance across themes.
3. Author items with ≥2 forms, original explanations, and sources.
4. Author or collect SVG assets with alt text and license notes.
5. Run `npm test` (schema validation).
6. Run a separate review agent with the local PDFs; it checks facts, sources, originality, distractors, and image match. Output: `docs/content/reviews/<batch>.md`.
7. Owner fixes or rejects; commit. IDs never change.

Pipeline acceptance: running the documented workflow on a new chapter produces schema-valid lesson drafts plus a review report, with no app code changes.

Review checklist:

- Rule matches the cited reference page, checked locally outside the repo.
- No verbatim reference text; explanations are original.
- Exactly one correct answer; plausible distractors; no trick wording.
- Image matches the rule and is not copied or traced from reference material.
- Reference page verified locally; asset license recorded.

## Storage

- Key: `ltd.v1.progress` (one JSON blob).
- Write after every answer and at session end.
- Corrupt data: keep the raw string under `ltd.v1.progress.corrupt.<timestamp>`, start fresh, show a notice. Never silently wipe.
- Export: `{ app: "learntodrive", schemaVersion, exportedAt, contentVersion, progress }`.
- Import: validate shape and item IDs first; replace only after validation; invalid → error and no change.
- Content changes: unknown item IDs are ignored; new items start fresh; IDs are never reused.

## PWA and Deploy

- `vite-plugin-pwa`, `registerType: "autoUpdate"`; updates apply on next launch, never mid-session.
- Manifest: Russian, standalone, theme color, 192/512 + maskable icons.
- Precache the app shell, content, and SVGs; fully offline after first load.
- GitHub Actions builds with `base` from the repo path and deploys via `actions/deploy-pages`.

## Testing Strategy

- **Unit (Vitest):** SRS transitions, session composition, mastery, streak/date boundaries, storage migrations, import validation.
- **Content validation (Vitest):** every invariant in Data Model; runs in `npm test`.
- **Architecture test:** domain imports only from domain.
- **Component (RTL):** player feedback, Today states, import error handling.
- **E2E (Gherkin via `playwright-bdd`, mobile viewport):** features in `e2e/features/`, steps in `e2e/steps/`.
- **Visual regression (Playwright screenshots, mobile viewport):** `visual/screens.spec.ts` captures every screen state; baselines stay local and gitignored (`npm run visual`, `npm run visual:update`).
  1. first run → complete a lesson → summary → reload → progress persists;
  2. wrong answer → item reappears later in the session;
  3. advance the clock a day → reviews are due;
  4. export → reset → import → state restored;
  5. offline reload after the service worker is active (if stable in CI).
- Coverage: ≥90% branches for `src/domain` and `src/storage`; no global gate.

## Code Style

```ts
// src/domain/srs.ts
export const INTERVALS_MS = [
  10 * MINUTE, DAY, 3 * DAY, 7 * DAY, 21 * DAY, 60 * DAY, 120 * DAY,
] as const;

export function grade(
  state: ItemProgress,
  result: "correct" | "wrong",
  now: number,
): ItemProgress {
  if (result === "wrong") {
    return { ...state, step: 0, dueAt: now + INTERVALS_MS[0], lapses: state.lapses + 1 };
  }
  const step = Math.min(state.step + 1, INTERVALS_MS.length - 1);
  return { ...state, step, dueAt: now + INTERVALS_MS[step] };
}
```

- Strict TS, no `any`, no `@ts-ignore`.
- Named exports; no classes; unions and const objects instead of enums.
- Domain functions are pure; `now` and RNG are injected.
- Russian text only in `strings.ts` and `src/content`.
- Tests live in `tests/`, mirroring `src/` (`tests/domain/srs.test.ts`); no tests inside `src/`.

## Boundaries

**Always**

- Run `npm test` and `npm run lint` before every commit.
- Keep content IDs stable; never reuse.
- Keep UI strings in `strings.ts` and content in `src/content`.
- Keep domain pure; inject time and RNG.
- Give every image alt text and a recorded license.
- Persist progress after every answer.
- Validate imported JSON before replacing state.

**Ask first**

- Adding any dependency.
- Changing SRS intervals, session caps, mastery rules, or session composition.
- Changing the content schema, theme order, or content bar.
- Changing storage keys or schema.

**Never**

- Backend calls, accounts, analytics, or any network use for user data.
- Secrets in the repo.
- Committing `literature/` or shipping verbatim reference text, scans, 3D renders, photos, or traced illustrations.
- `any`, `@ts-ignore`, or disabled tests.
- Silent data reset on parse errors.
- Item ID reuse or renumbering.

## Success Criteria

1. `npm run build` produces a static site deployed to `https://avalan4er.github.io/learn-to-drive/`, installs as a PWA, and loads offline after the first visit.
2. First run: a 6-item lesson completes in ≤5 minutes; progress survives reload.
3. A wrong answer returns later in the same session (once); a correct retry schedules it for the next day.
4. Correct answers advance 1d → 3d → 7d → 21d → 60d → 120d; a wrong answer resets to 10 minutes.
5. An item shows as learned only after ≥2 forms passed on ≥2 different local days; theme mastery = learned/total.
6. Daily session = up to 15 due reviews + the next 6-item lesson; empty state when nothing is due.
7. Export → reset → import restores progress exactly; invalid import changes nothing.
8. MVP seed: 3 lessons (18 items) across ≥2 themes, ≥2 forms each, unique IDs, every image present with alt text; content validation green.
9. Pipeline: running the documented extraction workflow on a new chapter produces schema-valid lesson drafts and a review report with no app code changes.
10. Licensing: `literature/` is gitignored and absent from the repo; no shipped text is verbatim from reference material; every asset has a recorded license/source.
11. Domain and storage branch coverage ≥90%; the Gherkin e2e daily loop passes on a mobile viewport.
12. All visible UI is Russian; keyboard operable; AA contrast.

## Out of Scope (Deferred)

- Exam/ticket mode — the official bank stays optional practice; deferred to V2.
- Full-course extraction beyond the MVP seed — the pipeline supports it; content batches are ongoing work.
- Accounts, sync, backend, cloud storage.
- Social features, leaderboards, friends.
- Native apps.
- Languages other than Russian; i18n framework.
- Content editor/CMS.
- Audio, voice input, speech.
- Push reminders/notifications.
- Custom daily goals, streak freezes, hearts/lives, leagues.
- Deep links beyond the five screens; free navigation between themes/lessons.
- Dark theme.
- Analytics.
- Animations beyond simple transitions.

## Open Questions

None. All five were resolved in the 2026-11-28 review and folded into the sections above.





