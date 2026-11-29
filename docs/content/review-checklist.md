# Content review checklist

Per batch. A reviewer answers each line; anything unresolved blocks the commit.

## Rules
- [ ] Each fact matches the ПДД clause it claims; no invented detail, no unit slips.
- [ ] Wording is original paraphrase; no sentence reads like a quoted book line.
- [ ] No book title, author, or page reference anywhere in tracked files.
- [ ] Enforcement/regulatory divergence is either deferred or explicitly worded as a caveat.

## Items
- [ ] `concept` names the thing the item teaches; `explanation` is one line, Russian, ≥10 chars.
- [ ] ≥2 forms of different kinds; form ids unique inside the item.
- [ ] 3–4 options, unique texts, exactly one `answerId`.
- [ ] Distractors are plausible neighbours, not absurd, not a rephrasing of the answer.
- [ ] A learner who got it wrong can read the explanation and understand *why*.

## Images
- [ ] Image forms have `image` + `imageAlt`; alt describes the drawing, never the answer.
- [ ] Each new asset was compared side by side with the original figure (rendered locally, gitignored): shape family, colours, proportions, arrow/diagonal direction. Findings recorded in the review report.
- [ ] Every referenced asset file exists; each id is listed in `assets/LICENSE.md`.
- [ ] SVG ink centred in the box (the visual test asserts ±1px), Russian `<title>`.
- [ ] Signs follow GOST shape and colour; no book illustration traced.
- [ ] Scene drawings show the deciding detail (who is where, which signal is lit).

## Wiring
- [ ] Lesson registered in `lessons/index.ts`; `themeId` known; `order` set.
- [ ] Lesson has 4–8 items; every listed item exists and points back at the lesson.
- [ ] `contentVersion` bumped.
- [ ] `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run visual` all green.
