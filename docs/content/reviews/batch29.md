# Batch 29 review — lesson `l29-terms` (theme «Правила и термины»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of chapter 1 «Общие положения»). Fifteenth batch of the knowledge-gap plan (`tasks/todo.md` 33o).

## Sources used

- ПДД rules extract, chapter 1: 1.1 (the Rules establish the unified road-traffic order across the country;
  other normative acts on road traffic must be based on the Rules and not contradict them), the definitions
  inside 1.2 used by the lesson («Остановка» — intentional cessation of movement up to five minutes, longer
  when needed for boarding, alighting, loading or unloading; «Стоянка» — intentional cessation of movement for
  more than five minutes for reasons not connected with those; «Перекрёсток» — the place where roads cross,
  join or branch at one level, exits from adjacent territories are not intersections), 1.3 (participants must
  know and comply with the requirements of the Rules, the signals of traffic lights, signs and markings and
  obey the orders of the regulator acting within his powers), 1.4 (right-hand traffic), 1.5 (act so as not to
  create danger and not to cause harm; bans on damaging the road surface, on installing technical means
  without permission and on leaving obstacles; the person who created an obstacle must remove it or, if that
  is impossible, inform the participants and report to the police), 1.6 (violators are liable under the
  current legislation).
- The extract's own commentary at :597-600 contradicts the formal definition of «остановка» at :586-590
  («невынужденное прекращение… менее 5 минут»); the lesson follows the formal definition, as do the shipping
  lessons of the stopping/parking theme.

## Items

| item | verdict | note |
|---|---|---|
| `terms.what-rules-establish` | pass | § 1.1: единый порядок; другие акты основываются на ПДД и не противоречат им. |
| `terms.participants-know` | pass | § 1.3: знать и соблюдать требования Правил, сигналов, знаков и разметки; выполнять распоряжения регулировщика в пределах его прав. |
| `terms.right-hand` | pass | § 1.4: правостороннее движение. |
| `terms.no-danger` | pass | § 1.5: не создавать опасности и не причинять вреда; запреты; обязанность устранити помеху или информировать и сообщить в полицию. |
| `terms.liability` | pass | § 1.6: ответственность по действующему законодательству. |
| `terms.stop-vs-park` | pass | § 1.2: остановка до 5 минут (или больше для посадки/высадки/загрузки/разгрузки), стоянка более 5 минут по другим причинам; перекрёсток; выезды с прилегающих территорий не перекрёстки. |

## Asset-vs-original comparison

No new assets: the six scenario forms reuse the licensed scenes `sign-side`, `regulator`, `night-meeting`,
`accident-objects`, `officer-car` and `yard-exit`, and their alts are the verbatim alts of the lessons that
already ship them (l5, l3, l15, l12, l11, l13). The reviewer re-verified each alt against the SVG geometry
coordinate-for-coordinate and against the prompts: the sign stands above the carriageway with the car in the
near lane; the regulator raises his arm beside the traffic-light column; the night scene shows the oncoming
car with the short cone; the grey object lies left of the stopped car; the patrol car's roof lights and the
officer's arm point at the blue car; the driveway strip leads from below to the road with both cars heading
to it. No alt states the answer.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
APPROVE, 0 blocking findings, one minor fixed in this batch: the prompt of `terms.no-danger.hazard` did not
establish that the driver created the obstacle, so the 1.5 duty was attributed to any driver who met one; the
prompt now says the driver left the obstacle on the road. One nit needed no change: the `sign-side` scene is
decorative for the 1.1 question — the lead-in ties the sign to the organisation of traffic, the item needs a
second form of a different kind, and nothing in the drawing contradicts the prompt.

The reviewer confirmed facts 1.1/1.3/1.4/1.6 and the three definitions against the extract, option hygiene
across all 12 forms, the absence of Latin characters and bare numbers in prose, the theme wiring (`rules`,
order 12, validate test updated to twelve), the lesson registration (order 29 unique, `contentVersion` →
`2026.12-batch29`) and the coverage mapping.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- No new asset ids; the six reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, new theme `rules` («Правила и термины», order 12), `order` 29.
- `npm run coverage:content`: chapter 1 «Общие положения» 6/6 (was 1/6); total 176 of 198 действующих
  clauses (89%).

## Not shipped in this batch

- The rest of the 1.2 glossary (автомагистраль, автопоезд, велосипед, водитель, вынужденная остановка, главная
  дорога, тёмное время суток и остальные) is not taught here: the chapter-1 clause is covered, and the terms
  that carry rules appear in their own lessons (signs, intersections, stopping and parking, living zones).