# Research: Duolingo — LearnToDrive

Task T5. Validates and refines `spec/SPEC.md`; it does not re-open approved decisions and adds no scope.

## 1. How Duolingo works

Courses are a single linear path — the branching tree was removed in the August 2022 redesign (verified via Wikipedia). Path = sections → units → lesson tiles; the unit label shows section and unit, and tapping it lets you revisit completed sections. Progress per section is the **Duolingo Score** (0–160, CEFR-aligned), replacing the old crown. A tile offers a new lesson (+35 XP), a quick review once completed (5 XP), and **Legendary** (40 XP, harder, no hints, tile turns gold). The **Practice tab** (free since Feb 2026) offers Mistakes ("You'll review 10 mistakes in this practice set"), Words, Speak, Listen; other modes include Stories, DuoRadio, timed Side Quests and Match Madness. Free learners spend **Energy** (renamed from Hearts) on wrong answers; subscriptions get unlimited energy (refill rules unverified). The **streak** counts consecutive days with ≥1 completed lesson; milestones (7/30/100/365) get a Fire Duo animation; two Streak Freezes can be equipped with gems. Weekly **Leagues** rank ~30 learners by XP, matched by study habits and time zone; **Badges** and a Monthly Goal track achievement quests; Friends Quests add social weekly challenges. **Notifications**: a multi-armed-bandit algorithm picks each learner's daily push message (verified via Wikipedia).

## 2. Lesson structure and repetition mechanics

Lessons mix new material with already-seen material. Wrong answers are re-asked *at the end of the lesson* — deliberately delayed so the repeat is spaced, not immediate (verified, Dear Duolingo). Personalized practice picks review content across the whole path by spaced repetition plus accuracy; stated heuristics: retest wrong answers sooner, mature ones later, practice right before forgetting, keep it active recall. Feedback is instant — green "Correct!" / red "Incorrect" with the correct form; **Explain My Answer** adds a personalized rule explanation on tap (free for all since Jan 2026). Legendary strips hints — Duolingo's closest thing to a mastery test.

Verified vs hearsay. Redesign dated Aug 2022, not 2023 (Wikipedia). Streak separated from the daily goal so *one lesson* extends it (verified, blog Nov 2020); the XP-denominated goal shown today is hearsay. Removal of the old per-skill strength bar: hearsay — no reachable page states it; current posts describe node-based review lessons instead. Option shuffling: undocumented anywhere reachable — hearsay. Streak Repair, energy refill: hearsay. `duolingo.com/help`, `support.duolingo.com` (incl. its API), `duolingo.com/approach`, and blog archive/tag pages render client-side; fetched, empty — not cited.

## 3. User stories

