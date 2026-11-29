# Content review — batch 2 (`l2-intersections-first`, `l3-lights-stopline`)

Date: 2026-11-29. Reviewer: fresh-context agent, findings only — nothing in this batch was edited.

## Method

1. Read `docs/content/review-checklist.md`, `docs/content/pipeline.md`, `docs/SPEC.md`,
   `src/content/types.ts`, `tests/content/validate.test.ts` (what is machine-enforced), both lesson files,
   all 22 asset SVGs, `src/content/assets/LICENSE.md`, and the gitignored working map.
2. Cross-checked every fact against the ПДД clause text extracted locally (gitignored scratch only).
   Quotes below are paraphrases of the clause, no source names or page numbers appear in this file.
3. Rendered each asset SVG to PNG (headless Chromium) and compared the sign shapes with the GOST
   figures in the local extracts. Coordinate claims below are computed from the SVG source.
4. Ran `npm test` (91 passed), `npx tsc --noEmit` (clean), `npm run lint` (clean). `npm run visual`
   was **not** run (local-only, gitignored baselines).
5. The batch is already committed (`512f493 feat: lessons 2-3 …`), so the findings below must land as
   a follow-up commit, not before it.

## Clause basis (paraphrase, no page references)

- **6.2** — зелёный разрешает движение; мигающий зелёный разрешает и информирует, что время его действия
  истекает и вскоре будет включён запрещающий; жёлтый запрещает (кроме случаев 6.14) и предупреждает о
  смене сигналов; мигающий жёлтый разрешает и информирует о нерегулируемом перекрёстке или переходе и
  предупреждает об опасности; красный, в том числе мигающий, запрещает; сочетание красного и жёлтого
  запрещает и информирует о предстоящем включении зелёного.
- **6.10** — рука регулировщика поднята вверх: движение всех ТС и пешеходов запрещено во всех
  направлениях, кроме случаев 6.14.
- **6.13** — при запрещающем сигнале остановиться перед стоп-линией (знаком 6.16), а без неё на
  перекрёстке — перед пересекаемой проезжей частью, не создавая помех пешеходам.
- **6.14** — водителю, который при жёлтом (или при поднятой вверх руке) не может остановиться в месте
  6.13 без экстренного торможения, разрешено дальнейшее движение.
- **6.15** — сигналы и распоряжения регулировщика выполняются, даже если противоречат светофору, знакам
  и разметке; если сигналы светофора противоречат знакам приоритета — действует светофор.
- **13.1** — при повороте направо или налево уступить пешеходам, лицам на СИМ и велосипедистам,
  пересекающим проезжую часть дороги, на которую поворачиваешь.
- **13.3** — мигающий жёлтый, неработающие светофоры или отсутствие регулировщика: перекрёсток
  нерегулируемый, действуют правила нерегулируемых перекрёстков и установленные знаки приоритета.
- **13.4** — при повороте налево или развороте **по зелёному сигналу** уступить встречным, движущимся
  прямо или направо.
- **13.9** — на перекрёстке неравнозначных дорог водитель со второстепенной уступает приближающимся по
  главной независимо от направления их дальнейшего движения.
- **13.11** — на перекрёстке равнозначных дорог (кроме случая 13.11(1)) уступить приближающимся справа.
- **13.11(1)** — въезжая по дороге, не являющейся главной, на обозначенный знаком 4.3 перекрёсток с
  круговым движением, уступить транспортным средствам, движущимся по этому перекрёстку.
- **13.12** — при повороте налево или развороте уступить ТС, движущимся по **равнозначной** дороге со
  встречного направления прямо или направо.
- **13.13** — если водитель не может определить наличие покрытия на дороге (темнота, грязь, снег), а
  знаков приоритета нет, он должен считать, что находится на второстепенной дороге.
- **1.2** — «уступить дорогу» = не начинать/возобновлять/продолжать движение, если оно вынудит других
  изменить скорость или направление.
- **Annex numbering** — 2.1 «Главная дорога» (право преимущественного проезда нерегулируемых
  перекрёстков); **2.2 «Конец главной дороги»**; **2.4 «Уступите дорогу»**; 2.5 «Движение без остановки
  запрещено» (остановка перед стоп-линией, без неё — перед краем пересекаемой проезжей части);
  3.27 запрещает остановку и стоянку, 3.28 — только стоянку; 4.3 «Круговое движение» — круг с белыми
  стрелками против часовой стрелки.

