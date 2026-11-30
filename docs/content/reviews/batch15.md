# Batch 15 review — lesson `l15-lights-driving` (theme lights)

Reviewed 2026-11-30 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 19 «Пользование внешними световыми приборами и звуковыми сигналами»). Second batch
of the knowledge-gap plan (`tasks/todo.md` 33b).

## Sources used

- ПДД rules extract, chapter 19: 19.1 (lamps on a moving vehicle at night, in low visibility and in
  tunnels; trailer lamps), 19.2 (high beam switched to low, 150 m at a meeting, what to do when blinded),
  19.3 (position lamps when stopped or parked at night), 19.4 (fog lamps and the three allowed cases),
  19.5 (daylight marking, bicycles excepted), 19.6 (projector and searchlight), 19.7 (rear fog lamps
  and the ban on wiring them to brake signals), 19.10 (sound signals: only an overtake outside a
  settlement or to prevent a collision), 19.11 (the light overtake signal).
- 19.8 lost force 01.03.2023 and 19.9 was removed in 2008 — nothing to teach, so both stay unmapped in
  `scripts/coverage-report.mjs` and remain counted in the chapter denominator (11 clauses).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p129.png`
  … `p136.png`, including the external-light-device figure (front and rear view of a car with numbered
  lamps and their colours: headlights white, turn indicators orange, fog lamps white or yellow mounted
  low, position lamps red, reflectors red, reversing lamps white, brake signals red). No book, author or
  page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `lamp.dark-time-lights` | pass after distractor fix | § 19.1: night, low visibility (regardless of road lighting) and tunnels — high or low beam on a moving mechanical vehicle; trailer or towed vehicle — position lamps. Distractor d «Аварийная световая сигнализация» was defensible: § 20 requires hazard lights on the towed vehicle and the inspection… towing scene in the speed lesson draws exactly that, so it was replaced with «Задние противотуманные фонари», which § 19.1 and § 19.7 both contradict. The explanation now names the towing case separately. |
| `lamp.highbeam-switch` | pass | § 19.2: switch to low in a settlement on a lit road, at a meeting no less than 150 m before the oncoming vehicle and earlier if it flashes periodically, and in any other case to avoid blinding oncoming or following drivers. When blinded: hazard signals on, keep the lane, slow down and stop. |
| `lamp.parked-night-lights` | pass after prompt fix | § 19.3: position lamps at a stop or parking at night on unlit road sections and in low visibility; in low visibility additionally low beam, fog lamps and rear fog lamps. The prompt now says «обычная остановка или стоянка», so the hazard distractor cannot be defended from the forced-stop rule (§ 12.6/7.1). |
| `lamp.fog-lamps` | pass after wording fix | § 19.4 is permissive («могут использоваться»): in low visibility with low or high beam; at night on unlit sections together with low or high; separately from the headlamps only instead of low beam for marking the vehicle. The explanation was rewritten to «могут». |
| `lamp.daytime-marking` | pass after wording fix | § 19.5 is mandatory («должны включаться») for all moving vehicles except bicycles. The explanation dropped «механических», which the clause does not say, and distractor d («Оба, если едут по тротуару») — a car driving on a pavement is itself a violation — was replaced with «Велосипедист, но только вне населённого пункта», which the bicycle exception contradicts everywhere. |
| `lamp.searchlight` | pass | § 19.6: projector and searchlight only outside settlements and only with no oncoming vehicles; inside a settlement only vehicles with blue flashers and a special sound signal, on an urgent service task. The narrow strong beam is the reason for the restriction. |
| `lamp.rear-fog-lamp` | pass | § 19.7: rear fog lamps only in low visibility, forbidden to connect to brake signals (their extra brightness blinds drivers behind). Distractor d «в тоннелях» is genuinely false: tunnels are not low visibility under the definition of insufficient visibility, and § 19.1 requires headlamps there. |
| `lamp.overtake-signal` | pass after distractor fix | § 19.10: sound only to warn about an overtake outside a settlement or to prevent a collision. § 19.11: the light signal — a brief switch from low to high beam — may be given instead of or together with the sound. Distractor b («Звуковым сигналом и указателем поворота одновременно») was arguable, since the lane change itself needs a turn indicator; replaced with «Сигналом торможения, чтобы обгоняемый уступил», which no clause supports. |

## Asset-vs-original comparison

The reference figure is a perspective front/rear view of one car with numbered lamps; the shipped scenes
are top-down drawings from the shared template. The comparison therefore checked lamp colour, mounting
position and which end of the vehicle the beam points to, not the camera angle.

| asset | colour / placement vs the light-device figure | verdict | fix applied |
|---|---|---|---|
| `scenes/night-headlights.svg` | wide pale cone ahead of the moving car (headlights are white), two red lamps at the rear (position lamps are red) | template match | cone clamped inside the lane band (it crossed the divider and the carriageway edge), alt agreement fixed («два красных огонька») |
| `scenes/night-meeting.svg` | long cone from the ego car, short cone from the oncoming car pointing at it — both are headlights, white | template match | ego cone clamped inside its lane |
| `scenes/night-searchlight.svg` | narrow, brighter beam (thin polygon, higher opacity) than the headlight cone — the figure comment describes a narrow strong beam | template match | title declension «фаро-прожектора» → «фары-прожектора» |
| `scenes/night-parked.svg` | four small red lamps at the body corners, no cone | template match | the white front-lamp strip removed: with position lamps taught and the cone off, a white front lamp would push learners to the «фары ближнего света» distractor |
| `scenes/fog-lights.svg` | short cone plus two low bright bars hugging the pavement — fog lamps sit low and may be white or yellow | template match | cone clamped inside the lane; alt now says the fog bands lie above **and** below the road, which is what the asset draws |
| `scenes/fog-lights-rear.svg` | one bright red lamp at the rear of the following car, larger than the position lamps — rear fog lamps are brighter, red like the other rear lamps | template match | fog bands and the leading car fixed: the leading car now has a short cone, otherwise a lightless car in fog could be read as legal under § 19.1 |
| `scenes/day-road-bike.svg` | car lit, cyclist behind it without light — § 19.5 excepts bicycles; the figure has no daylight bicycle | template match | rider moved fully into the near lane (the head and torso straddled the divider line, while the alt claimed the same lane) |

Reused asset `scenes/overtake-gap.svg` was not redrawn; its alt in this lesson said «две полосы в одном
направлении» while the file is a two-way road (its own `<title>` and the licence line say so) — the alt
now says «двусторонняя дорога с двумя полосами».

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Four blocking issues, all fixed here: the trailer distractor defensible from the towing rule, the
overtake alt contradicting the reused asset, the cyclist drawn across the divider line, and the missing
review report. Minor findings fixed too: the projector declension in the scene title, the white front
strip on the parked car, fog bands missing from two alts, the lightless leading car in fog, three
explanations that turned permissive clauses (§ 19.4, 19.7, 19.11) into obligations, «механических» in
§ 19.5, an ambiguous stop prompt, an arguable overtake distractor, cones spilling out of their lane, and
the `19.11` mapping pointing at a form id instead of the item id. Clause checks (§ 19.1, 19.2, 19.3,
19.4, 19.5, 19.6, 19.7, 19.10, 19.11), structure, option uniqueness, language purity, asset presence and
licensing, id uniqueness against the existing `light.*` items, registration and the coverage numbers all
passed.

## Checked against the checklist

- 2 forms per item, different kinds; scenario and image forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 7 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 15, `contentVersion` → `2026.11-batch15`; item ids use the `lamp.` prefix, so
  they do not collide with the traffic-light items of lessons 3 and 6.
- `npm run coverage:content`: chapter 19 «Внешние световые приборы» 9 of 11 clauses (82%), the two
  repealed/excluded clauses stay uncovered; total 70 of 201 clauses (35%, was 61 / 30% at batch 14).
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` (the lights theme now carries four lessons, the settings screen shows the new content
  version).

## Not shipped in this batch

- The bicycle and СИМ lamp rule inside § 19.1 (headlamp or flashlight at night) — belongs to chapters 24
  and 25, batch 33k.
- The theme wording: the theme «Светофоры и регулировщик» now holds chapter 3 and chapter 19 lessons too,
  so its title and description no longer describe everything inside it. Renaming it changes Themes copy
  and baselines, so it is left for an owner decision rather than changed here.
