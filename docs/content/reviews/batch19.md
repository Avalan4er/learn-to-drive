# Batch 19 review — lesson `l19-maneuvering` (theme maneuvers)

Reviewed 2026-12-01 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 8 «Начало движения, маневрирование»). Sixth batch of the knowledge-gap plan
(`tasks/todo.md` 33f).

## Sources used

- ПДД rules extract, chapter 8: 8.1 (signals before starting, lane change, turn (U-turn) and stopping —
  light indicators of the matching direction, or the hand when they are missing or broken; left turn /
  U-turn = stretched-out left arm or the right arm bent at the elbow at a right angle upwards; right turn
  = stretched-out right arm or the left bent; braking = arm raised upwards; before starting, yield to
  vehicles in motion and announce the intention — on a stationary vehicle the left indicator is switched
  on as for a lane change), 8.2 (given well in advance, stopped immediately after the maneuver, hand
  signal may end right before the maneuver, must not mislead; stopping by a flagging passenger — the right
  indicator, but at an intersection only after entering it; never switched on when no maneuver is planned,
  even where the road bends; the signal gives no priority), 8.4 (lane change — yield to parallel traffic
  that does not change direction; simultaneous lane changes — yield to the vehicle on the right), 8.5
  (extreme position on the carriageway meant for that direction before a turn or U-turn, except entering a
  roundabout; left turn and U-turn from same-level tram tracks of the traffic direction unless signs or
  markings prescribe otherwise, no obstruction of the tram; tracks at a different level — no lane change
  onto them), 8.6 (no ending up on the oncoming side when leaving the crossing; right turn as close as
  possible to the right edge; right turn from the rightmost lane into the rightmost lane, left turn onto
  any lane but the oncoming; on a reversible lane the rightmost lane regardless of direction), 8.7
  (oversized vehicle may depart from the extreme-position requirement with safety and no obstruction),
  8.8 (turn left or U-turn outside an intersection — yield to oncoming vehicles and to a tram of the same
  direction; when the width is insufficient — U-turn from the right edge or the right shoulder, yielding
  to both parallel and oncoming traffic; the middle of the carriageway may not be used), 8.9 (crossing
  trajectories with no order stated by the rules — yield to the vehicle approaching from the right), 8.10
  (deceleration lane — switch onto it in time and slow down only on it; acceleration lane — drive along it
  and merge, yielding to traffic on the road), 8.11 (U-turn forbidden at pedestrian crossings, in tunnels,
  on bridges, overpasses, viaducts and under them, at railway crossings, where the road is visible less
  than 100 m in at least one direction, at stops of маршрутные ТС), 8.12 (reverse allowed when safe and
  without obstruction, help of other people when needed; forbidden at intersections and where the U-turn is
  forbidden).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p70.png`
  … `p82.png` (рис. 52–54 on p70–71, рис. 55 и 56 on p72, рис. 62–64 on p75, рис. 65–66 on p76, рис. 67
  on p77, рис. 68–70 on p78, рис. 71–72 on p79, рис. 74–75 on p80, рис. 79 on p82). No book, author or
  page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `maneuver.signal-hand` | pass | § 8.1: hand gestures as in the clause (left turn or U-turn — stretched left arm or bent right arm; braking — arm raised). The scenario teaches the commentary: yield to vehicles in motion and announce the intention with the left indicator as for a lane change, or by hand when the indicators are broken. The «сигнал торможения» distractor is falsified: braking is not the signal for starting. |
| `maneuver.signal-timing` | pass after wording fix | § 8.2 and its commentary: заблаговременно, stop immediately after the maneuver, hand may finish right before it, no misleading; at a junction the right indicator only after entering it; never switched on when nothing is planned, even where the road bends; the signal gives no priority. Concept reworded («Заблаговременная подача сигнала и когда сигнал не нужен» → «Когда сигнал подаётся и когда его не включают»). |
| `maneuver.extreme-position` | pass | § 8.5 plus § 8.7: extreme position before a turn or U-turn, exception for entering a roundabout; left turn and U-turn from same-level попутные tram tracks, no obstruction of the tram, forbidden to merge onto tracks at a different level. The oversized-vehicle form covers § 8.7 — departure allowed only with safety and no obstruction, so «отступать от любых требований» and «с середины без условий» stay false. |
| `maneuver.turn-trajectory` | pass after asset fix | § 8.6 and commentary: no ending up on the oncoming side when leaving the crossing, right turn as close as possible to the right edge, reversible lane — the rightmost lane regardless of direction. The scene drew the trajectories mirrored, see the asset table. |
| `maneuver.lane-change-yield` | pass | § 8.4 and § 8.9: yield to parallel traffic moving without changing direction; simultaneous lane changes — yield to the vehicle on the right; when trajectories cross and the order is not stated, yield to the vehicle approaching from the right. The distractor «правило правой руки действует только на перекрёстках» is falsified by § 8.9 itself. |
| `maneuver.turn-left-outside` | pass | § 8.8: outside an intersection yield to oncoming vehicles and to a tram of the same direction (consistent with chapter 18, taught in the previous batch); when the width is insufficient — U-turn from the right edge or the right shoulder, yielding to parallel and oncoming traffic; the middle of the carriageway is not used. A solid divider line is not one of the § 8.11 bans, so «разворот запрещён всегда» stays false. |
| `maneuver.deceleration-lane` | pass | § 8.10: switch onto the deceleration lane in time and slow down only there; the acceleration lane is driven along and merged from, yielding to traffic on the road. The «полоса только для маршрутных машин» distractor stays false against the маршрутная полоса lesson, which marks that lane with the letter «А» — nothing like it is drawn here. |
| `maneuver.u-turn-reverse` | pass | § 8.11 and § 8.12: the six places where a U-turn is forbidden, reverse allowed when safe and without obstruction with the help of others when needed, forbidden at intersections and where the U-turn is forbidden. Pedestrian presence, an indicator, a passenger's help or an unregulated junction do not lift the bans. |

## Asset-vs-original comparison

The reference figures are perspective road views from the driver's seat; the shipped scenes are top-down
drawings from the shared template. The comparison checked what the rule turns on — which half of the
branching road the turn ends in, where the tram tracks sit relative to the divider, what crosses the
pedestrian crossing — not the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/man-hitchhiker-signal.svg` | fig. 55 (stop by a flagging passenger) | template match | the amber right-indicator arrow was removed: it was drawn lit while the car still stands before the junction, i.e. exactly the early signal the clause forbids; the drawing now shows the stopped car, the pedestrian with a raised arm and a car coming up the branching road |
| `scenes/man-lane-change.svg` | fig. 62 (simultaneous lane changes) | template match | the dashed trajectory no longer ends inside the grey car body — it stops short of its front edge |
| `scenes/man-tram-level-turn.svg` | fig. 65 and 66 (turn from same-level tram tracks) | template match, divergence recorded | a примыкающая дорога going up at the left was added and the turn arrow now ends there; before the fix the arrow ended mid-road in the oncoming lane and read as a diagonal crossing |
| `scenes/man-turn-right-edge.svg` | fig. 63 and 67 (right turn, forbidden trajectories) | mirrored, fixed | the white trajectory used to end past the branch's centre line, in the half that receives oncoming traffic, while the red one ran into the lawful half. Swapped: white now hugs the west edge of the branch and points down, red crosses the dashed centre into the east half with the red cross there; `<title>`, alt and licence row rewritten to match |
| `scenes/man-uturn-zebra.svg` | fig. 74 (U-turn at a pedestrian crossing) | template match | the red arc starts behind the car's rear edge instead of inside its body |
| `scenes/man-braking-lane.svg` | fig. 72 (deceleration lane) | template match | none; the lane is drawn at the right edge, separated by a dashed line |
| `scenes/man-reverse-junction.svg` | fig. 79 (reverse at an intersection) | template match | the red backward line starts behind the car's rear edge instead of inside its body |
| `scenes/roundabout.svg` (reused) | fig. 64 (entry to a roundabout) | template match | none in the drawing; the alt now names the ring car with its exit arrow, the blue entry car and the blue roundabout sign |
| `scenes/solid-line.svg` (reused) | fig. 70 (U-turn from the right edge) | template match | none |
| `scenes/left-shoulder.svg` (reused) | no figure — compared with the § 8.1 commentary | template match | alt no longer claims front markers on the two cars standing on the shoulder, since the asset has none |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Three blocking issues, all fixed here: the right-turn scene had the correct and the forbidden trajectories
mirrored (the drawing taught the opposite of the clause's rule about the oncoming side), Biome formatting of the
lesson file, and the two missing review records — this file and the «Lesson 19» section of
`docs/content/reviews/fact-check.md`. Minor findings fixed too: the lit indicator drawn before the
junction, two trajectories starting inside a vehicle body, two alts describing things the assets do not
draw, the missing примыкающая дорога in the tram-turn scene, the wording of the option that named the
wrong half of the branching road after the swap, and the parallelism of one concept. Facts, distractor
falsification against the roundabout, parking, lights and маршрутная полоса lessons, structure, option
uniqueness, language purity, asset presence and licensing, id uniqueness, registration and the coverage
mapping all passed.

## Checked against the checklist

- 2-3 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 7 new asset ids recorded in `src/content/assets/LICENSE.md`; the three reused assets were already listed.
- Lesson registered, `order` 19, `contentVersion` → `2026.12-batch19`; item ids use the `maneuver.` prefix.
- `npm run coverage:content`: chapter 8 «Начало движения, маневрирование» 12/12 clauses (was 1/12);
  total 103 of 198 действующих clauses (52%). The lesson names the lane-direction signs and marking 1.18
  in words, so the appendix sign and marking tally is unchanged. The mapping keys `"8.10"` stays quoted:
  unquoted `8.10` is the number `8.1` in JavaScript and silently overwrote the first mapping.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Signs and markings of lane direction (знаки направлений, движения по полосам, разметка 1.18) are named
  in words: the sign and marking appendix belongs to the sign lessons, so the numbers stay out of prose.
- Hand-signal gestures are described in words rather than drawn: the reference figures are windshield
  views of a driver's arm, and a top-down scene cannot show them honestly.
- Уступание при выезде на дорогу с прилегающей территории (§ 8.3) stays with the existing intersection
  lesson; it is not duplicated here.