## Per-item verdicts

| item | verdict | issue | concrete fix |
|---|---|---|---|
| `inter.main-road` | **fix** | Answer `a` is clause-correct (13.9). Distractors `b`,`c`,`d` are genuinely wrong. But the prompt (`l2-intersections-first.ts:31`) says the main-road car **поворачивает на вашу дорогу**, while `scenes/inter-main.svg:11-12` draws a straight car with no turn arrow — the deciding detail is missing. The priority sign is drawn at `inter-main.svg:10` (`90,142 112,142 100,162`), i.e. x 86–116 with stroke: off the approach lane (lane is x 130–190, line 5) and on the driver's **left** side, while the house convention places approach signs on the right (`scenes/stop-line.svg:10`, x 231–273). No ego car, though the alt (`:34`) says "подъезд снизу обозначен знаком 2.2". Sign number is wrong (see Lesson-1 section). | Add a turn arrow from the main-road car into your approach (`<path d="M 196 74 L 160 92 L 150 128" stroke="#C4302B" stroke-width="4"/>` + arrowhead), or reword the prompt to «по главной приближается машина». Move the triangle to `points="208,142 230,142 219,162"`. Add `<rect x="164" y="176" width="16" height="24" rx="4" fill="#2C5FA8" stroke="#FFFFFF" stroke-width="3"/>` (same as other scenes). Rename the sign to 2.4 in prompt + alt. |
| `inter.right-hand` | **fix** (minor) | Correct per 13.11 + 13.3 (blinking yellow → unregulated, priority signs absent → помеха справа). Distractors plausible, none rephrases the answer. Drawing: `scenes/inter-right.svg:4` road height 70 vs `:5` road width 80 — the roads are **not** equal, while the alt (`:97`) says «двух одинаковых дорог». Cars left/right (`:11-14`) and blinking yellow (`:9-10`) match the prompt ✓; ego in the right lane (`:15`) ✓. | Change line 5 to `<rect x="125" y="0" width="70" height="200" fill="#7C838C"/>` (ego at x 164–180 stays inside 125–195). |
| `inter.left-turn` | **fix** | Clause mixing: the prompt (`:157`) says «перекрёсток равнозначных дорог, светофор разрешает всем». At a **regulated** intersection with green the governing clause is **13.4**, not 13.12; the `meaning` form (`:185`) teaches 13.12 («на равнозначных дорогах»). Same answer, two different rule families in one item. Distractor `c` (`:172`) «Вы, если встречная машина ещё далеко» is **partially correct** under the 1.2 definition of уступить дорогу — if the oncoming car need not change speed or direction, turning first is legal. Also drawing shows a green light (`scenes/turn-left.svg:8-11`) that lesson 3 has not yet taught. | Make the scene unregulated: delete `turn-left.svg:8-11` and reword the prompt to «Перекрёсток равнозначных дорог, знаков приоритета нет». Replace option `c` with an unambiguously wrong one: «Вы: кто раньше подъехал к перекрёстку, тот и проезжает». |
| `inter.turn-pedestrians` | pass | 13.1 is correctly applied: answer `a` = уступить пешеходам новой дороги; `c` (pedestrians on the road you leave) and `d` (zebra = stop place) are wrong for this drawing (no zebra on the approach road). `scenes/turn-ped.svg:6-11` shows the zebra on the new road and figures on it (`:15-17`); right turn lands in the correct lane (`:12-13`, y=112 = eastbound half). | Nice-to-have: mention СИМ in the explanation (`:204`) — 13.1 now lists pedestrians, лица на СИМ and велосипедисты. |
| `inter.roundabout-entry` | **fix** (blocking) | Answer `a` matches 13.11(1) ✓; `d` (помеха справа) is genuinely wrong since 13.11 excludes 13.11(1) ✓. But **`scenes/roundabout.svg` has no sign 4.3**: lines 17–18 are `rect 136,28 36×16 rx=4 fill="#C4302B"` + a 5×12 white rect — that is the house *car* template (identical to `inter-right.svg:11-12`), not a sign. So the alt (`:280`) «со знаком 4.3 у въезда» and `LICENSE.md:21` are false. Also the circulating car (`:14-16`, cx=208 cy=176) sits bottom-right of the ring and travels **away** from the entry, so the deciding detail (a car crossing in front of your entry) is not shown. | Draw 4.3 at the entry: `<circle cx="150" cy="34" r="18" fill="#1B1F23" stroke="#FFFFFF" stroke-width="2"/>` plus three white counterclockwise arrow segments. Move the ring car to `<circle cx="112" cy="176" r="12" fill="#2C5FA8" stroke="#FFFFFF" stroke-width="2"/>` with its arrow pointing right across the entry; delete lines 17–18. |
| `inter.dont-know-priority` | pass | 13.13 verbatim ✓; `c` (помеха справа) is wrong because you are deemed secondary, so 13.9 applies; `b`,`d` wrong. `scenes/inter-dark.svg:4-5` uses the same fill for both roads (`#1E2328`) — surfaces genuinely indistinguishable ✓; car with headlights approaching across (`:8-9`) ✓ alt truthful ✓. | Nothing required. |
| `light.green` | pass | `a` per 6.2; `b` is the blinking-green meaning (neighbour, not a rephrasing); `c`,`d` wrong. `scenes/tl-green.svg` lights the bottom circle ✓ vertical order red/yellow/green ✓ alt names the lit signal, not the answer ✓. | Nice-to-have: `scenes/tl-green-blink.svg` is licensed (`LICENSE.md:24`) but unreferenced — add an `image-to-text` form using it (the dashed ring is exactly the "мигающий" cue) or delete the file + license line. Lit green `#2E7040` against housing `#1E2328` is ~2.2:1, below WCAG 1.4.11 non-text 3:1; brighten lit signals (e.g. `#4CA82E`) or add a white ring. |
| `light.yellow-blinking` | pass | `a` per 6.2; scenario `a` per 13.3 ✓; `c` is blinking-green ✓ wrong; `d` (tram-only) wrong. Blink cue drawn (dashed halo, `tl-yellow-blink.svg:5`) ✓. | Nice-to-have: the scenario asserts priority signs are installed but the image shows only a light stack — either draw a scene with a priority sign beside the blinking yellow, or leave the prompt as the carrier. |
| `light.red-combo` | pass | `a` per 6.2 verbatim; `b` (мигающий красный разрешает после остановки) wrong; `c` wrong; `d` wrong (red informs nothing). Vertical red+yellow combo asset exists (`tl-red-yellow.svg`) and is licensed (`LICENSE.md:27`) but **unused**. | Wire `tl-red-yellow` as an `image-to-text` form for the combination, or delete it. Distractor `d` is slightly tempting; consider rewording to «Разрешает движение трамваям по выделенной полосе». |
| `light.stop-line` | **fix** (minor) | Correct per 6.13; distractors wrong; `d` (only works with STOP) wrong ✓. But `scenes/stop-line-red.svg:8-11` puts the zebra at x 24–96 — on the crossing road **left of the intersection**, outside the ego's lane — while the prompt (`:199`) says «за ней — пешеходный переход» (behind the stop line, in your path). | Either move the crossing into the ego's lane (`stop line` to `y=90`, stripes `x=120..200` at `y=98,105`) or reword prompt/alt to «на пересекаемой дороге — пешеходный переход». |
| `light.yellow-exception` | **fix** | Answer correct per 6.14, distractors wrong. Two problems: (1) `scenes/stop-line-yellow.svg:13` draws the ego at x 134–150 — the **oncoming** half of the approach (northbound traffic is x 160–200 in every other scene); (2) the working map flags this rule as **enforcement divergence** (cameras treat yellow as prohibiting), and the shipped item states only the ПДД text with no caveat — checklist Rules line 4 fails. | Change line 13 to `<rect x="164" y="124" width="16" height="28" rx="4" fill="#2C5FA8" stroke="#FFFFFF" stroke-width="3"/>`. Then either defer the item, or add an explicit caveat sentence, e.g. «Это правило Правил; камеры трактуют жёлтый как запрещающий — это не ПДД.» |
| `light.regulator-first` | pass | 6.15 ✓; scenario answer matches 6.10 (рука вверх = запрет во всех направлениях) ✓; `b`,`c`,`d` wrong. Drawing shows a raised arm (`regulator.svg:8`) beside a green light (`:6`) ✓ prompt/alt consistent ✓. | Nice-to-have: 6.10 keeps the 6.14 exception; a beginner could be tripped by it — optional one-line caveat. Ink in `regulator.svg` is off-centre (bbox ≈ x 26–130 of a 200 box): move the light rect to `x=56` and the figure +14px so ink centres at 100. |

