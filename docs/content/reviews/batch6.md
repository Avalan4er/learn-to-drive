# Batch 6 review — lesson `l7-speed-limits` (theme speed)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the
speed/distance extracts). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract for §§ 9.10–9.12 (distance, lateral interval, distance for overtaking) and §§ 10.1–10.5
  (speed limits, towing, prohibitions).
- Reference figure page for informational signs 5.1–5.6 rendered from the commented ПДД page
  (`.scratch/refs/pdd-commented-p136.png`).

## Items

| item | verdict | note |
|---|---|---|
| `speed.control` | pass | Speed must give constant control; when a danger the driver can see appears, speed is reduced up to a stop. The animals-on-the-road clause is the concrete case used in the scenario. |
| `speed.settlement-60` | **fix** | Distractor duplicated an option id (`c` twice) — restored `d`; wording of the «no sign» distractor rewritten so it does not contradict option `a`. |
| `speed.living-zone-20` | pass | 20 km/ч applies in living zones, bicycle zones and courtyard territories — the text form tests the whole list, so «только в жилых зонах» is a real error. |
| `speed.motorway-110` | pass | Cars, motorcycles and trucks ≤ 3.5 т: 110 on a motorway, 90 on other roads outside settlements. Distractor about one-way movement is the neighbouring sign 5.5 shape confusion. |
| `speed.towing-50` | **fix** | Alt said «серной прицеп» (typo) → «серый прицеп». Distractor `c` claimed a trailer is not a mechanical vehicle — kept, it is the exact misunderstanding the rule targets. |
| `speed.distance-overtake` | pass | Distance on a two-lane two-way road outside settlements must let an overtaking car merge back; exceptions: overtaking prohibited, dense traffic, organised convoy. |

## Asset-vs-original comparison

| asset | shape vs reference | verdict | fix applied |
|---|---|---|---|
| `signs/5.1.svg` | green rectangle, white border, white road pictogram with an overpass across it | match | green kept (not blue — 5.x informational signs other than «cars only» are green in the reference page) |
| `scenes/living-zone.svg` | yard with pavement, pedestrian figures, ball, 20 glyph at the entrance | template match | glyph drawn as a white circle in a red ring with the number, as in the reference photo of a 20-limit sign at a yard entrance |
| `scenes/tow-trailer.svg` | car + trailer coupled in one lane | template match | hitch line and trailer wheels added so the coupling reads |
| `scenes/overtake-gap.svg` | two lanes, gap between two cars in the same lane, overtaking car in the oncoming lane | template match | gap placed in the ego lane so the deciding detail (distance, not lateral interval) is visible |

## Checked against the checklist

- 2 forms per item, different kinds; 3–4 options, unique ids and texts, one answer.
- Alts describe the drawing only; no alt states the answer.
- Numbers paraphrased from the rules clauses; no book, author or page named in tracked files.
- All 4 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 7, `contentVersion` → `2026.11-batch6`; theme «Скорость и дистанция» now
  has content, so the Themes screen shows it with a progress bar instead of «пока нет уроков».

## Not shipped in this batch

- Bus/truck sub-limits (90 with seat belts, 70 for other buses, 60 for trucks carrying people and for
  organised children groups) and the 130/110 clause for roads marked 5.1/5.3 — deferred: they need a
  vehicle-class table rather than single-answer items.
- Passing islands and medians on the right (9.12) deferred to the maneuvers batch.
- Speed raised by regional decisions (note to 10.2) mentioned in the explanation only, not tested.
