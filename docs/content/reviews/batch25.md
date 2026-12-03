# Batch 25 review — lesson `l25-mopeds-sim` (theme «Другие участники движения»)

Reviewed 2026-12-04 by the author of the batch (fresh read of the lesson file, the assets and the rules
extract of chapter 24). Second lesson of `tasks/todo.md` 33k; it carries the СИМ, мопед and the shared bans of
chapter 24, the bicycle places and ages being in `l24-bicycles`.

## Sources used

- ПДД rules extract, chapter 24: 24.2(1) (persons older than 14 on an individual mobility device: pedestrian
  zone when the device's mass does not exceed 35 kg; sidewalk or pedestrian path at the same mass and either when
  the bicycle and bicycle-pedestrian paths and the lane are absent or impossible to use, or when the person
  accompanies a child under 14 on a device or a bicycle rider under 14; shoulder when the paths, the lane, the
  sidewalk and the pedestrian path are absent or impossible to use; the right edge of the carriageway only when
  all of those surfaces are absent or impossible to use, the road permits vehicles up to 60 km/h and bicycles,
  and the device has a brake, a sound signal, white reflectors in front, orange or red ones at the sides, red ones
  behind and a white headlamp or lantern in front), 24.6 (speed not over 25 km/h; if movement on a sidewalk,
  pedestrian path, shoulder or inside pedestrian zones, including bicycle paths inside them, endangers or hinders
  pedestrians, a bicycle rider must dismount and follow the pedestrian rules, a person on a device must dismount or
  slow down to pedestrian speed; pedestrians have priority in every combined movement), 24.7 (moped drivers: right
  edge of the carriageway in one row or the lane for bicycle riders; the shoulder is allowed when it does not
  hinder pedestrians), 24.8 (bans: steering without holding the handlebar with at least one hand, cargo sticking
  more than 0,5 m beyond the dimensions or hindering steering, passengers when the equipment or design does not
  provide for them, children under 7 without specially equipped places, turning left or turning around on tram
  roads and on roads with more than one lane in that direction except where left turns are permitted from the right
  lane and except roads in bicycle zones, riding without a fastened motor helmet for moped drivers, crossing the
  road by pedestrian crossings; the commentary adds that a bicycle rider must dismount for such a turn), 24.9
  (towage of bicycles, devices and mopeds and towage by them is forbidden except a trailer designed to be used
  with that vehicle), 24.11 (in a bicycle zone bicycle riders and persons on devices have priority over mechanical
  vehicles and may use the whole width of the carriageway for that direction; pedestrians may cross it anywhere).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p146.png` … `p151.png`. Chapter 24 prints no figures. No book, author or page is
  named here.

## Items

| item | verdict | note |
|---|---|---|
| `sim.pedestrian-surfaces` | pass after two fixes | § 24.2(1): the 35 kg limit, the sidewalk and pedestrian path conditions, the accompanying case (participle now agrees — «ребёнка до 14 лет, использующего средство»), and the shoulder case was added, since the mapping claims the whole clause. |
| `sim.road-edge-conditions` | pass after asset fix | § 24.2(1): all four conditions stated as simultaneous, including the reflector colours (white in front, orange or red at the sides, red behind) and the white headlamp. The question asked about a device while the drawing showed a bicycle, so a new scene `sim-edge.svg` draws the device at the right edge. |
| `sim.speed-and-pedestrians` | pass after scope fix | § 24.6: 25 km/h, dismount or pedestrian speed, pedestrians have priority. The explanation now names bicycle paths inside pedestrian zones, as the clause does. |
| `moped.lane-and-shoulder` | pass | § 24.7: right edge in one row or the lane for bicycle riders, the shoulder only when pedestrians are not hindered. The sidewalk is offered as a distractor and is genuinely forbidden for a moped. |
| `moped.helmet-and-hands` | pass after distractor fix | § 24.8: holding with at least one hand is allowed, the fastened motor helmet is obligatory for moped drivers. The «ближний свет» distractor was replaced by «дальние фары» — § 19.5 requires daytime running lights or low beams on every moving vehicle except bicycles, so the original distractor was true on a daylight drawing. |
| `bike.turn-and-crossing-bans` | pass | § 24.8 and its commentary: left turns and turnarounds forbidden on tram roads and roads with more than one lane in that direction, the exceptions named in the clause, crossing by pedestrian crossings forbidden, so «развернуться на пешеходном переходе» is a false option; the answer to the tram-road question is dismounting. |
| `bike.towing` | pass after distractor fix | § 24.9: towage of bicycles, devices and mopeds and towage by them forbidden; the trailer designed for use with the bicycle is the exception. The «if the trailer is empty» option was replaced by «любой прицеп» — the clause does not depend on the load. |
| `bike.zone-priority` | pass | § 24.11: priority over mechanical vehicles, the whole width of the carriageway, pedestrians may cross anywhere. The clause numbers the rule cites are paraphrased in words, so the appendix tally stays as it is. |

## Asset-vs-original comparison

Chapter 24 prints no figures, so the comparison is against the clause text: which surface the rule names and
whether the equipment the answer relies on is visible. Renders in `.scratch/render/`, reference text pages in
`.scratch/refs/`.

| asset | clause it illustrates | verdict | fix applied |
|---|---|---|---|
| `scenes/sim-sidewalk.svg` | § 24.2(1), § 24.6 (device on a sidewalk) | template match | the question asks about hindering pedestrians while the strip was empty — a standing pedestrian figure was added and the alt names it |
| `scenes/sim-edge.svg` | § 24.2(1) (right edge of the carriageway) | new asset | drawn after the review, so the device question no longer borrows the bicycle drawing; the device glyph is the same dark wheel dots and deck line as `sim-sidewalk` without the sidewalk strip |
| `scenes/moped-edge.svg` | § 24.7, § 24.8 (right edge, helmet) | template match | the rider carries a round dark helmet, which is the detail the equipment answer relies on |
| `scenes/bike-turn-left-forbidden.svg` | § 24.8 (left turn on a multi-lane road) | template match | the near half is divided by a second dashed line, so the drawing shows the two lanes the ban depends on; the dashed red line crosses the divider and ends in a red cross |
| `scenes/bike-tow-crossed.svg` | § 24.9 (towage ban) | template match | short dark line behind the bicycle with a red cross over it |
| `scenes/bike-zone-band.svg` | § 24.11 (bicycle zone priority) | reused, glyph corrected | the pedestrian figure removed from the blue glyph (see `batch24.md`), the prompt now says «правее них механическое транспортное средство» |

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: the towing distractor that § 24.9 makes legal, the lighting distractor that § 19.5 makes legal, and the
missing review records. Minor findings fixed in this lesson: the untaught shoulder case of § 24.2(1), the missing
bicycle-paths-in-pedestrian-zones scope of § 24.6, the participle agreement in the accompanying case, the invented
«механическая машина», the device question drawn with a bicycle, the empty sidewalk in a question about
pedestrians. Facts, the other distractors checked against the lane, crossing, maneuvering, towing, lights, speed,
documents and carrying-people lessons, alt truthfulness, structure, option uniqueness, language purity (СИМ written
out in words, no Latin), asset presence and licensing, id uniqueness across both lessons and the coverage mapping
all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- 5 asset ids used by this lesson are recorded in `src/content/assets/LICENSE.md` (`bike-zone-band` is shared
  with `l24-bicycles`).
- Lesson registered, `themeId` `others`, `order` 25, `contentVersion` → `2026.12-batch24`.
- `npm run coverage:content`: chapter 24 13/13 together with `l24-bicycles`; total 158 of 198 действующих clauses
  (80%). Clause numbers paraphrased in words, appendix tally unchanged (drawn signs 12, markings 5).

## Not shipped in this batch

- § 24.11's references to the lane-position and pedestrian clauses are paraphrased in words rather than cited,
  because bare clause numbers in prose inflate the coverage counter.
- The device equipment (brake, sound signal, reflector colours, headlamp) is taught as a list, not drawn: the
  scene shows the placement, not the equipment.
- § 24.8's cargo and passenger bans are covered inside `bike.turn-and-crossing-bans`; a separate cargo item for
  bicycles is not added.