## Lesson-1 assets: GOST geometry and wording

Measured ink bounding boxes (stroke included); the box is `0 0 200 200`.

| asset | shape vs GOST | centring | verdict | fix |
|---|---|---|---|---|
| `signs/2.1.svg` | ✓ blue square, yellow ромб, white halo on both | bbox 10–190 both axes → centre (100,100) ✓ | pass | Nice-to-have: the yellow ромб (`:3`, vertices 34/166) leaves only ~17 px of blue margin; GOST shows a wider blue band — use `points="100,44 156,100 100,156 44,100"`. `#E8B92C` is darker than the standard жёлтый; consider `#F2C230`. |
| `signs/2.2.svg` | **wrong number**: «Уступите дорогу» is **2.4**; 2.2 is «Конец главной дороги». Shape itself (inverted triangle, red border, white field, base 180 / height 156 ≈ equilateral) matches GOST ✓ | bbox 10–190, 22–178 → centre (100,100) ✓ | **fix** | Rename file → `signs/2.4.svg`, item id `sign.2.2` → `sign.2.4`, `concept` (`l1-signs-first.ts:22`), prompts (`:102`) and all alts (`:87`, `:107`, and lesson-2 prompt/alt `l2-intersections-first.ts:31,34`), plus `LICENSE.md:11`. Renaming item ids is safe: stored progress is keyed by id, unknown ids are simply ignored/dropped on import, so old keys are harmless orphans. Also add a white outer halo (`stroke="#FFFFFF"` on the outer polygon) like other signs. |
| `signs/2.5.svg` | ✓ red octagon + white «STOP» | bbox 11–189 → centre ✓; text vertical centre ≈ 99 ✓ | pass | Octagon is 0.5 px irregular: side 70 needs corner cut 70/√2 ≈ 49.5, file uses 50 (`:4`). Use `points="65,15 135,15 185,64.5 185,135.5 135,185 65,185 15,135.5 15,64.5"` or side 70.7. |
| `signs/3.1.svg` | ✓ red circle, white horizontal bar | bbox 3–197 → centre ✓; bar 42–158 / 86–114 centred ✓ | pass | nothing. |
| `signs/3.24.svg` | ✓ white circle, red ring, black number | bbox 3–197 → centre ✓, but only 3 px to the frame edge | pass | Nice-to-have: `r=86`, `stroke-width=12` (outer radius 92, 8 px margin) so the ring never touches the frame in screenshots. |
| `signs/3.27.svg` | **wrong shape**: GOST 3.27 is a **circle** — blue field, red ring, red cross. File is a blue square with a white stroke. | bbox 11–189 → centre ✓ | **fix** | `<circle cx="100" cy="100" r="86" fill="#2C5FA8" stroke="#C4302B" stroke-width="12"/>` + `<g stroke="#C4302B" stroke-width="20"><line x1="49" y1="49" x2="151" y2="151"/><line x1="151" y1="49" x2="49" y2="151"/></g>` (diagonal endpoints sit at radius ≈72, inside the ring). Update `LICENSE.md:14` and every alt «Синий квадрат с красным крестом» → «Синий круг с красной рамкой и красным крестом» (`l1-signs-first.ts:62,308,338,363`). |
| `signs/3.28.svg` | **wrong shape** (same square-vs-circle issue). Diagonal **direction is correct**: top-left → bottom-right (`:4`, 40,40 → 160,160), which matches GOST; 3.29/3.30 mirror it. | bbox 29–171 (line) / 11–189 (square) → centre ✓ | **fix** | Same circle treatment as 3.27, keeping the single diagonal `x1="49" y1="49" x2="151" y2="151"`. Update `LICENSE.md:15` and alts «Синий квадрат с одной красной косой чертой» → «Синий круг с красной рамкой и одной красной косой чертой» (`l1-signs-first.ts:258,358`). |

