# Batch 17 review — lesson `l17-pedestrians` (theme intersections)

Reviewed 2026-12-01 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 4 «Обязанности пешеходов»). Fourth batch of the knowledge-gap plan
(`tasks/todo.md` 33d).

## Sources used

- ПДД rules extract, chapter 4: 4.1 (where pedestrians move — тротуар, пешеходная и велопешеходная
  дорожка, обочина, край проезжей части навстречу транспорту; коляски и ведущие велосипед — по ходу;
  световозвращающие элементы), 4.2 (organized pedestrian columns: four abreast, right side, escorts with
  red flags, front white / rear red lamps; children groups only in daylight, with adults), 4.3 (cross at
  pedestrian crossings, underground or overground; at intersections along the sidewalk line; diagonal only
  with marking 1.14.3; outside a crossing — at a right angle where the road has no divider strip or railing
  and is well visible), 4.4 (follow the regulator or pedestrian light, otherwise the traffic light), 4.5
  (assess distance and speed before stepping onto the carriageway; outside a crossing — no obstruction of
  traffic and stepping out from behind a vehicle or obstacle that limits the view), 4.6 (do not linger on
  the carriageway; stop on a safety island or the line dividing opposing flows), 4.7 (refrain from crossing
  when a vehicle with a blue — or blue and red — beacon and a special sound signal approaches; clear the
  carriageway immediately), 4.8 (wait for a маршрутное ТС or taxi only on a raised boarding platform,
  otherwise on the sidewalk or shoulder; step onto the carriageway only after the vehicle has stopped).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p52.png`
  … `p56.png` — fig. 29 (pedestrians crossing at an intersection along the sidewalk line, p53) and
  fig. 30 (a road where trees, bushes and a vehicle on the stop limit the driver's view, p55). No book,
  author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `walk.edge-oncoming` | pass after wording fix | § 4.1: sidewalks, pedestrian and bike-pedestrian paths, otherwise shoulders; with none of them — one row along the edge of the carriageway, on a road with a divider strip along its outer edge, walking towards traffic; persons in wheelchairs and people leading a bicycle, moped, motorcycle or СИМ go with the traffic; bulky items and wheelchairs may use the carriageway edge when they hinder others on the sidewalk; reflective elements recommended, obligatory outside settlements. Two grammar errors fixed («пешеход уступают», the reflective sentence now names переход дороги and движение по обочине as in the clause). |
| `walk.column-flags` | pass | § 4.2: only in the direction of traffic, on the right side, no more than four abreast; escorts with red flags ahead and behind on the left side of the column; in darkness lamps instead — white in front, red at the rear. Children groups: sidewalks and pedestrian paths only, shoulders where there are none, daylight only, accompanied by adults. |
| `walk.cross-at-crossing` | pass | § 4.3: cross at pedestrian crossings (underground or overground); where there is none — at intersections along the line of sidewalks or shoulders; diagonal on a regulated intersection only with marking 1.14.3; outside a crossing and an intersection — at a right angle to the carriageway edge on stretches without a divider strip or railings, where the road is well visible both ways; bicycle zones excepted. |
| `walk.ped-signal` | pass | § 4.4: where traffic is regulated, follow the regulator or a pedestrian light, and where there is none — the traffic light. The regulator-over-light precedence is the one taught in the traffic-light lesson (§ 6.15), so the text form's answer is consistent across lessons. |
| `walk.behind-obstacle` | pass after prompt fix | § 4.5: on a crossing step out only after judging the distance and speed of approaching vehicles; outside a crossing additionally no obstruction of traffic and no stepping out from behind a stopped vehicle or other obstacle limiting the view. Prompt typo «за длиной стоящей машиной» → «за длинной стоящей машиной». The tempting distractor «на переходе машины обязаны уступить» is falsified by the clause itself: the yield duty does not give the pedestrian the right to step out without checking. |
| `walk.island-stop` | pass after punctuation fix | § 4.6: no lingering or stopping on the carriageway unless it is for safety; those who did not finish crossing stop on a safety island or on the line dividing opposing flows and continue only after checking safety and with regard to the light (regulator). Comma added before the participle phrase. |
| `walk.special-refrain` | pass after distractor fix | § 4.7: refrain from crossing when a vehicle with a blue (blue-and-red) beacon and a special sound signal approaches; if already on the carriageway — clear it immediately. Distractor b no longer offers the safety island (reaching it could be argued as satisfying «освободить проезжую часть»); it now says «продолжить переход, когда машина поравняется», and «снизить шаг» became «не торопясь закончить переход». |
| `walk.wait-platform` | pass after wording fix | § 4.8: wait for a маршрутное ТС and taxi only on a raised boarding platform above the carriageway, otherwise on the sidewalk or shoulder; at stops without a platform step onto the carriageway for boarding only after the vehicle has stopped, and after alighting leave it without lingering. The scene has a platform, so the answer now states the boarding-from-the-carriageway case explicitly instead of blending the two rules; a grammar slip «проезжей часть» fixed. |

## Asset-vs-original comparison

The reference figures are perspective road views; the shipped scenes are top-down drawings from the
shared template. The comparison checked what the rule turns on — where the pedestrian walks, which lane
the traffic occupies, what blocks the view, what the beacon shows — not the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/walk-edge-oncoming.svg` | no figure in the reference pages — compared with the § 4.1 wording | template match | pedestrian sits at the outer edge of the near lane ahead of an approaching car, so the head-on meeting the rule requires is visible |
| `scenes/walk-column-flags.svg` | no figure — compared with the § 4.2 wording | template match | four figures abreast in the near lane, two escorts with red flag squares at the inner edge of the lane, one ahead and one behind the row |
| `scenes/walk-cross-at-intersection.svg` | fig. 29 (crossing at an intersection along the sidewalk line) | template match | pedestrian moved to the left half of the side road and the grey car to its right half: before the fix the car approaching the junction occupied the same half as the pedestrian, contradicting right-hand traffic |
| `scenes/walk-behind-bus.svg` | fig. 30 (view limited by trees and a vehicle standing at the stop) | template match, divergence recorded | the original shows an oncoming vehicle in the far lane; this drawing puts the second car behind the stopped one in the same lane, which is the § 4.5 hazard from the pedestrian's side — the pedestrian hides behind the stopped vehicle and cannot see traffic coming from the left |
| `scenes/walk-island.svg` | no figure — compared with the § 4.6 wording | template match | grey rounded island across the divider line with the pedestrian on it, a car approaching in each lane |
| `scenes/walk-special-approach.svg` | no figure — compared with the § 4.7 wording | template match | the blue and red beacon bars moved inside the car body (they floated above it and read as detached), the pedestrian waits on the sidewalk at a zebra, so the tempting «машины обязаны уступить» distractor stays falsified |
| `scenes/walk-wait-platform.svg` | no figure — compared with the § 4.8 wording | template match | raised grey boarding platform outlined in white at the carriageway edge with two waiting figures, bus stopped beside it; the yellow zigzag was removed because in the drawing it sat away from the bus's stopping place |
| `scenes/tl-ped-silhouette.svg` (reused) | pedestrian-signal housing figure | template match | none; the alt describes both circles as drawn |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Five blocking issues, all fixed here: subject-verb disagreement («пешеход уступают»), a typo in the
prompt («за длиной стоящей машиной»), a case slip («освободить проезжей часть»), and the two missing
review records — this file and the «Lesson 17» section of `docs/content/reviews/fact-check.md`. Minor
findings fixed too: the participle comma in § 4.6's explanation, the reflective-elements wording that
dropped «при переходе дороги», the borderline island distractor in § 4.7, the fused § 4.8 answer, the
detached beacon bars, the side-road car occupying the pedestrian's half, the misplaced zigzag, and the
stale content version in `docs/design/screens.md`. Clause checks (§ 4.1–4.8), distractor falsification
against the crossing and traffic-light lessons, alt truthfulness, structure, option uniqueness, language
purity, asset presence and licensing, id uniqueness, registration and the coverage mapping all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 7 new asset ids recorded in `src/content/assets/LICENSE.md`; the reused asset was already listed.
- Lesson registered, `order` 17, `contentVersion` → `2026.12-batch17`; item ids use the `walk.` prefix.
- `npm run coverage:content`: chapter 4 «Обязанности пешеходов» 8/8 clauses (was 0/8); total 84 of 198
  действующих clauses (42%). Prose keeps no bare «4.4–4.7» style reference, so the appendix sign tally is
  not inflated by this lesson.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Passenger duties (§ 5) — batch 33e.
- Пешеходные переходы with подземный/надземный signs 6.6 and 6.7 named by number: § 4.3 names them, but the
  sign appendix belongs to the sign lessons, so the wording here stays without numbers.
- Велосипедные зоны exception is stated in the explanation but not drawn — the zone assets are in the
  markings lesson.
