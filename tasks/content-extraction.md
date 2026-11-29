# Content extraction plan — lessons 4–13

Full extraction of the remaining themes from `literature/lesson-map.md` into `src/content`.
One batch = one lesson file + its assets + registration + validation + review report
(`docs/content/pipeline.md`). Owner approved the command batch up front; the rest of the run
uses only file tools, so no further approvals are needed.

## Batches (curriculum order, themes from `docs/SPEC.md`)

Shipped order differs from the draft below: intersections-extra was saved for the last batch, and every
lesson carries exactly six items so the daily session length stays fixed.

| Batch | Lesson file | Theme | Items | Shipped assets |
|---|---|---|---|---|
| 3 | `l4-markings-first.ts` | marking | 6 | markings 1.1, 1.2, 1.3, 1.12, 1.14, 1.17, 1.26 + scenes solid-line, waffle-jam, parking-conflict |
| 4 | `l5-signs-zone.ts` | signs | 6 | signs 4.3, 1.22, 1.34.1 + scenes zones-end, sign-side, zone-prime |
| 5 | `l6-lights-extra.ts` | lights | 6 | scenes tl-arrow-left, tl-arrow-off, tl-arrow-outline, tl-ped-info, tl-reversible-x, tl-ped-silhouette |
| 6 | `l7-speed-limits.ts` | speed | 6 | sign 5.1 + scenes living-zone, tow-trailer, overtake-gap, animals-road |
| 7 | `l8-maneuvers.ts` | maneuvers | 6 | sign 3.20 + scenes overtake-blocked, overtaking-me, railroad-crossing, left-shoulder, forced-stop |
| 8 | `l9-parking.ts` | parking | 6 | scenes stop-near-solid, stop-before-zebra, sidewalk-parking, parking-two-rows, rest-area |
| 9 | `l10-documents.ts` | documents | 6 | scenes document-check, child-front-seat, night-vest, belt-and-helmet |
| 10 | `l11-inspection.ts` | inspection | 6 | scenes officer-car, trunk-search, exit-car |
| 11 | `l12-accident.ts` | accident | 6 | scenes accident-scene, accident-triangle, accident-injured, accident-objects |
| 12 | `l13-intersections-extra.ts` | intersections | 6 | scenes cross-yellow, cross-jam, cross-tram, cross-main-change, yard-exit |

Every batch keeps the shipped invariants: ≥2 forms of different kinds per item, 3–4 options with
unique texts and one `answerId`, image forms carry `image` + truthful `imageAlt`, one original
paraphrase `explanation` line, `asset-vs-original` comparison recorded in
`docs/content/reviews/batch<N>.md`, each asset id added to `src/content/assets/LICENSE.md`,
lesson registered in `src/content/lessons/index.ts`, `contentVersion` bumped.

## Facts excluded or caveated

- Enforcement/regulatory nuance (camera reading of yellow, МВД stop grounds, alcohol-refusal advice,
  parking fines) ships only as an explicit caveat or is deferred — see lesson-map flags.
- `pdd-fingers` page references are unverified → facts from it are re-checked in the ПДД text extract
  before shipping.
- Parking width «2.25 см» unit ambiguity and truncated signs/markings passage → not shipped as-is.
- Ticket bank PDF has no text layer → out of scope.

## Unattended mechanics

- **Approved before the run**: reference renders + text extracts (`literature/extract/`,
  `.scratch/refs/`), asset renderer `.scratch/render-assets.mjs`, and one automation.
- **Automation `content-verify`** (every 10 min, expires 8 h): renders every asset to
  `.scratch/render/` with ink-centring numbers, then runs `lint`, `tsc --noEmit`, `npm test`,
  `npm run e2e`, and reports a short summary back to this session. Sends only when the result
  changed or something failed.
- **Git stays with the owner**: no unattended commits. Work lands uncommitted; owner runs
  `npm run visual:update` (baselines are local and gitignored), reviews the diff and commits one
  commit per batch.

## Definition of done for the extraction

1. `npm test` content validation green; `npx tsc --noEmit` and lint clean (verified by the automation).
2. e2e Today assertions unaffected: lessons 1 and 2 keep curriculum order 1–2, so «Новый урок: …» and
   the review count stay as asserted. Themes counts are derived from the content in `Themes.test.tsx`.
3. Every new asset compared with the reference figure or the clause wording, result recorded in the
   batch review report.
4. Review per batch by the author (fresh read of the file, assets and extracts) — a separate reviewer
   subagent was declined by the owner, so findings are recorded in the report and fixed in the same batch.
5. `tasks/todo.md` checkpoint C6 updated; `literature/lesson-map.md` stays the working backlog.
6. Owner still owes two steps: `npm run visual:update` (baselines are local and gitignored) and one
   commit per batch.
