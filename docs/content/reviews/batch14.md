# Batch 14 review — lesson `l14-special-signals` (theme lights)

Reviewed 2026-11-30 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 3 «Применение специальных сигналов»). This is the first batch of the knowledge-gap
plan (`tasks/todo.md` 33a).

## Sources used

- ПДД rules extract, chapter 3: clauses 3.1 (deviation with blue/red flashers + sound signal), 3.2
  (yield and clear the lane, no overtaking), 3.3 (a stopped special vehicle), 3.4 (yellow/orange
  flasher cases, no priority), 3.5 (deviation from signs and marking during road works), 3.6
  (white flasher only on an attack).
- Reference renders used: the special-signals figure pages rendered into `.scratch/refs/` — a patrol
  car with blue flashers plus a red one, orange flashers on road-works and convoy vehicles, and a works
  vehicle crossing solid marking through a technological gap. No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `special.priority-sound` | pass | A lone blue flasher gives no advantage (§ 3.1); priority needs the sound signal, and the driver uses it only after making sure others yield. The deviation list keeps the regulator exception, so distractor b is genuinely false. |
| `special.yield-clear-lane` | pass after distractor fix | § 3.2: yield, and if the special vehicle comes along the same lane — clear it by lane change or another maneuver. Overtaking forbidden (§ 3.2), and for blue+red also overtaking-ahead and driving in adjacent lanes at their speed. Distractor c «остановка на обочине вне спецсигналов» was unreadable → reworded to stopping on the shoulder after letting it pass. |
| `special.stopped-ahead` | pass after distractor fix | § 3.3: reduce speed to be able to stop immediately; a stopped vehicle with blue and red flashers marks a collision site, emergency works or a convoy passage. Distractor d (stop before reaching it) is not required by the rule. The old distractor c («пункт проверки документов») was a legitimate reading — the inspection lesson shows a stopped patrol car with blue and red flashers — so it was replaced with «пункт пропуска колонны, где остальным ТС разрешено не уступать дорогу», which § 3.2 contradicts. |
| `special.orange-warning` | pass after fix | § 3.4: the orange flasher is mandatory for works and loading of damaged vehicles, oversized vehicles, escorting vehicles, bicycle groups and organised children transport, and gives no advantage — only a warning. Explanation no longer claims every heavy vehicle: § 3.4 requires it only where deviation from signs 3.4 and 3.11–3.13 is permitted. Ambulance is the trap distractor (it uses blue). |
| `special.orange-deviation` | pass | § 3.5: works vehicles with an orange flasher may deviate from signs except 2.2, 2.4–2.6, 3.11–3.14, 3.17.2, 3.20, from marking and from § 9.4–9.8 and 16.1, provided safety. Distractor b is false because speed-limit and parking signs are not in the exception list. |
| `special.white-flash` | pass | § 3.6: white flasher with sound only on an attack on postal vehicles or vehicles carrying cash/valuable goods; no advantage, draws attention of police officers. |

## Asset-vs-original comparison

| asset | shape vs reference / template | verdict | fix applied |
|---|---|---|---|
| `scenes/special-blue-only.svg` | fig. 25: roof-mounted flasher bar, blue | template match | flasher bar moved below the lane divider line so it does not read as marking |
| `scenes/special-approach.svg` | fig. 25: special vehicle in the lane behind a car; § 3.2 comment describes the case | template match | approach arrow drawn white, not amber (amber is the design token for the person); alt names which car the arrow belongs to |
| `scenes/special-stopped.svg` | fig. 25 roof bar, vehicle at rest in its own lane | template match | flasher bar moved below the divider; the approaching car placed in the same lane. The "stopped" state is carried by the prompt, not the drawing — accepted per the checklist. |
| `scenes/roadworks-orange.svg` | figs. 26–28: works vehicle with an orange roof flasher and a plow at the front, crossing solid marking | template match | plow moved from behind the vehicle to its front (it faced the wrong way); vehicle drawn straddling the solid divider so the deciding detail is visible; orange bar moved onto the roof band (it floated above the divider); alt and `LICENSE.md` now say the car is ahead of the machine, which is what the drawing shows |
| `scenes/special-white.svg` | § 3.6 white flasher on a cargo vehicle; no figure of it exists in the reference pages | template match | white bar outlined in dark ink so it reads on the light roof |

Scenes are top-down drawings from the shared template; the reference figures are perspective views, so
the comparison checked the flasher colour, its roof position, plow direction and the marking crossed,
not the camera angle.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Two blocking issues, both fixed here: the alt and `LICENSE.md` of `roadworks-orange.svg` placed the
other car behind the works machine while the drawing puts it ahead, and `special.stopped-ahead.what`
had a distractor («пункт проверки документов») that a learner could defend from the inspection lesson.
Minor findings fixed too: the orange flasher bar floated above the roof, the approach arrow used the
amber person token, the heavy-vehicle wording in the orange explanation was over-broad, and the alt of
`special-approach.svg` named an ambiguous referent. All six clause checks (§ 3.1–3.6) passed, as did
structure, option uniqueness, language purity, asset presence and licensing, registration, and the
numbers quoted in this report.

## Checked against the checklist

- 2 forms per item, different kinds; the scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 5 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 14, `contentVersion` → `2026.11-batch14`; theme «Светофоры и регулировщик»
  now carries three lessons.
- `npm run coverage:content`: chapter 3 «Применение специальных сигналов» 6/6 (was 0/6); total 61 of
  201 clauses (30%).
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings`.

## Known limitation of the counter

`npm run coverage:content` also reads sign numbers out of lesson text. This lesson names the exception
signs (2.2, 2.4–2.6, 3.11–3.14, 3.17.2, 3.20) in an option, so the appendix sign tally counts them as
"taught" although the lesson teaches the exception list, not each sign. The clause mapping in
`scripts/coverage-report.mjs` is explicit and unaffected.

## Not shipped in this batch

- Escort specifics of heavy/oversized vehicles with a special permit (§ 3.5 paragraphs 2–3) — deferred
  to the cargo batch 33j, where the permit and load limits are taught together.
- Red flasher as an additional signal on specific services (§ 3.1 paragraph 2) — folded into
  `special.priority-sound` and `special.stopped-ahead` rather than a separate item.
