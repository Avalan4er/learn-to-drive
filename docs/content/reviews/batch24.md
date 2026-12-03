# Batch 24 review — lesson `l24-bicycles` (theme «Другие участники движения»)

Reviewed 2026-12-04 by the author of the batch (fresh read of the lesson file, the assets and the rules
extract of chapter 24). Eleventh batch of the knowledge-gap plan (`tasks/todo.md` 33k), first lesson in the
new theme `others` (owner decision 2026-12-03).

## Sources used

- ПДД rules extract, chapter 24: 24.1 (movement of bicycle riders older than 14 and of persons using
  individual mobility devices older than 14 must take place on a bicycle path, a bicycle-pedestrian path, the
  carriageway of a bicycle zone or the lane for bicycle riders), 24.2 (bicycle riders older than 14 may ride at
  the right edge of the carriageway when the bicycle and bicycle-pedestrian paths and the lane for bicycle riders
  are absent or impossible to use; when the overall width of the bicycle, its trailer or the cargo exceeds 1 m;
  in columns — with the two-row condition, groups of 10 riders or 10 pairs and 80–100 m between groups), 24.3
  (7–14 years: only sidewalks, pedestrian, bicycle and bicycle-pedestrian paths and inside pedestrian zones),
  24.4 (under 7 years: only sidewalks, pedestrian paths and bicycle-pedestrian paths on the pedestrian side and
  inside pedestrian zones; children under 7 on an individual mobility device only accompanied by adults).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p146.png` … `p151.png`. Chapter 24 prints no figures, so there is no photograph to
  compare against; see the comparison section. No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `bike.over-14-places` | pass after wording fix | § 24.1: «должно осуществляться» — the answer lists the four places in the clause's own order. The prompt now says «механическое транспортное средство» instead of the invented «механическая машина». |
| `bike.road-edge-when` | pass after paraphrase fix | § 24.2: the road-edge conditions (absent paths/lane, width over 1 m, columns). The sidewalk sentence previously fused the clause's two conditions into one disjunction; now it reads «когда нет велосипедной и велопешеходной дорожек и полосы … либо по ним невозможно ехать, а также когда нет правого края проезжей части или обочины либо по ним невозможно ехать», plus the accompanying-riders case. Distractor «перевозит ребёнка младше 7 лет» stays false: that case opens the sidewalk, not the road edge. |
| `bike.age-7-to-14` | pass | § 24.3: «только» for sidewalks, pedestrian, bicycle and bicycle-pedestrian paths and pedestrian zones; the road edge is denied, and колонна is not offered as an escape. |
| `bike.age-under-7` | pass after parenthetical fix | § 24.4: the «на стороне для движения пешеходов» qualifier belongs to велопешеходные дорожки only, so the explanation and both answers now read «по тротуарам, пешеходным дорожкам и велопешеходным дорожкам на стороне для движения пешеходов». Велосипедная дорожка is not offered for this age. Children under 7 on a device only accompanied by adults. |
| `bike.single-row` | pass | § 24.5: only one row at the right edge; two rows only in columns with the overall width not over 0,75 m, so the «всегда в два ряда» distractor is false. § 24.5 also forbids overtaking or passing on the left for persons on an individual mobility device. |
| `bike.columns` | pass | § 24.5: groups of 10 riders for one-row movement, 10 pairs for two-row, 80–100 m between groups; the width question answers «один ряд» when the width exceeds 0,75 m. |
| `bike.cross-outside-yield` | pass | § 24.6(1): crossing the carriageway outside an intersection — the bicycle rider or the person on a device yields to everyone moving along it. The drawing has no crossing stripes and no intersection. |
| `bike.dark-time` | pass | § 24.10: reflective elements are recommended, and obligatory outside settlements; the answer keeps that split and the distractor «обязаны везде» is false. |

## Asset-vs-original comparison

Chapter 24 prints no figures, so the mandatory comparison was made against the clause text instead of a
photograph: which surface the rule names, whether the equipment the answer relies on is visible, whether the
zone glyph is distinguishable. Renders in `.scratch/render/`, reference text pages in `.scratch/refs/`.

| asset | clause it illustrates | verdict | fix applied |
|---|---|---|---|
| `scenes/bike-lane-edge.svg` | § 24.2, § 24.5 (right edge of the carriageway, one row) | template match | the car is drawn ahead of the rider, so the title now says «машина впереди него» instead of «позади него» |
| `scenes/bike-sidewalk-child.svg` | § 24.3, § 24.4 (sidewalk, accompanied child) | template match | child bicycle on the sidewalk strip, standing adult figure beside it |
| `scenes/bike-columns-two-rows.svg` | § 24.5 (columns, two rows, gap between groups) | template match | the alt read «одна группа у левого края полосы, вторая у правого», which describes a side-by-side pair; now «две группы вдоль полосы, разделённые пустым участком; в каждой группе два велосипеда рядом — один у внутренней границы полосы, другой у наружной» |
| `scenes/bike-cross-outside.svg` | § 24.6(1) (crossing outside an intersection) | template match | bicycle drawn across the carriageway over the dashed divider, no zebra stripes, car approaching in the near lane |
| `scenes/bike-zone-band.svg` | § 24.1, § 24.11 (bicycle zone) | glyph corrected | the blue glyph under the carriageway carried a pedestrian figure together with the bicycle wheels, i.e. neither the bicycle nor the pedestrian plate; the pedestrian was removed so the glyph reads as a bicycle zone, and the pedestrian permission stays in the text |
| `scenes/bike-night-reflector.svg` | § 24.10 (reflective elements in darkness) | template match | the alt claimed «две жёлтые полосы и жёлтая вертикальная линия»; the drawing has one horizontal and one vertical stripe — alt and licence row now say so, and `желтыми` in the title became `жёлтыми` |

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: `npm run lint` was red (the new 11-element theme order array exceeded Biome's line width), one
distractor in the towing question was not false under § 24.9, one distractor in the moped-equipment question
was not false under § 19.5 as taught by `l15-lights-driving`, and the two mandatory review records were missing.
Minor findings fixed in the lesson: the fused sidewalk condition in § 24.2, the parenthetical scope in § 24.4,
the invented «механическая машина», titles and prompts that said the car was behind when it is drawn ahead, the
overstated reflector alt, the columns alt, the zone glyph, the night title's `ё`.
Facts, distractor falsification against the lane, crossing, maneuvering, towing, lights, speed and
documents lessons, alt truthfulness, structure, option uniqueness, language purity (СИМ written out, no Latin),
absence of bare clause or plate numbers in the prose, asset presence and licensing, id uniqueness, registration
and the coverage mapping all passed. `tests/content/validate.test.ts` gained an assertion that lesson `order`
values are unique — orders 24 and 25 were previously unenforced.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- 6 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `themeId` `others`, `order` 24, `contentVersion` → `2026.12-batch24`; item ids use the
  `bike.` prefix, none of them reused in `l25-mopeds-sim`.
- `npm run coverage:content`: chapter 24 «Дополнительные требования к движению велосипедистов, водителей
  мопедов и лиц, использующих СИМ» 13/13; total 158 of 198 действующих clauses (80%). Clause numbers are named
  in words, so the appendix tally is unchanged; mapping keys `"24.2(1)"`, `"24.6(1)"` and `"24.10"` are quoted —
  an unquoted `24.10` collapses into `24.1`.

## Not shipped in this batch

- The plate of the bicycle zone (5.13.2) and of the pedestrian zone (5.13.1) are drawn as a glyph inside the
  scene, not as separate plate assets: the lesson asks about the surface, not about the plate — plate assets are
  V2 backlog.
- § 24.2's велопешеходная дорожка with separate pedestrian and bicycle halves is described in words only.
- The bicycle equipment list (§ 24.2(1) brakes, sound signal, reflectors, headlamp) belongs to lesson
  `l25-mopeds-sim`, not to this one.
