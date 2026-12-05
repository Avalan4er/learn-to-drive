# Fact-check registry

Per docs/content/validation-plan.md layer 3. One fresh-context agent per lesson,
sequential. PASS means the agent verified the claim against an extract line; FAIL
means a wrong fact or a mismatched alt/shape wording, fixed in the same change.

## Lesson 1 — `l1-signs-first` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `sign.3.1` | PASS | Meaning matches clause 3.1 (`pdd-fingers.txt:5498`); distractors are other signs. |
| `sign.2.4` | PASS after fix | Clause 2.4 (`pdd-fingers.txt:5411`) correct; option alt «Синий квадрат с жёлтым ромбом» replaced by «Жёлтый ромб с белой рамкой» (4 occurrences). |
| `sign.2.5` | PASS after fix | Clause 2.5 verbatim (`pdd-fingers.txt:5445`). Shape: the ГОСТ glyph is the STOP octagon **alone**, not a triangle with an octagon inside — the redraw was reverted, alt restored. |
| `sign.2.1` | PASS after fix | Clause 2.1 (`pdd-fingers.txt:5365`); pick alt corrected to the diamond-only drawing. |
| `sign.3.24` | PASS | Clause 3.24 (`pdd-fingers.txt:5742`); «60» matches the asset; distractor d has no clause support and is genuinely wrong. |
| `sign.3.27-vs-3.28` | PASS after fix | Clauses 3.27/3.28 (`pdd-fingers.txt:5783`). 3.28 shape per the printed ГОСТ figure is a **vertical** stripe (`.scratch/refs/pdd-commented-p131.png`, printed p.130); explanation reworded «косая черта» → «вертикальная полоса». |

## Lesson 2 — `l2-intersections-first` (agent-checked)

All 6 items PASS, 0 FAILs. Citations: 13.9 (`pdd-intersections.txt:355`), 13.11 (`:386`), 13.12 (`:410`), 13.1 (`:269`), 13.11(1) roundabout (`:400`), 13.13 (`:420`); distractors verified genuinely wrong. Noted (not shipped as fact): tram priority paragraph of 13.9 is repealed (`pdd-intersections.txt:369–371`) — lesson 2 does not teach it; lesson 13's tram items must be re-checked against this.

## Lesson 3 — `l3-lights-stopline` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `light.green` | PASS | Steady and blinking green per 6.2 (`pdd-lights.txt:40–45`); distractors are other signals. |
| `light.yellow-blinking` | PASS | Blinking yellow = movement allowed + unregulated crossing (`pdd-lights.txt:82–84`); scenario priority per 13.9 (`pdd-intersections.txt:355`). |
| `light.red-combo` | PASS after fix | Clause text: red+yellow «запрещает движение и информирует о предстоящем включении зелёного сигнала» (`pdd-lights.txt:87–89`). Explanation and image-option a claimed «разрешает трогаться с места» — no ПДД basis (0 extract hits for «трогаться» here) → reworded. Distractor c «Запрещает движение и трогаться с места до зелёного» was literally ПДД-true (two defensible answers) → replaced with «Разрешает движение только маршрутным транспортным средствам» (that is the white «Т» additional signal, 6.8). |
| `light.stop-line` | PASS | 6.13 (`pdd-lights.txt:261–282`); marking 1.12 alone works, so distractor d is wrong. Rail-crossing case omitted — simplification, not an error. |
| `light.yellow-exception` | PASS after fix | Emergency-braking exception per 6.14 (`pdd-lights.txt:283–288`). Distractor b («мигающий жёлтый разрешает движение всем») is ПДД-true per 6.2 → replaced with «мигающий жёлтый: нужно остановиться и дождаться зелёного» (false). Scene distractor b (emergency stop) is permitted but not required — exam-style, kept. |
| `light.regulator-first` | PASS after trim | 6.15 regulator priority (`pdd-lights.txt:302–305`), raised hand forbids all directions (6.10). Explanation's second sentence («already on the crossing, continue moving») is sourced only for traffic-light signals, never for a regulator → dropped. |

## Lesson 4 — `l4-markings-first` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `mark.solid-lines` | PASS | 1.1/1.3 no crossing, 1.2 edge-line exception (`pdd-markings.txt:199–204`). Wording defect «Сплошные разметку» fixed → «Сплошные линии разметки». |
| `mark.stop-line` | PASS after fix | 1.12 = stop place at sign 2.5 or prohibitive signal (`pdd-markings.txt:94–97`). Option alt claimed «Толстая красная линия» — the drawing and the rules make it white; fixed, and the same claim in `assets/LICENSE.md` corrected. |
| `mark.zebra` | PASS | 1.14.1/1.14.2 (`pdd-markings.txt:108–111`); diagonal crossing is 1.14.3, so distractor is wrong. |
| `mark.bus-stop` | PASS | 1.17.1/1.17.2 (`pdd-markings.txt:124–131`); tram form omits the landing-platform wording — narrower, not false. |
| `mark.waffle` | PASS | 1.26 (`pdd-markings.txt:191–198`). The «за исключением поворота… в случаях, установленных Правилами» qualifier is compressed to «поворот это не касается» — accepted simplification, flagged here. |
| `mark.sign-over-marking` | PASS | Signs beat markings, temporary beats permanent (`pdd-markings.txt:226–232`); distractor c applies the clause to marking-vs-marking, so it is wrong. |

## Lesson 5 — `l5-signs-zone` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `sign.4.3-direction` | PASS | 4.3 = «движение в указанном стрелками направлении» (`pdd-signs.txt:584`); counter-clockwise correct; SVG matches. |
| `sign.zone-end-intersection` | PASS | Zone runs to the nearest junction, in a settlement to its end (`pdd-signs.txt:503–507`); lesson lists a true subset of the affected signs — incomplete, not wrong. |
| `sign.zone-not-broken` | PASS | Exits from adjacent territories and minor-road junctions do not end the zone (`pdd-signs.txt:508–511`); scene matches alt. |
| `sign.1.22-crossing` | PASS | 1.22 warns about a crossing marked by 5.19.x/1.14.x, it does not mark it (`pdd-signs.txt:47–55`); distractors false. |
| `sign.turn-arrow` | PASS after fix | 1.34.1/1.34.2 (`pdd-signs.txt:93–97`): explanation said «объезд препятствия» → «объезд ремонтируемого участка дороги»; meaning-option a said «объезжая препятствие» for the 1.34.1 glyph → «направление движения на закруглении»; distractor d «В местах ремонтных работ» was a **true** placement per the same clause → replaced with «конец населённого пункта». |
| `sign.side-of-road` | PASS | 3.10, 3.27–3.30 apply only on the side they stand on (`pdd-signs.txt:535–537`); 3.27 is the cross, so «только стоянку» (3.28) is a false distractor. |

Also fixed grammar: `zone-prime` prompt «дорога примыкает со второстепенной дороги и с двора» → «к дороге примыкают второстепенная дорога без знаков и выезд из двора».

## Lesson 6 — `l6-lights-extra` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `light.arrow-left-uturn` | PASS | Arrow section rules (`pdd-lights.txt:99–103`); left arrow also allows U-turn unless a sign forbids it (`:97–98`). Alts match the SVGs. |
| `light.arrow-off` | PASS | Off/red-contour arrow forbids only that direction (`pdd-lights.txt:100–103`). |
| `light.outline-arrow` | PASS | Black contour arrow on the main green shows the other permitted directions (`pdd-lights.txt:105–109`). |
| `light.ped-info` | PASS | Informational section: pedestrians get a permitting signal on the crossing the arrow points to (`pdd-lights.txt:110–117`); turn allowed, yield to pedestrians. |
| `light.reversible` | PASS | X forbids, down arrow permits, diagonal yellow announces the change (`pdd-lights.txt:150–158`). |
| `light.ped-only` | PASS after fix | Bicycle-shaped signal covers «велосипедистов и водителей мопедов, движущихся по велосипедной полосе» (`pdd-lights.txt:121–123`); answer and explanation said «только велосипедистов» → corrected, and distractor d reworded to «мопедистов, движущихся по проезжей части» (false: the signal covers only the велосипедная полоса). Silhouette asset redrawn as a two-section pedestrian light (red standing above, green walking below) with the alt matching. |

## Lesson 7 — `l7-speed-limits` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `speed.control` | PASS after alt fix | 10.1 «скорость должна обеспечивать постоянный контроль» (`pdd-speed.txt:83–89`), animals → «значительно снизить скорость» (`:90–92`). Alt claimed the animal stood in the ego lane; the drawing puts its body in the oncoming band at the divider → reworded (asset and `LICENSE.md` description updated too). |
| `speed.settlement-60` | PASS after fix | 60 in settlements (`pdd-speed.txt:93–94`); explanation said «местными властями повышено» → «по решению властей субъекта, не выше лимита для этого вида ТС на автомагистрали» (`pdd-speed.txt:98–105`). Distractor c had a duplicated word («ограничения знака на знаке») → «ограничения, указанного на знаке». |
| `speed.living-zone-20` | PASS | 20 km/h in living/bicycle zones and yard territories (`pdd-speed.txt:94–96`). |
| `speed.motorway-110` | PASS | 10.3 categories exactly: cars/motorcycles/trucks ≤3.5 t → 110 on motorway, 90 elsewhere (`pdd-speed.txt:108–112`); «130 всегда» false — 130 only by the road owner's decision (`:140–143`). |
| `speed.towing-50` | PASS after fix | The prompt said «буксируете автомобиль» but showed a trailer (`pdd-fingers.txt:4295`: towing is not movement with a trailer), so distractor c «90 км/ч» was a defensible answer. New asset `scenes/towing-car.svg` (car towing a car on a cable, hazard signals lit) replaces `tow-trailer`; distractor c reworded to «90 км/ч: обычно вне населённых пунктов» (false: towing is 50 anywhere). |
| `speed.distance-overtake` | PASS after asset fix | 9.11 wording faithful (`pdd-speed.txt:57–68`). The left-band car drew its windshield at the left edge = oncoming, contradicting «вас обгоняет» → windshield moved to the right edge, so it now moves in the same direction. |

Also fixed the typo in `tow-trailer.svg` title («автомагистали» → «автомагистрали») and added SVG `<title>` text to the language-purity test (whitelist gained `X`, the reversible-signal glyph).

## Lesson 8 — `l8-maneuvers` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `maneuver.overtake-start` | PASS after fix | 11.1 paraphrase OK (`pdd-fingers.txt:3231–3237`). Distractor b «разделительная линия прерывистая» was also a required check (solid lines forbid the manoeuvre, `pdd-markings.txt:199`) → replaced with «достаточно включить указатель поворота». Scene alt matches `overtake-blocked.svg`. |
| `maneuver.overtake-not-hinder` | PASS | 11.3 (`pdd-fingers.txt:3270–3272`); distractors wrong; alt matches `overtaking-me.svg`. |
| `maneuver.overtake-forbidden` | PASS after fix | Answer a now lists the full 3.20 exemption («тихоходных, гужевых повозок, велосипедов, мопедов и двухколесных мотоциклов без бокового прицепа», `pdd-signs.txt:357–362`); distractor c («везде, где линия сплошная») was a true statement → «везде, где линия прерывистая»; alt corrected to «вид сзади» — `3.20.svg` draws both vehicles with the cab above the body, and the canonical glyph is rear view. |
| `maneuver.overtake-crossing` | PASS after asset fix | Rule correct (forbidden on the crossing and nearer than 100 m before it, `pdd-fingers.txt:3284–3285`). The prompt said «сигналы не горят» while the asset drew two lit red lamps, and the alt said «мигающие красные» + «опущенный полубарьер» while the bar sits above the roadway → lamps made unlit, alt says unlit signals + raised barrier. |
| `maneuver.stop-shoulders` | PASS after fix | Left-side stopping allowed only in settlements on one-lane-per-direction roads without tram tracks in the middle, and on one-way roads (`pdd-fingers.txt:3326–3333`); distractor c («дороги с двумя полосами каждого направления в городе») is genuinely a forbidden case → replaced with the *allowed* case, which is the false answer. 12.2 truck >3.5 t caveat omitted — omission, not a false claim. |
| `maneuver.forced-stop-warning` | PASS after asset fix | 7.1 hazard signals + 7.2 warning sign where stopping is forbidden or visibility is limited (`pdd-fingers.txt:2460–2461`, `2508–2511`). `forced-stop.svg` had a dashed line ahead of the car on the shoulder that nothing described → removed; alt now only states the car standing at the right edge. |

