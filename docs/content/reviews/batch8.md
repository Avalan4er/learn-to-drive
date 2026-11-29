# Batch 8 review — lesson `l9-parking` (theme parking)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the rules
extracts §§ 12.1–12.3). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: definitions of stopping and standing (§ 1.2 wording in the commentary), § 12.2
  (how a vehicle may be placed, sidewalk parking, distance prohibitions), § 12.3 (overnight outside
  settlements).
- No rendered figure page for this appendix range: the parking book pages were never rendered, so the
  comparison below is against the clause text and the shared scene template. Flagged for the owner.

## Items

| item | verdict | note |
|---|---|---|
| `park.term-stop-stand` | **fix** | Distractor contained English («interchangeable») → «означают одно и то же». Scenario asks about a 20-minute parking without passengers, which is the textbook standing case. |
| `park.one-row-parallel` | **fix** | Typo «Люжным автомобилям» → «Легковым»; «вторая ряд» → «второй ряд». Rule keeps the two-row exception for two-wheeled vehicles without a side trailer, which is why «везде» is wrong. |
| `park.sidewalk-cars` | pass | Sidewalk edge parking is allowed only for cars, motorcycles and mopeds, and only where sign 6.4 carries plate 8.6.2, 8.6.3 or 8.6.6–8.6.9. The plate names are taught, not drawn — plate figures live in appendix pages that were not rendered. |
| `park.three-meters-solid` | pass | The edge line is explicitly excluded from the 3 m rule, so the text form tests exactly that exception. |
| `park.five-m-before-crossing` | **fix** | Distractor «100 метров перед переходом» is kept as the crossing-distance confusion; the 15 m bus-stop distractor says «всегда», which is wrong because boarding and alighting are exempt. |
| `park.night-rest-outside` | **fix** | Distractor contained English («В wherever») → «Где угодно, где нет знака». The scene shows the designated area away from the road, which is the answer the drawing carries. |

## Asset-vs-original comparison

| asset | shape vs clause / template | verdict | fix applied |
|---|---|---|---|
| `scenes/stop-near-solid.svg` | ego car touching the solid divider, edge line and shoulder below | template match | gap drawn visibly small so the 3 m violation is legible |
| `scenes/stop-before-zebra.svg` | zebra stripes, car stopped immediately before them | template match | stripes placed at the right of the road band so «before the crossing» has a direction |
| `scenes/sidewalk-parking.svg` | pavement strip above the carriageway, two cars on it, P glyph at the entrance | template match | glyph drawn as a blue square with a white P, matching the clause description of sign 6.4 |
| `scenes/parking-two-rows.svg` | one row along the edge plus a second parallel row | template match | second row added so the violation is shown, not described |
| `scenes/rest-area.svg` | road at the right, separate paved area with cars and a tent | template match | area separated from the road band so «beyond the road» is visible |
| `scenes/bus-stop-zone.svg` | — | **deleted** | written before the item list was settled and never referenced; deleting beats keeping an unused asset |

## Checked against the checklist

- 2 forms per item, different kinds; every scenario carries an image and alt.
- Options unique in text and id, exactly one answer; unit suite green (95 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the rules clauses; no book, author or page named in tracked files.
- All 5 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 9, `contentVersion` → `2026.11-batch8`; theme «Парковка» now has content.

## Not shipped in this batch

- Fine for a wrong parking method (≈500 ₽, 2500 ₽ in Moscow and Saint Petersburg) — enforcement nuance
  from a book, flagged in the lesson map; deferred until a police/fines source is chosen.
- Combined sign 6.4 with an 8.6 plate drawn as one panel (recent change) — needs the plate figures,
  deferred until those appendix pages are rendered.
- Bay width «2.25» — the extract writes it as centimetres; unit ambiguity, not shipped.
- эвакуация and towing procedure — deferred to the accident/inspection batches.