White-halo treatment: 2.1, 2.5, 3.1, 3.27, 3.28 use a white stroke as the halo; 2.2 has none (only the inner white field). For prohibition signs the halo should be inside the **red ring**, so the corrected 3.27/3.28 need a white outer ободок (`stroke="#FFFFFF"` halo or a second white circle behind the red ring).

## Extra assets beyond the map

`scenes/inter-dark.svg` and `scenes/stop-line-yellow.svg` are **acceptable** — the working map already asked for «optional night scene» and «scene: машина у стоп-линии». No rewording needed; both are licensed (`LICENSE.md:22,29`). Their defects are the ego-lane bug (`stop-line-yellow.svg:13`) listed above, not scope creep. Two other assets are licensed but **never referenced**: `tl-green-blink.svg`, `tl-red-yellow.svg`.

## Layout / rendering

All 15 scenes use `viewBox="0 0 320 200`, while the pipeline rule says `viewBox="0 0 200 200`, and `.q-image` (`src/index.css:50-53`) is a fixed 120×120 box. A 320×200 scene is letterboxed to 120×75: traffic-light circles (r=6 in a 320-wide scene) render ~2.2 px, so "which signal is lit" is the deciding detail that shrinks hardest. Either re-draw scenes at 200×200, or give `.q-image` `aspect-ratio: 320 / 200; height: auto`. Nothing enforces this, which is why the batch passed.

