import { lessons, themes } from "../content/index";
import type { Lesson, Theme } from "../content/types";
import { themeProgress } from "../domain/mastery";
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

export type ThemeRow = { theme: Theme; learned: number; total: number };

/** Themes in curriculum order with learned/total from their lessons' items. */
export function themeRows(progress: Progress): ThemeRow[] {
  return [...themes]
    .sort((a, b) => a.order - b.order)
    .map((theme) => {
      const itemIds = lessons
        .filter((lesson) => lesson.themeId === theme.id)
        .flatMap((lesson) => lesson.itemIds);
      const { learned, total } = themeProgress(itemIds, progress);
      return { theme, learned, total };
    });
}
