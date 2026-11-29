# Validation plan — every bit of shipped information

Every piece of shipped information (78 items × explanation/prompt/options/answers +
73 assets + alt texts) is validated at one of these layers. A fact is only trusted
when it has a citation; nothing is trusted from memory.

## Layer 1 — structure (automatic, `npm test`)

`tests/content/validate.test.ts`: unique ids, lessons own their items, ≥2 forms of
different kinds, 3–4 options, exactly one `answerId`, unique option texts,
image forms carry image + alt, every referenced asset exists and is in LICENSE.md.
Run on every change; also `npx tsc --noEmit` and `npm run lint`.

## Layer 2 — language purity (automatic, `npm test`)

Every shipped string (concept, explanation, prompt, option texts, all alts, lesson
and theme titles, SVG `<title>`) must contain no Latin or CJK letters except the
whitelist `STOP` (sign inscription), `P` (parking glyph), `ISOFIX`. This catches the
foreign-fragment corruption class found in batches 9–12 («继续», «damage», «Тrogать»).

## Layer 3 — facts (one fresh-context agent per lesson, sequential)

For each lesson file: an agent reads the lesson and greps `literature/extract/`
(the ПДД clause texts) and checks every claim — explanation, prompt, the correct
option, and that every distractor is genuinely wrong. Verdicts are recorded in
`docs/content/reviews/fact-check.md` with the extract line cited; FAILs are fixed
in the same change and the suite re-run. Facts whose legal status is contested
(cancelled stop-grounds list, alcohol-test refusal, fines) are not shipped — they
stay flagged in the lesson map until a legal source is chosen.

Status: lesson 1 checked (4 findings fixed: alt texts + one shape wording);
lessons 2–13 queued, one agent at a time.

## Layer 4 — asset shape (visual, compared against the figure, not memory)

`node .scratch/render-assets.mjs` renders every SVG to `.scratch/render/`; assets
are compared against the printed figure column in `.scratch/refs/` — sign appendix
files `pdd-commented-p122…p138`, marking appendix `p157…p164`, traffic-light pages
`pdd-commented-p57…p59` and `traffic-lights-p22…p23`. The comparison uses the ГОСТ
glyph column, never the photos on the same page (that is how sign 2.5 was misread
as a triangle+octagon; the real sign is the octagon alone). Each comparison is
recorded per asset in the batch review report with the page cited; the owner spot
checks the recorded verdicts for the sign/markings families.

Assets without a printed source (top-down scenes) have no "original" — they are
validated at layer 5 instead.

## Layer 5 — alt truthfulness (visual, noun-by-noun)

For every scenario and image option: the rendered asset is read and every noun in
the alt is checked against the picture (colour, lane, who is where, what is lit);
the alt must never state the answer. Alt edits accompany any asset redraw in the
same change.

## Layer 6 — the picture carries the answer (manual matrix)

Each scenario's deciding detail must be visible in the drawing (e.g. no vehicle on
the right for «помеха справа», the jam in the ego lane, the officer above the
carriageway). Recorded as a per-item row in the fact-check registry during layer 3.

## Layer 7 — UI regression

`npm run visual` (baselines are local and gitignored — owner re-baselines after any
intentional UI change) and the e2e suite including the axe audit of every screen.

## Release gate

Commit only when layers 1–2 are green in CI, the fact registry (layer 3) is complete
with citations, layer 4 verdicts are recorded for every sign/marking/light asset,
layer 5 is re-run for any asset changed since the last pass, and no book, author or
page name appears in tracked files (`git ls-files literature` stays empty).
