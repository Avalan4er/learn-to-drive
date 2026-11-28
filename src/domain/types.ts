/** Domain types only. The domain imports nothing outside this folder. */

export type ItemId = string;
export type LessonId = string;
export type ThemeId = string;
export type FormId = string;

/** Epoch ms. */
export type Timestamp = number;

/** Local calendar date, YYYY-MM-DD. */
export type LocalDate = string;

export type GradeResult = "correct" | "wrong";

export type ItemProgress = {
  itemId: ItemId;
  /** Index into INTERVALS_MS, 0..6. */
  step: number;
  dueAt: Timestamp;
  lapses: number;
  /** formId -> latest correct timestamp. */
  passes: Record<FormId, Timestamp>;
};

export type Streak = {
  current: number;
  lastStudyDate: LocalDate;
};

export type Progress = {
  schemaVersion: 1;
  contentVersion: string;
  items: Record<ItemId, ItemProgress>;
  streak: Streak;
  xp: number;
  sessionsCompleted: number;
};

export const XP_PER_CORRECT = 1;
export const XP_PER_SESSION = 5;
