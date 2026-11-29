# Batch 12 review — lesson `l13-intersections-extra` (theme intersections)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the rules
extracts §§ 13 and 8.3/9.4 for adjacent-territory exits). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: unregulated intersections (priority at blinking yellow), entry at a traffic jam,
  tram priority, left turns against a tram, main-road direction signs 2.1/2.2, exit from an adjacent
  territory (§ 8.3 — not an intersection).
- Reference renders used: the intersection photo pages in `.scratch/refs/` (`intersections` book pages
  were never rendered; the tram and main-road drawings were checked against the ПДД figure sheet page
  for intersection types rendered from the commented book).

## Items

| item | verdict | note |
|---|---|---|
| `inter.yellow-blink-crossing` | pass | Blinking yellow makes the intersection равнозначный; the drawing has no car on the right, so the answer follows from the picture plus the rule. |
| `inter.jam-no-entry` | pass | Entry forbidden when a jam beyond the intersection would force a stop on it; the right/left turn exception is tested by the text form. |
| `inter.tram-priority` | pass | Tram has priority on equal intersections regardless of its direction; distractor «помеха справа» is exactly what a learner would apply wrongly. |
| `inter.tram-left-turn` | pass | Turning left on an equal road, a non-rail vehicle yields to the oncoming tram as well as to oncoming cars. Same drawing, different question: the tram sits on the crossing road either way. |
| `inter.main-changes-direction` | **fix** | Explanation contained an English fragment («приChange направления») → «когда она меняет направление»; alt typo «серная» → «серая». |
| `inter.yard-not-crossing` | pass | Exit from an adjacent territory is not an intersection: intersection priority rules do not apply, the exiting driver yields. |

## Asset-vs-original comparison

| asset | shape vs reference / template | verdict | fix applied |
|---|---|---|---|
| `scenes/cross-yellow.svg` | intersection with a light housing beside the road, middle signal yellow | template match | housing placed outside the carriageway band so it does not sit in a lane |
| `scenes/cross-jam.svg` | three cars bumper-to-bumper beyond the intersection in the ego lane | template match | queue kept in the same lane as the ego car, which is the deciding detail |
| `scenes/cross-tram.svg` | rails along the crossing road with a red tram car on them | template match | rail lines drawn as two dark lines over a darker band so rails read as rails |
| `scenes/cross-main-change.svg` | yellow diamond glyph on the near shoulder, cars on both roads | template match | diamond colour matches the existing `signs/2.1` asset (`#F2C230`) |
| `scenes/yard-exit.svg` | driveway strip below the road with the ego car on it, cars on the main road | template match | driveway drawn as ground strip, not as a road band, so it is not an intersection |

## Checked against the checklist

- 2 forms per item, different kinds; every scenario carries an image and alt.
- Options unique in text and id, exactly one answer; unit suite green (95 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the rules clauses; no book, author or page named in tracked files.
- All 5 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 13, `contentVersion` → `2026.11-batch12`. This closes the extraction: 13
  lessons, 78 items, every theme in `docs/SPEC.md` has content.

## Not shipped in this batch

- Tram «три Д» combination (tram on main with plates) and the roundabout-with-priority-signs combo —
  deferred: both need plate figures whose appendix pages were never rendered.
- Трамвайные пути встречного направления (§ 9.6) — deferred to a maneuvers follow-up.
- Dedicated lane and lane-choice traps from the intersections book — book-only material without a ПДД
  clause match; not shipped.
