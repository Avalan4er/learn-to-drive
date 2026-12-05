# Batch 30 review — lesson `l30-driver-duties` (theme «Документы и обязанности»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the reused assets and the rules
extract of the chapter 2 gaps). Sixteenth batch of the knowledge-gap plan (`tasks/todo.md` 33p).

## Sources used

- ПДД rules extract, chapter 2 gaps: 2.1.1(1) (present the OSAGO policy on demand of police officers
  authorized per law, in cases where the insurance duty is established by federal law), 2.1.1(2) (trucks and
  buses under permanent patrol stop on demand of Rostransnadzor officials at specially marked transport
  control points and present the vehicle and documents, including registration ones and, with a trailer, the
  trailer ones), 2.2.1 (any driver must stop and present the vehicle, goods and documents to customs
  officials in control zones along the state border, and at specially marked places when the max mass is
  3,5 t and above), 2.2.2 (trucks and buses doing international carriage present the vehicle, permits and
  treaty documents and on demand drive onto the weight and gauge measuring equipment), 2.3 with its
  sub-clauses 2.3.1–2.3.4 (technical condition; examinations and knowledge testing on demand of the
  empowered officials; providing the vehicle to police, guards and FSO in cases provided by law and to
  medical workers when life is threatened; light-reflecting clothing on a forced stop outside settlements at
  night or in limited visibility), 2.7 (bans: driving intoxicated or sick or tired; handing the vehicle to
  such persons or to persons without the licence, except training; crossing and joining organized columns;
  alcohol after an accident involving him or after a police stop, before the examination).
- Chapter 2 prints no figures; the six scenario forms reuse licensed scenes, so no reference pages were
  rendered.

## Items

| item | verdict | note |
|---|---|---|
| `doc.osago-policy` | pass | § 2.1.1(1): полис ОСАГО по требованию уполномоченных сотрудников полиции. |
| `doc.transport-patrol` | pass | § 2.1.1(2): остановка в пункте транспортного контроля по требованию должностных лиц Ространснадзора, предъявление ТС и документов, в том числе на прицеп. |
| `doc.customs-control` | pass | § 2.2.1: таможенный контроль вдоль госграницы, масса 3,5 т и более — в специально обозначенных местах. |
| `doc.international-patrol` | pass | § 2.2.2: разрешения и документы по международным договорам, по требованию — постановка на оборудование измерения весовых и габаритных параметров. |
| `doc.duty-list` | pass | § 2.3 с подпунктами: техническое состояние; освидетельствование и проверка знаний; предоставление ТС; световозвращающая одежда при вынужденной остановке вне населённых пунктов. |
| `doc.med-exam` | pass | § 2.3.2: освидетельствование на состояние опьянения по требованию уполномоченных должностных лиц; в установленных случаях проверка знаний и навыков. |
| `doc.provide-vehicle` | pass | § 2.3.3: предоставление ТС сотрудникам полиции, охраны и ФСБ в предусмотренных случаях и медработникам при угрозе жизни; справка или запись в путевом листе. |
| `doc.driving-bans` | pass | § 2.7: все четыре запрета, включая исключение для обучения вождению. |

## Asset-vs-original comparison

No new assets. The six scenario forms reuse `officer-car` (twice), `hrs-truck-motorway` (twice),
`document-check` and `accident-scene`; their alts are the verbatim alts of the lessons that already ship
them (l11, l28, l10, l12) and the reviewer re-verified each alt against the SVG geometry coordinate for
coordinate. No alt states the answer; every scenario prompt is consistent with its drawing.

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
REQUEST CHANGES at the time of review; the single major finding was fixed before the commit: the 2.3
condensation in the `doc.duty-list` explanation had misattributed the documents duty (that is 2.1.1, taught
elsewhere) and the goods-and-documents presentation (that is 2.2.1), while dropping 2.3.2 and 2.3.3; the
explanation now tracks 2.3.1–2.3.4, and two new items (`doc.med-exam`, `doc.provide-vehicle`) teach the real
content of 2.3.2 and 2.3.3. Two minor/nit findings were fixed: the dangling «а при наличии прицепа — и на
прицеп» now reads «регистрационные документы на транспортное средство, а при наличии прицепа — и на прицеп»,
and both patrol prompts now state the permanent-patrol condition. One finding was a pre-existing mapping
error outside the lesson: the coverage `taught` map had assigned 2.3.2 to `insp.documents-handover` (a
documents item) and 2.3.3 to `insp.exit-car` (an exit item) — neither item teaches the examinations or the
vehicle provision; both entries now point at the new items, so the 18/18 tally for chapter 2 is honest.

The reviewer confirmed facts for all six gap clauses, option hygiene across all 16 forms, the absence of
Latin characters and bare clause or sign numbers in prose (7.14.1 and 7.14.2 are named in words), the decimal
comma in «3,5 тонны», the registration (order 30 unique, `contentVersion` → `2026.12-batch30`) and the alt
truthfulness against the four reused scenes.

## Checked against the checklist

- 2 forms per item, different kinds; every scenario form carries an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- No new asset ids; the six reused scenes are already recorded in `src/content/assets/LICENSE.md`.
- Lesson registered with 8 items, `themeId` `documents`, `order` 30.
- `npm run coverage:content`: chapter 2 «Общие обязанности водителей» 18/18 (was 12/18); total 182 of 198
  действующих clauses (92%).

## Not shipped in this batch

- The weighing duty of 2.1.1(2) (постановка на оборудование) is taught through the 2.2.2 item, as the
  clauses overlap; the transport-control sign numbers are named in words.
- The documents duty of 2.1.1 stays taught by `doc.licence-on-demand`; `insp.documents-handover` and
  `insp.exit-car` remain as teaching material without a chapter-2 clause mapping.