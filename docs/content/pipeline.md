# Content pipeline

How a lesson batch gets from a reference book into `src/content`. One batch = one lesson file + its assets + registration + validation.

## Sources and the no-copy rule

Reference books are read locally and their extracts stay in `literature/` (gitignored). Tracked files — content, docs, tests, comments — must never mention a book title, author, or page number. What ships is **original Russian paraphrase** of a rule, written from understanding, not from a copied sentence.

- Facts are short (roughly 25 words), one rule per item.
- Every fact is checked against the ПДД clause it comes from before it is written.
- Enforcement nuance (how cameras or police actually treat a rule) is flagged in `literature/lesson-map.md`, not shipped unless worded as a separate caveat.
- Drawn assets follow GOST shapes; no book illustration is copied or traced. Each asset gets a line in `src/content/assets/LICENSE.md`.

## Steps for one batch

1. **Pick facts** from `literature/lesson-map.md` for one theme, 4–8 items, in teaching order.
2. **Draft items** in `src/content/lessons/lN-<slug>.ts`: `Lesson` + `Item[]` following `src/content/types.ts`.
   - 2+ forms per item, with different `kind`s (`image-to-text`, `text-to-image`, `scenario`, `text`).
   - 3–4 options per form, exactly one `answerId`, unique option texts.
   - Image forms need `image` and `imageAlt`; alt text describes the drawing only, never the answer.
   - `explanation` is one original line shown after every answer.
   - Distractors are plausible neighbours of the same family (a similar sign, a reversed obligation), never obviously absurd, and never a rephrasing of the answer.
3. **Draw assets** in `src/content/assets/{signs,scenes,markings}/<id>.svg`: signs and markings use `viewBox="0 0 200 200"` with the ink centred in the box; top-down scenes use `viewBox="0 0 320 200"`. Palette consistent with existing assets, `<title>` in Russian. Add each id to `src/content/assets/LICENSE.md`.
4. **Compare each asset with the original figure — mandatory.** Render the new SVG and the reference figure of the same sign/marking side by side (extract the figure as an image from `literature/`; every render goes in `.scratch/`, which is gitignored — never inside the repo tree, never in the system temp folder). Compare the shape family (circle vs square vs triangle vs octagon), border and field colours, proportions, and the direction of any arrow or diagonal, then fix the SVG until it matches. A learner memorises the silhouette, so a wrong shape is a rule error, not a cosmetic one. Record the per-asset comparison in the review report (`docs/content/reviews/<batch>.md`); an asset that was never compared is a blocking issue.
5. **Register** the lesson and items in `src/content/lessons/index.ts`, set `Lesson.order` and `themeId`, and bump `contentVersion` in `src/content/version.ts`.
6. **Validate**: `npm test`, `npx tsc --noEmit`, `npm run lint`. The content test enforces every invariant above and that each referenced asset file exists and is licensed.
7. **Review**: run `npm run visual` and read the new screenshots (sign geometry centred, alt text truthful, prompt readable at 360px). Then the checklist below.
8. **Commit** the batch as one commit; update `tasks/todo.md` and the lesson map.

## Handoff to a reviewing agent

Give the reviewer: the lesson file, the asset files, the fact list from `literature/lesson-map.md`, and this checklist. The reviewer returns findings, not edits.
