# Implementation Plan: LearnToDrive MVP

Source spec: `docs/SPEC.md`
Status: approved 2026-11-28 — execution started (Phase 0 done)
Date: 2026-11-28

## Overview

Build the MVP defined by the approved spec: a personal, offline PWA with a daily spaced-repetition loop, a small seed curriculum, and a documented extraction pipeline with a separate review agent. The app is small; content quality, licensing, and the pipeline are the main work.

Execution is sequential: one agent at a time, one task at a time. Heavy, self-contained work — research reports, the lesson map, content extraction, and review — is delegated to a separate agent and awaited before continuing. No parallel agents.

The spec is the contract. Research and design docs validate and refine it; they do not re-open approved decisions.

## Architecture Decisions

- **Stack:** TypeScript + React + Vite; `vite-plugin-pwa`; Vitest + RTL; Playwright + `playwright-bdd`; Biome. No backend, routing library, state library, or UI kit.
- **Layers:** `domain` (pure) ← `app` (composition) ← `ui`; `storage` and `content` are adapters/data. An architecture test enforces that `domain` imports only itself.
- **Content:** typed TS modules + local SVG; original paraphrase only; no reference text/images; `literature/` gitignored; licenses recorded in `src/content/assets/LICENSE.md`.
- **SRS:** item-level interval ladder; lessons are delivery units; mastery requires two forms on two different days.
- **Deploy:** GitHub Pages at `https://avalan4er.github.io/learn-to-drive/`; Vite `base=/learn-to-drive/`.
- **Seed strategy:** one hand-authored lesson proves the schema and UI; the extraction pipeline produces the remaining two lessons and can expand further.
- **Execution:** single-threaded; no parallel agents. Heavy, self-contained tasks are delegated to one separate agent at a time.

## Build Order

1. **Setup** — repo, scaffold, quality gates, CI/deploy skeleton, skills.
2. **Discovery** — Anki/Duolingo reports, learning architecture, lesson map, user stories, design sketches.
3. **Foundation** — domain SRS/mastery, content schema + seed lesson, storage, app shell.
4. **First lesson** — Today → Session → Summary, e2e.
5. **PWA + deploy** — installable, offline, deployed early to fail fast.
6. **Daily loop** — reviews, retry, mastery, Themes, export/import.
7. **Pipeline** — extraction skill, two more lessons, review agent, licensing audit.
8. **Polish** — accessibility, UI review, final e2e/coverage, release.
9. **Coverage** — teach the ПДД chapters the current 78 items miss (33a–33n, one lesson per batch), then release approval.

## Task List

Detailed tasks and checkboxes live in `tasks/todo.md`. Index:

| Phase | Tasks | Outcome |
|---|---|---|
| 0 Setup | 1–3 | Build/test/lint/CI green; `literature/` ignored |
| 1 Discovery | 4–9 | Research, architecture, lesson map, design approved |
| 2 Foundation | 10–14 | Domain, content schema, storage, app shell |
| 3 First lesson | 15–18 | One lesson playable end-to-end, e2e green |
| 4 PWA + deploy | 19–21 | Installable, offline, live URL |
| 5 Daily loop | 22–25 | Reviews, retry, mastery, settings, e2e |
| 6 Pipeline | 26–29 | 18 items across 2 themes, review reports, licenses |
| 7 Polish | 30–32 | Accessibility, UI review, final checks, MVP release |
| 8 Coverage | 33 (gate) + 33a–33n | ПДД clause coverage ≥60%; every zero-coverage chapter taught or deferred |
| 8 Release | 34 + sign-off | «Сообщить об ошибке» link; human release approval |

## Checkpoints

