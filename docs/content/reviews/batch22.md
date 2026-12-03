# Batch 22 review — lesson `l22-carrying-people` (theme documents)

Reviewed 2026-12-03 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 22 «Перевозка людей» and chapter 5 «Обязанности пассажиров»). Ninth batch of the
knowledge-gap plan (`tasks/todo.md` 33i).

## Sources used

- ПДД rules extract, chapter 22: 22.1 (truck-bed carrying needs a licence for trucks held 3 or more
  years; more than 8 but not more than 16 people including cab passengers also needs the bus mark, more
  than 16 needs the bus licence), 22.2 (a board-platform bed may carry people when equipped per the
  admission rules; children are never allowed there), 22.2(1) (people on a motorcycle need a motorcycle
  licence held 2 or more years, on a moped a licence of any category held 2 or more years), 22.3 (the
  number of people in a truck bed, in a bus salon on an intercity, mountain, tourist or excursion route and
  in an organized children group may not exceed the number of equipped seating places), 22.4 (before the
  trip the truck driver instructs passengers about boarding, alighting and placement, and moves off only
  after confirming the safe carrying conditions), 22.5 (in a bed not equipped for carrying people only
  persons accompanying the cargo or going after its delivery may ride, with a seating place below the level
  of the boards), 22.6 (an organized children group goes in a bus marked with the «Перевозка детей» sign;
  the commentary adds that since 2014 only buses are allowed and that a driver approaching such a vehicle
  must slow down and take precautions), 22.7 (boarding and alighting only after a full stop, moving off
  only with closed doors, doors not opened until a full stop), 22.8 (people may not be carried outside the
  cab of a car, tractor or other self-propelled machine, on a cargo trailer, in a trailer-dacha, in the bed
  of a cargo motorcycle or outside the seating places the motorcycle construction provides — except in the
  bed of a truck with a board platform or in a bed-van — and not beyond the number set by the technical
  characteristics), 22.9 (children under 7 only in restraint systems matching weight and height; 7–11 in a
  system or a seat belt, on the front seat only in a system; children under 12 forbidden on a motorcycle's
  rear seat — already taught by the documents lesson).
