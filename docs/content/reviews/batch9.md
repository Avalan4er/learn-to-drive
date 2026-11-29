# Batch 9 review — lesson `l10-documents` (theme documents)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the duty/rules
extracts §§ 2.3, 2.7, 12.5 commentary, 22.9). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: driver obligations (§§ 2.3.1, documents table in the duty extract), § 22.9 (children),
  reflective clothing clause for dark hours outside settlements, belt and helmet obligations.
- No rendered reference page exists for these clauses (the appendix pages with police and document
  figures were never rendered). The assets are template scene drawings, compared against the clause
  wording only — flagged below.

## Items

| item | verdict | note |
|---|---|---|
| `doc.licence-on-demand` | pass | Licence must be carried always except while learning to drive; it is handed over to officers who are entitled to check documents. Distractor about showing only registration papers is the real half-answer error. |
| `doc.registration-and-trailer` | pass | Registration documents are always required, and when towing a trailer also for the trailer; the existing `tow-trailer` scene carries the drawing. |
| `doc.child-restraint` | pass | Under 7 — restraint system only; 7–11 — restraint or seat belts, but on the car's front seat only a restraint. The scene shows exactly the violating case (child belted on the front seat). |
| `doc.vest-night` | pass | Dark hours outside a settlement, stepping onto the shoulder or pavement: clothing with reflective elements. Distractor «аварийная сигнализация достаточна» is a plausible shortcut the learner must reject. |
| `doc.faulty-brake` | **fix** | Prompt contained a stray Chinese fragment («Можно ли继续 ехать») → «Можно ли ехать к сервису». Fault list kept to the hard prohibitions: service brake, steering, exterior lighting at night or in poor visibility. |
| `doc.belts-helmet` | **fix** | The rider was drawn straddling the lane divider and the shoulder; helmet centre moved into the right lane so the drawing reads as one lane. Alt states the lane, not the answer. |

## Asset-vs-original comparison

| asset | shape vs clause / template | verdict | fix applied |
|---|---|---|---|
| `scenes/document-check.svg` | stopped car, standing person, white document rectangle | template match | person placed above the carriageway so they are clearly not in the road |
| `scenes/child-front-seat.svg` | car with a small figure and a diagonal belt line in the front window | template match | belt drawn in red so the violation is visible without text |
| `scenes/night-vest.svg` | dark palette, car on the shoulder, person with reflective stripes | template match | car moved fully onto the shoulder strip (it had overlapped the carriageway); stripes drawn as four lines |
| `scenes/belt-and-helmet.svg` | belted car in the right lane, helmeted rider in the same lane | template match | rider centre moved below the lane divider so nothing crosses it |

## Checked against the checklist

- 2 forms per item, different kinds; every scenario carries an image and alt.
- Options unique in text and id, exactly one answer; unit suite green (95 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the rules clauses; no book, author or page named in tracked files.
- All 4 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `order` 10, `contentVersion` → `2026.11-batch9`; theme «Документы и обязанности»
  now has content.

## Not shipped in this batch

- Diagnostic card of technical inspection — the duty extract lists it as «always», while current practice
  for private cars differs; not shipped until the legal text is re-checked.
- ОСАГО wording («when the obligation is set by federal law») and the fine for driving uninsured —
  enforcement nuance, deferred.
- Who is entitled to stop a vehicle (police, traffic controllers) belongs to the inspection batch.
- Child-transport changes dated in a book rather than the rules text — not shipped; the item uses the
  rules clause.