- **C0 after 3:** `npm run build`, `npm test`, `npm run lint` pass; CI green; `git ls-files literature` empty.
- **C1 after 9:** research/design docs reviewed; learning architecture and screen sketches approved.
- **C2 after 14:** domain/storage/content tests pass; app shell builds and routes.
- **C3 after 18:** first lesson playable, persisted, e2e green.
- **C4 after 21:** deployed PWA installs and reloads offline.
- **C5 after 25:** daily loop e2e; wrong-answer retry, day rollover, export/import.
- **C6 after 29:** 18 items, 2 themes, review reports, licensing audit, content validation green.
- **C7 after 32:** all spec success criteria; release checklist signed off.
- **C8 after 33b:** chapters 3 and 19 taught; suite green; `themes.png` re-baselined.
- **C9 after 33e:** chapters 4, 14, 15, 18 taught; e2e green.
- **C10 after 33h:** chapters 8, 9, 11, 20 taught.
- **C11 after 33j:** clause coverage ≥60% (`npm run coverage:content`) — the acceptance bar; owner review before the rest.
- **C12 after 33n:** every zero-coverage chapter taught or deferred; licenses recorded; full suite green.
- **Release:** human approval (C7's last checkbox and the todo Definition of Done).

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Reference text/images leak into the repo or app | High (licensing) | `.gitignore` first; original paraphrase; review agent; license log; no copied assets |
| Content is factually wrong (signs, priority) | High (safety) | Page-level sources; separate review agent; owner spot-check; small seed |
| Pipeline produces low-quality or copied drafts | High | Skill with explicit steps; schema validation; review agent; human gate |
| localStorage data loss | Medium | Write after every answer; export/import; corrupt-data backup; never silent wipe |
| GitHub Pages base path / PWA breaks | Medium | Deploy the first vertical slice early; test offline in e2e |
| SRS edge cases | Medium | Pure domain functions; table-driven tests; injected clock |
| Research/design scope creep | Medium | Time-box to documents; spec is the contract |
| `playwright-bdd` integration friction | Low/Medium | Spike in setup; keep one smoke feature |
| UI looks generic/AI-made | Medium | Apply unslop skill; design sketches first; review pass |
| Image-question accessibility | Medium | Alt text; keyboard; note visual limitation; neutral prompt alt |
| Sequential execution slows delivery | Medium | Small tasks; delegate only heavy work; checkpoint reviews |
| Coverage counted from hardcoded line ranges over the gitignored extract | High (the ≥60% bar could pass on a wrong count) | Re-run `npm run coverage:content` per batch; re-check the ranges in `scripts/coverage-report.mjs` if `literature/extract/` is regenerated |
| New rules are factually wrong (световые приборы, буксировка, ж/д переезды) | High (safety) | Same gate as batches 2–13: fact-check per item against the clause, separate reviewer, per-asset shape comparison |
| 15 new lessons change Today/Themes state learners already have | Low–Medium | Lessons append at `order` ≥14; session caps unchanged; only `themes.png` re-baselined |
| Content batches are one agent-session each | Medium | One batch at a time, checkpoint every 2–3 batches; nothing lands unreviewed |

## Execution Model

- One task at a time; no parallel agents.
- Delegate heavy, self-contained work to a separate agent and wait: T4/T5 (research reports), T7 (lesson map), T26–T29 (pipeline and review).
- Keep the main thread for integration, decisions, and verification.
- Sequential dependencies: T6 after T4/T5; T9 before T15–T17; T14 after T10/T12/T13; T18 before T19–T21; T28 after T27; T29 after T28; batches 33a–33n strictly in order (each bumps `contentVersion`).
- Freeze the content schema (T12) before pipeline work starts.

## Open Questions

- None for phases 0–7. One report per app (Anki, Duolingo) was confirmed on 2026-11-28.
- **Theme for chapters 24 and 25** (велосипедисты/мопеды/СИМ, гужевые повозки): decided 2026-12-03 — new theme «Другие участники движения» in `src/content/themes.ts`, used by `l24-bicycles`, `l25-mopeds-sim` and `l26-horse-vehicles`. The Themes screen changes, so `themes.png` is re-baselined in those batches.
- **Do 33k–33n ship at all?** Decided 2026-12-03 — yes: the owner raised the coverage goal to 100% of действующих clauses, so chapters 24, 25, 16 and 26 are taught rather than deferred.
- **Chapter 1 «Общие положения»** (6 clauses left): superseded 2026-11-30 — taught as terminology by task 33o, not deferred.
- **Release approval** (`docs/release-checklist.md`, "Open before sign-off"): decided 2026-12-03 — the NVDA screen-reader pass does not block release; it is recorded there as a V2 follow-up, and the automated axe audit in `npm run e2e` stays mandatory.

## Definition of Done (every task)

- Acceptance criteria met.
- Focused tests pass; `npm run build` and `npm run lint` pass.
- No `any`, `@ts-ignore`, or disabled tests.
- Content IDs stable; no reference text/images; licenses recorded.
- Progress persists; imported data validated.
- Relevant docs updated.
