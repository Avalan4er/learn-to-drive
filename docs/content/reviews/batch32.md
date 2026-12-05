# Batch 32 review — lesson `l32-parking-gaps` (theme «Обгон, остановка, стоянка»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of the chapter 12 gaps). Eighteenth batch of the knowledge-gap plan (`tasks/todo.md` 33r).

## Sources used

- ПДД rules extract, chapter 12 gaps: 12.7 (doors must not be opened if that creates an obstacle to other
  road users) and 12.8 (the driver may leave his seat or the vehicle only after taking the measures that
  exclude spontaneous movement or use in his absence; leaving a child under seven in the vehicle during
  parking without an adult person is forbidden; the measures: engine off and parking brake, optionally
  first or reverse gear or the automatic parking position, and other immobilizing means such as wheel
  chocks).
- Chapter 12 prints no figures for these clauses; the four scenario forms reuse licensed scenes, so no
  reference pages were rendered.

## Items

| item | verdict | note |
|---|---|---|
| `park.door-obstacle` | pass | § 12.7: двери открывать запрещено, если это создаст помехи другим участникам. |
| `park.leave-vehicle` | pass | § 12.8 первое предложение: покидать место и машину лишь приняв меры против самопроизвольного движения и использования. |
| `park.child-under-7` | pass | § 12.8 второй абзац: ребёнок младше 7 лет не остаётся в машине на стоянке без совершеннолетнего. |
| `park.secure-parking` | pass | § 12.8 и комментарий: заглушить двигатель и включить стояночный тормоз; дополнительно передача или паркинг; упоры. |

The validator requires 4–8 items per lesson, so the two clauses became four items: 12.8 is split into the
general leaving condition, the child prohibition and the concrete measures; each item genuinely teaches its
part and the three together cover the whole clause.

## Asset-vs-original comparison

No new assets. The four scenario forms reuse `parking-two-rows` (twice) and `night-parked` and
`child-front-seat`; their alts are the verbatim alts of the lessons that already ship them (l9, l15, l10) and
were re-verified against the SVG geometry. No alt states the answer.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
REQUEST CHANGES at the time of review; the single major finding was fixed before the commit: the
explanations of `park.door-obstacle`, `park.leave-vehicle` and `park.child-under-7` were word-identical
copies of the clause sentences, against the project's paraphrase standard (`docs/content/pipeline.md`:
«original Russian paraphrase … not from a copied sentence»; `src/content/types.ts`: «Never copied from
reference material»). All three were restructured in place; the facts were not touched. Two nits needed no
change: the red belt line of `child-front-seat` is incidental to the child-left-alone scenario (the alt stays
honest), and the «у правого края» wording of the inherited `night-parked` alt was already reviewed in l15.

The reviewer confirmed facts for 12.7 and all three parts of 12.8 (required vs optional measures kept apart),
option hygiene across all 8 forms, the absence of book/author/page names, bare clause or sign numbers and
Latin characters, the registration (order 32 unique, `contentVersion` → `2026.12-batch32`), the alt
truthfulness against the three reused scenes and the coverage mapping.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files; explanations are
  original restructurings, not copied sentences.
- No new asset ids; the three reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered with 4 items, `themeId` `maneuvers`, `order` 32.
- `npm run coverage:content`: chapter 12 «Остановка и стоянка» 8/8 (was 6/8); total 191 of 198 действующих
  clauses (96%).

## Not shipped in this batch

- The parking places and stopping bans of 12.1–12.6 stay taught by the earlier stopping and parking lessons.
- The belt line of `child-front-seat` is not referenced by this lesson's prompt; a belt-free scene variant
  would fit marginally better and is left as a future polish.