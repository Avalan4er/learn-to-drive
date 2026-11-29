# Batch 5 review — lesson `l6-lights-extra` (theme lights)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the
lights appendix extract). Blocking issues fixed in the same change.

## Sources used

- ПДД appendix «Светофоры и регулировщик» text extract (signals in the form of arrows, additional
  sections, outline arrows, reversible lights, pedestrian/bicycle signals).
- Reference figure sheet «Вариации дорожных световых сигналов» rendered from the commented ПДД page
  (`.scratch/refs/pdd-commented-p58.png`), and the additional-section kinds page from the traffic-light
  book (`.scratch/refs/traffic-lights-p23.png`).

## Items

| item | verdict | note |
|---|---|---|
| `light.arrow-left-uturn` | pass | Arrow signals act only in the direction of the arrows; a left arrow also permits a U-turn unless a sign forbids it. Distractor «стрелка в секции только информирует» is the real beginner error. |
| `light.arrow-off` | pass | Extinguished section or red contour of its arrow forbids movement in that direction; the drawing now shows the other arrow lit, so the contrast is visible. |
| `light.outline-arrow` | pass | Black outline arrow on the main green signal informs about the presence of an additional section and other permitted directions. |
| `light.ped-info` | **fix** | The section is drawn **below** the housing (as in the ГОСТ sheet), not beside it; alt rewritten to describe what is drawn. Scenario keeps the deciding detail: pedestrians at the crossing are currently allowed to cross, so the turn must yield. |
| `light.reversible` | pass | Red X-signal closes the lane above which it is lit, green arrow pointing down opens it; yellow diagonal arrow warns about the upcoming change and tells which lane to move to. |
| `light.ped-only` | pass | Pedestrian silhouette signal applies only to pedestrians, bicycle signal only to cyclists. |

## Asset-vs-original comparison

Reference = the light-signal variations sheet and the ГОСТ additional-section kinds page.

| asset | shape vs reference | verdict | fix applied |
|---|---|---|---|
| `scenes/tl-arrow-left.svg` | housing above, arrow strip below, left arrow lit | match | strip was drawn beside the housing; rebuilt below it, right arrow kept dark so the direction limit reads |
| `scenes/tl-arrow-off.svg` | arrow strip with dark arrow ringed in red, other arrow lit | match | rebuilt below the housing, red contour on the extinguished arrow only |
| `scenes/tl-arrow-outline.svg` | black outlined arrow inside the lit green signal | match | — |
| `scenes/tl-ped-info.svg` | strip below the housing with pedestrian silhouette + arrow | match | dashed ring removed (the reference shows a plain lit section; blinking is stated in the text) |
| `scenes/tl-reversible-x.svg` | red X-signal and green downward arrow above the lanes | match | — |
| `scenes/tl-ped-silhouette.svg` | lit signal showing a pedestrian figure | match | — |

## Checked against the checklist

- 2 forms per item, different kinds; 3–4 options, unique texts, one answer — content validation green.
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the appendix clauses; no book, author or page named in tracked files.
- All 6 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 6, `contentVersion` → `2026.11-batch5`.
- Theme test counts are now derived from the content (items per theme), so a theme with several
  lessons shows the right total instead of a hard-coded 6.

## Not shipped in this batch

- Yellow blinking disc and the «желтый регулировщик» combination — already taught in lesson 3.
- Reversible-lights yellow diagonal arrow is taught as text only; the figure for that appendix page
  exists in the rendered sheet, an own asset would duplicate `tl-reversible-x`.
- Track-crossing white-black blinking disc (6.9) deferred: it needs its own asset and belongs to the
  signs batch.
