# Batch 4 review — lesson `l5-signs-zone` (theme signs)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the
signs appendix extract). Blocking issues fixed in the same change.

## Sources used

- ПДД appendix «Дорожные знаки» text extract (zones of prohibition signs, plates, 4.3, 1.22, 1.34).
- Reference figure renders in `.scratch/refs/`: warning-sign page (1.22 pictogram),
  1.34 chevrons page, priority/roundabout page (4.3 glyph).

## Items

| item | verdict | note |
|---|---|---|
| `sign.4.3-direction` | pass | 4.3 permits movement only in the direction of the arrows (counterclockwise around the island). Distractor about crossing the island is absurd-but-plausible for a beginner; the roundabout scene reused from lesson 2 keeps the deciding detail. |
| `sign.zone-end-intersection` | pass | Zone runs to the nearest intersection after the sign; in a settlement with no intersections, to the end of the settlement («5.23» end sign clause verified). |
| `sign.zone-not-broken` | **fix** | The scene must show why the zone survives: a secondary road and a driveway join with **no** priority signs. Rewritten alt to say explicitly that there are no signs at the joins, otherwise the drawing would not carry the rule. |
| `sign.1.22-crossing` | pass | 1.22 warns, it does not denote the crossing; the crossing is denoted by marking 1.14 and signs 5.19.1/5.19.2. `text-to-image` asks which picture denotes the crossing — marking vs warning sign is the real confusion. |
| `sign.turn-arrow` | pass | 1.34.1/1.34.2 give the direction of movement at a small-radius bend and the direction of bypassing an obstacle. |
| `sign.side-of-road` | **fix** | Clause covers 3.10 and 3.27–3.30 only (not «all prohibition signs»), so the distractor «все запрещающие знаки» is genuinely wrong. Distractor `d` originally said «запрещает только стоянку» — wrong for a cross glyph (3.27 forbids stopping); kept, since it is the 3.27/3.28 confusion the learner already met in lesson 1. |

## Asset-vs-original comparison

| asset | shape vs reference | verdict | fix applied |
|---|---|---|---|
| `signs/4.3.svg` | blue circle, three white arrows following counterclockwise | match | arrows drawn as arcs with heads at the counterclockwise end; ink centred (circle 14–186) |
| `signs/1.22.svg` | white triangle apex up, red border, black pedestrian on stripes | match | pictogram kept simple (figure + stripe bar), red border width as other warning signs |
| `signs/1.34.1.svg` | white panel with red chevrons pointing right | match | three chevrons, panel centred |
| `scenes/zones-end.svg` | limit sign glyph before an intersection | match | glyph placed on the near shoulder so it is unambiguous which side it belongs to |
| `scenes/sign-side.svg` | no-stopping glyph on the far side | match | glyph sits above the carriageway band, ego in the near lane |
| `scenes/zone-prime.svg` | joins inside the zone, no signs | match | secondary road and driveway drawn without priority signs |

## Checked against the checklist

- 2 forms per item, different kinds; 3–4 options, unique texts, one answer — content validation green.
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the appendix clauses, no book/author/page in tracked files.
- All 6 new asset ids recorded in `src/content/assets/LICENSE.md`; reused assets (`signs/3.24`,
  `markings/1.14`, `scenes/roundabout`) were already licensed.
- Lesson registered, `order` 5, `contentVersion` → `2026.11-batch4`.

## Not shipped in this batch

- Plates 8.1.1 (distance to the object) and 8.2.1 (zone length): the plate figures live in appendix
  pages that were not rendered, so a mandatory shape comparison could not be done — deferred to a
  batch after those pages are rendered.
- Warning-sign placement distances (150–300 / 50–100 m) are verifiable in the appendix, but the
  lesson keeps 6 items; this fact is queued for the next signs batch.
