# Learning Architecture — LearnToDrive V1

Task T6. Synthesizes `docs/research/anki.md`, `docs/research/duolingo.md` and `spec/SPEC.md`.
Date: 2026-11-28. The spec is the contract: nothing here re-opens an approved decision.

## SRS constants — verdicts

| Spec rule | Research verdict | Decision |
|---|---|---|
| Ladder `10m → 1d → 3d → 7d → 21d → 60d → 120d` | Anki's ease-2.5 growth and its 21-day young/mature boundary | **Keep.** A fixed ladder is legitimate for a small corpus; FSRS needs hundreds of reviews to fit. |
| Wrong → reset to `step 0`, due in 10 minutes | Matches Anki's default relearning step and SM-2's in-session repeat | **Keep.** |
| One in-session retry, reinserted 4 positions later | SM-2 repeats until correct; Duolingo re-asks mistakes at the lesson end | **Keep the cap of 1** — a deliberate deviation that protects the 3–5 minute session. |
| ≤15 due reviews + 6 new items | Anki caps reviews/day; Duolingo practice sets ≈10 | **Keep.** 6 new/day is well below Anki's default 20. |
| `learned` = ≥2 forms correct on ≥2 different local days | Anki has no equivalent (each form is its own card); Duolingo has no multi-form bar | **Keep** as the proof of knowledge. XP/streak never substitute for it. |
| Options shuffled every display | Undocumented at Duolingo; no evidence either way | **Keep** — prevents memorizing option position. |
| Streak ≥1 answered item; XP +1/answer, +5/session | Duolingo: any completed lesson extends the streak; XP is a habit counter | **Keep flat XP** (no difficulty weighting). |

## Lesson types and forms

| Form kind | Used for | What it proves |
|---|---|---|
| `image-to-text` | signs, markings | recognition: see → name/meaning |
| `text-to-image` | signs, markings | recall in the reverse direction: meaning → which sign |
| `scenario` | intersections, priority, lights | transfer: apply the rule in a road situation |
| `text` | speed, distance, procedures, fines | factual recall where an image adds nothing |

Image-first for signs/markings/intersections, text-first for numbers and procedures. A new item is introduced with its most concrete form (usually `image-to-text` or `text`) and is reviewed in the other forms later — that is how the two-form mastery bar gets satisfied by the schedule, not by a special rule.

## Session shape

Reviews first (oldest due first, cap 15), then the next lesson's unseen items (cap 6), one question at a time, instant feedback with the one-line explanation and the book/page source. Wrong → one retry later in the same session. The retry lands on a **different form** of the item when the item has one.

## Form selection (implementation rule — new, not a spec change)

The spec fixes item-level scheduling but does not say *which* form is asked. Anki schedules each form separately; ours shares one item-level interval, so an item could reach step 6 having only ever passed one form. Resolved without touching the ladder or the data model:

- Ask the item's **least-recently-passed form** first; ties broken by form id, so it is deterministic.
- The in-session retry uses a different form than the one just answered.
- The correct answer still records that form's timestamp in `passes`, so the mastery bar is evaluated exactly as specified.

Effect: every review of an item rotates through forms, so ≥2 forms on ≥2 days is reached naturally instead of by luck.

## Mastery and theme progress

An item is `learned` when ≥2 distinct forms have correct timestamps on ≥2 distinct local dates. Same-day pairs do not count. Theme mastery = learned/total, shown on the Themes screen; an empty theme shows 0/0 until its batch lands.

## Habit engine

Streak = consecutive local days with ≥1 answered item. XP = +1 per correct answer, +5 per completed session. Milestones at 7/30/100 days are allowed as offline, non-social celebration. Losing a streak must never look like losing knowledge: the streak resets, item progress never does.

## Known limits (accepted for V1)

- **Review clustering.** The ladder is exact and there is no fuzz, so all items of one lesson mature on the same day. Fine for the 18-item seed and required for clock-based e2e. Upgrade trigger: when the shipped corpus exceeds ~40 items, add a deterministic per-item offset derived from the item id (stable hash, not RNG) — that needs an owner decision because it changes due dates.
- **Backlog days exceed the time target.** 15 reviews + 6 new ≈ 21 questions ≈ 5–7 minutes. "3–5 minutes" is read as the *typical* day, not the catch-up day. Caps stay unchanged.
- **No streak slack.** Duolingo's published experiment shows grace days make streaks stickier; freezes are out of V1 scope by spec. V2 candidate.
- **No notifications.** Duolingo's habit loop depends on a daily reminder; a purely local reminder is a V2 candidate.
- **No interval fuzzer, no ease factor, no Hard/Easy ratings.** Two-button grading is fine per Anki's own FAQ.

## Open issues

None blocking. Form selection and the clustering trigger are recorded above for implementation in T10/T22; the three deferred items are V2 candidates.
