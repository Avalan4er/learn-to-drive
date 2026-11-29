# Batch 11 review — lesson `l12-accident` (theme accident)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the rules
extract for § 2.5 and the warning-sign clause). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: duties at an accident (§ 2.5 — stop, stay, hazard signals, warning sign, first aid,
  ambulance and police, record witnesses, do not move objects).
- Warning-sign distance clause from the appendix extract: at least 15 m from the vehicle in a settlement,
  30 m outside it.
- The accident book pages were rendered in `.scratch/refs/` but contain photographs of procedural
  paperwork, not shapes to copy; the assets are template scene drawings checked against the clause wording.

## Items

| item | verdict | note |
|---|---|---|
| `acc.stop-immediately` | pass | Stop at once and do not move the vehicle; distractors about pulling to the shoulder are the real temptation. |
| `acc-hazard-signal` | **fix** | Typo «включавает» → «включает». |
| `acc-warning-sign-distance` | pass | 15 m in a settlement, 30 m outside; the scene is drawn as a country road, so the 30 m answer is the one the picture needs. |
| `acc-injured` | pass | First aid, call ambulance and police, record witnesses. Distractor about driving the injured person to a hospital yourself is kept as the dangerous shortcut. |
| `acc-dont-move-objects` | **fix** | Wording «деталь, отпавшая от машины» → «деталь, выпавшая из машины». |
| `acc-leave-scene` | **fix** | Prompt contained English («еслиdamage») and «оба водители» → «оба водителя». Penalty figures (licence loss, arrest) are not stated: they come from the code, not the rules, and are flagged below. |

## Asset-vs-original comparison

| asset | shape vs clause / template | verdict | fix applied |
|---|---|---|---|
| `scenes/accident-scene.svg` | two roads crossing, cars stopped nose-to-nose at the junction | template match | ink fills the box (dx=0 dy=0) because the road bands span the scene |
| `scenes/accident-triangle.svg` | car in the right lane, white triangle with red border behind it | template match | triangle placed behind the car along the lane, not in front |
| `scenes/accident-injured.svg` | car stopped, red lying figure on the carriageway, standing bystander | template match | injured figure drawn lying (long horizontal body) so it reads as lying, not standing |
| `scenes/accident-objects.svg` | car stopped, grey object lying on the carriageway | template match | object left exactly where it fell — that is the point of the item |

## Checked against the checklist

- 2 forms per item, different kinds; every scenario carries an image and alt.
- Options unique in text and id, exactly one answer; unit suite green (95 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the rules clauses; no book, author or page named in tracked files.
- All 4 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 12, `contentVersion` → `2026.11-batch11`; theme «ДТП и неисправности» now
  has content, so the Themes screen shows no empty themes left — the test now uses `queryAllByText`,
  which also holds when a theme is added later.

## Not shipped in this batch

- Leaving the scene penalty (licence 1–1.5 years or arrest up to 15 days) — code-of-offences nuance,
  deferred; the item states the ПДД duty only.
- Europrotocol amounts (400 / 500 thousand ₽) and the photo-and-paperwork procedure — deferred: amounts
  change with the law and the drawing would need a paperwork scene.
- The five cases where hazard signals are mandatory — partially covered (accident, forced stop); the
  remaining cases belong to the maneuver/sign batches.
