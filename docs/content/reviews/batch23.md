# Batch 23 review — lesson `l23-cargo-and-training` (theme documents)

Reviewed 2026-12-03 by the author of the batch (fresh read of the lesson file, assets and the rules
extract of chapter 23 «Перевозка грузов» and chapter 21 «Учебная езда»). Tenth batch of the
knowledge-gap plan (`tasks/todo.md` 33j).

## Sources used

- ПДД rules extract, chapter 23: 23.1 (the mass of the cargo and the load distribution over the axles
  may not exceed the values set by the manufacturer for this vehicle; the driver must know the payload,
  the permitted and maximum masses, their distribution over the axles and the axle load), 23.2 (the driver
  controls the placement, fastening and condition of the cargo before the start and during the movement,
  from the beginning of the trip to its end), 23.3 (the cargo must not limit the driver's view, not hinder
  control or disturb stability, not cover the external lights and reflectors or the registration and
  identification signs, not block the perception of hand signals, not make noise, dust or dirt; otherwise
  the driver must remove the violation or stop moving), 23.4 (cargo protruding more than 1 m in front or
  behind, or more than 0.4 m sideways from the outer edge of the marker light, is marked with the
  крупногабаритный груз sign, and in darkness and in poor visibility additionally a white lamp or reflector
  in front and a red one behind; the cargo's overall width is measured from the edge of the marker light
  surface), 23.5 (movement of heavyweight and/or large-size vehicles and of vehicles carrying dangerous
  goods follows the road legislation; international road transport follows the requirements and rules set
  by international treaties).
- ПДД rules extract, chapter 21: 21.1 (initial driving skills are taught on closed areas or autodromes;
  a closed area is a separate place set aside for training where no other vehicles move; an autodrome is a
  structure that imitates driving in real conditions), 21.2 (training on roads is allowed only with an
  instructor present), 21.3 (the instructor sits at the seat from which he can reach the duplicate controls
  and carries the document authorising him to teach this category or subcategory plus his own licence for
  the matching category or subcategory; a specially prepared person carries the certificate of that
  training), 21.4 (16 years for a car or a truck and the truck subcategory; 20 years for a bus, trolleybus,
  tram or bus subcategory, and 18 years for the persons the road-safety law names earlier), 21.5 (the
  training vehicle is equipped per the admission rules and carries the «У» identification sign — a white
  equilateral triangle pointing up with a red border and a black «У» — plus extra brake and clutch pedals on
  vehicles with a manual gearbox and a mandatory rear-view mirror for the instructor), 21.6 (training is
  forbidden on the roads whose list is declared in the established order; the commentary adds that training
  vehicles may not enter motorways or roads designated for automobiles).
- Reference renders used: pages of the rules extract rendered into
  `.scratch/refs/pdd-fingers-p138.png` … `p145.png` (рис. 162 — the «У» sign on a training car's roof on
  p139, рис. 165 — the striped крупногабаритный груз panel and the protruding cargo on p144). No book,
  author or page is named here.

## Items

| item | verdict | note |
|---|---|---|
| `cargo.mass-and-axes` | pass | § 23.1: the limits are the manufacturer's values, not values taken from the rules or from the trailer; the explanation lists the characteristics a driver has to know. |
| `cargo.control-and-conditions` | pass after punctuation fix | § 23.2 and § 23.3: control before and during movement from start to end of the trip; the four conditions and the remedy — remove the violation or stop. The dash block in the answer option no longer carries a stray comma. |
| `cargo.oversize-marks` | pass after fact fix | § 23.4: more than 1 m front/rear, more than 0.4 m sideways from the outer edge of the marker light. The answer now says the sign is required always and the white/red lamp only in darkness and poor visibility — previously the rear lamp was stated unconditionally. |
| `cargo.heavy-and-dangerous` | pass | § 23.5: heavyweight, large-size and dangerous-goods movement follows the road legislation; international transport follows the treaty requirements. The law is paraphrased, not quoted. |
| `edu.off-road-first` | pass after distractor fixes | § 21.1: initial skills only on closed areas or autodromes, both definitions. The «жилая зона» distractor was replaced — § 17 does allow training there, so it was false only through the wording «первоначальные навыки»; now it says «на любой дороге, где учебная езда вообще разрешена». The autodrome option now contradicts the drawing («с дорогами и движением других машин»). |
| `edu.instructor-and-documents` | pass | § 21.2 and § 21.3: instructor at the seat with access to the duplicate controls, both documents (the right to teach this category and his own licence), plus the certificate of special training. |
| `edu.training-vehicle` | pass after sign fix | § 21.5: equipment per the admission rules, the «У» identification sign, extra brake/clutch pedals only with a manual gearbox, mandatory instructor mirror. The sign is singular, so the follow-up sentence agrees. |
| `edu.age-and-forbidden-roads` | pass after wording fixes | § 21.4 (16 years for a car/truck, 20 years for bus/trolleybus/tram, 18 years for the persons the law names) and § 21.6 (declared list; motorways and roads for automobiles). The unclear «в порядке, названном в законе» replaced by «которых закон допускает к обучению автобусом раньше»; the tautology «дороги, обозначенные как дороги для автомобилей» shortened. |

