# Batch 3 review — lesson `l4-markings-first` (theme marking)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, the assets and the
reference extracts). Verdicts below; blocking issues were fixed in the same change.

## Sources used

- ПДД appendix «Дорожная разметка и её характеристики» (ГОСТ R 51256-2018) text extract.
- Reference figure renders in `.scratch/refs/` (page renders of the same appendix): the markings
  overview sheet, the stop-line photo, the bus-stop zigzag photo, the lane-direction photo.

## Items

| item | verdict | note |
|---|---|---|
| `mark.solid-lines` | **fix** | Answer per the appendix: 1.1/1.3 crossing prohibited, 1.2 may be crossed only to stop on the shoulder and leave it where stopping is allowed. Distractor `c` was a near-synonym of the scenario answer («край проезжей части») → replaced with «разрешается только во время обгона». |
| `mark.stop-line` | pass | 1.12 = stopping place at sign 2.5 or a prohibiting signal; image option set distinguishes 1.12 / 1.14 / 1.17 / 1.26. |
| `mark.zebra` | pass | 1.14 denotes the crossing, arrows of 1.14.2 give pedestrian direction. Distractor «диагональный переход» is the real neighbour 1.14.3, wrong for this drawing (no diagonal arrows). |
| `mark.bus-stop` | **fix** | 1.17.1 = bus/taxi stops, 1.17.2 = tram stops. Distractor wording said «тот же знак» for a marking → corrected to «разметка та же». |
| `mark.waffle` | pass | Rule as written in the appendix, including the right/left turn exception, which is why `d` («решётка запрещает любой поворот») is wrong. |
| `mark.sign-over-marking` | **fix** | Sign over marking, and temporary over permanent — both clauses are in one appendix paragraph, so both are taught; the scenario tests the sign clause, the text form the temporary clause. Distractors `b`/`d` overlapped → reworded. |

## Asset-vs-original comparison

Reference = the ГОСТ markings sheet and photos rendered from the appendix page.

| asset | shape vs reference | verdict | fix applied |
|---|---|---|---|
| `markings/1.1.svg` | single solid white line across the carriageway | match | — |
| `markings/1.2.svg` | solid edge line with visible sidewalk below it | match | road band shortened so the kerb reads as a kerb |
| `markings/1.3.svg` | two solid lines | match | — |
| `markings/1.12.svg` | thick **red** transverse line (reference photo is red) | match | — |
| `markings/1.14.svg` | white stripes across the carriageway | match | ink centred exactly (stripes 28–172, box centre 100) |
| `markings/1.17.svg` | yellow zigzag in broken segments | match | — |
| `markings/1.26.svg` | yellow cross-hatch lattice over the intersection area | **fix** | first render was asymmetric (segments only from the left edge); rebuilt as a symmetric lattice, 14 lines, ink centred |
| `scenes/solid-line.svg` | two lanes, solid divider, edge line, shoulder | match | — |
| `scenes/waffle-jam.svg` | lattice over the intersection, queue **in the same lane** beyond it | **fix** | queue was drawn in the oncoming half; moved into the ego lane |
| `scenes/parking-conflict.svg` | bays divided by white lines, sign 3.28 glyph (blue circle, red ring, one diagonal) | match | — |

## Checked against the checklist

- 2 forms per item, different kinds; 3–4 options, unique texts, one answer — content test green.
- Alts describe the drawing only, never the answer (checked line by line).
- No book, author or page named in any tracked file; the shipped text is original paraphrase.
- All 10 asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 4, `contentVersion` → `2026.11-batch3`.
- Palette kept: asphalt `#3A4249` for marking close-ups so yellow markings stay readable against the
  surface; scenes keep the shared light ground and grey roads.

## Not shipped in this batch

- Yellow lines 1.4 (stopping) / 1.10 (parking) — next signs/markings batch; keeping lesson length at 6 items.
- Lane-direction marking 1.18 and duplication markings 1.24.x — deferred (text-heavy, own batch).
- «Сплошная 1.1 as parking-bay boundary» (the parking trap) deferred to the parking batch.