- ПДД rules extract, chapter 5: 5.1 (buckled when the vehicle is equipped with belts, a fastened helmet on
  a motorcycle; boarding and alighting from the sidewalk or shoulder side after a full stop, from the
  carriageway side only when safe and without hindrance to others), 5.2 (may not distract the driver while
  moving, stand or sit on the boards or on cargo above the boards in a board-platform truck, open doors
  while the vehicle is moving).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p140.png` … `p143.png` (рис. 163 «Перевозка детей» on p141, рис. 164 child
  restraint on p142). No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `carry.truck-driver-years` | pass after prompt fix | § 22.1: three years of truck licence; the 8/16 thresholds counted together with cab passengers (12 in the bed + 2 in the cab = 14 needs the bus mark too). The scenario prompt no longer claims a seat count the drawing does not match. |
| `carry.truck-bed-equipment` | pass after fact fix | § 22.2, § 22.5 and § 22.8. The § 22.8 paraphrase was inverted: the dash exception swallowed the list, making trailers, tractor cabs and motorcycle beds look allowed. Rewritten so the exception covers only the board-platform bed and the bed-van, and every other place stays forbidden. |
| `carry.two-wheeler-years` | pass after asset fix | § 22.2(1): motorcycle driver needs two years of a motorcycle licence, a moped driver a licence of any category held two years. Riders were drawn in the oncoming half of a two-way road; moved to the right-hand lane, alt and licence row updated. |
| `carry.seats-limit` | pass | § 22.3: equipped seating places cap for a truck bed, a bus salon on the four route types and an organized children group. |
| `carry.boarding-and-doors` | pass after wording fix | § 22.7 and the boarding half of § 5.1: full stop before boarding and alighting, moving off with closed doors; sidewalk or shoulder side, carriageway side only when safe. Prompt rewritten to avoid the doubled «у». |
| `carry.instruct-before-moving` | pass after wording fix | § 22.4: instruct passengers about boarding, alighting and placement, move off only after confirming safe conditions — phrased with a full clause instead of a dangling participle. The invented «не больше 40 км/ч» distractor replaced by «если поездка короткая». |
| `carry.belts-and-passenger-bans` | pass after fact fix | § 5.1 and § 5.2: belts only where the construction provides them, a fastened helmet on a motorcycle; no distracting the driver while moving, no standing on boards or cargo above them, no opening doors on the move. The reused scene's alt said the motorcyclist rode in the far lane — the asset draws him in the same lane as the car, alt now matches. |
| `carry.children-group` | pass | § 22.6 plus the approach rule: only a bus marked «Перевозка детей», and an approaching driver slows down and takes precautions. The car distractor now says «группой», so it is clearly wrong for an organized group. |

## Asset-vs-original comparison

The reference figures are photographs; the shipped scenes are top-down drawings from the shared template.
The comparison checked what the rule turns on — where the seating places are, whose side of the road carries
people, which vehicle type carries the children sign — not the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/truck-bed-seated.svg` | рис. 162 area and § 22.3 (equipped seats) | template match | `<title>` no longer claims the seats sit «ниже бортов»: the drawing shows seats at bed level |
| `scenes/truck-bed-cargo-stand.svg` | § 5.2 (standing on cargo above the boards) | template match | cargo strip and the standing figure moved down so nothing crosses the divider line |
| `scenes/motorcycle-two-riders.svg` | § 22.2(1) (two helmeted riders) | lane corrected | riders moved from the oncoming half to the right-hand lane; alt and licence row updated |
| `scenes/boarding-side-sidewalk.svg` | § 5.1 commentary (sidewalk side) | template match | none: car stopped in the near lane, waiting passenger on the sidewalk strip |
| `scenes/bus-children-mark.svg` | рис. 163 (bus with hazard lights and the yellow «Перевозка детей» panel) | template match, divergence recorded | the reference bus is painted yellow with a white text panel; ours is a dark bus with an amber-yellow square carrying a child glyph and amber corner dots — the sign's shape and placement are kept, the body colour is the template's |
| `scenes/belt-and-helmet.svg` (reused) | § 5.1 belts and helmet | template match | motorcycle wheel dots moved inside the carriageway; alt corrected to the lane the asset actually draws |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: the § 22.8 paraphrase inverted the prohibition (it read as if trailers and motorcycle beds were
exceptions), the reused belt-and-helmet alt placed the rider in the wrong lane, and the two mandatory
review records were missing. Minor findings fixed too: the dangling participle in § 22.4, the doubled «у»
in a prompt, a seat count that did not match the drawing, the title claiming seats below the boards, wheel
dots outside the carriageway, riders on the wrong side of a two-way road, an invented speed distractor, the
car distractor for an organized children group, and the belt answer that omitted «когда ремни предусмотрены
конструкцией». Facts, distractor falsification against the documents, pedestrian, maneuvering and towing
lessons, alt truthfulness, structure, option uniqueness, language purity (licence categories paraphrased in
words, no Latin letters), asset presence and licensing, id uniqueness, registration and the coverage mapping
all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 5 new asset ids recorded in `src/content/assets/LICENSE.md`; the reused asset was already listed.
- Lesson registered, `order` 22, `contentVersion` → `2026.12-batch22`; item ids use the `carry.` prefix.
- `npm run coverage:content`: chapter 5 «Обязанности пассажиров» 2/2 (was 0/2); chapter 22 «Перевозка
  людей» 10/10 (was 1/10); total 134 of 198 действующих clauses (68%). Licence categories are named in words,
  so no bare sign or marking numbers appear in the prose and the appendix tally is unchanged. Mapping key
  `"22.2(1)"` stays quoted.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Licence category letters (C, D, A) are paraphrased as «грузовыми автомобилями», «автобусами»,
  «мотоциклами»: Latin letters would break the Cyrillic-only content check.
- § 22.9 (children in restraint systems) stays with the documents lesson; the government rules for
  organized children transport are referenced without quoting them.
- The bus body colour and the text panel of рис. 163 are not reproduced: the template draws a dark vehicle
  and a yellow square, divergence recorded above.
