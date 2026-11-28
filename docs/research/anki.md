# Research: Anki — LearnToDrive

Task T4. Validates and refines `spec/SPEC.md`; it does not re-open approved decisions and adds no scope.

## 1. How Anki works

Anki stores **notes** (a collection of fields) and generates **cards** from a note type's templates: one note can yield several cards (front→back, reversed, cloze). Cards live in **decks**, a tree (`Chinese::Hanzi`), and each deck carries its own scheduling options. A card is in one of four states: **New** (never studied), **Learning** (recently seen, short same-day steps), **Review** (graduated — *young* under 21 days, *mature* 21 days or more), and **Relearn** (failed at the review stage). The study screen gathers today's New/Learning/Due for the selected deck, shows the question, reveals the answer on demand, then asks for a rating: **Again** (wrong, or couldn't recall — about 5–20% of answers), **Hard** (correct, with hesitation), **Good** (the common button, 80–95%), **Easy** (correct with no effort). Every button displays the interval it would give, so the learner sees the schedule. Finishing the learning steps *graduates* a card into the review ladder. A small random "fuzz" stops cards introduced together from maturing on the same day; overdue reviews are shown oldest-first, and the time actually waited is factored into the next interval.

## 2. SRS mechanics

**SM-2** (Wozniak, 1990): `I(1)=1`, `I(2)=6`, `I(n)=I(n-1)*EF`, where the E-Factor starts at 2.5, is adjusted from a 0–5 response quality, and never drops below 1.3. Quality below 3 restarts the item's intervals; items graded below 4 are repeated *inside the same session* until they score at least 4. Anki keeps SM-2's multiplicative growth (starting ease 2.5, Easy bonus ×1.3, Hard ×1.2, Again resets the interval and drops ease by 20 points) but replaces SM-2's six grades with four buttons, controls initial acquisition with learning steps instead of punishing new-card failures, and caps growth at **maximum interval** (default 100 years).

**FSRS** replaces ease with a per-card **memory state**: retrievability **R** (probability of recall right now), stability **S** (days for R to fall from 100% to 90%), difficulty **D** (how hard stability is to increase). Parameters are fitted by machine learning to the user's own review history; the only knob is **desired retention** (default 90%, reasonable 70–97%) — higher retention means shorter intervals and more reviews per day. Ratings move the state: Again drops stability sharply and raises difficulty; Hard leaves stability roughly flat and raises difficulty; Good raises stability; Easy raises stability sharply and lowers difficulty. A wrong answer sends the card through relearning steps, then a fresh interval with a 1-day minimum. FSRS needs a few hundred reviews to fit its parameters and misreports intervals if you press Hard for a card you actually forgot.

## 3. User stories

- **As a daily learner, I want to see today's due count before I start, so that I know what the session costs.** AC: due = items with `dueAt <= now`; nothing due → "На сегодня всё" plus the next review time.
- **As a first-time user, I want one obvious action, so that I start without configuring anything.** AC: first run offers "Начать первый урок"; the summary shows correct/wrong, XP, and the next due date.
- **As a learner, I want the schedule to be visible after each answer, so that I trust it.** AC: the summary names each item's next review day (Anki prints an interval on every button; we show it once, in the summary).
- **As a learner who answers wrong, I want the item back in the same session, so that the correction lands immediately.** AC: wrong → reinserted 4 positions later, at most once per session; a correct retry schedules the next day.
- **As a learner who skipped several days, I want reviews to resume rather than restart, so that known rules aren't re-taught.** AC: overdue items return oldest-first, progress untouched, no reset.
- **As a single-device owner, I want export and import, so that a browser data wipe doesn't destroy history.** AC: export → reset → import restores state exactly; an invalid import changes nothing.

## 4. What to borrow / what to avoid

**Borrow:** item-level scheduling with a fixed graduated ladder; "failure resets, then a short same-day step" as the wrong-answer path; reviews before new items; a daily review cap; withholding new items when behind on reviews (Anki does exactly this); tracking each form separately from the schedule — Anki's manual warns that merging recognition and production into one schedule reviews at a non-optimal time; export as a full-state backup, like Anki's `.colpkg`, which replaces the collection on import.

**Avoid:** FSRS — it needs hundreds of reviews to fit parameters, and an 18-item corpus with two buttons gives it nothing to learn from; Hard/Easy ratings and an ease factor — Anki's manual and its FSRS FAQ both say Again+Good alone work, sometimes better; note types, card templates and deck trees — content is authored as TS modules, and themes are display units, not scheduling units; sibling burying — we deliberately re-show the same item; leeches and suspension — Anki tags a card a leech at 8 lapses and suspends it, which needs UI we don't ship; AnkiWeb sync, accounts and shared decks — forbidden by the spec; interval fuzz — it breaks deterministic tests.

**Spec cross-check.** Ladder `10m → 1d → 3d → 7d → 21d → 60d → 120d`: growth ratios ≈ Anki's ease-2.5 behaviour, and 21 days is Anki's young/mature boundary — **keep**; a fixed ladder is legitimate for a small corpus. Wrong → 10 minutes: matches Anki's default relearning step and SM-2's in-session repeat — **keep**, and the same-day retry must not count toward mastery (the two-day rule already prevents it). One in-session retry: SM-2 repeats until the answer is right, Anki can repeat many times — **keep the cap of 1** as a deliberate deviation that protects the 3–5 minute session. Two forms on two different days: Anki never expresses this, and schedules each form as its own card, whereas our forms share one item-level interval — **keep for V1**, but note the divergence: an item can reach step 6 having passed only one form; settle it in T6 (`docs/learning-architecture.md`), not in code. 15-review cap with 6 new items: Anki caps reviews per day and stops introducing new cards when the limit is hit — **keep**; 6 new/day is well below Anki's default 20, which is the right direction for a short session.

**Flagged as questionable:** determinism. Anki deliberately scatters cards so a day's new items don't all mature together; with 6 new items and a fixed ladder, every future review of one lesson lands on the same day, so the daily load clusters. Keep it deterministic for the e2e clock tests, and revisit only once the curriculum grows past the MVP seed.

## Sources read

- Anki manual — Getting Started (cards, decks, notes, card states): https://docs.ankiweb.net/manual/getting-started.md
- Anki manual — Studying (answer buttons, fuzz, display order, falling behind): https://docs.ankiweb.net/manual/studying.md
- Anki manual — Deck Options (learning steps, lapses, daily limits, maximum interval, starting ease, FSRS retention): https://docs.ankiweb.net/manual/deck-options.md
- Anki FAQ — What spaced repetition algorithm does Anki use? (SM-2 vs Anki vs FSRS): https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md
- Anki FAQ — Due times after a break: https://docs.ankiweb.net/faqs/due-times-after-a-break.md
- Anki FAQ — Frequently asked questions about FSRS: https://docs.ankiweb.net/faqs/frequently-asked-questions-about-fsrs.md
- Anki manual — Leeches: https://docs.ankiweb.net/manual/leeches.md
- Anki manual — Exporting (`.colpkg` / `.apkg` import behaviour): https://docs.ankiweb.net/manual/exporting.md
- FSRS introduction (DHP model, stability, difficulty, desired retention): https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS
- SM-2 algorithm, P. Wozniak, 1990 (archived): https://web.archive.org/web/20150101000000/https://www.supermemo.com/english/ol/sm2.htm
- Spaced repetition background (Ebbinghaus, Leitner, expanding intervals): https://en.wikipedia.org/wiki/Spaced_repetition
