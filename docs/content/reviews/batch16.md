# Batch 16 review — lesson `l16-pedestrian-crossings` (theme intersections)

Reviewed 2026-12-01 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 14 «Пешеходные переходы и места остановок»). Third batch of the knowledge-gap plan
(`tasks/todo.md` 33c).

## Sources used

- ПДД rules extract, chapter 14: 14.1 (yield to pedestrians at an unregulated crossing, including those
  who only stepped onto the carriageway), 14.2 (a car behind a stopped car in the same lane must stop or
  slow down too), 14.3 (let pedestrians and people on СИМ finish crossing when the permitting signal
  appears), 14.4 (do not enter the crossing when a jam behind it would force you to stop on it), 14.5
  (blind pedestrians with a white cane are passed everywhere, including outside crossings), 14.6 (yield
  to pedestrians going to or from a stopped маршрутное ТС on the door side; the «Внимание, пассажир!»
  tab), 14.7 (a stopped vehicle with hazard signals and the «Перевозка детей» identification sign).
- Reference renders used: pages of the rules extract rendered into `.scratch/refs/pdd-fingers-p116.png`
  … `p122.png` — fig. 134 (two cars in one lane before a zebra), fig. 135 (regulated crossing with
  pedestrians still crossing), fig. 136 (queue of cars beyond the crossing), fig. 137 (tram stopped with
  passengers boarding from the roadway), fig. 138 (stopped vehicle, hazard signals and children crossing
  near a school). No book, author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `ped.unregulated-yield` | pass after distractor fix | § 14.1: yield to pedestrians crossing or having stepped onto the carriageway; the crossing is marked by 1.14.1/1.14.2 or signs 5.19.1/5.19.2, without a traffic light. The distractors dropped their sign numbers («Пешеходный переход» warning sign, «Пешеходная дорожка») — 5.22 is «Конец жилой зоны», not a pedestrian path, and numbers in options inflate the appendix tally in the counter. |
| `ped.second-car-yield` | pass after wording fix | § 14.2: cars behind in the same direction must also stop or slow down; continuing is allowed only with regard to the duty to yield (§ 14.1). Explanation reworded to «с учётом требования уступать дорогу пешеходам (п. 14.1)»; the scene puts the pedestrian on the stripes in the far lane, beyond the stopped car, which is the commentary's caution (the stopped car hides pedestrians from the driver behind it). |
| `ped.regulated-finishing` | pass | § 14.3: at a regulated crossing, when the permitting signal is on, let pedestrians **and persons using СИМ** finish crossing the carriageway (tram tracks) in the corresponding direction. Phrasing matches the clause. |
| `ped.jam-no-entry` | pass after distractor fix | § 14.4: forbidden to enter the crossing when a jam beyond it would force a stop on it. Distractor c no longer mentions a green signal, which the drawing (unregulated crossing) does not have; § 12.4 forbids stopping on a crossing in any case, so b/c/d stay false. |
| `ped.blind-cane` | pass | § 14.5: pass blind pedestrians giving a signal with a white cane in all cases, including outside crossings. Alt pronoun disagreement fixed. |
| `ped.marshrutka-door` | pass after asset redraw | § 14.6: yield to pedestrians going to or from a stopped маршрутное ТС on the door side when boarding happens from the carriageway; with the attention tab lit, stop before marking 1.17.2 — or before the vehicle when there is no marking — and move only once the pedestrians are off the carriageway and the tab is off. The asset is now a **tram** on rails, as in fig. 137: marking 1.17.2 is the tram landing zigzag (§ 1.17.1 in the markings appendix is for маршрутные ТС and такси, taught in the markings lesson), so the app no longer asserts two contradictory answers for one zigzag. The door gap is drawn on the side facing the lane, which is what makes the «не со стороны двери» distractor resolvable. |
| `ped.children-transport` | pass after asset fix | § 14.7: reduce speed, stop if needed and let the children pass; the commentary adds the caution near schools. The «Перевозка детей» panel is now mounted on the rear of the body (the appendix mounts it on the vehicle) and carries a large and a small figure instead of two dots, matching the prompt and the alt. |