## Lesson 9 — `l9-parking` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `park.term-stop-stand` | PASS | 1.2 definitions verbatim: stop ≤5 min (or longer for boarding/alighting, loading/unloading), parking >5 min for other reasons (`pdd-fingers.txt:586–590`, `:915–918`). |
| `park.one-row-parallel` | PASS after asset fix | 12.2 one row parallel to the edge, two-wheelers without side trailer may stand in two rows (`:3356–3359`). `parking-two-rows.svg` drew the second row outside the carriageway (it read as off-road parking) → moved into the traffic lane behind the first row, alt reworded «ниже них во второй полосе». |
| `park.sidewalk-cars` | PASS after asset fix | Rule text is verbatim 12.2 (`:3371–3374`): sidewalk-edge parking needs sign 6.4 **with** plate 8.6.2/8.6.3/8.6.6–8.6.9. The prompt said «с табличкой» but the scene drew a bare P square → added the plate under the sign; alt mentions it. Also fixed a detached windshield bar on the moving car. |
| `park.three-meters-solid` | PASS | 12.4 «менее 3 м» from the solid line / разделительная полоса / opposite edge, except the edge line (`:3431–3435`). |
| `park.five-m-before-crossing` | PASS | «на пешеходных переходах и ближе 5 м перед ними» (`:3436`); intersection rule `:3447–3451` — the exception for three-sided junctions with a solid line is omitted, accepted simplification. |
| `park.night-rest-outside` | PASS | 12.3 verbatim: long rest/overnight parking outside settlements only on designated areas or beyond the road (`:3401–3407`). |

No fine or amount claims in this lesson.

## Lesson 10 — `l10-documents` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `doc.licence-on-demand` | PASS after asset fix | Licence of the right category must be carried always, except during driving instruction, and handed to officers for check (`pdd-fingers.txt:1045–1049`, `pdd-duty.txt:569`). Facts correct; `document-check.svg` drew the inspector *inside* the roadway and the car straddling the lane divider → car moved into the lower lane, figure moved above the carriageway, document beside him; alt rewritten to match. |
| `doc.registration-and-trailer` | PASS | Registration documents for the vehicle (except mopeds) and for the trailer if present (`pdd-fingers.txt:1050–1052`). |
| `doc.child-restraint` | PASS | Under 7 — restraint devices only; 7–11 — restraint or belts, but on the front seat of a car only restraints (`pdd-fingers.txt:4545–4565`). |
| `doc.vest-night` | PASS after fix | ПДД 2.3.4 (`pdd-duty.txt:692–702`): reflective clothing is required at a **вынужденная остановка or ДТП** outside settlements, in darkness **or limited visibility**, while on the **carriageway or shoulder**. Explanation and answer a invented «тротуар» and dropped the trigger and limited-visibility case → rewritten. Alt also said the person stood above the car; he is drawn below it → reworded. |
| `doc.faulty-brake` | PASS | 2.3.1 bans movement with a faulty service brake, steering, or coupling (`pdd-duty.txt:604–614`); other faults → fix or drive to a parking/repair place (`:622–627`), so the distractors are genuinely wrong. |
| `doc.belts-helmet` | PASS | 2.1.2 belts in belted vehicles, fastened motorcycle helmet (`pdd-duty.txt:450–454`); moped helmet duty from 24.8 (`pdd-fingers.txt:4789–4791`); no helmet duty for cyclists. |

No fine/amount claims in this lesson. The extract table line `pdd-duty.txt:574` («диагностическая карта — всегда») contradicts ПДД 2.1.1 for private cars — the lesson does not use it, so nothing ships from that line.

## Lesson 11 — `l11-inspection` (agent-checked)

This lesson is about stopping on a demand, not about техосмотр: it makes no frequency, диагностическая карта or fine claims, so those traps had nothing to verify.

| item | verdict | notes |
|---|---|---|
| `insp.stop-signal` | PASS after wording fix | Stop where the officer indicates (`pdd-fingers.txt:2389`). Prompt said «поднимает жезл» and alt «позади… серная машина», but the patrol car is drawn **ahead** and the arm is a diagonal pointing **at the ego car** (the 6.11 gesture) → prompt and alt reworded, typo fixed, asset title no longer claims a жезл. |
| `insp.who-can-stop` | PASS after alt fix | Regulator priority (`pdd-lights.txt:303–307`), raised hand forbids all directions (`pdd-fingers.txt:2370–2374`). Alt claimed «в форме с жезлом»; `regulator.svg` is a plain white silhouette beside a traffic light with the lower green lamp lit → alt rewritten to what is drawn. |
| `insp.introduce-and-reason` | PASS after wording fix | Officer must introduce himself and state the reason (`cop-stop.txt:74–81`). Prompt claimed the officer stands «рядом», while `document-check.svg` puts him above the carriageway ahead of the car → spatial claim removed from the prompt, alt matches the drawing. |
| `insp.documents-handover` | PASS | 2.1.1 hand documents over for a check (`pdd-fingers.txt:1045–1052`). |
| `insp.exit-car` | PASS | Exiting may be demanded only in the listed cases (`cop-stop.txt:84–103`); alt matches. |
| `insp.search-witnesses` | PASS after asset fix | Досмотр needs two понятых or video recording; осмотр without them (`cop-stop.txt:108–136`). `trunk-search.svg` drew the luggage box at the car's **front** end and the figures/camera **inside** the roadway → box moved behind the car (windshield added so direction is unambiguous), figures and camera moved above the carriageway; alt rewritten, `LICENSE.md` updated for both assets. |

## Lesson 12 — `l12-accident` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `acc.stop-immediately` | PASS after fix | ПДД 2.5/2.6.1: stop immediately, don't move the vehicle; moving is allowed **after** recording position/traces/objects and required when they block traffic (`pdd-duty.txt:862–868`, `pdd-fingers.txt:1511–1520`). Explanation tied «не трогать» to оформление → rewritten; the two distractors that described the real obligation got «без фиксации / сразу» so they are now genuinely false. |
| `acc-hazard-signal` | PASS after alt fix | 2.5 verbatim: stop, hazard signals, warning sign, don't move objects (`pdd-duty.txt:747–755`). Facts and distractors correct; alt claimed nose contact, which the drawing doesn't show. |
| `acc-warning-sign-distance.scene` | PASS after asset fix | 15 м in settlements, 30 м outside (`pdd-fingers.txt:2515–2516`) — verified against the extract, not memory; no «10 м» exists. `accident-triangle.svg` drew the triangle partly past the road edge → moved inside the lane and enlarged so the white fill reads; alt stays truthful. |
| `acc-injured` | PASS | First aid, ambulance, police, witness names (`pdd-duty.txt:823–842`). Noted: driving the injured yourself is allowed in an emergency when no passing transport exists, with mandatory return — the «везти самому» distractor is exam-style, and the order-of-actions distractor mirrors 2.5 → 7.2. |
| `acc-dont-move-objects` | PASS | «не перемещать предметы, имеющие отношение к происшествию» (`pdd-duty.txt:752–753`). |
| `acc-leave-scene` | PASS after fix | 2.6.1: drivers **may leave** when оформление can be done without police (европротокол: имущественное ДТП, two participants, damage only to their cars, no disagreements, both insured) (`pdd-duty.txt:869–876`). Explanation said leaving is never allowed → rewritten; the «ущерб меньше 50 тысяч рублей» distractor had no source (extracts give 100 тыс/400 тыс европротокол limits) → replaced with «оба водителя целы и повреждений мало», still false. |

`accident-scene.svg` (used by three forms) drew the red car in the *oncoming* lane of the vertical road with no contact → moved into its own lane (screen-left of the centreline for a southbound car) and the alts now describe convergence at the intersection instead of touching noses; renders re-read for both assets.

## Lesson 13 — `l13-intersections-extra` (agent-checked)

| item | verdict | notes |
|---|---|---|
| `inter.yellow-blink-crossing` | PASS after fix | §13.3: blinking yellow makes the junction **нерегулируемым**, not equal (`pdd-intersections.txt:292–296`); помеха справа applies only on equal roads without priority signs (§13.11 `:386`, §13.13 `:420`). Concept and explanation said «равнозначным» → rewritten; rule option a rewritten accordingly; option c «жёлтый разрешает всем» replaced with «запрещает всем» (the real yellow permits movement, so it was a defensible distractor); prompt claimed a car on the left that the drawing does not have → removed. |
| `inter.jam-no-entry` | PASS | §13.2 (`:277–287`), turns excepted (`:285–287`); alt matches `cross-jam.svg`. |
| `inter.tram-priority` | PASS | The tram paragraph that survives is §13.11 for **equal** roads (`pdd-intersections.txt:393–395`); §13.9's tram paragraph is repealed (`:365–371`) and the lesson does not present it. `cross-tram.svg` gained a front marker so the wagon's direction is readable. |
| `inter.tram-left-turn` | PASS after asset fix | §13.12 + §13.11 tram paragraph. The drawing didn't carry the deciding detail (no tram direction, no turn path) → wagon now heads toward the junction and the ego car has a white left-turn arrow; alt describes both. |
| `inter.main-changes-direction` | PASS after fix | Direction on the junction is shown by sign **2.1 with plate 8.13** (`pdd-fingers.txt:5376–5381`), not by 2.2, which marks the end of the main-road section (`:5386–5389`). Explanation and rule prompt rewritten to that; scene alt claimed a «жёлтый ромб» while the asset drew a triangle → asset now draws the diamond with a plate, and a third car was added on the road that becomes secondary after the turn, so §13.10 (`:375–380`) is readable from the picture. |
| `inter.yard-not-crossing` | PASS after alt fix | Exits from adjacent territories do not form junctions and are treated as secondary (`pdd-fingers.txt:264–266`); the exiting vehicle yields (§8.3 `:2611–2617`). Alt claimed the right-hand car moves «от перекрёстка»; it faces west, toward the exit → reworded. |

`contentVersion` bumped to `2026.11-batch13` (facts and assets changed; item ids unchanged, so stored progress stays valid).

## Source coverage (counted, not estimated)

Method: clauses = numbered paragraphs of ПДД chapters 1–26 in the extract; signs = numbered entries in the appendix (plates 8.x counted separately); markings = families 1.x/2.x. Mapping item → clause is manual and auditable in `.scratch/report.mjs`.

- ПДД chapters 1–26: **55 of 201 clauses taught (27%)**. Strong: 10. Скорость 5/5, 12. Остановка и стоянка 6/8, 2. Обязанности водителей 12/18, 6. Сигналы 10/16, 13. Перекрёстки 9/14. Zero: 3, 4, 5, 15, 16, 18, 19, 20, 21, 23, 24, 25, 26 (63 clauses, 31% of the source).
- Signs: **20 of 239** numbers appear (12 drawn as assets); plates 8.x: 8/71. Markings: 8 of 26 horizontal families (31%), vertical 0/7.
- 66 of 78 items teach at least one ПДД clause; 12 teach appendix rules only.
- Outside the ПДД chapters (sourced from the police/accident extracts, not ПДД): европротокол conditions in `acc-leave-scene`, осмотр/досмотр in `insp.search-witnesses`, the camera caveat in `light.yellow-exception`, and «обгон разрешён после переезда» in `maneuver.overtake-crossing`.