- **As a daily learner, I want Today to show streak, XP, due count and the next lesson with one CTA, so that the habit costs no decision.** AC: empty day shows "На сегодня всё" + next review time; ≥1 answered item extends the streak (Duolingo: any lesson counts).
- **As a learner, I want instant feedback with the correct form and the one-line explanation after every answer, so that correction lands in the moment.** AC: announced via `role="status"`; explanation always visible (Duolingo's deeper explanation is opt-in; ours stays one line).
- **As a learner who answers wrong, I want the item back later in the session, so that I recall instead of copy what I just saw.** AC: reinserted 4 positions later, once per session; wrong resets to 10 minutes — Duolingo's delayed end-of-lesson mistakes review is the same pattern.
- **As a learner taking a break week, I want overdue reviews to resume oldest-first, so that what I built isn't erased.** AC: item progress untouched; streak lost but knowledge intact.
- **As a learner who lost a streak, I want Today to invite a restart without guilt, so that the habit engine resets cheaply.** AC: streak shows 0, no item penalty, no nagging UI — Duolingo's data shows a broken streak de-motivates, so losing it must never look like losing knowledge.
- **As a learner, I want Themes to show learned/total per theme, so that mastery reads as knowledge, not points.** AC: learned = ≥2 forms correct on ≥2 different local days; XP/streak never presented as proof.

## 4. What to borrow / what to avoid

**Borrow:** streak extended by any completed session (verified: 7-day streak users are 3.6× likelier to finish the course); milestone celebrations at 7/30/100 — cheap, offline, non-social; instant feedback + rule line; mistakes resurfacing (spec's in-session retry = immediate half, 10-minute reset = spaced half); short lessons, capped review sets (~10); visible mastery progress per theme.

**Avoid:** Hearts/Energy — monetization that punishes wrong answers; here wrong answers are pedagogy. Leagues, Leaderboards, Friends Quests — forbidden (accounts, network, social). Gems; timed challenges — speed rewards performance, not recall. Difficulty-weighted XP — ours stays flat (+1/+5) so XP is a habit counter, not a number to chase. A streak freeze is the one gamification worth a non-social analogue: Duolingo's published experiment shows "slack" makes streaks more persistent (+0.38% active learners).

**Spec cross-check.** ≤15 reviews + 6 new: Duolingo keeps review sets ~10 and lessons brief — **supports**, keep. XP/streak as habit engine: **supports**; streak at ≥1 item matches the ≥1-lesson rule — keep. Instant one-line feedback: **strongly supports**. Option shuffling: undocumented at Duolingo — **neutral**, keep spec (prevents memorizing option position). Image-first vs text-first: Duolingo is mostly text-first; its scene/listening multiple-choice gives no evidence either way — keep spec. Mastery ≥2 forms/≥2 days: Duolingo has no equivalent; Legendary supports "verify under difficulty" but never multi-form or multi-day — **keep** spec's bar. Wrong → 10 min + one retry: **supports** delayed retesting; the one-retry cap is a deliberate deviation that protects short sessions.

**Flagged as questionable.** (1) The freeze ban contradicts Duolingo's verified flexibility research — a grace day is one rule, fully offline; settle in T6, not in code. (2) No notifications (assumption 7): Duolingo's habit loop leans on a personalized daily reminder; a local reminder is a V2 candidate, not a V1 gap. (3) Worst-case session 15+6 ≈ 21 questions exceeds the 3–5 min target (Duolingo caps practice at ~10): keep both caps, but read "3–5 minutes" as the typical day, not the backlog day.

## Sources read

- Practice hack: how to review previous lessons (sections, units, revisiting): https://blog.duolingo.com/how-to-review-lessons-on-duolingo/
- 7 ways to switch up your practice (lesson types, XP values, Legendary, Side Quests, Match Madness): https://blog.duolingo.com/ways-to-practice-in-duolingo/
- Practice tab guide (free Mistakes/Words/Speak/Listen; 10-mistake sets): https://blog.duolingo.com/guide-to-duolingo-practice-hub/
- Dear Duolingo: spaced repetition (mistakes re-reviewed at lesson end; personalized selection; pacing tips): https://blog.duolingo.com/spaced-repetition-for-learning/
- Improving the streak (one lesson extends the streak; goal/streak separated): https://blog.duolingo.com/improving-the-streak/
- Habit-building research behind the streak (loss aversion, milestones, freezes): https://blog.duolingo.com/how-duolingo-streak-builds-habit/
- How Duolingo Leaderboards work (weekly leagues, matching, opt-out): https://blog.duolingo.com/duolingo-leagues-leaderboards/
- Introducing Friends Quests (weekly quests, Monthly Goal points, badges): https://blog.duolingo.com/friends-quests/
- How the Duolingo Score tracks progress (0–160, CEFR): https://blog.duolingo.com/duolingo-score/
- Explain My Answer is now free (instant Correct!/Incorrect + explanation): https://blog.duolingo.com/explain-my-answer-now-free/
- Wikipedia — Duolingo (Aug 2022 linear path, leagues, badges, streak, bandit notifications, Energy formerly Hearts): https://en.wikipedia.org/wiki/Duolingo
- Unreachable, fetched, empty/404 (not cited as evidence): https://duolingo.com/help, https://support.duolingo.com/hc/en-us and its API, https://duolingo.com/approach, https://blog.duolingo.com/archive, https://blog.duolingo.com/duolingo-app-redesign/
