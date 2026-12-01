# Batch 21 review — lesson `l21-overtaking-towing` (theme maneuvers)

Reviewed 2026-12-02 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapters 11 «Обгон, опережение, встречный разъезд» and 20 «Буксировка»). Eighth batch of the
knowledge-gap plan (`tasks/todo.md` 33h).

## Sources used

- ПДД rules extract, chapter 11: 11.2 (obгон forbidden when the vehicle ahead is itself overtaking or
  driving around an obstacle; when the vehicle ahead in the same lane gave a left-turn signal; when the
  vehicle behind you has begun to overtake; when at the end of the maneuver you cannot return to your
  earlier lane without danger or hindrance to the overtaken vehicle), 11.5 (overtaking past pedestrian
  crossings is done with the requirements for an unregulated crossing in mind), 11.6 (outside settlements,
  when overtaking or passing a slow, oversized or ≤30 km/ч vehicle is difficult, that driver must pull as
  far right as possible and, if needed, stop to let following vehicles pass), 11.7 (at a difficult
  oncoming meeting the driver on whose side there is an obstacle yields; on slopes marked by steep ascent
  and descent signs the vehicle going down yields, because starting on a climb is hard and the climbing
  vehicle must move without stopping). Definitions from the commentary: обгон is passing connected with
  entering the oncoming lane and returning, опережение is moving faster than a vehicle going the same way,
  объезд happens when a stationary object blocks the lane.