## Lesson 14 — `l14-special-signals` (author-checked, gap batch 33a)

| item | verdict | notes |
|---|---|---|
| `special.priority-sound` | PASS | §3.1 (`pdd-fingers.txt:1692–1697`, `:1713–1719`): a lone blue flasher gives no priority — the sound signal must be on, and the driver uses the priority only after making sure others yield; deviation covers разделы 6 except the regulator's signals, 8–18 and приложения 1–2 under the safety condition. |
| `special.yield-clear-lane` | PASS after distractor fix | §3.2 (`:1735–1744`, `:1766–1780`): yield, and if the special vehicle approaches along the same lane — free it by перестроение or another maneuver; overtaking forbidden, and for blue+red also опережение and same-speed movement in adjacent lanes creating obstacles. Distractor c «остановка на обочине вне спецсигналов» was unreadable → reworded. |
| `special.stopped-ahead` | PASS after distractor fix | §3.3 (`:1794–1807`): reduce speed to be able to stop immediately; a stopped vehicle with blue and red flashers marks a collision site, emergency works or a convoy passage. Distractor c «пункт проверки документов» was defensible from the inspection lesson → replaced with «пункт пропуска колонны, где остальным ТС разрешено не уступать дорогу» (§3.2 contradicts it). |
| `special.orange-warning` | PASS after fix | §3.4 (`:1808–1832`): mandatory orange flasher for road works and loading of damaged vehicles, oversized movement, escorting, bicycle-group training and organised children transport; gives no advantage, warns only. Explanation dropped the blanket «тяжеловесных ТС» — §3.4 requires the flasher for them only where deviation from signs 3.4 and 3.11–3.13 is permitted. |
| `special.orange-deviation` | PASS | §3.5 (`:1834–1844`): deviation from signs except 2.2, 2.4–2.6, 3.11–3.14, 3.17.2, 3.20, from marking and from §9.4–9.8 and §16.1, under the safety condition. |
| `special.white-flash` | PASS | §3.6 (`:1900–1907`): white flasher with sound only during an attack on postal vehicles or vehicles carrying cash and valuable goods; no advantage, attracts attention of police officers. |

Recount after this batch: **61 of 201 clauses taught (30%)**, chapter 3 now 6/6. Assets compared with the
reference figures rendered into `.scratch/refs/`: the plow in `roadworks-orange.svg` faced backwards and
was moved to the front, its orange bar moved onto the roof band, the blue flasher bars moved off the lane
divider line, and the approach arrow in `special-approach.svg` recolored from amber to white.

## Lesson 15 - `l15-lights-driving` (author-checked, gap batch 33b)

| item | verdict | notes |
|---|---|---|
| `lamp.dark-time-lights` | PASS after distractor fix | §19.1 (`pdd-fingers.txt:4156-4165`): night, insufficient visibility regardless of road lighting, and tunnels - high or low beam on moving mechanical vehicles; trailers and towed vehicles - position lamps. Distractor d <аварийная световая сигнализация> was supported by §20 (`:4297-4299`, hazard lights on the towed vehicle, drawn in `towing-car.svg`) -> replaced with <задние противотуманные фонари>; the explanation names the towing rule separately. |
| `lamp.highbeam-switch` | PASS | §19.2 (`:4172-4181`): lit roads in settlements, at a meeting not less than 150 m before the oncoming vehicle and earlier if it flashes periodically, any other case to avoid blinding meeting and oncoming traffic; when blinded - hazard on, keep the lane, slow down, stop (`:4182-4184`). |
| `lamp.parked-night-lights` | PASS after prompt fix | §19.3 (`:4197-4203`): position lamps at a stop/parking at night on unlit sections and in low visibility; additionally low beam, fog lamps and rear fog lamps in low visibility. Prompt now says an ordinary stop or parking, so the hazard distractor is not defensible from the forced-stop rule. |
| `lamp.fog-lamps` | PASS after wording fix | §19.4 (`:4204-4210`) is permissive ("могут использоваться") in three cases, including instead of low beam per §19.5; explanation rewritten to "могут". Fog lamps light under the fog curtain and are mounted low (`:4211-4221`). |
| `lamp.daytime-marking` | PASS after wording fix | §19.5 (`:4222-4225`) is mandatory ("должны включаться") on all moving vehicles except bicycles; "механических" dropped. Distractor d about driving on a pavement replaced with <велосипедист, но только вне населённого пункта>, contradicted by the exception everywhere. |
| `lamp.searchlight` | PASS | §19.6 (`:4239-4246`): only outside settlements and with no oncoming vehicles; in settlements only vehicles with blue flashers plus special sound on an urgent service task; beam narrow and strong (`:4247-4253`). |
| `lamp.rear-fog-lamp` | PASS | §19.7 (`:4254-4257`): only in low visibility, forbidden to wire to brake signals; extra brightness blinds drivers behind (`:4258-4262`). "в тоннелях" distractor is false - tunnels are not low visibility (`:479-481`) and §19.1 needs headlamps there. |
| `lamp.overtake-signal` | PASS after distractor fix | §19.10 (`:4267-4271`): sound only for an overtake outside settlements or to prevent a collision. §19.11 (`:4279-4282`): brief low-to-high switch may be given instead of or together with sound ("может"). Distractor b with a turn indicator was arguable -> brake-signal distractor. |

Recount after this batch: **70 of 201 clauses taught (35%)**, chapter 19 now 9/11 (19.8 repealed
`:4263` and 19.9 removed `:4265` stay uncovered). Assets compared with the light-device figure rendered
into `.scratch/refs/pdd-fingers-p132.png` (headlights white, turn indicators orange, fog lamps white or
yellow mounted low, position lamps red): cones clamped inside their lane band, the white front-lamp strip
removed from `night-parked.svg`, the rider moved into the near lane in `day-road-bike.svg`, a cone added
to the leading car in `fog-lights-rear.svg`, and the alt of the reused `overtake-gap.svg` corrected to a
two-way road.

## Lesson 16 - `l16-pedestrian-crossings` (author-checked, gap batch 33c)

