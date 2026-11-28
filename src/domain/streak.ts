import { localDate } from "./time";
import type { LocalDate, Streak, Timestamp } from "./types";

const DAY_MS = 86_400_000;

/** Whole days since the epoch for a calendar date, so DST cannot skew a gap. */
function dayNumber(date: LocalDate): number {
  return Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY_MS);
}

/**
 * Called when a session is finished. The first study day starts the streak at 1;
 * the next day extends it; any gap (or never having studied) restarts it at 1.
 * Finishing twice on the same day does not change it.
 */
export function bumpStreak(streak: Streak, now: Timestamp): Streak {
  const today = localDate(now);
  if (today === streak.lastStudyDate) return streak;
  const gap = dayNumber(today) - dayNumber(streak.lastStudyDate);
  return { current: gap === 1 ? streak.current + 1 : 1, lastStudyDate: today };
}
