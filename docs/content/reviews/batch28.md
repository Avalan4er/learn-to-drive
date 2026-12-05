# Batch 28 review — lesson `l28-driving-hours` (theme «Документы и обязанности»)

Reviewed 2026-12-05 by the author of the batch (fresh read of the lesson file, the assets and the rules
extract of chapter 26 «Нормы времени управления транспортным средством и отдыха»). Fourteenth batch of the
knowledge-gap plan (`tasks/todo.md` 33n).

## Sources used

- ПДД rules extract, chapter 26: 26.1 (no later than 4 hours 30 minutes of driving time from the end of the
  preceding rest or of a break, a break of at least 45 minutes; the break may be split into two or more parts,
  the first at least 15 minutes and the last at least 30 minutes), 26.2 (driving time not more than 9 hours
  in any period not exceeding 24 hours from the end of daily or weekly rest, extendable to 10 hours not more
  than twice per calendar week; 56 hours per calendar week; 90 hours in two calendar weeks), 26.3 (continuous
  rest: at least 11 hours in a period not exceeding 24 hours as daily rest, reducible to 9 hours not more than
  three times between two consecutive weekly rest periods; at least 45 hours starting no later than the end of
  six 24-hour periods as weekly rest, reducible to 24 hours not more than once in two consecutive calendar
  weeks, the difference used for rest within three consecutive weeks and joined to a daily rest of at least
  9 hours or to the next weekly rest; any daily rest may be replaced by a weekly rest), 26.4 (at the limit and
  without a parking place the driving period may be extended to reach the nearest parking place, by no more
  than 1 hour for the 26.1 case and 2 hours for the second paragraph of 26.2), and the note (the section
  applies to individuals operating trucks with a permitted maximum mass above 3500 kg and buses, and to
  individuals on the professional income tax regime who are not individual entrepreneurs and may carry
  passengers and luggage by taxi; on request of federal road-safety control officials they provide access to
  the tachograph and the driver card).
- The chapter prints no figures; the shipped scenes are top-down drawings from the shared motorway template.

## Items

| item | verdict | note |
|---|---|---|
| `hours.break-45` | pass | § 26.1: 4 ч 30 мин / 45 мин, split 15 + 30. The 6 ч and «only after 9 ч» distractors contradict the clause. |
| `hours.daily-limit` | pass | § 26.2 first bullet: 9 ч in 24 ч, up to 10 ч no more than twice per week. The 10 ч unlimited and 8 ч distractors are false. |
| `hours.week-and-fortnight` | pass | § 26.2 second and third bullets: 56 ч per week, 90 ч in two weeks. |
| `hours.daily-rest` | pass | § 26.3 first bullet: 11 ч continuous in 24 ч, reducible to 9 ч no more than three times between weekly rests. |
| `hours.weekly-rest` | pass | § 26.3 second bullet: 45 ч starting no later than six 24-hour periods after the previous weekly rest, reducible to 24 ч once in two consecutive weeks. |
| `hours.extension-and-scope` | pass | § 26.4 and the note: +1 ч for the break case and +2 ч for the daily-limit case; scope over trucks above 3500 kg, buses and self-employed taxi carriers, with tachograph and driver-card access on request. |

## Asset-vs-original comparison

Chapter 26 prints no figures, so the comparison is against the clause text and the shared motorway template
(the same one as batch 27): a light divider band, three lanes per side, the truck in the near right lane; the
rest-area scene adds a grey platform below the right carriageway with the truck on it, which is where the
clause's «место стоянки для отдыха» sits in the drawing. Renders in `.scratch/render/`, ink-centring in the
render manifest (dx 12 / dy 43 and dx 75 / dy 68 — the rest stop is right of centre by design, the same
offset direction as the batch-27 motorway scenes).

| asset | reference | verdict | fix applied |
|---|---|---|---|
| `scenes/hrs-truck-motorway.svg` | § 26 text (truck on a motorway) | template match | none |
| `scenes/hrs-rest-stop.svg` | § 26.3–26.4 text (parking place for rest) | template match | none |

## Fresh-context reviewer pass

A separate reviewer checked every item against the clause text and returned findings without editing. Verdict
APPROVE, 0 blocking findings. One minor finding fixed in this batch: the alt of the three forms using
`hrs-rest-stop` omitted the white front marker that the SVG draws and that the LICENSE row describes; the
marker is now mentioned, as in the `hrs-truck-motorway` alt. One nit needed no change: `themeId` stays
«Документы и обязанности» — the lesson is about the driver's duties, and a dedicated theme is not worth one
lesson.

The reviewer confirmed the subtle attribution in 26.4 (the 2-hour extension belongs to the second paragraph
of 26.2, the 9-hour daily limit, not to the weekly limit), option hygiene across all 12 forms, alt truthfulness
against the renders, registration (`order` 28 unique, `contentVersion` → `2026.12-batch28`), the coverage
mapping and the absence of bare clause or sign numbers in prose.

## Checked against the checklist

- 2 forms per item, different kinds; image and scenario forms carry an image and alt.
- Options unique in text and id, exactly one answer per form; unit suite green (96 tests).
- Alts describe the drawing only; no alt states the answer.
- Facts paraphrased from the clauses; no book, author or page named in tracked files.
- 2 new asset ids recorded in `src/content/assets/LICENSE.md`.
- Lesson registered, `themeId` `documents`, `order` 28; item ids use the `hours.` prefix.
- `npm run coverage:content`: chapter 26 «Нормы времени управления» 4/4 (was 0/4); total 171 of 198
  действующих clauses (86%).

## Not shipped in this batch

- The tachograph records, their storage and the fines are not taught: the chapter defines only driving and
  rest norms and the note defines who the section applies to and the access to the tachograph on request.
- Chapter 26 has no figures, so no reference pages were rendered for this batch.