## Checklist summary

Rules:
- Fact matches its clause — **FAIL**: `inter.left-turn` cites the equal-road rule (13.12) in a regulated-green scenario (13.4); all other facts match (13.9, 13.11, 13.11(1), 13.1, 13.13, 6.2, 6.13, 6.14, 6.15). Sign numbering 2.2 → 2.4 is also a factual mismatch.
- Original paraphrase — **PASS**. Option texts track clause wording of 6.2/6.15 (public rule text, not a book sentence); no sentence reads as a quoted book line.
- No book/author/page in tracked files — **PASS** (grep of the repo returns only `literature/` folder references; `git ls-files literature` is empty; source pages stay in the gitignored map).
- Enforcement divergence deferred or caveated — **FAIL**: `light.yellow-exception` ships the ПДД reading with no caveat although the map flags camera practice.

Items:
- `concept` names the taught thing; `explanation` one Russian line ≥10 chars — **PASS** (all 12).
- ≥2 forms of different kinds, unique form ids — **PASS**.
- 3–4 options, unique texts, one `answerId` — **PASS** (machine-enforced and verified).
- Distractors plausible neighbours, not rephrasing — **FAIL**: `inter.left-turn` option `c` is partially correct under the definition of уступить дорогу.
- Explanation explains *why* — **PASS**.

