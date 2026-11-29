# Batch 10 review — lesson `l11-inspection` (theme inspection)

Reviewed 2026-11-29 by the author of the batch (fresh read of the lesson file, assets and the rules
extract for § 2.9 and the police-procedure commentary). Blocking issues fixed in the same change.

## Sources used

- ПДД rules extract: signals that must be obeyed (§ 2.9, controller priority), document handover (§ 2.11).
- Police-procedure clauses (introduction and reason, exiting the vehicle, осмотр vs досмотр) were read in
  the extracts; the two items flagged in the lesson map as regulation-dependent were not shipped.
- No rendered reference page for these procedures: the police book pages were never rendered. The assets
  are template scene drawings checked against the clause wording only — flagged below.

## Items

| item | verdict | note |
|---|---|---|
| `insp.stop-signal` | pass | Stop in the place the officer indicates and wait; distractors about parking or any convenient shoulder are the common shortcuts. |
| `insp.who-can-stop` | **fix** | Typo «Лювого пешехода» → «Любого». Reused the existing `regulator` scene for the controller-vs-s traffic-light case, which lesson 3 already taught. |
| `insp.introduce-and-reason` | **fix** | Option contained «Тrogать» → «Тронуть с места». |
| `insp.documents-handover` | **fix** | Option contained a stray Chinese fragment («называ原因») → «не назвал причину». |
| `insp.exit-car` | pass | Wording kept to «в случаях, предусмотренных правилами», which is what the clause says; no invented grounds list. |
| `insp.search-witnesses` | **fix** | Grammar «с двумя понятые» → «с двумя понятых» in both the explanation and the answer option. |

## Deliberately not shipped (flags from the lesson map)

- Grounds for stopping: the list that used to regulate them has been cancelled — teaching a list would
  state a rule that no longer exists.
- Refusal of the alcohol test versus medical examination — advice differs between sources; deferred.
- Whether a driver must get into the patrol car — deferred for the same reason.

## Asset-vs-original comparison

| asset | shape vs clause / template | verdict | fix applied |
|---|---|---|---|
| `scenes/officer-car.svg` | stopped car, patrol car behind with roof signals, person above the road with an arm pointing down | template match | first draft put the officer inside the oncoming lane; moved above the carriageway |
| `scenes/trunk-search.svg` | car with luggage compartment, two witness figures, camera rectangle | template match | title grammar fixed («два понятые» → «понятые») |
| `scenes/exit-car.svg` | car on the shoulder, person beside it, officer above the road | template match | — |
| `scenes/document-check.svg` | reused from batch 9 for two prompts | unchanged | two prompts share one drawing on purpose: same situation, different question |

## Checked against the checklist

- 2 forms per item, different kinds; every scenario carries an image and alt.
- Options unique in text and id, exactly one answer; unit suite green (95 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased; no book, author or page named in tracked files.
- 3 new asset ids recorded in `src/content/assets/LICENSE.md`; reused `regulator` and `document-check`
  were already licensed.
- Lesson registered, `order` 11, `contentVersion` → `2026.11-batch10`; theme «Остановка инспектором» now
  has content.
