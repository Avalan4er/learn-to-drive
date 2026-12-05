# Batch 31 review — lesson `l31-light-signals` (theme «Светофоры и регулировщик»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of the chapter 6 and 7 gaps). Seventeenth batch of the knowledge-gap plan (`tasks/todo.md` 33q).

## Sources used

- ПДД rules extract, chapter 6 gaps: 6.1 (green, yellow, red and white-moon signals; round, arrow, pedestrian
  or bicycle silhouette and X-shaped; transport and pedestrian traffic lights; X-shaped regulate lane traffic),
  6.6 (the light signal may be complemented by a sound signal for blind pedestrians, on during the green),
  6.8 (single-colour T-shaped white-moon lights for trams and route vehicles: lower plus one or more upper
  signals; three upper only forbids; they regulate only trams and route vehicles; a route vehicle starting
  simultaneously with a tram yields), 6.9 (blinking white-moon at a crossing permits motion like green; with
  both blinkers off, motion if no train visible), 6.12 (whistle attracts attention), 6.16 (a sound signal may
  accompany the blinking red, additionally informing of the prohibition); chapter 7 gap: 7.3 (a towed
  mechanical vehicle without or with faulty hazard lamps carries a warning sign on its rear).
- Chapters 6 and 7 print no usable figures for these clauses beyond the traffic-light and crossing pictures;
  the seven scenario forms reuse licensed scenes, so no reference pages were rendered.

## Items

| item | verdict | note |
|---|---|---|
| `light.signal-colors` | pass | § 6.1: цвета, формы, деление на транспортные и пешеходные, X-образные для полос. |
| `light.sound-for-blind` | pass | § 6.6: звуковой сигнал для незрячих на время зелёного. |
| `light.tram-t-shape` | pass | § 6.8: буква «Т», нижний + верхние, три верхних запрещают, только трамваи и маршрутные ТС, уступание трамваю. |
| `light.railway-blink-white` | pass | § 6.9: мигающий бело-лунный = зелёный; выключенные — движение при отсутствии поезда. |
| `light.whistle` | pass | § 6.12: свисток — привлечь внимание. |
| `light.railway-sound-red` | pass | § 6.16: звук с красным мигающим — дополнительно о запрете. |
| `tow.sign-on-towed` | pass | § 7.3: знак аварийной остановки на задней части буксируемого при отсутствии/неисправности аварийной сигнализации. |

## Asset-vs-original comparison

No new assets. The seven scenario forms reuse `tl-red-yellow`, `tl-ped-info`, `cross-tram`,
`railroad-crossing`, `regulator`, `rail-barrier-closed` and `tow-rigid-triangle`; their alts are the verbatim
alts of the lessons that already ship them and were re-verified against the SVG geometry. No alt states the
answer.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
REQUEST CHANGES at the time of review; the single major finding was fixed before the commit: the prompt of
`tow.sign-on-towed.scene` denied the state its own scene draws (the towed car is drawn with amber hazard
dots), so it now poses the fault as a hypothetical («Представь, что у буксируемой машины на рисунке
аварийная сигнализация неисправна…»). Two minor findings were fixed: the broken distractor «пока не погаснет
полубарьер» was replaced by «нужно дождаться разрешающего сигнала», and the two prompts that asserted
elements absent from their scenes (the T-shaped signals at `cross-tram`, the «пешеходный светофор» label at
`tl-ped-info`) were tied to what the drawings show. Three nits needed no change or were applied: the term
«Х-образные» was unified to the Cyrillic Х used by `l6-lights-extra`; and for `light.whistle.regulator` the
raised-hand gesture of the `regulator` scene is recorded here as incidental to the 6.12 question — the
whistle is undrawable, the question text governs, and the stop-meaning distractors are plausible precisely
because every regulator depiction in this project shows the raised hand (l3, l11, l29 pair the same scene
with stop-meaning prompts).

The reviewer confirmed facts for all seven gap clauses clause-for-clause, option hygiene across all 14
forms, the absence of book/author/page names and bare clause or sign numbers in prose, the registration
(order 31 unique, `contentVersion` → `2026.12-batch31`), the alt truthfulness against the seven reused
scenes and the coverage mapping.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- No new asset ids; the seven reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered with 7 items, `themeId` `lights`, `order` 31.
- `npm run coverage:content`: chapter 6 «Сигналы светофора и регулировщика» 16/16 (was 10/16) and chapter 7
  «Применение аварийной сигнализации» 3/3 (was 2/3); total 189 of 198 действующих clauses (95%).

## Not shipped in this batch

- The tram-versus-route-vehicle priority table of 6.8 is condensed to the yielding rule; the full signal
  table is reference material, not a driving rule.
- The whistle scene shows the raised hand; the gesture belongs to the 6.10 stop signal taught elsewhere.