import type {
  FormId,
  GradeResult,
  ItemId,
  ItemProgress,
  Timestamp,
} from "./types";

export const MINUTE = 60_000;
export const DAY = 24 * MINUTE;

/** Item-level ladder: wrong answer restarts at index 0. */
export const INTERVALS_MS = [
  10 * MINUTE,
  DAY,
  3 * DAY,
  7 * DAY,
  21 * DAY,
  60 * DAY,
  120 * DAY,
] as const;

/** Interval for a step, clamped to the last one. */
export function intervalFor(step: number): Timestamp {
  const index = Math.min(Math.max(step, 0), INTERVALS_MS.length - 1);
  return INTERVALS_MS[index] ?? INTERVALS_MS[INTERVALS_MS.length - 1] ?? DAY;
}

export function newItem(itemId: ItemId, now: Timestamp): ItemProgress {
  return { itemId, step: 0, dueAt: now, lapses: 0, passes: {} };
}

export function grade(
  state: ItemProgress,
  result: GradeResult,
  now: Timestamp,
  formId: FormId,
): ItemProgress {
  if (result === "wrong") {
    return {
      ...state,
      step: 0,
      dueAt: now + INTERVALS_MS[0],
      lapses: state.lapses + 1,
    };
  }
  const step = Math.min(state.step + 1, INTERVALS_MS.length - 1);
  return {
    ...state,
    step,
    dueAt: now + intervalFor(step),
    passes: { ...state.passes, [formId]: now },
  };
}

export function isDue(state: ItemProgress, now: Timestamp): boolean {
  return state.dueAt <= now;
}

/** Due items, oldest first. */
export function dueItems(
  items: Record<ItemId, ItemProgress>,
  now: Timestamp,
): ItemProgress[] {
  return Object.values(items)
    .filter((item) => isDue(item, now))
    .sort((a, b) => a.dueAt - b.dueAt || a.itemId.localeCompare(b.itemId));
}

/** Earliest upcoming due time, for the "nothing to do today" state. */
export function nextDueAt(
  items: Record<ItemId, ItemProgress>,
  now: Timestamp,
): Timestamp | null {
  const upcoming = Object.values(items)
    .map((item) => item.dueAt)
    .filter((due) => due > now);
  return upcoming.length === 0 ? null : Math.min(...upcoming);
}

/**
 * The form to ask: least recently passed, ties by list order. Unpassed forms are
 * preferred, so an item rotates through its forms instead of repeating one.
 */
export function pickForm(
  formIds: readonly FormId[],
  passes: Record<FormId, Timestamp>,
  exclude?: FormId,
): FormId {
  const candidates = formIds.filter((id) => id !== exclude);
  const pool = candidates.length === 0 ? formIds : candidates;
  const best = pool.reduce<FormId | undefined>(
    (chosen, id) =>
      chosen === undefined ||
      (passes[id] ?? -Infinity) < (passes[chosen] ?? -Infinity)
        ? id
        : chosen,
    undefined,
  );
  if (best === undefined) throw new Error("item has no forms");
  return best;
}