- ПДД rules extract, chapter 20: preamble (towing is used when further movement is impossible or
  pointless, towing a car with a trailer or an auto-train is not буксировка; hazard lights on the towed
  vehicle regardless of time of day, low beam on the towing one; when the hazard lights are broken a
  warning sign is fastened at the rear of the towed vehicle; speed not above 50 km/ч), 20.1 (rigid or
  flexible coupling needs a driver at the wheel of the towed vehicle, except when the rigid coupling
  construction makes the towed vehicle follow the towing trajectory — the triangle), 20.2 (people
  forbidden in a towed bus or trolleybus and in the body of a towed truck at a coupling; at partial
  loading people forbidden in the cab or body of the towed vehicle and in the body of the towing one;
  passengers in a towed car are allowed except at partial loading), 20.2(1) (the towing driver must have
  held driving rights for 2 or more years), 20.3 (flexible coupling 4–6 m, rigid coupling not more than
  4 m; the flexible link is marked with at least two warning devices carrying reflective stripes — flags
  or shields), 20.4 (towing forbidden for vehicles with non-working steering except partial loading, for
  two or more vehicles, for vehicles with a non-working brake system when their actual mass exceeds half
  of the towing vehicle's mass — below that only rigid coupling or partial loading, for two-wheel
  motorcycles without a sidecar and such motorcycles, and in icy conditions on a flexible coupling).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p95.png`
  … `p99.png` and `pdd-fingers-p134.png` … `p138.png` (рис. 92 и 93 on p96, рис. 94–96 on p97, рис. 97–100
  on p98, рис. 159 и 160 on p136, рис. 161 on p137). No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `overtake.not-when-ahead` | pass after wording fix | § 11.2: all four prohibitions in the explanation, «ни в одном из этих случаев» instead of the vague «из этих случаев». The «встречная полоса свободна» distractor is falsified by the clause itself — a free oncoming lane does not lift the bans. |
| `overtake.kind-of-manuver` | pass | § 11.5 and the definitions: обгон needs the oncoming lane and a return, опережение is only a higher speed, объезд needs a stationary object. Crossing form teaches § 14.2 through the reused drawing: if the car before an unregulated crossing slowed or stopped, cars behind it in the same direction slow or stop too. The «обогнать по встречной» distractor is doubly false (§ 11.4 bans overtaking at crossings). |
| `overtake.slow-vehicle-yields` | pass | § 11.6: outside settlements, slow / oversized / ≤30 km/ч vehicles pull as far right as possible and stop when needed. The truck-over-2,5-т distractor is § 9.4, not this rule. |
| `overtake.oncoming-meeting` | pass after prompt fix | § 11.7: obstacle side yields; on marked slopes the descending vehicle yields (climbing vehicle must start and move without stops). The prompt now says the meeting is difficult because of an obstacle on the lane, so «уступает тот, у кого препятствие» stays a clean falsifier for the slope case. |
| `tow.driver-and-experience` | pass | § 20.1 and § 20.2(1) in one item: the triangle coupling lets the towed car go without a driver because it repeats the towing trajectory; any other coupling needs one; the towing driver needs 2 or more years of rights. |
| `tow.people-in-towed` | pass | § 20.2: banned in a towed bus/trolleybus and in the body of a towed truck at a coupling; at partial loading banned in the cab or body of the towed vehicle and in the body of the towing one; passengers of a towed car are allowed at a coupling. |
| `tow.coupling-distance` | pass after grammar fix | § 20.3: flexible 4–6 м, rigid not more than 4 м, flexible link marked by at least two warning devices with reflective stripes. Prompt now says «между буксирующим и буксируемым». |
| `tow.forbidden-cases` | pass | § 20.4 and the preamble: steering (except partial loading), two or more vehicles, brake system above half the towing mass (below it — rigid or partial loading only), two-wheel motorcycles without a sidecar, icy roads on flexible coupling; hazard lights on the towed car, low beam on the towing one, warning sign when hazards are broken, 50 km/ч. The motorcycle-with-sidecar and auto-train options stay false against the clause and its commentary. |

## Asset-vs-original comparison

The reference figures are windshield views from the driver's seat; the shipped scenes are top-down drawings
from the shared template. The comparison checked what the rule turns on — where the signal arrow goes, whose
lane carries the obstacle, which car climbs and which descends, what sits between the two vehicles — not the
camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/ovk-ahead-turning-left.svg` | fig. 92 (car ahead signalling left) | template match | alt and licence row now say a two-way road with a dashed divider instead of «две полосы одного направления»: the amber arrow crosses the divider, which only reads correctly on a two-way road |
| `scenes/cross-ped-two-cars.svg` (reused) | fig. 94 style (crossing, queue) | template match | alt no longer places the zebra «в дальней половине» — the stripes span the whole carriageway, as the pedestrian lesson's alt already says |
| `scenes/ovk-slow-pull-right.svg` | fig. 97 area (pull to the right) | template match | none |
| `scenes/ovk-obstacle-meeting.svg` | fig. 98 (obstacle, oncoming meeting) | template match | alt and licence row swap the car and the object: the blue car sits behind the obstacle, approaching it, not before it |
| `scenes/ovk-slope-descent.svg` | fig. 99 and 100 (marked slope) | template match, extended | an obstacle added to the near lane ahead of the climbing car so the drawing matches the prompt; alt updated |
| `scenes/tow-rigid-triangle.svg` | fig. 159 (rigid coupling, «не более 4 м») | template match | none: triangle drawn between the bodies with its apex at the towed car, hazard dots at its rear |
| `scenes/tow-partial-loading.svg` | fig. 160 (partial loading) | template match | rear lamps unified to two amber dots, as in the other tow scenes |
| `scenes/tow-cable-flags.svg` | fig. 159/160 plus the commentary on флажки and щитки | template match | none: two white squares with red borders on the cable |
| `scenes/tow-ice-flex.svg` | fig. 161 style (prohibition cross) | template match | the red cross moved off the towed car onto the cable between the bodies |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: the two mandatory review records (this file and the «Lesson 21» section of
`docs/content/reviews/fact-check.md`) were missing. Minor findings fixed here: the one-direction wording
in the left-turn scene, the swapped car and obstacle in the meeting scene, the zebra described as sitting
in the far half, the slope prompt that left out the obstacle the clause needs, «буксирующими» →
«буксирующим», the vague «не разрешает обгон из этих случаев», a stray comma inside a parenthetical dash,
the red cross overlapping the towed car, and one-vs-two rear amber dots across the tow scenes. Facts,
distractor falsification against the maneuvers, speed, lights, pedestrian and lane-position lessons, alt
truthfulness, structure, option uniqueness, language purity, asset presence and licensing, id uniqueness,
registration and the coverage mapping all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 8 new asset ids recorded in `src/content/assets/LICENSE.md`; the reused asset was already listed.
- Lesson registered, `order` 21, `contentVersion` → `2026.12-batch21`; item ids use the `overtake.` and
  `tow.` prefixes.
- `npm run coverage:content`: chapter 11 «Обгон, опережение, встречный разъезд» 7/7 clauses (was 3/7);
  chapter 20 «Буксировка» 5/5 (was 0/5); total 123 of 198 действующих clauses (62%). Prose names the slope
  signs in words («знаками крутого подъёма и крутого спуска»), so the appendix sign and marking tally is
  unchanged. Mapping key `"20.2(1)"` stays quoted; plain numeric keys do not collide.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Slope sign numbers (1.13, 1.14) and the crossing marking stay paraphrased: the signs and markings
  appendix belongs to those lessons.
- § 11.1, § 11.3 and § 11.4 are already taught by the existing maneuvers lesson and § 10.4 (50 km/ч при
  буксировке) by the speed lesson; nothing is duplicated here.
- Coupling types (трос, труба, штанга) are described only as needed for the driver rule; the reference
  figures draw hardware the top-down template cannot show honestly.
