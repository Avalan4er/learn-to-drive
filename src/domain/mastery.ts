import { localDate } from "./time";
import type { ItemId, ItemProgress, Progress } from "./types";

/**
 * An item is learned when two different forms were answered correctly on two
 * different local days. Two forms on the same day is not enough, and neither is
 * one form repeated across days (only the latest pass per form is kept).
 */
export function isLearned(item: ItemProgress): boolean {
  const passes = Object.values(item.passes);
  if (passes.length < 2) return false;
  const days = new Set(passes.map((ts) => localDate(ts)));
  return days.size >= 2;
}

export type ThemeProgress = { learned: number; total: number };

/** Mastery of a theme by its item ids; items without progress count as not learned. */
export function themeProgress(
  itemIds: readonly ItemId[],
  progress: Progress,
): ThemeProgress {
  const learned = itemIds.filter((id) => {
    const item = progress.items[id];
    return item !== undefined && isLearned(item);
  }).length;
  return { learned, total: itemIds.length };
}
