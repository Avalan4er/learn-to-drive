import { localDate } from "../domain/time";
import type { ItemProgress, Progress, Timestamp } from "../domain/types";

export const PROGRESS_KEY = "ltd.v1.progress";
export const SCHEMA_VERSION = 1;

export type LoadResult = { progress: Progress | null; corrupted: boolean };

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isItemProgress(value: unknown): value is ItemProgress {
  if (!isRecord(value)) return false;
  if (typeof value.itemId !== "string") return false;
  if (typeof value.step !== "number" || !Number.isInteger(value.step))
    return false;
  if (typeof value.dueAt !== "number") return false;
  if (typeof value.lapses !== "number" || !Number.isInteger(value.lapses))
    return false;
  if (!isRecord(value.passes)) return false;
  return Object.values(value.passes).every((ts) => typeof ts === "number");
}

/** Strict shape check for stored and imported progress; returns null when invalid. */
export function parseProgress(raw: unknown): Progress | null {
  if (!isRecord(raw)) return null;
  if (raw.schemaVersion !== SCHEMA_VERSION) return null;
  if (typeof raw.contentVersion !== "string") return null;
  if (typeof raw.xp !== "number" || !Number.isInteger(raw.xp)) return null;
  if (
    typeof raw.sessionsCompleted !== "number" ||
    !Number.isInteger(raw.sessionsCompleted)
  ) {
    return null;
  }
  const streak = raw.streak;
  if (!isRecord(streak)) return null;
  if (typeof streak.current !== "number" || !Number.isInteger(streak.current))
    return null;
  if (typeof streak.lastStudyDate !== "string") return null;
  if (!isRecord(raw.items)) return null;

  const items: Record<string, ItemProgress> = {};
  for (const [itemId, item] of Object.entries(raw.items)) {
    if (!isItemProgress(item) || item.itemId !== itemId) return null;
    items[itemId] = item;
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    contentVersion: raw.contentVersion,
    items,
    streak: { current: streak.current, lastStudyDate: streak.lastStudyDate },
    xp: raw.xp,
    sessionsCompleted: raw.sessionsCompleted,
  };
}

/**
 * Reads progress. Corrupt data is moved to a backup key and never silently wiped;
 * `corrupted` tells the UI to show the notice.
 */
export function loadProgress(storage: Storage = localStorage): LoadResult {
  const raw = storage.getItem(PROGRESS_KEY);
  if (raw === null) return { progress: null, corrupted: false };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    parsed = null;
  }
  const progress = parseProgress(parsed);
  if (progress) return { progress, corrupted: false };

  storage.setItem(`${PROGRESS_KEY}.corrupt.${Date.now()}`, raw);
  storage.removeItem(PROGRESS_KEY);
  return { progress: null, corrupted: true };
}

export function saveProgress(
  progress: Progress,
  storage: Storage = localStorage,
): void {
  storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

/** Backup keys left behind by corrupt-data recovery. */
export function corruptKeys(storage: Storage = localStorage): string[] {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(`${PROGRESS_KEY}.corrupt.`)) keys.push(key);
  }
  return keys;
}

/** Empty state for a fresh install or a reset. */
export function emptyProgress(
  contentVersion: string,
  now: Timestamp,
): Progress {
  return {
    schemaVersion: SCHEMA_VERSION,
    contentVersion,
    items: {},
    streak: { current: 0, lastStudyDate: localDate(now) },
    xp: 0,
    sessionsCompleted: 0,
  };
}
