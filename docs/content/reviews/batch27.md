# Batch 27 review — lesson `l27-highways` (theme «Скорость и дистанция»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the assets and the rules
extract of chapter 16 «Движение по автомагистралям»). Thirteenth batch of the knowledge-gap plan
(`tasks/todo.md` 33m).

## Sources used

- ПДД rules extract, chapter 16: 16.1 (on motorways forbidden: movement of pedestrians, persons using
  individual mobility devices, domestic animals, bicycles, mopeds, tractors and self-propelled machines
  and other vehicles whose design speed or condition is below 40 km/h; movement of trucks with a permitted
  maximum mass above 3.5 t further than the second lane from the right; stopping outside special parking
  areas; U-turn and entry into the technological gaps of the divider; reversing — the commentary adds that
  driving instruction is forbidden and that the gaps serve road maintenance, repair and emergency
  services), 16.2 (on a forced stop on the carriageway the driver must mark the vehicle per the requirements
  of section 7 and take measures to move it onto the lane meant for that, right of the line marking the
  carriageway edge), 16.3 (the requirements of the section also apply to roads marked as «Дорога для
  автомобилей»; the commentary adds the lower speed regime, the possible absence of a divider and
  grade-separated interchanges and the absence of a mandatory main-road status).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p124.png` … `p127.png` (рис. 146 — the truck beyond the second lane, рис. 147 —
  the U-turn into a technological gap, рис. 148 — reversing, рис. 149 — the forced stop with the warning
  triangle, рис. 150 — the «Дорога для автомобилей» sign and such a road). No book, author or page is named
  here.

## Items

| item | verdict | note |
|---|---|---|
| `hw.who-forbidden` | pass | § 16.1 first bullet: pedestrians, individual mobility devices, domestic animals, bicycles, mopeds, tractors, self-propelled machines and vehicles below 40 km/h. The 30 and 50 km/h distractors are false; the «any speed» distractor contradicts the clause. |
| `hw.trucks-second-lane` | pass | § 16.1 second bullet: trucks above 3.5 t not further than the second lane from the right. The drawing shows the banned position crossed out and a car in the right lane, so the scenario does not contradict the answer. |
| `hw.stopping-and-gaps` | pass | § 16.1 third and fourth bullets plus the commentary: stopping only in special areas, no U-turn and no entry into the technological gaps, which serve maintenance, repair and emergency services. The «для разворота» and «для объезда затора» distractors are false. |
| `hw.reversing-and-training` | pass | § 16.1 last bullet and the commentary: reversing and driving instruction forbidden. The instructor distractor is false; the «обозначен знаком» distractor refers to § 21 training rules, which do not apply on a motorway. |
| `hw.forced-stop` | pass | § 16.2: mark the vehicle per section 7 and take measures to move it onto the lane right of the carriageway edge line. The drawing shows the hazard lights and the warning triangle, matching рис. 149. |
| `hw.road-for-cars` | pass | § 16.3 and the commentary: the section also applies to roads marked «Дорога для автомобилей»; lower speed regime, possible absence of a divider and grade-separated interchanges, no mandatory main-road status. The speed numbers are not quoted because the extract lost them; the paraphrase keeps the comparison. |

## Asset-vs-original comparison

The reference figures are photographs and one sign plate; the shipped scenes are top-down drawings from the
shared template. The comparison checked what the rule turns on — which lane the truck may not occupy, where
the technological gap is, what a forced stop looks like — not the camera angle. The sign plate was drawn from
the ГОСТ shape shown in рис. 150. Renders in `.scratch/render/`, reference pages in `.scratch/refs/`.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/hw-slow-forbidden.svg` | § 16.1 first bullet (bicycles forbidden) | template match | motorway template with a light divider band and three lanes per side so the drawing reads as a motorway, not a two-way road |
| `scenes/hw-truck-lanes.svg` | рис. 146 (truck beyond the second lane) | contrast fixed | the truck was grey on grey and disappeared under the cross; the body is now dark with a white outline and the cross was widened |
| `scenes/hw-stopping-gaps.svg` | рис. 147 (technological gap in the divider) | template match | the divider band is broken by an empty stretch with a maintenance vehicle inside it |
| `scenes/hw-reverse-cross.svg` | рис. 148 (reversing) | redrawn | the first draft drew a reverse arrow under the cross, which read as a blob; now the car is crossed out as in the reference |
| `scenes/hw-forced-stop.svg` | рис. 149 (forced stop, warning triangle) | template match | hazard dots on the car and a red triangle on the carriageway behind it |
| `signs/5.3.svg` | рис. 150 (sign plate) | shape match | blue rectangle with a white border and a white car seen from the front, ink centred (dx 0, dy 0) |

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. No
blocking findings. Minor findings fixed in this batch: the maintenance truck in `hw-stopping-gaps` overhung the
technological gap by 6 px and now fills it exactly; the bicycle rider in `hw-slow-forbidden` straddled the lane
boundary and was shrunk into the near right lane; the sign plate lost the two wheels under the car body that
рис. 150 shows and they were added back. Two findings needed no change: the forced-stop triangle is schematic
(no distance is claimed in the text or alt, as in `accident-triangle.svg`), and the «меньший скоростной режим»
paraphrase was confirmed safe — it is the source's own wording and the numbers lost in the extract are visible
on the rendered reference page.

Facts and modality for all six items, the lane geometry of the truck scene (the crossed-out truck really is in
the third lane from the right), distractor falsification against the speed, lane-position, training, stopping,
lights, pedestrians, bicycle, СИМ and horse-vehicle lessons, alt truthfulness against the six renders, structure,
option uniqueness, language purity (no Latin, no СИМ), asset presence and licensing, id uniqueness, registration
and the coverage mapping all passed. The reviewer confirmed the sign plate is counted honestly by the coverage
counter (asset-drawn signs 12 → 13) and that the prose carries no bare sign or clause numbers.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- 6 new asset ids recorded in `src/content/assets/LICENSE.md` (five scenes and the sign plate).
- Lesson registered, `themeId` `speed`, `order` 27, `contentVersion` → `2026.12-batch27`; item ids use the
  `hw.` prefix.
- `npm run coverage:content`: chapter 16 «Движение по автомагистралям» 3/3 (was 0/3); total 167 of 198
  действующих clauses (84%). Clause numbers are named in words, so the clause prose does not inflate the
  appendix tally; the sign plate adds one honestly drawn sign (asset-drawn signs 12 → 13).

## Not shipped in this batch

- The speed numbers for roads marked «Дорога для автомобилей» are not quoted: the extract lost them and the
  clause itself does not state them, so the lesson keeps the comparison «меньший скоростной режим».
- Signs for the parking areas (the numbers named in § 16.1) are not drawn; the lesson says «специальные
  площадки для стоянки» in words.
- рис. 146 and рис. 150 are photographs of real roads; the shipped scenes are schematic top-down drawings.
