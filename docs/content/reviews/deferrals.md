# Content deferrals and coverage decisions

## Repealed ПДД clauses are excluded from the coverage denominator

Decision (owner, 2026-11-30): `scripts/coverage-report.mjs` skips clauses whose text declares them
repealed or removed («Утратил силу», «Исключен»). Chapter 19 keeps 19.8 (lost force 01.03.2023) and
19.9 (removed 2008) in the source but not in the denominator, as does § 1.5(1) of chapter 1, so the
coverage bar is 198 действующих clauses instead of 201. Nothing teaches a rule that no longer exists; the
exclusion is visible in the report per chapter, not a silent threshold change.

## Chapter 1 «Общие положения» — no longer deferred

Earlier decision deferred chapter 1 as terminology. Superseded 2026-11-30 by the 100% coverage goal:
task 33o (`tasks/todo.md`) adds lesson `l29-terms` in a new theme «Правила и термины» covering the terms
of § 1.2 and clauses 1.3–1.6.

## Appendix material deferred to V2

The clause coverage counts ПДД chapters only. The appendix gaps are recorded here rather than silently
ignored:

- Signs: 26 of 239 numbers 1.x–7.x appear in lesson text; 12 are drawn as assets. The bulk of information
  (6.x), service (7.x) and operational (4.x) signs is not taught — V2 backlog.
- Plates 8.x: 8 of 71 taught. Plate-specific rules (8.4 subtypes, 8.25/8.26) — V2 backlog.
- Vertical markings 2.x: 0 of 7 families taught — V2 backlog.
- Bicycle / СИМ / мопед equipment and night lamps (§ 19.1 paragraph 2, § 24 equipment list) — taught in
  batch 33k, not earlier.
- Appendix «неисправности и условия, при которых запрещена эксплуатация» and first-aid order — separate
  source extracts, deferred: they belong to the accident/inspection themes and need their own asset set.
- Screen reader (NVDA) pass — V2 backlog (owner decision 2026-12-03): the automated axe audit and the keyboard
  scenario in `npm run e2e` cover the release; a manual NVDA pass over every screen is scheduled after release.

## Current coverage (measured, not estimated)

- After batch 15 (2026-11-30): 70 of 201 clauses (35%), denominator 201.
- After batch 16 (2026-11-30): 76 of 198 clauses (38%); denominator 198 after the repealed-clause exclusion.
- After batch 22 (2026-12-03): 134 of 198 clauses (68%).
- After batch 23 (2026-12-03): 145 of 198 clauses (73%) — Checkpoint C11 (bar ≥60%) met; the owner goal is 100%
  of действующих clauses, which tasks 33o–33t close.
- After batch 24 (2026-12-04): 158 of 198 clauses (80%) — chapter 24 «Дополнительные требования к движению
  велосипедистов, водителей мопедов и лиц, использующих СИМ» now 13/13 (was 0/13), taught by `l24-bicycles` and
  `l25-mopeds-sim` in the new theme «Другие участники движения».
- After batch 26 (2026-12-05): 164 of 198 clauses (83%) — chapter 25 «Гужевые повозки» now 6/6 (was 0/6),
  taught by `l26-horse-vehicles` in the same theme.
- After batch 27 (2026-12-05): 167 of 198 clauses (84%) — chapter 16 «Движение по автомагистралям» now 3/3
  (was 0/3), taught by `l27-highways` in theme «Скорость и дистанция».
- After batch 28 (2026-12-05): 171 of 198 clauses (86%) — chapter 26 «Нормы времени управления транспортным
  средством и отдыха» now 4/4 (was 0/4), taught by `l28-driving-hours` in theme «Документы и обязанности».
- After batch 29 (2026-12-05): 176 of 198 clauses (89%) — chapter 1 «Общие положения» now 6/6 (was 1/6),
  taught by `l29-terms` in the new theme «Правила и термины».
- After batch 30 (2026-12-05): 182 of 198 clauses (92%) — chapter 2 «Общие обязанности водителей» now 18/18
  (was 12/18), the six gaps taught by `l30-driver-duties`; the 2.3.2/2.3.3 coverage entries were corrected
  in the same batch.
- After batch 31 (2026-12-05): 189 of 198 clauses (95%) — chapter 6 «Сигналы светофора и регулировщика» now
  16/16 (was 10/16) and chapter 7 «Применение аварийной сигнализации» now 3/3 (was 2/3), taught by
  `l31-light-signals`.
- After batch 32 (2026-12-05): 191 of 198 clauses (96%) — chapter 12 «Остановка и стоянка» now 8/8 (was
  6/8), the gaps taught by `l32-parking-gaps`; the reviewer's three verbatim explanations were restructured
  in the same batch.
- After batch 33 (2026-12-05): 196 of 198 clauses (99%) — chapter 13 «Проезд перекрёстков» now 14/14 (was
  9/14), the five gaps taught by `l33-intersections-gaps`; the reviewer's near-verbatim explanations were
  rewritten and the green-arrow scenario rebuilt as a contrast question in the same batch.
- After batch 34 (2026-12-05): **198 of 198 clauses (100%)** — chapter 17 «Жилая зона» now 4/4 (was 2/4),
  the gaps taught by `l34-speed-gaps`; Checkpoint C13 met, every chapter at 100% of its действующих
  clauses.
- Full chapter-by-chapter table: `.scratch/coverage-report.txt` (`npm run coverage:content`).
