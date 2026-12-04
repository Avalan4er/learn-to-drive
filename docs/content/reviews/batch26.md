# Batch 26 review — lesson `l26-horse-vehicles` (theme «Другие участники движения»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the assets and the rules
extract of chapter 25 «Дополнительные требования к движению гужевых повозок, а также к прогону
животных»). Twelfth batch of the knowledge-gap plan (`tasks/todo.md` 33l).

## Sources used

- ПДД rules extract, chapter 25: 25.1 (driving a horse-drawn cart or sledge, being a herdsman of pack or
  riding animals or of a herd on roads is allowed to persons not younger than 14 years), 25.2 (carts,
  sledges, riding and pack animals must move only in one row, as far right as possible; the shoulder is
  allowed when it does not hinder pedestrians; columns of carts, sledges, riding and pack animals on the
  carriageway are split into groups of 10 riding and pack animals and 5 carts or sledges, 80–100 m apart to
  make overtaking easier), 25.3 (the driver of a cart or sledge leaving a road from adjacent territory or
  from a secondary road at a place with limited visibility must lead the animal by the reins), 25.4 (animals
  are driven along the road, as a rule, in daylight; herdsmen direct them as close to the right edge of the
  road as possible — an animal cannot be equipped with external light devices or reflectors), 25.5 (when
  driving animals across railway tracks the herd is split into groups of such size that, with the number of
  herdsmen, each group crosses safely; this allows stopping the drive when a train appears and resuming it
  after the train passes), 25.6 (forbidden: leaving animals on the road unattended; driving animals across
  railway tracks and roads outside specially designated places, and in darkness and in poor visibility,
  except cattle drives at different levels; leading animals along a road with an asphalt or cement-concrete
  surface when other ways exist).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p148.png` … `p149.png`. Chapter 25 prints no figures, so there is no photograph
  to compare against; see the comparison section. No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `horse.age-14` | pass | § 25.1: not younger than 14 years for driving a cart or sledge and for being a herdsman of pack or riding animals or a herd. The 16- and 18-year distractors are false; the «никто» distractor contradicts the clause. |
| `horse.one-row` | pass | § 25.2: only one row, as far right as possible; the shoulder is allowed when pedestrians are not hindered. The sidewalk is not offered as a moped-like escape. |
| `horse.columns` | pass | § 25.2: groups of 10 riding and pack animals and 5 carts or sledges, 80–100 m apart to ease overtaking. The reversed grouping (10 carts / 5 animals) is a distractor, and the «не нормируется» option is false. |
| `horse.limited-visibility` | pass | § 25.3: leading the animal by the reins when leaving a road from adjacent territory or a secondary road at a place with limited visibility. The «всегда» and «с главной дороги» distractors are false. |
| `horse.daylight-right-edge` | pass | § 25.4: driven as a rule in daylight, directed as close to the right edge as possible; the reason given is that an animal cannot be equipped with light devices or reflectors. |
| `horse.railway-crossing` | pass | § 25.5: the herd is split so that each group crosses safely with the number of herdsmen; the benefit stated is stopping the drive for a train and resuming it after it passes. The 80–100 m interval distractor belongs to § 25.2 columns, not here. |
| `horse.bans` | pass after wording check | § 25.6: animals left unattended, driving across railway tracks and roads outside designated places, driving in darkness and poor visibility (except cattle drives at different levels), leading animals along asphalt or cement-concrete roads when other ways exist. The night ban is the scenario form; the text form covers the remaining two bans. |

## Asset-vs-original comparison

Chapter 25 prints no figures, so the comparison was made against the clause text: which surface or action the
rule names, whether the action the answer relies on is visible, whether the group structure is readable.
Renders in `.scratch/render/`, reference text pages in `.scratch/refs/`.

| asset | clause it illustrates | verdict | fix applied |
|---|---|---|---|
| `scenes/horse-cart-right-edge.svg` | § 25.1, § 25.2 (cart at the right edge, one row) | template match | cart at the right edge of the near lane with a car ahead, so the drawing does not contradict «возможно правее» |
| `scenes/horse-column-groups.svg` | § 25.2 (columns split into groups) | template match | two groups of two carts with an empty stretch between them, matching the group-and-gap structure |
| `scenes/horse-lead-by-reins.svg` | § 25.3 (leading the animal by the reins) | template match | the cart exits a secondary-road strip, the horse points onto the carriageway and a human figure holds a thin line to the horse's head |
| `scenes/horse-herdsman-right-edge.svg` | § 25.4 (herdsman directs animals to the right edge) | centring fixed | the ink sat 49 px left of centre; the whole group was shifted right so the ink is centred (dx 1) |
| `scenes/horse-railway-crossing.svg` | § 25.5 (herd split across railway tracks) | template match | two dark rails with sleepers across the carriageway, animals in two groups on either side and a herdsman figure before the tracks |
| `scenes/horse-night-cross.svg` | § 25.6 (driving animals in darkness forbidden) | contrast fixed | the animals were dark on the dark night road and invisible; they are now white figures with the red cross drawn over them, and the cross was widened so the figures stay readable |

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. No
blocking findings. Minor findings fixed in this batch: the colloquial «погонять животных» in the `horse.age-14`
concept replaced by the clause's own «быть погонщиком»; the blanket shoulder ban in `l20-lane-position`
(`position.no-drive-where`) extended with the § 25.2 allowance so the two lessons no longer contradict each
other; the Themes visual baseline re-captured because the `others` theme total grows by 7.

Facts and modality for all seven items, distractor falsification against the lane, crossing, pedestrians,
maneuvering, towing, lights, speed, bicycles and СИМ lessons, alt truthfulness against the six renders, ink
centring, structure, option uniqueness, language purity (no Latin, no СИМ), asset presence and licensing, id
uniqueness, registration and the coverage mapping all passed. The reviewer also accepted the reuse of
`horse-cart-right-edge` for both the age and the one-row questions: the drawing shows exactly what both ask
about and neither answer contradicts it.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- 6 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `themeId` `others`, `order` 26, `contentVersion` → `2026.12-batch26`; item ids use the
  `horse.` prefix.
- `npm run coverage:content`: chapter 25 «Гужевые повозки» 6/6 (was 0/6); total 164 of 198 действующих clauses
  (83%). Clause numbers are named in words, so the appendix tally is unchanged (signs 12, markings 5).

## Not shipped in this batch

- The exception for cattle drives at different levels (§ 25.6) is stated in the explanation but not drawn: no
  figure in the chapter shows it.
- Signs and markings are not part of chapter 25; no sign assets are added.
- § 25.4's reason (an animal cannot be equipped with light devices) is taught as a sentence, not as a separate
  asset.
