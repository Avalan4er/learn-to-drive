# Batch 18 review — lesson `l18-railroad-route` (theme intersections)

Reviewed 2026-12-01 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapters 15 «Движение через железнодорожные пути» and 18 «Приоритет маршрутных транспортных
средств»). Fifth batch of the knowledge-gap plan (`tasks/todo.md` 33e).

## Sources used

- ПДД rules extract, chapter 15: 15.1 (пересекать пути только по переездам, уступая поезду), 15.2 (при
  подъезде руководствоваться знаками, светофорами, разметкой, положением шлагбаума и указаниями дежурного;
  сначала определить тип переезда — регулируемый или нерегулируемый), 15.3 (the six forbidding conditions
  plus объезд стоящих ТС по встречной полосе, самовольное открытие шлагбаума, нетранспортное положение
  машин и механизмов, тихоходные машины менее 8 км/ч и тракторные сани-волокуши), 15.4 (остановка у
  стоп-линии или знака «Движение без остановки запрещено», otherwise 5 м от светофора или шлагбаума,
  without either — 10 м до ближайшего рельса), 15.5 (высадка людей, two messengers 1000 m both ways or one
  towards the worse visibility side, stay by the vehicle with the general-alarm signal, run towards the
  train; stop signal = circular hand motion, day with a bright cloth, night with a torch or lamp; general
  alarm = one long plus three short sound signals).
