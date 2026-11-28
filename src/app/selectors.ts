import { lessons } from "../content/index";
import type { Lesson } from "../content/types";
import { dueItems, nextDueAt } from "../domain/srs";
import type { Progress, Timestamp } from "../domain/types";

export function dueCount(progress: Progress, now: Timestamp): number {
  return dueItems(progress.items, now).length;
}

/** The next lesson in curriculum order that still has unseen items. */
export function nextLesson(progress: Progress): Lesson | null {
  for (const lesson of [...lessons].sort((a, b) => a.order - b.order)) {
    if (lesson.itemIds.some((id) => progress.items[id] === undefined))
      return lesson;
  }
  return null;
}

/** Earliest upcoming review, or null when everything is done for now. */
export function nextReview(
  progress: Progress,
  now: Timestamp,
): Timestamp | null {
  return nextDueAt(progress.items, now);
}
