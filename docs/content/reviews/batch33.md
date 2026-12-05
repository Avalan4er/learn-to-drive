# Batch 33 review — lesson `l33-intersections-gaps` (theme «Перекрёстки и приоритет»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of the chapter 13 gaps). Nineteenth batch of the knowledge-gap plan (`tasks/todo.md` 33s).

## Sources used

- ПДД rules extract, chapter 13 gaps: 13.4 (left turn / U-turn on the green — yield to oncoming vehicles going
  straight or right; the same rule between trams), 13.5 (moving along an arrow in an additional section lit
  simultaneously with a yellow or red — yield to vehicles from other directions), 13.6 (a signal permitting tram
  and non-rail vehicles at once — the tram has priority regardless of direction; exception: a tram moving along
  an arrow lit with red or yellow yields), 13.7 (a driver who entered on a green must exit in the intended
  direction regardless of the exit signal; but with stop lines before the lights on his path he follows each
  light), 13.8 (on the green, yield to vehicles finishing the crossing and pedestrians who have not finished
  crossing in that direction).
- Chapter 13 prints figures 119–127 for these clauses, but they are top-down intersection diagrams the project
  already draws as licensed scenes; the five scenario forms reuse those scenes, so no reference pages were
  rendered.

## Items

| item | verdict | note |
|---|---|---|
| `inter.left-turn-green` | pass | § 13.4: поворот налево/разворот на зелёный — уступить встречным прямо или направо; то же между трамваями. |
| `inter.arrow-direction` | pass | § 13.5: стрелка доп. секции с жёлтым/красным — уступить движущимся с других направлений. |
| `inter.tram-signal` | pass | § 13.6: общий сигнал — преимущество трамвая независимо от направления; исключение — стрелка с красным/жёлтым. |
| `inter.exit-on-green` | pass | § 13.7: выехать независимо от сигнала на выезде; при стоп-линиях — сигналы каждого светофора. |
| `inter.start-on-green` | pass | § 13.8: на разрешающий уступить завершающим проезд и не закончившим переход пешеходам. |

## Asset-vs-original comparison

No new assets. The five scenario forms reuse `turn-left`, `tl-arrow-left`, `cross-tram`, `stop-line` and
`tl-green`; their alts are the verbatim alts of the lessons that already ship them (l2, l6, l13, l1, l3) and
were re-verified against the SVG geometry. No alt states the answer.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
REQUEST CHANGES at the time of review; both blockers were fixed before the commit:

- **Green-arrow scenario (blocker).** The reused `tl-arrow-left` drawing shows the main green AND the green left
  arrow lit; § 13.5 imposes its duty only when the arrow is lit with a *yellow or red* main, so marking
  «уступить с других направлений» correct for that drawing taught the clause backwards. The scenario was rebuilt
  as a contrast question — «когда водитель обязан уступить?» — whose correct answer is the yellow/red condition
  and whose distractor is the depicted green-arrow state; the text form and explanation carry the rule. No new
  asset was needed.
- **Near-verbatim explanations (blocker).** All five explanations tracked the extract almost sentence-for-sentence
  (13.8 was identical except the ё the extract drops), against the paraphrase standard. All five were rewritten
  from understanding in the freer house style (`l2`, `l13` precedent); facts unchanged.

Four minor findings were fixed: the 13.5 text prompt now carries its «одновременно с жёлтым или красным
сигналом» condition; the 13.4 and 13.6 scenario prompts move the signal premise into the text (the `turn-left`
and `cross-tram` drawings contain no traffic light); the 13.7 scenario prompt no longer claims the drawing shows
a traffic light or a 6.16 stop-line plate (the drawn sign is the octagonal STOP, sign 2.5). Two nits: the
13.8 option word order was smoothed, and the reviewer's process note that the unregistered `l34-speed-gaps.ts`
must stay out of this commit was honoured (it was moved aside for the commit and registered separately as
batch 34).

The reviewer confirmed facts for all five gap clauses, option hygiene across all 10 forms, the absence of
book/author/page names and bare clause or sign numbers in prose, the registration (order 33 unique,
`contentVersion` → `2026.12-batch33`), the alt truthfulness against the five reused scenes, the coverage
mapping, and that no new item duplicates the `inter.left-turn` (13.11) or `inter.tram-priority` (13.9) teaching.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files; explanations are original
  restructurings, not copied sentences.
- No new asset ids; the five reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered with 5 items, `themeId` `intersections`, `order` 33.
- `npm run coverage:content`: chapter 13 «Проезд перекрёстков» 14/14 (was 9/14); total 196 of 198 действующих
  clauses (99%).

## Not shipped in this batch

- The full priority tables of 13.9–13.13 stay taught by the earlier intersections lessons; this batch adds only
  the five signal-based gaps.
- A dedicated scene showing an additional-section arrow lit with a red/yellow main was considered and dropped:
  the contrast-question form teaches the same discrimination without a new asset.