## Asset-vs-original comparison

The reference figures are perspective road views; the shipped scenes are top-down drawings from the
shared template. The comparison checked what the rule turns on — crossing type, whether a light exists,
door side, jam position, hazard signals, the children sign — not the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/cross-ped-unregulated.svg` | fig. 134 (two cars before a zebra, ego behind) — here only the approaching car, to keep the crossing type unambiguous | template match | none; no traffic-light housing, so the crossing reads as нерегулируемый |
| `scenes/cross-ped-two-cars.svg` | fig. 134 (stopped car + car behind in the same lane) | template match | pedestrian moved onto the stripes in the far lane, beyond the stopped car, wholly inside that lane: before the fix the figure straddled the divider line and stood in front of the queue, which contradicted the alt; alt reworded |
| `scenes/cross-ped-jam.svg` | fig. 136 (queue beyond the crossing) | template match | alt punctuation and an ambiguous «которая к ней приближается» → «приближающаяся к очереди» |
| `scenes/cross-ped-light-green.svg` | fig. 135 (regulated crossing, pedestrians still on the crossing) | template match | none; green lit in the housing, stop line, car stopped before it, pedestrians on the stripes |
| `scenes/ped-white-cane.svg` | no figure in the reference pages — compared with the § 14.5 wording | template match | cane line pulled inside the carriageway (it ended outside the road band); alt pronouns fixed |
| `scenes/marshrutka-door.svg` | fig. 137 (tram stopped, passengers boarding from the roadway) | template match after redraw | bus replaced by a tram on rails; door gap drawn on the side facing the lane (previously above the body, which did not establish the door side); orange attention tab attached to the rear instead of floating outside the vehicle; zigzag kept as the 1.17.2 tram landing |
| `scenes/children-hazard-stop.svg` | fig. 138 (stopped vehicle with hazard signals, children in front, school context) | template match | yellow children panel moved from the road behind the car onto the rear of the body and given a large and a small figure (the appendix mounts the sign on the vehicle; it also spilled past the carriageway edge before) |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Two blocking issues, both fixed here: the missing review report and pipeline record for this batch, and
the bus scene that did not show the door side while pairing a bus with the tram-landing zigzag 1.17.2
(contradicting the markings lesson). Minor findings fixed too: a distractor naming sign 5.22 as a
pedestrian path (it is «Конец жилой зоны»), the pedestrian straddling the divider in the two-car scene,
the children sign floating behind the car as two dots, the cane drawn past the carriageway edge, three
Russian wording and punctuation problems (participle comma, pronoun agreement, «об уступании»), a
distractor referring to a signal the drawing has no, and the stale coverage numbers in
`docs/content/reviews/deferrals.md` and `tasks/todo.md` (198 denominator). Clause checks (§ 14.1–14.7),
structure, option uniqueness, language purity, asset presence and licensing, id uniqueness, registration
and the denominator exclusion (§ 1.5(1), § 19.8, § 19.9 only) all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 7 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 16, `contentVersion` → `2026.11-batch16`; item ids use the `ped.` prefix.
- `npm run coverage:content`: chapter 14 «Пешеходные переходы и места остановок» 7/7 clauses (was 1/7);
  total 76 of 198 действующих clauses (38%).
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings`. The asset strip test compares a fixed curated list of scenes
  (`tests/visual/assets.spec.ts:6-22`), so it does not cover the new chapter-14 scenes — they are guarded
  by the comparison above and by the content validation instead.

## Not shipped in this batch

- Pedestrian-side rules (§ 4) — batch 33d.
- Landing platforms outside the carriageway (signs 5.16/5.17 bus stops, platform on the curb) — § 14.6
  turns on boarding from the carriageway, so the curb-side case is left to the bus-stop marking item.