| item | verdict | notes |
|---|---|---|
| `ped.unregulated-yield` | PASS after distractor fix | §14.1 (`pdd-fingers.txt:3779-3786`): at a нерегулируемый crossing yield to pedestrians crossing or stepping onto the carriageway; marked by 1.14.1/1.14.2 or 5.19.1/5.19.2. Distractors dropped sign numbers after the reviewer found that 5.22 is «Конец жилой зоны» (`:6359`), not a pedestrian path, and that numbers in options inflate the appendix tally. |
| `ped.second-car-yield` | PASS after wording fix | §14.2 (`:3791-3796`): the following vehicles in the same direction must stop or slow down; continuing only with regard to §14.1. Commentary `:3804-3808` (a pedestrian can appear right before the next car) is why the scene hides the pedestrian behind the stopped car. |
| `ped.regulated-finishing` | PASS | §14.3 (`:3809-3814`): let pedestrians and persons using СИМ for movement finish crossing the carriageway (tram tracks) in the corresponding direction. |
| `ped.jam-no-entry` | PASS after distractor fix | §14.4 (`:3816-3818`): forbidden to enter when a jam beyond the crossing forces a stop on it; §12.4 forbids stopping on a crossing at all (`:3503-3504`), so «если сейчас нет пешеходов», «на несколько секунд» and «при мигающем жёлтом» are false. Distractor c dropped the green signal the drawing has no. |
| `ped.blind-cane` | PASS | §14.5 (`:3819-3821`): blind pedestrians giving a signal with a white cane are passed in all cases, including outside crossings. |
| `ped.marshrutka-door` | PASS after asset redraw | §14.6 (`:3826-3831`) door side + boarding from the carriageway; tab «Внимание, пассажир!» (`:3832-3841`) → stop before разметка 1.17.2 or before the ТС, move only when the carriageway is clear and the tab is off. The asset became a tram (fig. 137) because 1.17.2 marks трамвайные посадочные площадки (`:7103-7107`) while 1.17.1 marks маршрутные ТС и такси (`:7099-7102`) - the markings lesson teaches exactly that split. |
| `ped.children-transport` | PASS after asset fix | §14.7 (`:3848-3851`): reduce speed, stop if necessary, let children pass; commentary about schools (`:3854-3857`); the «Перевозка детей` sign is mounted on the vehicle (`:7350`), so the panel now sits on the rear of the body. |

Recount after this batch: **76 of 198 clauses taught (38%)**, chapter 14 now 7/7. The denominator
dropped to 198 after repealed clauses (§ 1.5(1) `:1028`, § 19.8 `:4263`, § 19.9 `:4265`) were excluded by
owner decision - recorded in `docs/content/reviews/deferrals.md`, no live clause is dropped. Assets
compared with figs. 134-138 rendered into `.scratch/refs/pdd-fingers-p116.png` … `p122.png`: the bus
scene became a tram with the door gap on the lane side and rails, the pedestrian in the two-car scene
moved behind the stopped car into the far lane, the children panel moved onto the rear of the body with a
large and a small figure, and the white cane line stayed inside the carriageway. The pedestrian in the
two-car scene moved onto the stripes in the far lane, beyond the stopped car.

## Lesson 17 - `l17-pedestrians` (author-checked, gap batch 33d)

| item | verdict | notes |
|---|---|---|
| `walk.edge-oncoming` | PASS after wording fix | §4.1 (`pdd-fingers.txt:1911-1938`): тротуары, пешеходная и велопешеходная дорожки, при отсутствии - обочина; без них - по краю проезжей части в один ряд, на дороге с разделительной полосой по внешнему краю, навстречу транспорту (`:1927-1928`); коляски и ведущие велосипед/мопед/мотоцикл/СИМ - по ходу (`:1929-1932`); громоздкие предметы и коляски могут идти по краю, если мешают другим пешеходам на тротуаре (`:1913-1917`); световозвращающие элементы рекомендуются, вне населённых пунктов обязаны (`:1933-1938`). Commentary: навстречу increases the pedestrian's view (`:1944-1946`), коляска/велосипед have reflectors at the rear so going with traffic makes them visible (`:1953-1956`). Grammar fix: «пешеходы уступают»; the reflective sentence now names переход дороги and движение по обочине or краю. |
| `walk.column-flags` | PASS | §4.2 (`:1960-1966`): по направлению движения ТС, по правой стороне, не более четырёх человек в ряд; спереди и сзади с левой стороны сопровождающие с красными флажками, в тёмное время - фонари спереди белого, сзади красного. Groups of children: тротуары и пешеходные дорожки, при отсутствии обочины, светлое время, сопровождение взрослых (`:1967-1970`); по краю проезжей части и в тёмное время детей водить запрещено (`:1977-1979`). |
| `walk.cross-at-crossing` | PASS | §4.3 (`:1980-1997`): переходы (подземный, надземный), при отсутствии - на перекрёстках по линии тротуаров или обочин (рис. 29); диагональ на регулируемом перекрёстке только при разметке 1.14.3 (`:1987-1990`); вне перехода и перекрёстка - под прямым углом на участках без разделительной полосы и ограждений, где дорога просматривается в обе стороны (`:1991-1995`); велосипедные зоны не под правилом (`:1996-1997`). |
| `walk.ped-signal` | PASS | §4.4 (`:2012-2015`) verbatim. The regulator-over-light answer matches §6.15 (`:2442-2448`) and the traffic-light lesson, so no lesson contradicts another. |
| `walk.behind-obstacle` | PASS after prompt fix | §4.5 (`:2016-2025`): на переходе выйти после оценки расстояния и скорости; вне перехода - не создавать помех и не выходить из-за стоящего ТС или иного препятствия, ограничивающего обзорность. The «машины обязаны уступить» distractor stays false: the duty to yield does not let the pedestrian step out without checking (`:2038-2045`). Prompt typo «за длиной» → «за длинной». |
| `walk.island-stop` | PASS after punctuation fix | §4.6 (`:2046-2059`): не задерживаться на проезжей части; не успевшие - остановиться на островке безопасности или на линии, разделяющей потоки противоположных направлений, продолжить с учётом сигнала. Comma added before the participle phrase. |
| `walk.special-refrain` | PASS after distractor fix | §4.7 (`:2060-2072`): воздержаться от перехода при приближении ТС с синим (синим и красным) маячком и звуковым сигналом; находящимся на проезжей части - незамедлительно освободить её; уступают все участники. The island distractor replaced by «продолжить переход, когда машина поравняется» - reaching an island could be argued as clearing the carriageway, so it was not a clean falsifier. |
| `walk.wait-platform` | PASS after wording fix | §4.8 (`:2073-2085`): ждать только на приподнятых посадочных площадках, при их отсутствии - на тротуаре или обочине; без площадки выходить на проезжую часть для посадки лишь после остановки; после высадки не задерживаясь освободить её. Case slip «проезжей часть» fixed; the answer now separates waiting on the platform from boarding from the carriageway. |

Recount after this batch: **84 of 198 clauses taught (42%)**, chapter 4 now 8/8. Assets compared with
figs. 29 and 30 rendered into `.scratch/refs/pdd-fingers-p52.png` … `p56.png`: the intersection scene now
puts the pedestrian in the left half of the side road and the approaching car in its right half; the
bus-stop hazard scene keeps the pedestrian behind the stopped vehicle, with the second car in the same
lane instead of the original's oncoming one (divergence recorded in `docs/content/reviews/batch17.md`);
the beacon bars moved inside the car body; the boarding platform lost the yellow zigzag that sat away
from the bus's stopping place.

## Lesson 18 - `l18-railroad-route` (author-checked, gap batch 33e)

| item | verdict | source |
|---|---|---|
| `rail.cross-only` | PASS | §15.1 (`pdd-fingers.txt:3859-3861`): пересекать железнодорожные пути только по железнодорожным переездам, уступая дорогу поезду (локомотиву, дрезины). |
| `rail.approach` | PASS after wording fixes | §15.2 (`:3862-3866`): при подъезде руководствоваться требованиями знаков, светофоров, разметки, положением шлагбаума и указаниями дежурного и убедиться в отсутствии приближающегося поезда. Commentary (`:3867-3876`): как и на перекрёстке определить тип переезда — регулируемый или нерегулируемый — по предупреждающим знакам, разметке, наличию светофоров и шлагбаумов, перекрывающих половину или более проезжей части; на регулируемом руководствоваться сигналами светофоров или регулировщиков. Option a now names светофоры among the things to follow («его видят по» → «Тип определяют по»). |
| `rail.no-entry` | PASS after wording fix | §15.3 (`:3877-3905`): запрещается выезжать при закрытом или начинающем закрываться шлагбауме независимо от сигнала светофора (`:3878-3881`), при запрещающем сигнале светофора независимо от положения и наличия шлагбаума (рис. 139), при запрещающем сигнале дежурного — обращён к водителю грудью или спиной с поднятым над головой жезлом, красным фонарём или флажком либо с вытянутыми в сторону руками (рис. 140), если за переездом затор, вынуждающий остановиться на переезде (рис. 141), если к переезду в пределах видимости приближается поезд (`:3898-3900`). Также запрещено объезжать с выездом на встречную полосу стоящие перед переездом ТС (рис. 142), самовольно открывать шлагбаум, провозить в нетранспортном положении с.-х., дорожные, строительные и прочие машины и механизмы, и без разрешения начальника дистанции пути движение тихоходных машин со скоростью менее 8 км/ч и тракторных саней-волокуш (`:3901-3905`). Archaic «движить тихоходные машины» rewritten as the clause's noun form. |
| `rail.stop-place` | PASS after option fix | §15.4 (`:3906-3914`): остановиться у стоп-линии и (или) знака «Движение без остановки запрещено»; при их отсутствии — не ближе 5 м от светофора или шлагбаума, при отсутствии светофора или шлагбаума — не ближе 10 м до ближайшего рельса (рис. 143, 144). Commentary (`:3915-3920`): проходящий поезд создаёт сильные воздушные потоки. Option a used «без них» twice with different referents; now each condition is named. Distractor «В 3 м от ближайшего рельса» violates the 10 м rule and does not clash with the 3 м from the parking lesson. |
| `rail.stranded` | PASS | §15.5 (`:3921-3934`): немедленно высадить людей и принять меры для освобождения переезда; при имеющейся возможности послать двух человек вдоль путей в обе стороны на 1000 м (если одного — в сторону худшей видимости пути) и объяснить им правила подачи сигнала остановки машинисту; оставаться возле ТС и подавать сигналы общей тревоги; при появлении поезда бежать ему навстречу, подавая сигнал остановки. Примечание (`:3935-3939`): сигнал остановки — круговое движение руки (днём с лоскутом яркой материи или хорошо видимым предметом, ночью с факелом или фонарём); сигнал общей тревоги — серии из одного длинного и трёх коротких звуковых сигналов. The reversed-order distractor is falsified by this note. |
| `route.tram-priority` | PASS after prompt fix | §18.1 (`:4051-4054`): вне перекрёстков, где трамвайные пути пересекают проезжую часть, трамвай имеет преимущество перед безрельсовыми ТС, кроме случаев выезда из депо (рис. 152, 153). Commentary (`:4059-4064`): это второй случай, когда трамвай уступает; первый — движение в направлении стрелки, включённой в дополнительную секцию светофора; во всех остальных случаях уступают безрельсовые. The explanation now names both yielding cases instead of «кроме этих двух»; the prompt no longer double-negates the clause. Помеха справа taught only at равнозначных перекрёстках, so it does not apply вне перекрёстка. |
| `route.bus-lane` | PASS after completeness fix | §18.2 (`:4065-4094`): на полосе для маршрутных ТС запрещаются движение и остановка других ТС, кроме школьных автобусов, легкового такси и ТС для перевозки пассажиров с более чем 8 местами для сидения (кроме места водителя) и технической допустимой максимальной массой более 5 тонн, перечень которых утверждается органами исполнительной власти субъектов Российской Федерации (`:4073-4078`); по полосе справа разрешено движение велосипедистов; допущенные ТС при въезде на перекрёсток могут отступать от знаков направлений и движения по полосам (`:4083-4087`). Commentary (`:4080-4114`): полоса обозначается разметкой в виде буквы «А»; при сплошной линии выезжать запрещено; при прерывистой — при поворотах перестраиваться, заезжать при въезде на дорогу и для посадки/высадки у правого края при отсутствии помех маршрутным ТС. The перечни and the solid-line rule were missing and are now stated. Distractor «3,5 т» stays false: 18.2 needs both >8 мест и >5 т. |
| `route.bus-starts` | PASS after alt fix | §18.3 (`:4117-4121`): в населённых пунктах уступать дорогу троллейбусам и автобусам, начинающим движение от обозначенного места остановки; их водители могут начинать движение только убедившись, что им уступают (рис. 156, 157). Commentary (`:4126-4139`): единственный случай приоритета; место остановки обозначено знаком места остановки, указателем маршрутов или разметкой зигзагом; вне населённых пунктов и в населённых пунктах, обозначенных знаком названия на синем фоне, уступать не нужно. Alt said the car was «перед» the starting bus while the scene draws it behind — rewritten as «сзади автобуса». |

Recount after this batch: **92 of 198 clauses taught (46%)**, chapter 15 now 5/5 and chapter 18 now 3/3.
Assets compared with figs. 139-144 and 152-157 rendered into `.scratch/refs/pdd-fingers-p120.png` …
`p123.png` and `p128.png` … `p131.png`: both half-barriers close both halves of the carriageway on either
side of the track, the watchman carries a red lamp bar above his head, the stop line sits across the near
half before the rails, the tram with its rails occupies the far lane facing left, the bus lane is separated
by a dashed line and marked with «А». Sign and marking numbers are paraphrased in words, so the appendix
tally is unchanged.

## Lesson 19 - `l19-maneuvering` (author-checked, gap batch 33f)

| item | verdict | source |
|---|---|---|
| `maneuver.signal-hand` | PASS | §8.1 (`pdd-fingers.txt:2538-2550`): перед началом движения, перестроением, поворотом (разворотом) и остановкой подавать сигналы указателями соответствующего направления, при отсутствии или неисправности — рукой; маневр не должен создавать опасность и помехи (`:2542-2543`). Левый поворот (разворот) — вытянутая в сторону левая рука либо правая, вытянутая и согнутая в локте под прямым углом вверх (`:2544-2546`); правый поворот — симметрично (`:2547-2549`); торможение — поднятая вверх левая или правая рука (`:2549-2550`). Комментарий (`:2552-2565`): уступить движущимся ТС и проинформировать о намерении — на стоящем ТС включить левый указатель как при перестроении; при неисправности — знак рукой. |
| `maneuver.signal-timing` | PASS after wording fix | §8.2 (`:2566-2572`): заблаговременно до начала маневра, прекращать немедленно после завершения, подачу рукой можно закончить непосредственно перед маневром, не вводить в заблуждение. Комментарий (`:2573-2583`): остановка у голосующего пассажира — правый указатель, но на перекрёстке только после въезда (`:2582-2583`); (`:2584-2586`) если маневры не планируются, указатели не включать, даже когда дорога поворачивает; (`:2592-2593`) сигнал не даёт преимущества и не освобождает от мер предосторожности. Concept reworded: «Когда сигнал подаётся и когда его не включают». |
| `maneuver.extreme-position` | PASS | §8.5 (`:2641-2647`): заблаговременно занять соответствующее крайнее положение на проезжей части, предназначенной для движения в данном направлении, кроме въезда на перекрёсток с круговым движением; комментарий (`:2686-2687`): въезд на круг — с любой полосы. Трамвайные пути попутного направления на одном уровне — поворот налево и разворот с них, если знаками или разметкой не предписан иной порядок, без помех трамваю (`:2648-2659`); пути не на одном уровне — перестраиваться на них нельзя (`:2670-2672`). §8.7 (`:2694-2698`): отступить от требования крайнего положения при габаритах — при условии обеспечения безопасности и отсутствия помех; комментарий (`:2699-2706`) распространяет на крупногабаритные ТС и автопоезда. |
| `maneuver.turn-trajectory` | PASS after asset fix | §8.6 (`:2678-2683`): при выезде с пересечения проезжих частей не оказаться на стороне встречного движения; направо — по возможности ближе к правому краю проезжей части. Комментарий (`:2684-2693`): направо из крайней правой полосы в крайнюю правую, налево на любую кроме встречной, запрещённые траектории — рис. 67; на реверсивных полосах занимать крайнюю правую независимо от направления поворота (`:2690-2693`). |
| `maneuver.lane-change-yield` | PASS | §8.4 (`:2618-2630`): при перестроении уступить ТС, движущимся попутно без изменения направления; при одновременном перестроении попутных — уступить ТС, находящемуся справа. §8.9 (`:2730-2733`): когда траектории пересекаются, а очередность проезда не оговорена Правилами, уступает водитель, к которому ТС приближается справа. |
| `maneuver.turn-left-outside` | PASS | §8.8 (`:2707-2710`): поворот налево или разворот вне перекрёстка — уступить встречным ТС и трамваю попутного направления; при недостаточной ширине разворот допускается от правого края проезжей части (с правой обочины) с уступанием попутным и встречным (`:2715-2720`); комментарий (`:2727-2729`): середину проезжей части использовать нельзя. Сплошная разделительная линия не входит в список запрета разворота, поэтому distractor «разворот запрещён всегда» ложен. |
| `maneuver.deceleration-lane` | PASS | §8.10 (`:2742-2744`): при наличии полосы торможения своевременно перестроиться на неё и снижать скорость только на ней; (`:2745-2751`) при наличии полосы разгона в месте въезда — двигаться по ней и перестраиваться на соседнюю полосу, уступая дорогу ТС, движущимся по этой дороге. |
| `maneuver.u-turn-reverse` | PASS | §8.11 (`:2757-2772`): разворот запрещается на пешеходных переходах, в тоннелях, на мостах, путепроводах, эстакадах и под ними, на железнодорожных переездах, в местах с видимостью дороги хотя бы в одном направлении менее 100 м, в местах остановок маршрутных ТС. §8.12 (`:2788-2795`): задний ход разрешён при безопасности и отсутствии помех, при необходимости — с помощью других лиц; запрещён на перекрёстках и в местах, где запрещён разворот. |

Recount after this batch: **103 of 198 clauses taught (52%)**, chapter 8 now 12/12. Assets compared with
figs. 55, 62, 63/67, 65/66, 72, 74, 79 rendered into `.scratch/refs/pdd-fingers-p70.png` … `p82.png`: the
right-turn scene had its correct and forbidden trajectories mirrored — the white line now ends in the lane
of the branching road that receives traffic going away from the junction, the red dashed line crosses the
centre line into the oncoming half with the red cross there; the amber indicator was removed from the
flagging-passenger scene because it was lit before the junction; the tram-turn scene gained a примыкающая
дорога; two trajectories no longer start inside a vehicle body. Sign and marking numbers stay paraphrased
in words, so the appendix tally is unchanged.

## Lesson 20 - `l20-lane-position` (author-checked, gap batch 33g)

| item | verdict | source |
|---|---|---|
| `position.lane-count` | PASS after wording fix | §9.1 (`pdd-fingers.txt:2814-2825`): количество полос для безрельсовых ТС определяется разметкой и (или) знаками 5.15.1, 5.15.2, 5.15.7, 5.15.8, а если их нет — самими водителями с учётом ширины проезжей части, габаритов ТС и необходимых интервалов; на дороге с двусторонним движением без разделительной полосы встречной считается половина ширины, расположенная слева, не считая местных уширений (переходно-скоростные полосы, дополнительные полосы на подъём, заездные карманы остановок маршрутных ТС). Комментарий (`:2828-2843`): сначала проезжую часть условно делить пополам, уширения не учитывать. §9.1(1) (`:2844-2849`): на любых дорогах с двусторонним движением запрещается движение по полосе для встречного движения, если она отделена трамвайными путями, разделительной полосой, разметкой 1.1, 1.3 или разметкой 1.11, прерывистая линия которой расположена слева. §9.12 (`:3047-3059`): островки направляющие, островки безопасности, тумбы и элементы дорожных сооружений на середине проезжей части дорог без разделительной полосы объезжать справа, если знаки и разметка не предписывают иное (рис. 89). Distractor «обгон тихоходной машины» ложен уже по §9.1(1). Option reworded to «не предписывают иное». |
| `position.multi-lane` | PASS after fact fix | §9.2 (`:2850-2855`): на дорогах с четырьмя и более полосами запрещается выезд для обгона или объезда на полосу для встречного движения; повороты налево и развороты выполняются на перекрёстках и в других местах, где это не запрещено Правилами, знаками и (или) разметкой. §9.3 (`:2865-2878`): на дорогах с тремя полосами, обозначенными разметкой (кроме разметки реверсивных полос: 1.9 обозначает границы полос реверсивного регулирования и разделяет потоки противоположных направлений при выключенных реверсивных светофорах — appendix `:7062-7066`), средняя используется в обоих направлениях, выезд на неё разрешён только для обгона, объезда, поворота налево или разворота; выезд на крайнюю левую запрещается в любом случае. The exception was paraphrased wrong at first («наклонные прерывистые линии, которая полосы не разделяет») — fixed to «кроме разметки реверсивных полос». |
| `position.keep-right` | PASS | §9.4 (`:2883-2908`): вне населённых пунктов, а также в населённых пунктах на дорогах со знаком 5.1 или 5.3 или где разрешено движение со скоростью более 80 км/ч — вести ТС по возможности ближе к правому краю проезжей части; занимать левые полосы при свободных правых запрещается; в населённых пунктах — наиболее удобная полоса; при интенсивном движении, когда все полосы заняты, перестроение только для поворота налево или направо, разворота, остановки или объезда препятствия; на дорогах с тремя и более полосами в данном направлении крайняя левая — только при интенсивном движении и для поворота налево или разворота, грузовым автомобилям с РММ более 2,5 т — только для поворота налево или разворота. Комментарий (`:2909-2921`) подтверждает запрет для грузовиков. |
| `position.slow-vehicles` | PASS after wording fix | §9.5 (`:2922-2930`): ТС, скорость движения которых не должна превышать 40 км/ч или которые по техническим причинам не могут развить такую скорость, должны двигаться по крайней правой полосе, кроме объезда, обгона или перестроения перед поворотом налево, разворотом или остановкой в разрешённых случаях на левой стороне дороги. The concept now names both halves of the rule. Distractor «остановка и стоянка на левой стороне всегда» stays false against the parking lesson (§12.1 left side — only in permitted cases). |
| `position.tram-tracks` | PASS | §9.6 (`:2932-2945`): движение по трамвайным путям попутного направления, расположенным слева на одном уровне с проезжей частью, когда заняты все полосы данного направления, а также при объезде, повороте налево или развороте с учётом 8.5; помех трамваю не должно создаваться; выезд на пути встречного направления запрещается; если перед перекрёстком установлены знаки 5.15.1 или 5.15.2, движение по путям через перекрёсток запрещается. Комментарий (`:2946-2952`): три условия. |
| `position.reversible-turn` | PASS | §9.8 (`:2961-2975`): при повороте на дорогу с реверсивным движением вести ТС так, чтобы при выезде с пересечения проезжих частей занять крайнюю правую полосу; перестроение разрешается только после того, как водитель убедится, что движение в данном направлении разрешается и по другим полосам. |
| `position.no-drive-where` | PASS | §9.9 (`:2976-2991`): запрещается движение по разделительным полосам и обочинам, тротуарам и пешеходным дорожкам (кроме 12.1, 24.2–24.4, 24.7, 25.2), механических ТС (кроме мопедов) по полосам для велосипедистов, механических ТС по велосипедным и велопешеходным дорожкам; допускается движение машин дорожно-эксплуатационных и коммунальных служб и подъезд по кратчайшему пути ТС, подвозящих грузы к объектам у обочин, тротуаров или пешеходных дорожек, при отсутствии других возможностей подъезда с обеспечением безопасности. Комментарий (`:2992-2995`): выезд на тротуар угрожает пешеходу. |
| `position.distance-interval` | PASS after prompt fix | §9.10 (`:2996-2999`): соблюдать дистанцию до движущегося впереди ТС, которая позволила бы избежать столкновения, и необходимый боковой интервал (рис. 88). Комментарий (`:3001-3012`): боковой интервал — между крайними точками боковых габаритов ТС, движущихся в попутном и встречном направлениях; при увеличении скорости его увеличивать. Prompt rewritten for the reused drawing: the overtaking car sits in the far lane, not alongside the pair. |

Recount after this batch: **114 of 198 clauses taught (58%)**, chapter 9 now 13/13 (was 2/13). Assets compared
with figs. 18/19, 81/82, 83/84, 85, 89 rendered into `.scratch/refs/pdd-fingers-p83.png` … `p91.png`: the
island's bollards moved inside the red strip so they no longer overlap the oncoming car, and the slow-vehicle
alt no longer claims «у правого края». Lane-direction signs and markings 1.1/1.3/1.11 are paraphrased in
words, so the appendix tally is unchanged. Mapping keys `"9.1(1)"` and `"9.10"` stay quoted, `9.11` is
unquoted (Biome reformates numeric keys that round-trip).

## Lesson 21 - `l21-overtaking-towing` (author-checked, gap batch 33h)

| item | verdict | source |
|---|---|---|
| `overtake.not-when-ahead` | PASS after wording fix | §11.2 (`pdd-fingers.txt:3238-3250`): запрещается обгон, если впереди движущееся ТС совершает обгон или объезд препятствия; ТС впереди по той же полосе подало сигнал поворота налево (`:3245-3246`, рис. 92); следующее за ним ТС начало обгон (`:3247`); по завершении обгона нельзя, не создавая опасности и помех обгоняемому, вернуться на ранее занимаемую полосу (`:3248-3250`). Свободная встречная полоса не снимает эти запреты — distractor «полоса свободна» ложен. Wording: «ни в одном из этих случаев». |
| `overtake.kind-of-manuver` | PASS | §11.5 (`:3290-3292`): опережение при проезде пешеходных переходов осуществляется с учётом требований 14.2 (`:3791-3796`: если перед нерегулируемым переходом ТС снизило скорость или остановилось, водители остальных ТС в том же направлении тоже обязаны снизить скорость или остановиться). Комментарий (`:3251-3269`): обгон — опережение с выездом на полосу встречного движения и возвращением (`:3253-3257`); опережение — движение со скоростью, большей скорости попутного ТС (`:3257-3259`); «объезд» прямо не определён, препятствие по 1.2 — неподвижный объект на полосе (`:3264-3269`). Distractor «обогнать по встречной на переходе» ложен ещё и по §11.4 (`:3277`). |
| `overtake.slow-vehicle-yields` | PASS | §11.6 (`:3293-3302`): если вне населённых пунктов обгон или опережение тихоходного, крупногабаритного ТС или ТС со скоростью не превышающей 30 км/ч затруднены, водитель такого ТС должен принять как можно правее, а при необходимости остановиться, чтобы пропустить следующие за ним ТС. Грузовик свыше 2,5 т — это §9.4, не это правило. |
| `overtake.oncoming-meeting` | PASS after prompt fix | §11.7 (`:3309-3314`): при затруднённом встречном разъезде уступает водитель, на стороне которого препятствие (рис. 98); при наличии препятствия на уклонах, обозначенных знаками 1.13 и 1.14, уступает водитель ТС, движущегося на спуск (рис. 99, 100). Комментарий (`:3315-3320`): трогание на подъёме затруднено, начавший подъём должен ехать без остановок. Prompt дополнен препятствием, чтобы distractor «уступает тот, у кого препятствие» был ложен для уклона. |
| `tow.driver-and-experience` | PASS | §20.1 (`:4307-4312`): буксировка на жёсткой или гибкой сцепке только при наличии водителя за рулём буксируемого, кроме случаев, когда конструкция жёсткой сцепки обеспечивает при прямолинейном движении следование по траектории буксирующего. Комментарий (`:4329-4333`): треугольник не требует водителя, штанга предполагает. §20.2(1) (`:4354-4357`): управление буксирующим — у водителей, имеющих право на управление ТС в течение 2 и более лет. |
| `tow.people-in-towed` | PASS | §20.2 (`:4343-4348`): при буксировке на гибкой или жёсткой сцепке запрещена перевозка людей в буксируемом автобусе, троллейбусе и в кузове буксируемого грузового автомобиля, при частичной погрузке — нахождение людей в кабине или кузове буксируемого и в кузове буксирующего. Комментарий (`:4349-4353`): в кузове буксируемого легкового пассажирам разрешено, кроме частичной погрузки. |
| `tow.coupling-distance` | PASS after grammar fix | §20.3 (`:4358-4363`): при гибкой сцепке расстояние между буксирующим и буксируемым в пределах 4–6 м, при жёсткой — не более 4 м (рис. 159, 160); гибкое звено обозначается по п. 9 Основных положений. Комментарий (`:4374-4377`): не менее двух предупредительных устройств со световозвращающими полосами — флажков или щитков. |
| `tow.forbidden-cases` | PASS | §20.4 (`:4378-4399`): запрещается буксировка ТС с недействующим рулевым управлением (кроме частичной погрузки), двух и более ТС (рис. 161), ТС с недействующей тормозной системой, если фактическая масса больше половины фактической массы буксирующего, при меньшей массе — только на жёсткой сцепке или частичной погрузке (`:4391-4396`), двухколесных мотоциклов без бокового прицепа, а также таких мотоциклов (`:4397-4398`), в гололедицу на гибкой сцепке (`:4399`). preamble (`:4297-4303`): аварийная сигнализация на буксируемом независимо от времени суток, ближний свет на буксирующем, при неисправности аварийной сзади закрепляется знак аварийной остановки, скорость не более 50 км/ч; комментарий (`:4389-4390`): буксировка автопоезда не запрещена — он одно ТС. |

Recount after this batch: **123 of 198 clauses taught (62%)**, chapter 11 now 7/7 (was 3/7), chapter 20 now 5/5
(was 0/5). Assets compared with figs. 92, 94, 97, 98, 99/100, 159/160, 161 rendered into
`.scratch/refs/pdd-fingers-p95.png` … `p99.png` and `p134.png` … `p138.png`: alt of the left-turn scene now says
a two-way road, the obstacle in the meeting scene sits ahead of the blue car, the slope scene gained an obstacle
in the near lane, the prohibition cross moved onto the cable, tow scenes use two amber rear dots. Slope signs are
paraphrased in words («крутого подъёма и крутого спуска»), so the appendix tally is unchanged; mapping key
`"20.2(1)"` is quoted.

## Lesson 22 - `l22-carrying-people` (author-checked, gap batch 33i)

| item | verdict | source |
|---|---|---|
| `carry.truck-driver-years` | PASS after prompt fix | §22.1 (`pdd-fingers.txt:4464-4476`): перевозка людей в кузове грузового автомобиля — водителями с правом управления грузовыми ТС или подкатегориями 3 и более лет; более 8 но не более 16 человек, включая пассажиров в кабине, — также отметка на право управления автобусами или подкатегориями; более 16 — право на управление автобусами. Prompt без числа мест (рисунок показывает три места). |
| `carry.truck-bed-equipment` | PASS after fact fix | §22.2 (`:4480-4483`): кузов с бортовой платформой разрешается, если оборудован в соответствии с Основными положениями; перевозка детей не допускается. §22.5 (`:4505-4509`): в кузове, не оборудованном для перевозки людей, разрешается проезд только лицам, сопровождающим груз или следующим за его получением, с местом для сидения ниже уровня бортов. §22.8 (`:4537-4544`): запрещается перевозить людей вне кабины автомобиля (кроме кузова с бортовой платформой или кузова-фургона), трактора и других самоходных машин, на грузовом прицепе, в прицепе-даче, в кузове грузового мотоцикла и вне предусмотренных конструкцией мотоцикла мест для сидения; сверх количества по технической характеристике. Изначально exception-блок тире переворачивал запрет (прицепы и кузов мотоцикла выглядели разрешёнными) — переформулено. |
| `carry.two-wheeler-years` | PASS after asset fix | §22.2(1) (`:4484-4491`): перевозка людей на мотоцикле — водителем с правом управления мотоциклом или подкатегорией 2 и более лет; на мопеде — с правом управления ТС любой категории или подкатегории 2 и более лет. Riders были на встречной половине — перенесены в попутную полосу, alt и LICENSE обновлены. |
| `carry.seats-limit` | PASS | §22.3 (`:4492-4497`): число перевозимых людей в кузове грузового автомобиля, в салоне автобуса на междугородном, горном, туристическом или экскурсионном маршруте и при организованной перевозке группы детей не должно превышать количества оборудованных для сидения мест. |
| `carry.boarding-and-doors` | PASS after wording fix | §22.7 (`:4524-4527`): посадка и высадка только после полной остановки, начинать движение только с закрытыми дверями и не открывать их до полной остановки; комментарий (`:4528-4534`): пассажиры на местах и пристегнуты, перед высадкой ТС надёжно обездвижено. §5.1 (`:2091-2097`): посадка/высадка со стороны тротуара или обочины, при невозможности — со стороны проезжей части, если безопасно и без помех. Prompt без двойного «у». |
| `carry.instruct-before-moving` | PASS after wording fix | §22.4 (`:4500-4504`): перед поездкой проинструктировать пассажиров о порядке посадки, высадки и размещения в кузове; начинать движение только убедившись, что условия безопасной перевозки обеспечены. Distractor «не больше 40 км/ч» заменён на «если поездка короткая». |
| `carry.belts-and-passenger-bans` | PASS after fact fix | §5.1 (`:2088-2090`): при поездке на ТС, оборудованном ремнями безопасности, быть пристегнутыми; на мотоцикле — в застегнутом мотошлеме. §5.2 (`:2098-2106`): не отвлекать водителя во время движения; в грузовике с бортовой платформой не стоять, не сидеть на бортах или на грузе выше бортов; не открывать двери во время движения. Alt reused-сцены исправлен: мотоциклист на той же полосе правее машины, колёсные точки внутри проезжей части. |
| `carry.children-group` | PASS | §22.6 (`:4510-4514`): организованная перевозка группы детей — в автобусе, обозначенном опознавательными знаками «Перевозка детей» (рис. 163); комментарий (`:4518-4523`): с 2014 года только автобусами, и водитель, приближающийся к такому ТС, должен снизить скорость и принять меры предосторожности. Distractor про легковые автомобили дополнен словом «группой». |

Recount after this batch: **134 of 198 clauses taught (68%)**, chapter 5 now 2/2 (was 0/2), chapter 22 now
10/10 (was 1/10). Assets compared with рис. 163 and рис. 164 rendered into
`.scratch/refs/pdd-fingers-p140.png` … `p143.png`: the bus with the «Перевозка детей» square diverges from the
original bus colour (recorded above); the cargo strip and the standing figure moved off the divider line, the
riders moved into the traffic lane, the motorcycle wheel dots moved inside the carriageway, and the truck
title no longer claims seats below the boards. Licence categories paraphrased in words, so the appendix tally
is unchanged; mapping key `"22.2(1)"` is quoted.

## Lesson 23 - `l23-cargo-and-training` (author-checked, gap batch 33j)

| item | verdict | source |
|---|---|---|
| `cargo.mass-and-axes` | PASS | §23.1 (`pdd-fingers.txt:4589-4597`): масса перевозимого груза и распределение нагрузки по осям не должны превышать величин, установленных предприятием-изготовителем для данного ТС; комментарий — знать грузоподъёмность, разрешённую и максимальную массы, распределение по осям, нагрузку на ось. |
| `cargo.control-and-conditions` | PASS after punctuation fix | §23.2 (`:4598-4603`): перед началом и во время движения контролировать размещение, крепление и состояние груза; с начала поездки и до её окончания. §23.3 (`:4604-4616`): груз не ограничивает обзор; не затрудняет управление и не нарушает устойчивость; не закрывает внешние световые приборы и световозвращатели, регистрационные и опознавательные знаки и не препятствует восприятию сигналов рукой; не создаёт шум, не пылит, не загрязняет дорогу — иначе устранить нарушения либо прекратить дальнейшее движение. |
| `cargo.oversize-marks` | PASS after fact fix | §23.4 (`:4632-4643`): выступ более чем на 1 м спереди/сзади или более чем на 0,4 м сбоку от внешнего края габаритного огня — опознавательные знаки крупногабаритного груза; в тёмное время суток и в условиях недостаточной видимости, кроме того, спереди фонарь/световозвращатель белого цвета, сзади — красного. Ответ изначально утверждал задний фонарь без условия — добавлено «кроме того … в тёмное время суток и в условиях недостаточной видимости». |
| `cargo.heavy-and-dangerous` | PASS | §23.5 (`:4644-4656`): движение тяжеловесного и (или) крупногабаритного ТС и ТС с опасными грузами — с учётом требований законодательства об автомобильных дорогах и о дорожной деятельности; международные перевозки — по требованиям и правилам, установленным международными договорами. Закон парафразирован, не цитируется. |
| `edu.off-road-first` | PASS after distractor fixes | §21.1 (`:4401-4408`): обучение первоначальным навыкам — на закрытых площадках или автодромах; закрытая площадка — обособленное место, где отсутствует движение других ТС; автодром — сооружение, имитирующее езда в реальных условиях. Distractor про жилую зону заменён (§17 учебную езду там не запрещает); distractor про автодром теперь противоречит рисунку. |
| `edu.instructor-and-documents` | PASS | §21.2 (`:4409-4410`) + §21.3 (`:4411-4422`): учебная езда на дорогах только с обучающим вождению; обучающий на сиденье с доступом к дублирующим органам управления, при себе документ на право обучения данной категории или подкатегории и своё удостоверение соответствующей категории или подкатегории, свидетельство о специальной подготовке. |
| `edu.training-vehicle` | PASS after sign fix | §21.5 (`:4435-4448`) + Основных положений (`:7364-7372`): знак «Учебное транспортное средство» — равносторонний треугольник белого цвета вершиной вверх с каймой красного цвета, буква «У» чёрного цвета; доп. педали тормоза и сцепления на ТС с механической КПП и обязательное зеркало заднего вида для обучающего. Square redrawn as a triangle. |
| `edu.age-and-forbidden-roads` | PASS after wording fixes | §21.4 (`:4423-4434`): 16 лет — легковой/грузовой и подкатегория грузового; 20 лет — автобус, троллейбус, трамвай и подкатегория автобуса; 18 лет для лиц, которых закон допускает к обучению автобусом раньше. §21.6 (`:4449-4462`): запрещена на дорогах из объявленного перечня; комментарий запрещает выезд на автомагистрали и на дороги для автомобилей. |

Recount after this batch: **145 of 198 clauses taught (73%)**, chapter 23 now 5/5 (was 0/5), chapter 21 now
6/6 (was 0/6). Assets compared with рис. 162 and рис. 165 rendered into
`.scratch/refs/pdd-fingers-p138.png` … `p145.png`: the roof sign shape corrected to the triangle with a red
border, the rear reflector made visible with a white ring, the covering cargo shortened to the bed's rear
edge, strap lines named in the alt, rounded corners in the yard alt. Category letters paraphrased in words,
so the appendix tally is unchanged; mapping keys `21.1`–`21.6` and `23.1`–`23.5` are plain numeric keys.

## Lesson 24 - `l24-bicycles` (author-checked, gap batch 33k)

| item | verdict | source |
|---|---|---|
| `bike.over-14-places` | PASS after wording fix | §24.1 (`pdd-fingers.txt:4664-4669`): движение велосипедистов старше 14 лет и лиц на СИМ старше 14 лет должно осуществляться по велосипедной, велопешеходной дорожкам, проезжей части велосипедной зоны или полосе для велосипедистов. «механическая машина» в промпте заменена на «механическое транспортное средство». |
| `bike.road-edge-when` | PASS after paraphrase fix | §24.2 (`:4670-4694`): по правому краю — если отсутствуют дорожки и полоса либо отсутствует возможность по ним ехать; габаритная ширина велосипеда, прицепа или груза более 1 м; в колоннах. По обочине — если отсутствуют дорожки, полоса либо нет возможности по ним или по правому краю. По тротуару или пешеходной дорожке — отсутствие дорожек/полосы И невозможность по правому краю или обочине, либо сопровождение велосипедиста до 14 лет либо перевозка ребёнка до 7 лет на дополнительном сиденье, в велоколяске или в прицепе. Изначально две группы условий были слиты в одно перечисление — исправлено. |
| `bike.age-7-to-14` | PASS | §24.3 (`:4727-4732`): от 7 до 14 лет — только тротуары, пешеходные, велосипедные и велопешеходные дорожки и пределы пешеходных зон. |
| `bike.age-under-7` | PASS after parenthetical fix | §24.4 (`:4735-4743`): младше 7 лет — тротуары, пешеходные дорожки и велопешеходные дорожки на стороне для движения пешеходов и пределы пешеходных зон; дети на СИМ — только в сопровождении взрослых. «на стороне для движения пешеходов» относится только к велопешеходным дорожкам, велосипедная дорожка для этого возраста не перечислена. |
| `bike.single-row` | PASS | §24.5 (`:4744-4758`): по правому краю только в один ряд; лицам на СИМ запрещается обгон или объезд с левой стороны ТС; два ряда — только колонна при габаритной ширине велосипедов не более 0,75 м. |
| `bike.columns` | PASS | §24.5 (`:4749-4758`): группы по 10 велосипедистов при однорядном и по 10 пар при двухрядном движении, расстояние между группами 80–100 м. |
| `bike.cross-outside-yield` | PASS | §24.6(1) (`:4779-4783`): при пересечении проезжей части вне перекрестка велосипедист или лицо на СИМ обязан уступить дорогу участникам, движущимся по ней. |
| `bike.dark-time` | PASS | §24.10 (`:4829-4836`): в тёмное время суток и в условиях недостаточной видимости велосипедистам, лицам на СИМ и водителям мопедов рекомендуется, а вне населённых пунктов обязаны иметь предметы со световозвращающими элементами и обеспечивать их видимость водителям других ТС. |

## Lesson 25 - `l25-mopeds-sim` (author-checked, gap batch 33k)

| item | verdict | source |
|---|---|---|
| `sim.pedestrian-surfaces` | PASS after two fixes | §24.2(1) (`:4695-4714`): в пешеходной зоне — при массе СИМ не более 35 кг; по тротуару или пешеходной дорожке — при той же массе и если отсутствуют дорожки и полоса либо нет возможности по ним ехать, либо лицо сопровождает ребёнка до 14 лет на СИМ или велосипедиста до 14 лет; по обочине — если отсутствуют дорожки, полоса, тротуар и пешеходная дорожка либо нет возможности по ним ехать. Case added, participle «испольующее» → «испольующего». |
| `sim.road-edge-conditions` | PASS after asset fix | §24.2(1) (`:4715-4726`): по правому краю проезжей части — одновременно: отсутствуют дорожки, полоса, тротуар, пешеходная дорожка и обочина либо нет возможности по ним; на дороге разрешено движение ТС со скоростью не более 60 км/ч и движение велосипедов; СИМ оборудовано тормозной системой, звуковым сигналом, световозвращателями белого цвета спереди, оранжевого или красного с боковых сторон, красного сзади и фарой (фонарём) белого цвета спереди. Вопрос про СИМ иллюстрировался рисунком велосипеда — добавлен `scenes/sim-edge.svg`. |
| `sim.speed-and-pedestrians` | PASS after scope fix | §24.6 (`:4759-4776`): скорость не более 25 км/ч; если движение по тротуару, пешеходной дорожке, обочине или в пешеходных зонах, включая велосипедные дорожки в них, подвергает опасность или создаёт помехи пешеходам — велосипедист спешивается, лицо на СИМ спешивается или снижает скорость до скорости пешеходов; во всех случаях совмещённого движения пешеходы имеют приоритет. |
| `moped.lane-and-shoulder` | PASS | §24.7 (`:4784-4788`): водители мопедов двигаются по правому краю проезжей части в один ряд либо по полосе для велосипедистов; по обочине — если это не создаёт помех пешеходам. Тротуар мопеду не разрешён. |
| `moped.helmet-and-hands` | PASS after distractor fix | §24.8 (`:4789-4794`, `:4807-4810`): запрещается управлять, не держась за руль хотя бы одной рукой (одна рука разрешена); без застегнутого мотошлема — запрещается водителям мопедов. Distractor «включённый ближний свет» заменён на «включённые дальние фары»: §19.5 (`:4222-4225`) требует ближнего света или дневных ходовых огней на всех движущихся ТС кроме велосипедов. |
| `bike.turn-and-crossing-bans` | PASS | §24.8 (`:4795-4818`): запрещается поворачивать налево или разворачиваться на дорогах с трамвайным движением и на дорогах с более чем одной полосой в данном направлении (кроме случаев, когда из правой полосы разрешён поворот налево, и дорог в велосипедных зонах), перевозить груз более 0,5 м за габариты или мешающий управлению, пассажиров без оборудования и детей до 7 лет без оборудованных мест, пересекать дорогу по пешеходным переходам; комментарий — спешивание. |
| `bike.towing` | PASS after distractor fix | §24.9 (`:4819-4828`): запрещается буксировка велосипедов, СИМ и мопедов и буксировка ими, кроме буксировки прицепа, предназначенного для эксплуатации с велосипедом, мопедом или СИМ. Груз на прицепе значения не имеет, поэтому distractor «если прицеп пустой» заменён на «любой прицеп». |
| `bike.zone-priority` | PASS | §24.11 (`:4837-4847`): в велосипедной зоне велосипедисты и лица на СИМ имеют преимущество перед механическими ТС и могут двигаться по всей ширине проезжей части в данном направлении; пешеходам разрешено переходить проезжую часть в любом месте. Номера пунктов, на которые ссылается clause, парафразированы словами. |

Recount after this batch: **158 of 198 clauses taught (80%)**, chapter 24 now 13/13 (was 0/13). Chapter 24
prints no figures, so the assets were compared against the clause text rather than a photograph
(`.scratch/refs/pdd-fingers-p146.png` … `p151.png`): the велосипедная zone glyph lost the pedestrian figure that
made it ambiguous, the columns alt now describes groups along the lane, the night alt states the one horizontal and
one vertical reflective stripe, the device question got its own scene `scenes/sim-edge.svg`, the sidewalk scene
gained a pedestrian. СИМ is written out in words, so the appendix tally is unchanged; mapping keys `"24.2(1)"`,
`"24.6(1)"` and `"24.10"` are quoted. New theme «Другие участники движения» (`others`, order 11) added to
`src/content/themes.ts` and to `docs/SPEC.md`.

## Lesson 26 - `l26-horse-vehicles` (author-checked, gap batch 33l)

| item | verdict | source |
|---|---|---|
| `horse.age-14` | PASS | §25.1 (`pdd-fingers.txt:4850-4852`): управлять гужевой повозкой (санями), быть погонщиком вьючных, верховых животных или стада при движении по дорогам разрешается лицам не моложе 14 лет. |
| `horse.one-row` | PASS | §25.2 (`:4853-4856`): гужевые повозки (сани), верховые и вьючные животные должны двигаться только в один ряд возможно правее; по обочине — если это не создаёт помех пешеходам. |
| `horse.columns` | PASS | §25.2 (`:4857-4861`): колонны делятся на группы по 10 верховых и вьючных животных и по 5 повозок (саней), расстояние между группами 80–100 м для облегчения обгона. |
| `horse.limited-visibility` | PASS | §25.3 (`:4864-4867`): водитель гужевой повозки (саней) при выезде на дорогу с прилегающей территории или со второстепенной дороги в местах с ограниченной обзорностью должен вести животное под уздцы. |
| `horse.daylight-right-edge` | PASS | §25.4 (`:4868-4874`): животных перегоняют, как правило, в светлое время суток; погонщики направляют их как можно ближе к правому краю дороги; каждое животное не оборудуешь внешними световыми приборами и световозвращающими элементами. |
| `horse.railway-crossing` | PASS | §25.5 (`:4875-4881`): при прогоне через железнодорожные пути стадо делится на группы такой численности, чтобы с учётом количества погонщиков был обеспечен безопасный прогон каждой группы; это позволяет временно прекратить прогон при появлении поезда и возобновить его после прохода. |
| `horse.bans` | PASS after wording check | §25.6 (`:4882-4890`): запрещено оставлять животных на дороге без надзора; прогонять животных через железнодорожные пути и дороги вне специально отведённых мест, а также в тёмное время суток и в условиях недостаточной видимости (кроме прогонов скота на разных уровнях); вести животных по дороге с асфальто- и цементобетонным покрытием при наличии иных путей. |

Recount after this batch: **164 of 198 clauses taught (83%)**, chapter 25 now 6/6 (was 0/6). Chapter 25
prints no figures, so the six scenes were compared against the clause text rather than a photograph
(`.scratch/refs/pdd-fingers-p148.png` … `p149.png`): the herdsman group was shifted to centre the ink, the night
animals were made white so they stay visible on the dark road under the red cross. Clause numbers are named in
words, so the appendix tally is unchanged (signs 12, markings 5); mapping keys `25.1`–`25.6` are plain numeric
keys.

## Lesson 27 - `l27-highways` (author-checked, gap batch 33m)

| item | verdict | source |
|---|---|---|
| `hw.who-forbidden` | PASS | §16.1 (`pdd-fingers.txt:3941-3947`): на автомагистралях запрещается движение пешеходов, лиц на СИМ, домашних животных, велосипедов, мопедов, тракторов и самоходных машин, иных ТС, скорость которых по технической характеристике или состоянию менее 40 км/ч. |
| `hw.trucks-second-lane` | PASS | §16.1 (`:3948-3952`): движение грузовых автомобилей с разрешённой максимальной массой более 3,5 т далее второй полосы (рис. 146). |
| `hw.stopping-and-gaps` | PASS | §16.1 (`:3953-3957`, `:3972-3978`): остановка вне специальных площадок для стоянки; разворот и въезд в технологические разрывы разделительной полосы; разрывы — для транспорта, обслуживающего и ремонтирующего дорогу, и для оперативных служб. |
| `hw.reversing-and-training` | PASS | §16.1 (`:3964`, `:3979`): движение задним ходом (рис. 148); обучение вождению на автомагистралях запрещено. |
| `hw.forced-stop` | PASS | §16.2 (`:3980-3987`, `:3989-3996`): при вынужденной остановке на проезжей части водитель обозначает ТС по требованиям раздела 7 и принимает меры, чтобы вывести его на полосу правее линии, обозначающей край проезжей части (рис. 149). |
| `hw.road-for-cars` | PASS | §16.3 (`:3997-4011`): требования раздела распространяются также на дороги, обозначенные знаком «Дорога для автомобилей» (рис. 150); меньший скоростной режим, возможное отсутствие разделительной полосы и развязок в разных уровнях, отсутствие обязательного статуса главной дороги. Числовые скорости в экстракте утрачены, поэтому в уроке оставлено сравнение «меньший скоростной режим». |

Recount after this batch: **167 of 198 clauses taught (84%)**, chapter 16 now 3/3 (was 0/3). Assets compared
with рис. 146–150 rendered into `.scratch/refs/pdd-fingers-p124.png` … `p127.png`: the truck beyond the second
lane is drawn as a dark body with a white outline under a widened cross, the technological gap breaks the
divider band, the forced stop shows hazard dots and a warning triangle, and the sign plate is a blue rectangle
with a white car seen from the front (ink centred). The sign plate adds one honestly drawn sign
(asset-drawn signs 12 → 13); clause numbers are named in words, so the markings tally is unchanged (5).

## Lesson 28 - `l28-driving-hours` (author-checked, gap batch 33n)

| item | verdict | source |
|---|---|---|
| `hours.break-45` | PASS | §26.1 (`pdd-fingers.txt:4893-4904`): не позднее 4 часов 30 минут времени управления — перерыв не менее 45 минут; перерыв делится на части, первая не менее 15 минут, последняя не менее 30 минут. |
| `hours.daily-limit` | PASS | §26.2 (`:4905-4912`): 9 часов в течение периода, не превышающего 24 часов, с момента завершения ежедневного или еженедельного отдыха; увеличение до 10 часов не более 2 раз в календарную неделю. |
| `hours.week-and-fortnight` | PASS | §26.2 (`:4911-4912`): 56 часов в календарную неделю, 90 часов в течение 2 календарных недель. |
| `hours.daily-rest` | PASS | §26.3 (`:4913-4930`): непрерывный отдых не менее 11 часов в течение периода, не превышающего 24 часов; сокращение до 9 часов не более 3 раз в течение периода между двумя последовательными периодами еженедельного отдыха. |
| `hours.weekly-rest` | PASS | §26.3 (`:4931-4945`): непрерывный отдых не менее 45 часов, начинающийся не позднее окончания шести 24-часовых периодов с момента завершения еженедельного отдыха; сокращение до 24 часов не более одного раза в течение 2 подряд календарных недель. |
| `hours.extension-and-scope` | PASS | §26.4 (`:4946-4959`) и Примечание (`:4960-4975`): увеличение периода управления не более чем на 1 час (случай 26.1) и на 2 часа (абзац второй пункта 26.2 — суточный лимит); раздел применяется к грузовым автомобилям массой более 3500 кг, автобусам и самозанятым перевозчикам такси; по требованию должностных лиц федерального контроля — доступ к тахографу и карте водителя. |

Recount after this batch: **171 of 198 clauses taught (86%)**, chapter 26 now 4/4 (was 0/4). Chapter 26 prints
no figures; the two scenes follow the batch-27 motorway template and were compared with the clause text.

## Lesson 29 - `l29-terms` (author-checked, gap batch 33o)

| item | verdict | source |
|---|---|---|
| `terms.what-rules-establish` | PASS | §1.1 (`pdd-fingers.txt:76-80`): Правила устанавливают единый порядок дорожного движения; другие нормативные акты основываются на ПДД и не противоречат им. |
| `terms.participants-know` | PASS | §1.3 (`:990-995`): знать и соблюдать требования Правил, сигналов светофора, знаков и разметки; выполнять распоряжения регулировщика в пределах предоставленных ему прав. |
| `terms.right-hand` | PASS | §1.4 (`:996-997`): на дорогах установлено правостороннее движение. |
| `terms.no-danger` | PASS | §1.5 (`:1014-1027`): не создавать опасности и не причинять вреда; запреты повреждать покрытие, самовольно ставить средства организации движения, оставлять помехи; лицо, создавшее помеху, устраняет её или информирует участников и сообщает в полицию. |
| `terms.liability` | PASS | §1.6 (`:1030-1031`): нарушившие Правила лица несут ответственность в соответствии с действующим законодательством. |
| `terms.stop-vs-park` | PASS | §1.2 (`:586-590`, `:654-660`, `:915-918`): остановка — до 5 минут, либо больше для посадки/высадки/загрузки/разгрузки; стоянка — более 5 минут по другим причинам; перекрёсток — пересечение, примыкание или разветвление на одном уровне, выезды с прилегающих территорий не перекрёстки. |

Recount after this batch: **176 of 198 clauses taught (89%)**, chapter 1 now 6/6 (was 1/6). No new assets:
six scenario forms reuse licensed scenes (`sign-side`, `regulator`, `night-meeting`, `accident-objects`,
`officer-car`, `yard-exit`) with the alts of the lessons that already ship them, re-verified against the SVG
geometry by the reviewer.

## Lesson 30 - `l30-driver-duties` (author-checked, gap batch 33p)

| item | verdict | source |
|---|---|---|
| `doc.osago-policy` | PASS | §2.1.1(1) (`pdd-fingers.txt:1180-1190`): при обязанности страховки по федеральному закону — представить по требованию сотрудников полиции страховой полис ОСАГО для проверки. |
| `doc.transport-patrol` | PASS | §2.1.1(2) (`:1191-1203`): грузовые автомобили и автобусы под постоянным рейдом останавливаются в специально обозначенных пунктах транспортного контроля по требованию должностных лиц Ространснадзора и предъявляют ТС и документы, в том числе регистрационные, а при наличии прицепа — и на прицеп. |
| `doc.customs-control` | PASS | §2.2.1 (`:1265-1281`): остановка и предъявление ТС, товаров и документов должностным лицам таможенных органов в зонах таможенного контроля вдоль госграницы; при массе 3,5 т и более — в специально обозначенных местах. |
| `doc.international-patrol` | PASS | §2.2.2 (`:1282-1305`): при международной перевозке — остановка в пункте транспортного контроля, предъявление ТС, разрешений и документов по международным договорам, по требованию — постановка на оборудование измерения весовых и габаритных параметров. |
| `doc.duty-list` | PASS | §2.3 (`:1306-1425`): проверить и обеспечить исправное техническое состояние; проходить освидетельствование и проверку знаний по требованию уполномоченных должностных лиц; предоставлять ТС в предусмотренных случаях; световозвращающая одежда при вынужденной остановке или ДТП вне населённых пунктов в тёмное время суток / при ограниченной видимости. |
| `doc.med-exam` | PASS | §2.3.2 (`:1333-1353`): освидетельствование на состояние опьянения по требованию должностных лиц федерального контроля в области БДД; в установленных случаях проверка знаний Правил и навыков вождения. |
| `doc.provide-vehicle` | PASS | §2.3.3 (`:1402-1417`): предоставление ТС сотрудникам полиции, органов охраны и ФСБ в случаях по законодательству и медработникам при угрозе жизни; справка или запись в путевом листе. |
| `doc.driving-bans` | PASS | §2.7 (`:1555-1587`): запреты управления в состоянии опьянения/болезни/утомления; передачи управления таким лицам и без удостоверения (кроме обучения); пересечения организованных колонн и занятия места в них; употребления алкоголя после ДТП или остановки полицией до освидетельствования. |

Recount after this batch: **182 of 198 clauses taught (92%)**, chapter 2 now 18/18 (was 12/18). The coverage
map entries for 2.3.2 and 2.3.3 were corrected in this batch (they had pointed at `insp.documents-handover`
and `insp.exit-car`, which do not teach examinations or vehicle provision). No new assets: six scenario
forms reuse licensed scenes (`officer-car`, `hrs-truck-motorway`, `document-check`, `accident-scene`) with
the alts of the lessons that already ship them, re-verified against the SVG geometry by the reviewer.

## Lesson 31 - `l31-light-signals` (author-checked, gap batch 33q)

| item | verdict | source |
|---|---|---|
| `light.signal-colors` | PASS | §6.1 (`pdd-fingers.txt:2112-2134`): зелёный, жёлтый, красный и бело-лунный сигналы; круглые, стрелки, силуэт пешехода/велосипеда, X-образные; транспортные и пешеходные светофоры; X-образные — для регулирования по полосам. |
| `light.sound-for-blind` | PASS | §6.6 (`:2240-2245`): звуковой сигнал для незрячих пешеходов включается на время зелёного сигнала. |
| `light.tram-t-shape` | PASS | §6.8 (`:2290-2325`): бело-лунные сигналы в виде буквы «Т» для трамваев и маршрутных ТС; нижний + один/несколько верхних; три верхних — запрещено; остальные ТС — обычные светофоры; маршрутное уступает трамваю. |
| `light.railway-blink-white` | PASS | §6.9 (`:2326-2342`): мигающий бело-лунный на переезде разрешает движение (значение зелёного); при выключенных сигналах — движение при отсутствии поезда в видимости. |
| `light.whistle` | PASS | §6.12 (`:2393-2394`): дополнительный сигнал свистком — привлечь внимание участников движения. |
| `light.railway-sound-red` | PASS | §6.16 (`:2451-2456`): на переезде с красным мигающим может подаваться звуковой сигнал дополнительно о запрещении движения. |
| `tow.sign-on-towed` | PASS | §7.3 (`:2530-2537`): при отсутствии/неисправности аварийной сигнализации на буксируемом механическом ТС на его задней части закрепляется знак аварийной остановки. |

Recount after this batch: **189 of 198 clauses taught (95%)**, chapters 6 and 7 now 16/16 and 3/3. No new
assets: seven scenario forms reuse licensed scenes with the alts of the lessons that already ship them,
re-verified against the SVG geometry by the reviewer.

## Lesson 32 - `l32-parking-gaps` (author-checked, gap batch 33r)

| item | verdict | source |
|---|---|---|
| `park.door-obstacle` | PASS | §12.7 (`pdd-fingers.txt:3557-3559`): открывать двери запрещено, если это создаст помехи другим участникам дорожного движения. |
| `park.leave-vehicle` | PASS | §12.8 (`:3560-3563`): водитель покидает место и оставляет ТС, лишь приняв меры, исключающие самопроизвольное движение или использование в его отсутствие. |
| `park.child-under-7` | PASS | §12.8 (`:3564-3566`): оставлять на время стоянки ребёнка младше 7 лет в ТС без совершеннолетнего лица запрещено. |
| `park.secure-parking` | PASS | §12.8 и комментарий (`:3567-3578`): заглушить двигатель и включить стояночный тормоз; дополнительно первая/задняя передача или положение паркинга; другие способы обездвиживания, например упоры. |

Recount after this batch: **191 of 198 clauses taught (96%)**, chapter 12 now 8/8 (was 6/8). No new assets:
four scenario forms reuse licensed scenes (`parking-two-rows`, `night-parked`, `child-front-seat`) with the
alts of the lessons that already ship them, re-verified against the SVG geometry by the reviewer; the three
verbatim-copied explanations found by the reviewer were restructured in place.

## Lesson 33 - `l33-intersections-gaps` (author-checked, gap batch 33s)

| item | verdict | source |
|---|---|---|
| `inter.left-turn-green` | PASS | §13.4 (`pdd-fingers.txt:3631-3638`): поворот налево/разворот на зелёный — уступить встречным, едущим прямо или направо; то же между трамваями. |
| `inter.arrow-direction` | PASS | §13.5 (`:3647-3651`): движение по стрелке доп. секции, включённой с жёлтым/красным — уступить движущимся с других направлений. |
| `inter.tram-signal` | PASS | §13.6 (`:3659-3671`): общий сигнал трамваю и безрельсовым — преимущество трамвая независимо от направления; исключение — стрелка доп. секции с красным/жёлтым. |
| `inter.exit-on-green` | PASS | §13.7 (`:3676-3682`): въехав на разрешающий, выехать независимо от сигнала на выезде; но при стоп-линиях перед светофорами — руководствоваться сигналами каждого. |
| `inter.start-on-green` | PASS | §13.8 (`:3700-3704`): на разрешающий сигнал уступить завершающим проезд и пешеходам, не закончившим переход данного направления. |

Recount after this batch: **196 of 198 clauses taught (99%)**, chapter 13 now 14/14 (was 9/14). No new
assets: five scenario forms reuse licensed scenes (`turn-left`, `tl-arrow-left`, `cross-tram`, `stop-line`,
`tl-green`) with the alts of the lessons that already ship them, re-verified against the SVG geometry by the
reviewer; the reviewer's near-verbatim explanations were rewritten from understanding and the green-arrow
scenario was rebuilt as a contrast question (the drawing shows a green arrow under a green main, which is
exactly the state where §13.5 imposes no duty).

## Lesson 34 - `l34-speed-gaps` (author-checked, gap batch 33t)

| item | verdict | source |
|---|---|---|
| `speed.no-through-traffic` | PASS | §17.2 (`pdd-fingers.txt:4027-4028`): в жилой зоне запрещены сквозное движение механических транспортных средств и учебная езда. |
| `speed.no-engine-parking` | PASS | §17.2 (`:4029`): запрещена стоянка с работающим двигателем. |
| `speed.heavy-vehicle-parking` | PASS | §17.2 (`:4029-4032`): стоянка грузовых автомобилей с разрешённой максимальной массой более 3,5 т и автобусов — только вне специально выделенных и обозначенных знаками/разметкой мест (то есть только в таких местах). |
| `speed.exit-yield` | PASS | §17.3 (`:4036-4039`): при выезде из жилой зоны водители и лица на СИМ уступают другим участникам дорожного движения; §17.4 (`:4040-4041`) распространяет раздел на дворовые территории. |

Recount after this batch: **198 of 198 clauses taught (100%)** — Checkpoint C13 met; chapter 17 «Жилая
зона» now 4/4 (was 2/4). No new assets: four scenario forms reuse licensed scenes (`living-zone`,
`night-parked`, `parking-two-rows`, `yard-exit`) with the alts of the lessons that already ship them,
re-verified against the SVG geometry by the reviewer; the reviewer's two minor findings (near-verbatim
options, under-determined mass condition) were fixed in place.
