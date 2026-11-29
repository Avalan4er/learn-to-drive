# Batch 7 review — lesson `l8-maneuvers` (theme maneuvers)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets, the rules
extracts §§ 11.1–11.4 and 12.1–12.2). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: overtaking (§§ 11.1–11.4), stopping and standing (§§ 12.1–12.2).
- Reference figure page for prohibition signs 3.16–3.22 rendered from the commented ПДД page
  (`.scratch/refs/pdd-commented-p130.png`) — includes sign 3.20.

## Items

| item | verdict | note |
|---|---|---|
| `maneuver.overtake-start` | **fix** | Alt described the grey car as «попутная серная машина» (typo + wrong lane): the drawing has the slow car in the right lane and the blue overtaking car alongside it. Rewritten to say which lane each car is in. |
| `maneuver.overtake-not-hinder` | **fix** | Prompt contained stray English («С behind»); the scenario also had no image — content validation requires it, so `scenes/overtaking-me.svg` was added. |
| `maneuver.overtake-forbidden` | **fix** | Explanation had a grammar slip («на регулируемыми перекрёстках») → «на регулируемых перекрёстках». Distractor «выезд на встречную полосу вообще» is kept: that is sign 3.1, a real neighbour. |
| `maneuver.overtake-crossing` | **fix** | Prompt said «огоны свободны» (typo) → «сигналы не горят, движение свободное». The after-crossing clause verified against the signs/markings extract: the prohibition covers the crossing itself and 100 m before it, after the crossing overtaking is allowed unless signs or marking forbid it. |
| `maneuver.stop-shoulders` | pass | Right shoulder always (where stopping is allowed); left side only in settlements on roads with one lane per direction without tram tracks in the middle, and on one-way roads. Distractor about trucks only covers the loading clause for one-way roads. |
| `maneuver.forced-stop-warning` | **fix** | Prompt said «заdanger поворотом» → «на участке с ограниченной видимостью, где остановка запрещена». Scene shows the car without the warning sign, so the answer is not drawn away. |

## Asset-vs-original comparison

| asset | shape vs reference | verdict | fix applied |
|---|---|---|---|
| `signs/3.20.svg` | white disc, red ring, black car glyph + red car glyph | match | ink centred (172×172, dx=0 dy=0) |
| `scenes/overtake-blocked.svg` | ego in the left lane, slow car in the right lane, oncoming car ahead in the left lane | template match | lane positions stated in the alt |
| `scenes/overtaking-me.svg` | ego in the right lane, overtaker ahead in the left lane, same direction | template match | added because the scenario form needs an image |
| `scenes/railroad-crossing.svg` | rails across the road, post with two red round signals, striped half-barrier | template match | stray Chinese words in the `<title>` removed |
| `scenes/left-shoulder.svg` | one lane per direction, no tram tracks, parked cars on the left strip | template match | stray Chinese words in the `<title>` removed |
| `scenes/forced-stop.svg` | car at the right edge of the carriageway, road behind free | template match | warning triangle removed from the drawing (it is the answer) |

## Checked against the checklist

- 2 forms per item, different kinds; scenario forms all carry an image and alt — content validation green.
- Options unique in text and id, exactly one answer; full unit suite green (95 tests).
- Alts describe the drawing only, never the answer.
- Facts paraphrased from the rules clauses; no book, author or page in tracked files.
- All 6 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 8, `contentVersion` → `2026.11-batch7`; theme «Обгон, остановка, стоянка»
  now has content.

## Not shipped in this batch

- 100 m vs 50 m nuance for standing at a crossing (50 м от переезда для стоянки) — deferred to the
  parking batch.
- Опережение тихоходного ТС вне населённых пунктов (§ 11.6, requires the 30 km/ч condition) — deferred.
- Warning-sign placement distances (15 м / 30 м) belong to the accident batch and are not tested here.
