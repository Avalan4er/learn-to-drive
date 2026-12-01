# Batch 20 review — lesson `l20-lane-position` (theme maneuvers)

Reviewed 2026-12-01 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 9 «Расположение транспортных средств на проезжей части»). Seventh batch of the
knowledge-gap plan (`tasks/todo.md` 33g).

## Sources used

- ПДД rules extract, chapter 9: 9.1 (lane count set by marking and lane signs, or by the drivers from the
  carriageway width, vehicle dimensions and required intervals; on a two-way road without a divider strip
  the oncoming side is the left half of the width, excluding local widenings — transition-speed lanes,
  extra climbing lanes, bus-stop bays), 9.1(1) (on any two-way road, driving on the lane meant for
  oncoming traffic is forbidden when it is separated by tram tracks, a divider strip, a solid single or
  double line, or a solid line with a dashed one on its left), 9.2 (four or more lanes: no entry onto the
  oncoming lane for overtaking or obstacle avoidance; left turns and U-turns where not forbidden), 9.3
  (three lanes, the middle used in both directions: entry only for overtaking, obstacle avoidance, left
  turn or U-turn; the extreme left lane forbidden in every case; the reversible-lane marking excepted),
  9.4 (outside settlements and on roads signed as a motorway or an illuminated road, or where more than
  80 km/h is allowed — keep as close as possible to the right edge; occupying left lanes while right ones
  are free forbidden; in settlements the most convenient lane; at heavy traffic with all lanes occupied a
  lane change only for a turn, U-turn, stop or obstacle avoidance; on roads with three or more lanes in a
  direction the extreme left only at heavy traffic and for a left turn or U-turn, and for trucks over
  2,5 т only for a left turn or U-turn), 9.5 (vehicles limited to 40 km/h or technically unable to reach
  it — extreme right lane, except obstacle avoidance, overtaking and merging before a left turn, U-turn or
  a permitted stop on the left side), 9.6 (tram tracks of the same direction on the left at carriageway
  level: allowed when all lanes of that direction are occupied and при объезде, левом повороте, развороте,
  without hindering the tram; oncoming tracks forbidden; through a junction forbidden when lane-direction
  signs stand before it), 9.8 (turning onto a road with reversible traffic — take the extreme right lane
  when leaving the crossing; merging only after confirming other lanes allow this direction), 9.9 (no
  driving on divider strips and shoulders, sidewalks and pedestrian paths except the parking, living-zone
  and pedestrian-group cases; mechanical vehicles except mopeds forbidden on cyclist lanes; mechanical
  vehicles forbidden on bike and bike-pedestrian paths; road-maintenance and municipal machines and the
  shortest approach for freight delivered to premises at the shoulder, sidewalk or pedestrian path allowed
  when no other approach exists, with safety ensured), 9.10 (a distance to the vehicle ahead that avoids a
  collision plus the necessary side interval; the interval grows with speed), 9.12 (guide islands, safety
  islands, bollards and road structures on the middle of a two-way road without a divider strip passed on
  the right unless signs or marking prescribe otherwise).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p83.png`
  … `p91.png` (рис. 81 и 82 и 83 on p85, рис. 84 on p86, рис. 85 и 86 и 87 on p87, рис. 88 on p88,
  рис. 89 on p90). No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `position.lane-count` | pass after wording fix | § 9.1, § 9.1(1) and § 9.12 in one item: the left half of a carriageway without a divider strip is the oncoming side, widenings not counted; the oncoming lane may not be entered whenever it is separated by tram tracks, a divider strip or a solid line (also a solid line with a dashed line to its left); islands, bollards and road structures in the middle are passed on the right. The «обгон тихоходной машины» distractor is falsified by § 9.1(1) itself. Option wording corrected to «не предписывают иное». |
| `position.multi-lane` | pass after fact fix | § 9.2 and § 9.3. The exception in § 9.3 was paraphrased wrong («разметка из наклонных прерывистых линий, которая полосы не разделяет»): that marking is the reversible-lane marking and it does divide opposing flows, so the wording now says «кроме разметки реверсивных полос» — without numbers. |
| `position.keep-right` | pass | § 9.4: keep right outside settlements and on motorway or illuminated roads and where over 80 km/h is allowed; left lanes may not occupy free right ones; in settlements the most convenient lane; heavy traffic — lane changes only for turns, U-turns, stops and obstacle avoidance; extreme left at three-plus lanes only at heavy traffic and for left turn/U-turn, trucks over 2,5 т only for left turn or U-turn. The settlement allowance falsifies «да на любой дороге». |
| `position.slow-vehicles` | pass after wording fix | § 9.5: both halves of the rule — speed that must not exceed 40 km/h and vehicles technically unable to reach it — now in the concept. Exceptions listed correctly; «остановка и стоянка на левой стороне всегда» stays false against the parking lesson, which allows the left side only in defined cases. |
| `position.tram-tracks` | pass | § 9.6: same direction, on the left, same level, all lanes occupied or при объезде/левом повороте/развороте, no hindrance to the tram; oncoming tracks forbidden; through a junction forbidden with lane-direction signs before it. Consistent with the chapter 8 and 18 tram lessons. |
| `position.reversible-turn` | pass | § 9.8: extreme right lane when leaving the crossing regardless of which signal is above the lane; merging only after confirming that other lanes allow this direction. Matches the reversible-signal lesson, which never sends a turning driver into the arrow lane. |
| `position.no-drive-where` | pass | § 9.9: bans on divider strips, shoulders, sidewalks and pedestrian paths, mechanical vehicles except mopeds on cyclist lanes, mechanical vehicles on bike and bike-pedestrian paths; the maintenance/municipal machines and shortest freight approach exception needs the absence of another approach and safety, so the blanket distractor stays false. |
| `position.distance-interval` | pass after prompt fix | § 9.10 and its commentary: distance avoiding a collision plus the side interval; the interval increases with speed. The prompt was rewritten to describe the reused drawing honestly — the overtaking car is ahead in the far lane, not alongside. |

## Asset-vs-original comparison

The reference figures are perspective road views; the shipped scenes are top-down drawings from the
shared template. The comparison checked what the rule turns on — which half of the road is oncoming, which
lane is shared by both directions, which lane is free, on which side of the island the car passes — not the
camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/pos-no-divider.svg` | fig. 18 and 19 (a road without markings, divided in halves) | template match | none: blue car facing right in the right half, grey car facing left in the left half, no lines drawn |
| `scenes/pos-island-right.svg` | fig. 89 (island with bollards on the middle of the carriageway) | template match | bollards moved inside the red island strip: they used to stand above it and overlapped the oncoming car; alt and licence row updated |
| `scenes/pos-three-lane-middle.svg` | fig. 81 and 82 (middle lane for overtaking, forbidden extreme left) | template match | none: two dashed lane lines, middle lane empty, dashed trajectory into it from the blue car, oncoming car in the far lane |
| `scenes/pos-left-when-right-free.svg` | fig. 83 and 84 (keep to the right edge) | template match | none: blue car in the far lane, near lane empty |
| `scenes/pos-slow-right-lane.svg` | fig. 85 (slow vehicle in the extreme right lane) | template match | alt no longer claims the vehicle stands «у правого края»: it sits in the near lane, which is what «крайняя правая полоса» means |
| `scenes/pos-on-sidewalk.svg` | no figure — compared with the § 9.9 commentary | template match | none: car drawn on the sidewalk strip below the carriageway |
| `scenes/route-tram-nojunction.svg` (reused) | fig. 87 (oncoming tram tracks forbidden) | template match | none |
| `scenes/tl-reversible-x.svg` (reused) | reversible signals | template match | none |
| `scenes/overtake-gap.svg` (reused) | fig. 88 (distance and interval) | template match | none in the drawing; the new alt states the far-lane car faces the same direction as the pair, which is the overtaker, and the existing alts in the speed and lights lessons stay accurate |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: the coverage table's `9.11` key needed its quotes removed (Biome reformats quoted numeric keys
that round-trip, so the lint gate was red), the § 9.3 exception was paraphrased wrong — the excepted
marking is the reversible-lane one, not «наклонные прерывистые линии» — and the two mandatory review
records (this file and the «Lesson 20» section of `docs/content/reviews/fact-check.md`) were missing. Minor
findings fixed too: «иной объезд» → «иное», the concept that dropped the speed-limit half of § 9.5, the alt
that placed the slow vehicle «у правого края», and the distance-scene prompt that described an overtaker the
drawing does not show alongside. Facts, distractor falsification against the parking, lights, intersection
and maneuvering lessons, alt truthfulness, structure, option uniqueness, language purity, asset presence
and licensing, id uniqueness, registration and the coverage mapping all passed.

## Checked against the checklist

- 2-3 forms per item, different kinds; image forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 6 new asset ids recorded in `src/content/assets/LICENSE.md`; the three reused assets were already listed.
- Lesson registered, `order` 20, `contentVersion` → `2026.12-batch20`; item ids use the `position.` prefix.
- `npm run coverage:content`: chapter 9 «Расположение транспортных средств на проезжей части» 13/13
  clauses (was 2/13); total 114 of 198 действующих clauses (58%). Prose contains no bare sign or marking
  numbers — marking 1.1/1.3/1.11/1.9 and the lane signs are paraphrased in words, so the appendix tally is
  unchanged. Mapping keys `"9.1(1)"` and `"9.10"` stay quoted; `9.11` is unquoted.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Exact marking names (1.1, 1.3, 1.11, 1.5, 1.9) and the lane-direction signs stay paraphrased: the
  markings and signs appendix belongs to those lessons.
- The § 9.11 requirement for slow and long vehicles over 7 м is already taught in the speed lesson; it is
  not duplicated here.
- «Интенсивность движения» is not defined in law (commentary in § 9.4); the lesson states the rule without
  trying to quantify it.
