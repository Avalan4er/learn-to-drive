# LearnToDrive

A personal, offline-first PWA for learning Russian driving rules (ПДД) for real understanding rather than exam drilling. Interface and content are Russian.

## How it works

One short session a day: reviews that are due plus a few new items, at most a few minutes. Each item is taught through several question forms — see a sign and say what it means, read a rule and pick the sign, judge a situation at an intersection — and rotates to the least-recently-passed form. A wrong answer resets the item and re-asks it later in the same session in another form. An item counts as learned when two different forms were answered correctly on two different days.

Progress lives in `localStorage` and is the only database: no accounts, no backend, no sync. The app installs from the manifest and keeps working offline after the first load. Export and import of progress are available in Настройки.

## Screens

**Сегодня** — streak, XP, what is due, next lesson, one button. **Занятие** — the question player. **Итоги** — correct/wrong and XP for the session. **Темы** — learned items per theme. **Настройки** — export, import, reset, about.

## Commands

```
npm run dev             # local dev server
npm run build           # type-check + production build
npm run preview         # serve the built app at /learn-to-drive/
npm test              # unit and component tests (Vitest)
npm run test:coverage   # coverage for domain and storage
npm run e2e             # Gherkin scenarios (playwright-bdd, 360x640)
npm run visual          # screenshot regression, local baselines
npm run visual:update   # re-baseline after an intentional UI change
npm run lint            # Biome
```

Screenshot baselines (`*-snapshots/`) are local and OS-specific — they are deliberately not checked in, and CI does not compare them.

## Structure

`src/domain` is pure logic (SRS ladder, session composition, mastery, streak), `src/content` is Russian lesson data plus drawn SVG assets, `src/storage` is the localStorage repository and export/import, `src/app` wires them together, `src/ui` is the five screens. Tests mirror `src/` in `tests/`, with `tests/e2e` (Gherkin) and `tests/visual` (screenshots).

Contract: `docs/SPEC.md`. Content workflow: `docs/content/pipeline.md`. Reference material and the working lesson map live in gitignored `literature/` and are never committed or shipped; shipped text is original paraphrase, and `src/content/assets/LICENSE.md` records where every asset came from. Interface fonts are IBM Plex Sans and JetBrains Mono (SIL Open Font License), self-hosted as latin + Cyrillic subsets in `public/fonts/`.

Deploy: push to `main` → GitHub Actions builds and publishes to `https://avalan4er.github.io/learn-to-drive/`.