- ПДД rules extract, chapter 18: 18.1 (трамвай вне перекрёстков has priority over безрельсовые ТС except
  exiting the depot; the two cases where the tram yields), 18.2 (the маршрутная полоса: forbidding other
  vehicles except school buses, легковое такси, passenger vehicles with more than 8 seating places and
  mass over 5 т, whose list is approved by the executive authorities of субъектов РФ; cyclists where the
  lane is on the right; перестроение before a turn where the lane is separated by a dashed line, заезд for
  boarding at the right edge; a solid line means no entry; the permitted vehicles may depart from the
  directional and lane signs when entering a junction), 18.3 (in населённых пунктах yield to троллейбусы
  and автобусы starting from an marked stopping place; the driver may start only after seeing the yield;
  outside settlements and in settlements marked by a name plate on a blue background there is no priority).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p120.png`
  … `p123.png` (рис. 139 и 140 on p121, рис. 141 и 142 on p122, рис. 143 и 144 on p123) and
  `.scratch/refs/pdd-fingers-p128.png` … `p131.png` (рис. 152 и 153 on p128, рис. 154 и 155 on p130,
  рис. 156 и 157 on p131). No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `rail.cross-only` | pass | § 15.1: paths may be crossed only at railway crossings, yielding to the train (locomotive, drezine). Reuses the existing crossing scene, whose lamps are unlit and the half-barrier raised, so the forbidding conditions stay out of the drawing. |
| `rail.approach` | pass after wording fixes | § 15.2 and its commentary. The option now enumerates светофоры as in the clause; «его видят по предупреждающим знакам» rewritten as «Тип определяют по…». Distractors b/c/d falsify the duty itself (no barrier does not mean the entry is free; a sound signal does not clear the track; the train must be yielded before it reaches the crossing). |
| `rail.no-entry` | pass after wording fix | § 15.3: both «независимо от» conditions are kept — a closing barrier forbids entry whatever the light says, a forbidding light forbids entry whatever the barrier says. Archaic «движить тихоходные машины» replaced by the clause's noun form («движение тихоходных машин … и тракторных саней-волокуш»). Watchman option c is falsified by the clause: a lantern raised above the head is a forbidding signal, not a permission. |
| `rail.stop-place` | pass after option fix | § 15.4 and the airflow commentary. The answer used «без них» twice with different referents (stop-line/sign, then traffic-light/barrier); each condition is now named. «В 3 м от ближайшего рельса» breaks the 10 м rule and does not clash with the 3 м parking distance taught elsewhere. |
| `rail.stranded` | pass | § 15.5: people out immediately, measures to free the crossing, two messengers 1000 m in both directions or one towards the worse visibility side, stay by the vehicle, run towards the train. The reversed signal-order distractor is falsified by the note (one long plus three short, not one short plus three long). Hazard-sign-and-wait is falsified by the duties of this clause, which the ordinary forced-stop lesson does not cover. |
| `route.tram-priority` | pass after prompt fix | § 18.1. The explanation now names both cases where the tram yields (arrow in the additional light section, exiting the depot) instead of «кроме этих двух»; the prompt states «Перекрёстка нет» rather than double-negating the clause. The «помеха справа» distractor stays false: that rule is taught only for равнозначные перекрёстки. |
| `route.bus-lane` | pass after completeness fix | § 18.2 and its commentary. Added the approval of the exception list by the executive authorities of субъектов РФ and the solid-line rule («выезжать на неё нельзя»), which the lesson had left out. Sign numbers are paraphrased in words, so the appendix sign tally is not inflated. The «3,5 т» distractor stays false: the exception needs both more than 8 seating places and more than 5 т. |
| `route.bus-starts` | pass after alt fix | § 18.3: settlements only, and no priority in settlements marked by a name plate on a blue background. The alt said the car was «перед» the starting bus while the scene draws it behind it — rewritten as «сзади автобуса». |

## Asset-vs-original comparison

The reference figures are perspective road views; the shipped scenes are top-down drawings from the
shared template. The comparison checked what the rule turns on — where the barrier closes, which signal
is lit, where the vehicle must stop, who stands where, which lane the маршрутная полоса occupies — not
the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/rail-barrier-closed.svg` | fig. 139 (forbidding light with a closed barrier) | template match | both red-and-white striped half-barriers close both halves of the carriageway on either side of the track, two lit red lamps, car stopped before the near barrier |
| `scenes/rail-watchman-stop.svg` | fig. 140 (watchman's forbidding signal) | template match | raised striped arm above the road, unlit grey lamps, one figure with a red lamp bar above its head, car stopped behind the watchman |
| `scenes/rail-stop-distance.svg` | fig. 143 and 144 (stop place without a barrier or light) | template match | white stop line across the near half before the rails, car at the line, red octagon with «STOP» outside the road band |
| `scenes/rail-stranded.svg` | no figure — compared with the § 15.5 wording | template match | car across the track, train shape on the track above it, two people on the road beside the car, one outlined figure between car and train with a raised arm |
| `scenes/route-tram-nojunction.svg` | fig. 152 and 153 (tram's priority вне перекрёстка) | template match | rails and the tram in the far lane facing left, car in the near lane facing the tram, the divider line untouched |
| `scenes/route-bus-lane.svg` | fig. 154 and 155 (заезд на попутную полосу) | template match | dashed line separating the right-edge lane, «А» and the red bus on it, car above the line; the drawing stays dashed, since the solid-line case is stated in the explanation |
| `scenes/route-bus-starts.svg` | fig. 156 and 157 (автобус трогается от места остановки) | template match | yellow zigzag at the carriageway edge, bus past it, grey car approaching from behind, sidewalk strip below |
| `scenes/railroad-crossing.svg` (reused) | crossing figure with unlit signals | template match | none |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
One blocking issue, fixed here: the alt of the bus-start scene described the car as ahead of the starting
bus while the drawing puts it behind. Minor findings fixed too: the unnamed referent «кроме этих двух» in
§ 18.1, the double negation in the tram prompt, the twice-used «без них» in the § 15.4 answer, «его видят
по» in § 15.2, the archaic «движить тихоходные машины», the missing exception-list approval and solid-line
rule in § 18.2, the omitted светофоры in the § 15.2 answer, and the typo «Движение чез ж/д пути» in the
coverage report's chapter title. Facts, distractor falsification against the intersection, parking and
accident lessons, alt truthfulness, structure, option uniqueness, language purity, asset presence and
licensing, id uniqueness, registration and the coverage mapping all passed.

## Checked against the checklist

- 2-3 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 7 new asset ids recorded in `src/content/assets/LICENSE.md`; the reused asset was already listed.
- Lesson registered, `order` 18, `contentVersion` → `2026.12-batch18`; item ids use the `rail.` and
  `route.` prefixes.
- `npm run coverage:content`: chapter 15 «Движение через железнодорожные пути» 5/5 clauses (was 0/5),
  chapter 18 «Приоритет маршрутных транспортных средств» 3/3 (was 0/3); total 92 of 198 действующих
  clauses (46%). The lesson names signs and marking 1.25 in words, so the appendix sign and marking tally
  is unchanged.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Знаки и разметка переездов (предупреждающие 1.1/1.2, стоп-линия, 2.5, 6.16, 5.11.1, 5.13.1, 5.13.2,
  5.14, 5.16, 5.25, разметка 1.25) are named in words: the sign and marking appendix belongs to the sign
  lessons, so numbers stay out of this lesson's prose and are not counted twice.
- Полоса для маршрутных ТС in a населённом пункте with a выделенный участок за пределами — the city
  exceptions are stated once in the explanation and not drawn.
- Депо and the additional light section are described in the § 18.1 explanation; the light lesson's arrow
  forms already cover the first yielding case.
