---
name: content-extraction
description: Author a Russian driving-rules lesson batch for LearnToDrive from reference extracts. Use when adding or editing lessons in src/content, drafting items and forms, drawing sign/scene SVG assets, or when a content batch needs validation and a review handoff.
---

# Content extraction for LearnToDrive

One batch = one lesson file + assets + registration + validation. Read `docs/content/pipeline.md` and `docs/content/review-checklist.md` first; they hold the rules and the checklist.

## Hard rules

- Reference extracts live in `literature/` (gitignored). Tracked files never name a book, author, or page.
- Write original Russian paraphrase of the rule — never reproduce a source sentence.
- Verify each fact against the ПДД clause before writing it; flag enforcement divergence instead of shipping it.
- Assets are drawn from GOST shapes, never traced from a book illustration.

## Workflow

1. Read `docs/SPEC.md` (themes, MVP scope) and `literature/lesson-map.md` (facts + sources for the lesson).
2. Pick 4–8 facts for one theme in teaching order.
3. Write `src/content/lessons/lN-<slug>.ts` with a `Lesson` and `Item[]` matching `src/content/types.ts`:
   - item: `id`, `lessonId`, `concept`, `explanation` (one original Russian line), `forms`.
   - ≥2 forms per item with different `kind` (`image-to-text`, `text-to-image`, `scenario`, `text`).
   - 3–4 options per form, unique texts, exactly one `answerId`; distractors plausible, same family, never the answer rephrased.
   - image forms need `image` and `imageAlt` describing the drawing only — alt must not reveal the answer.
4. Draw assets under `src/content/assets/{signs,scenes,markings}/<id>.svg`: signs and markings use `viewBox="0 0 200 200"` with ink centred; top-down scenes use `viewBox="0 0 320 200`. Palette like the existing files, Russian `<title>`. Add every id to `src/content/assets/LICENSE.md`.
5. **Compare every asset with the original figure** — render your SVG next to the reference figure extracted from `literature/`; every render goes in `.scratch/` (gitignored), never inside the repo tree and never in the system temp folder. Match shape family, colours, proportions, and arrow/diagonal direction; fix the SVG. Record the comparison in `docs/content/reviews/<batch>.md`. Skipping this is a blocking issue: the learner memorises the silhouette.
6. Register in `src/content/lessons/index.ts` (`lessons` and `items`), set `themeId` and `order`, bump `contentVersion` in `src/content/version.ts`.
7. Validate: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run visual`. The content tests enforce every invariant and that referenced assets exist and are licensed; the visual test checks sign centring.
8. Self-review against `docs/content/review-checklist.md`, then hand the batch to a fresh reviewer with the lesson file, assets, and the fact list — reviewer returns findings, not edits.

## Pitfalls

- Copying a book sentence into `explanation` or an option.
- Drawing the wrong shape family (a square where the standard draws a circle, a diagonal in the wrong direction) instead of comparing with the original figure.
- Alt text that states the answer ("знак «Въезд запрещён»") instead of the shape.
- Distractor option texts that duplicate the answer text (the test fails on duplicates).
- New SVG referenced but not created, or created but not listed in `LICENSE.md`.
- Forgetting `lessons/index.ts` registration: items then become unreachable from any lesson.