## Asset-vs-original comparison

The reference figures are photographs; the shipped scenes are top-down drawings from the shared template.
The comparison checked what the rule turns on — the shape of the identification sign, where the protruding
cargo is marked, whether the training area is separated from traffic — not the camera angle.

| asset | reference figure | verdict | fix applied |
|---|---|---|---|
| `scenes/training-car-u.svg` | рис. 162 (roof sign «У») | shape corrected | the sign was drawn as a white square; the admission rules describe a white equilateral triangle pointing up with a red border and a black «У» — redrawn as a triangle, alt and licence row updated |
| `scenes/cargo-oversize-marked.svg` | рис. 165 (striped panel, cargo protruding behind the vehicle) | template match | the rear reflector was the same colour as the cargo and invisible in the render — moved to the cargo's rear edge and ringed in white so the detail the answer relies on is visible |
| `scenes/cargo-blocks-lights.svg` | § 23.3 (cargo covering lights and signs) | template match | cargo strip shortened to the rear edge of the bed so it reads as covering, not as protruding (§ 23.4 would then be the topic); title no longer repeats «кузов» |
| `scenes/cargo-straps.svg` | § 23.2 (placement and fastening) | template match | alt names the white cross lines as fastening straps |
| `scenes/training-yard.svg` | § 21.1 (closed area, no movement of other vehicles) | template match | alt says the area's corners are rounded, matching the drawing |

Re-drawn assets render side by side with the reference pages in `.scratch/render/` and `.scratch/refs/`.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing.
Blocking: the «У» sign was drawn in the wrong shape (square instead of the triangle with a red border), the
rear reflector in the oversized-cargo scene was invisible while the alt and the answer relied on it, and the
two mandatory review records were missing. Minor findings fixed too: the unconditional rear lamp in the
answer for § 23.4, commas around «кроме того», a stray comma before a dash, a distractor that collided with
§ 17 (training is allowed in living zones), the autodrome distractor that was not falsifiable from the
drawing, the unclear phrase about the persons allowed to train a bus at 18, the tautology about roads for
automobiles, the plural «знаки» followed by «этот знак», a distractor describing an element the scene does
not contain, the highway question paired with a generic road drawing, rounded corners in the yard alt, the
strap lines in the cargo alt, the cargo strip that protruded in the covering scene, and `ё` consistency.
Facts, distractor falsification against the lane, towing, carrying-people, documents, lights, speed and
accident lessons, alt truthfulness, structure, option uniqueness, language purity (category letters B/C/D
paraphrased in words, no Latin), absence of bare sign or figure numbers in the prose, asset presence and
licensing, id uniqueness, registration and the coverage mapping all passed.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- All 5 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 23, `contentVersion` → `2026.12-batch23`; item ids use the `cargo.` and `edu.`
  prefixes.
- `npm run coverage:content`: chapter 23 «Перевозка грузов» 5/5 (was 0/5); chapter 21 «Учебная езда» 6/6
  (was 0/6); total 145 of 198 действующих clauses (73%). Licence categories and sign numbers are named in
  words, so the appendix tally is unchanged; mapping keys `21.1`–`21.6` and `23.1`–`23.5` are plain numeric
  keys.
- e2e green (10 scenarios, accessibility audit clean); visual baselines re-captured for `themes` and
  `settings` after the lesson was added.

## Not shipped in this batch

- Licence category letters (B, C, D, D1, Tb, Tm) are paraphrased as «легковым автомобилем»,
  «грузовым автомобилем», «автобусом», «троллейбусом», «трамваем»: Latin letters would break the
  Cyrillic-only content check.
- The road legislation and the road-safety law are referenced without quoting their names or articles.
- The declared list of roads where training is forbidden is described in general terms: the source only says
  that the list is published locally and kept in driving schools.
- рис. 165 shows the protruding cargo with a measured 0.6 m/1.2 m overhang and a trailer diagram; the shipped
  scene draws one protruding cargo strip with the striped panel and the rear reflector, divergence recorded
  above.