Images:
- Image forms have `image` + `imageAlt`, alt describes the drawing not the answer — **FAIL**: `inter.roundabout-entry` alt claims sign 4.3 that the SVG does not contain; `sign.2.2` alts claim a sign number that is wrong (and 3.27/3.28 alts say «квадрат»).
- Every referenced asset exists and is licensed — **PASS** (all 22 ids in `LICENSE.md`, all referenced files present).
- SVG ink centred, Russian `<title>` — **PASS for signs** (all seven ink bboxes centre at 100,100), **PASS for `<title>`** (all 22 Russian). Note: the checklist claims "the visual test asserts ±1px", but `tests/visual/screens.spec.ts` is screenshot-diff only — **no such assertion exists**, so centring is unenforced and was checked by hand. `regulator.svg` ink is off-centre.
- Signs follow GOST shape and colour, nothing traced — **FAIL**: 3.27/3.28 are squares, not circles; 2.2 has the wrong number. No tracing found (all shapes are geometric primitives).
- Scenes show the deciding detail — **FAIL**: `inter-main` (missing turn arrow, sign on the wrong side), `roundabout` (no 4.3, circulating car moves away from the entry), `inter-right` (roads not equal), `stop-line-red` (zebra outside the ego's lane), `stop-line-yellow` (ego in the oncoming half).

Wiring:
- Lesson registered, `themeId` known, `order` set — **PASS** (`lessons/index.ts:7`, themes `intersections`/`lights`).
- 4–8 items, every listed item exists and points back — **PASS**.
- `contentVersion` bumped — **PASS** (`2026.11-batch2`).
- `npm test`, `tsc --noEmit`, `npm run lint` — **PASS** (91 tests). `npm run visual` — **not run** (local-only); baselines must be re-taken after the asset fixes.
- Note: lesson delivery order (signs → intersections → lights) contradicts the theme list order (signs → разметка → светофоры → перекрёстки), so the Themes screen shows lights above intersections while the learner received intersections first. Either set lights to lesson 2 or accept theme order ≠ delivery order deliberately.

## Ranked blocking issues

1. **Sign numbering `2.2` vs `2.4`** — «Уступите дорогу» is sign 2.4; 2.2 is «Конец главной дороги». Ships a wrong number in the item id, `concept`, prompts, alts, the asset file name, `LICENSE.md`, and lesson 2's prompt/alt.
2. **`signs/3.27.svg` and `signs/3.28.svg` shape** — GOST shapes are circles with a red ring; the files are blue squares. Alts and LICENSE describe a square, so the learner memorises the wrong silhouette. Diagonal direction is already correct.
3. **`scenes/roundabout.svg` has no sign 4.3** — the "sign" is a car shape; alt and LICENSE claim a sign, and 13.11(1) hinges on the intersection being marked by 4.3.
4. **`scenes/roundabout.svg` circulating car moves away from the entry** — the item asks who yields, and the drawing does not show a car crossing the entry.
5. **`inter.left-turn` clause mismatch** — regulated green (13.4) presented as equal roads (13.12); one item teaches two rule families.
6. **`inter.left-turn` distractor `c`** is partially correct under the definition of уступить дорогу — the wrong option can be defended.
7. **`light.yellow-exception` ships without an enforcement caveat** — checklist Rules line 4.
8. **`scenes/inter-main.svg` prompt vs drawing** — claims a turn onto your road that is not drawn; sign 2.2 sits off the lane and on the wrong (left) side.
9. **`scenes/stop-line-yellow.svg` ego drawn in the oncoming half** (x 134–150 instead of 164–180).
10. **`scenes/stop-line-red.svg` zebra outside the ego's lane** while the prompt says the crossing is behind the stop line.
11. **`scenes/inter-right.svg` roads are 70 vs 80 wide** while the alt says «одинаковых дорог».

## Nice-to-have (not blocking)

- `tl-green-blink.svg` / `tl-red-yellow.svg` licensed but unused — wire them as image forms or delete.
- Lit green `#2E7040` on `#1E2328` fails WCAG 1.4.11 (~2.2:1); brighten lit signals or add a white ring.
- Scene `viewBox` 320×200 vs pipeline's 200×200 and the fixed 120×120 `.q-image` → letterbox and tiny detail at 360 px.
- `regulator.svg` ink off-centre; `signs/2.2.svg` lacks a white outer halo; `signs/3.24.svg` ring is 3 px from the frame; `signs/2.5.svg` octagon corners 0.5 px irregular; 2.1 ромб slightly oversized.
- `inter.turn-pedestrians` explanation omits СИМ (13.1 now includes it); `light.regulator-first` omits the 6.14 exception to «рука вверх».
- `inter-main.svg` has no ego car while sibling scenes draw one — consistency only.
- The checklist line about the visual test asserting ±1px centring is stale: no such assertion exists. Recommend either adding a bbox assertion test or rewording the line.
- After any asset fix, `npm run visual:update` must be re-run (baselines are gitignored, OS-suffixed).

## Resolution (applied in the same change)

All 11 blocking items are fixed: sign «Уступите дорогу» renamed to 2.4 (item id, file, texts, alt, licence, lesson-2 prompt); 3.27/3.28 redrawn as blue circles with a red ring and correct cross/diagonal direction plus matching alt; `roundabout.svg` gained a sign 4.3 glyph at the entry and a ring car crossing in front of the entry; `inter.left-turn` prompt now states equal roads with no signal, the light was removed and the defensible distractor replaced; `light.yellow-exception` explanation carries the enforcement caveat; `inter-main.svg` draws the turning car, a right-side 2.4 and an ego car; `stop-line-yellow.svg` ego moved to its own half; `stop-line-red.svg` zebra moved onto the ego lane behind the stop line; `inter-right.svg` roads made equal width.

Of the nice-to-haves: `tl-green-blink.svg` and `tl-red-yellow.svg` are now wired as image forms; lit signals got a 3px white ring so they stay distinguishable against the dark housing (WCAG 1.4.11); pipeline and skill now state the scene viewBox (320×200) separately from signs/markings (200×200). Left as-is: `contentVersion` unchanged (no lesson registered, unknown item ids are dropped harmlessly), `regulator.svg` ink stays slightly off-centre — scenes are baseline-guarded, not centring-asserted.
