# User Stories — LearnToDrive V1

Task T8. Maps the spec's screens and rules to stories. No new scope: every story below is implementable inside `spec/SPEC.md`.
Date: 2026-11-28. Screens: Today, Session, Summary, Themes, Settings.

## 1. First run

**As a person who has never driven, I want one obvious action on the first launch, so that I start learning without configuring anything.**

- Today shows streak 0, XP 0, due 0, and the next lesson title «Первые знаки: запрет и приоритет».
- Primary CTA: «Начать первый урок». No onboarding wizard, no tutorial modal.
- The lesson is 6 items; each shows a sign, a prompt, 3–4 options.
- After the last item I see the Summary; reloading the app keeps everything.

## 2. Daily session

**As a learner with a few minutes a day, I want Today to tell me exactly what today costs, so that starting is a decision of zero effort.**

- Today shows: streak, XP, number of due reviews, next lesson title.
- CTA «Продолжить» starts reviews first, then new items.
- Nothing due and nothing new → «На сегодня всё» plus the next review date, and the CTA is disabled.
- Session header shows progress (3/9); exit asks for confirmation and keeps answered items.

## 3. Answering and getting feedback

**As a learner, I want to know immediately whether I was right and why, so that the correction lands in the moment.**

- Option chosen → instant correct/incorrect state (`role="status"` announced), one-line explanation, book + page as the source.
- Options are shuffled every time, so position never carries information.
- The same item is asked in the form I have not passed recently; the retry uses a different form.

## 4. Wrong answer

**As a learner who answers wrong, I want the same fact back later in this session, so that I recall it instead of copying what I just saw.**

- Wrong → the item is reinserted 4 positions later, at most once per session, in a different form.
- The wrong answer resets the item's interval to 10 minutes and increments lapses.
- A correct retry schedules tomorrow; a second wrong in the same session leaves it at 10 minutes.
- The retry never makes the item "learned" — mastery still needs another day.

## 5. Review day

**As a learner returning after several days, I want overdue reviews to resume oldest-first, so that knowledge I built is not re-taught or erased.**

- Due items come back oldest-first, capped at 15.
- Item steps, pass timestamps and lapses are untouched by time passing.
- The streak breaks, item progress does not.
- Today shows the real due count, not a truncated one.

## 6. Seeing mastery

**As a learner, I want Themes to show learned/total per theme, so that progress reads as knowledge, not points.**

- An item counts as learned only after ≥2 forms were answered correctly on ≥2 different local days.
- Theme progress bar = learned/total; a theme with no shipped content shows 0/0.
- XP and streak appear on Today only, never presented as proof of knowledge.

## 7. Export, import, reset

**As a single-device owner, I want my progress to survive a browser wipe, so that months of repetition are not lost.**

- Settings → «Скачать прогресс» produces one JSON file with app name, schema version, export date, content version, progress.
- Import validates shape and item ids before replacing anything; an invalid file errors and changes nothing.
- Reset requires two confirmations; afterwards the app starts fresh.
- Corrupt stored data is kept under a backup key and Today shows a notice; the app never silently wipes it.

## 8. Offline

**As a learner on a train or in a parking lot without signal, I want the app to work, so that the habit does not depend on connectivity.**

- After the first visit the app installs and loads offline: shell, lesson content, SVG assets.
- Answers persist locally; nothing is sent anywhere.
- A content update applies on the next launch, never mid-session.
