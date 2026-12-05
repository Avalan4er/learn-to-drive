# Batch 34 review — lesson `l34-speed-gaps` (theme «Скорость и дистанция»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of the chapter 17 gaps). Twentieth and final batch of the knowledge-gap plan (`tasks/todo.md` 33t),
closing Checkpoint C13 at 198 of 198 действующих clauses.

## Sources used

- ПДД rules extract, chapter 17 gaps: 17.2 (in a living zone forbidden: through traffic of mechanical
  vehicles, driving instruction, parking with the engine running, and parking of goods vehicles with a
  permitted maximum mass over 3,5 t and buses outside specially allocated places designated by signs
  and/or marking) and 17.3 (when leaving a living zone, drivers and users of individual mobility means
  must yield to other road users). 17.1 and 17.4 (the section also applies to yard territories) are
  context and stay taught by `speed.living-zone-20`.
- Chapter 17 prints figure 151 for 17.3, a top-down yard-exit diagram the project already draws as the
  licensed scene `yard-exit`; the four scenario forms reuse licensed scenes, so no reference pages were
  rendered.

## Items

| item | verdict | note |
|---|---|---|
| `speed.no-through-traffic` | pass | § 17.2: сквозное движение и учебная езда в жилой зоне запрещены. |
| `speed.no-engine-parking` | pass | § 17.2: стоянка с работающим двигателем в жилой зоне запрещена. |
| `speed.heavy-vehicle-parking` | pass | § 17.2: грузовик с разрешённой максимальной массой более 3,5 т и автобусы — только в обозначенных местах (автобусы без условия массы). |
| `speed.exit-yield` | pass | § 17.3: при выезде из жилой зоны уступить другим участникам движения; premise of § 17.4 for the yard case. |

The validator requires 4–8 items per lesson, so the two clauses became four items: 17.2 is split into the
through-traffic/instruction ban, the engine-running parking ban and the heavy-vehicle/bus parking rule;
each item genuinely teaches its part and together they cover the whole clause.

## Asset-vs-original comparison

No new assets. The four scenario forms reuse `living-zone`, `night-parked`, `parking-two-rows` and
`yard-exit`; their alts are the verbatim alts of the lessons that already ship them (l7, l15, l9, l13) and
were re-verified against the SVG geometry. No alt states the answer.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
REQUEST CHANGES at the time of review; both minors were fixed before the commit:

- **Near-verbatim option text.** The 32/33 pattern appeared in options this time: the through-traffic
  option repeated the extract's own descriptive phrase («сквозное движение механических транспортных
  средств») and the heavy-vehicle-parking option repeated «специально выделенных и обозначенных знаками
  или разметкой местах». Both were reworded («Сквозное движение и учебная езда»; «специально отведённых…»).
- **Under-determined heavy-vehicle scenario.** The prompt never stated the truck's mass, yet the marked
  answer is only correct above 3,5 т. The mass condition now rides in the prompt, and the text prompt uses
  the full term «разрешённой максимальной массой более 3,5 т» as the explanation does.

One nit was judged and left as-is: `parking-two-rows` does not visually establish «в жилой зоне», but the
reviewer confirmed nothing in the drawing contradicts the text premises («без знаков и разметки» is true of
the drawing), the alt stays honest, and the pattern matches the batch 32/33 precedent.

The reviewer confirmed facts for 17.2 and 17.3 (buses correctly carry no mass condition; SIM users kept),
the decimal comma in «3,5 т» everywhere, option hygiene across all 8 forms, the absence of
book/author/page names, bare clause or sign numbers and Latin characters, the restructured explanations
(the 32/33 blocker pattern is absent), the registration (order 34 unique, `contentVersion` →
`2026.12-batch34`, no duplication with `speed.living-zone-20`), the alt truthfulness against the four
reused scenes and the coverage mapping.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files; explanations and
  options are original restructurings, not copied sentences.
- No new asset ids; the four reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered with 4 items, `themeId` `speed`, `order` 34.
- `npm run coverage:content`: chapter 17 «Жилая зона» 4/4 (was 2/4); total **198 of 198 действующих
  clauses (100%)** — Checkpoint C13 met.

## Not shipped in this batch

- The 20 км/ч limit of 17.1 and the yard extension of 17.4 stay taught by `speed.living-zone-20`.
- The remaining appendix gaps (sign/plate/marking families, first-aid order) stay in the V2 backlog
  recorded in `docs/content/reviews/deferrals.md`.
