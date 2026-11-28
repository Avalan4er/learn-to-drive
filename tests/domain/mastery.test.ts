import { describe, expect, test } from "vitest";
import { isLearned, themeProgress } from "../../src/domain/mastery";
import type { ItemProgress, Progress } from "../../src/domain/types";

/** Noon local time, so the calendar day is unambiguous in any timezone. */
function day(n: number): number {
  return new Date(2026, 0, n, 12, 0, 0).getTime();
}

function item(passes: Record<string, number>, step = 3): ItemProgress {
  return { itemId: "sign.3.1", step, dueAt: day(20), lapses: 0, passes };
}

function progressOf(items: Record<string, ItemProgress>): Progress {
  return {
    schemaVersion: 1,
    contentVersion: "2026.11",
    items,
    streak: { current: 0, lastStudyDate: "2026-01-15" },
    xp: 0,
    sessionsCompleted: 0,
  };
}

describe("isLearned", () => {
  test("two forms on the same day is not learned", () => {
    expect(isLearned(item({ "f-image": day(15), "f-text": day(15) }))).toBe(
      false,
    );
  });

  test("two forms on two different days is learned", () => {
    expect(isLearned(item({ "f-image": day(15), "f-text": day(16) }))).toBe(
      true,
    );
  });

  test("one form across days is not learned", () => {
    expect(isLearned(item({ "f-image": day(16) }))).toBe(false);
  });

  test("no passes is not learned", () => {
    expect(isLearned(item({}))).toBe(false);
  });

  test("a same-day retry never makes an item learned", () => {
    const retry = item({ "f-image": day(15), "f-scenario": day(15) });
    expect(isLearned(retry)).toBe(false);
  });

  test("three forms spread over two days is learned", () => {
    expect(
      isLearned(
        item({ "f-image": day(15), "f-text": day(18), "f-scenario": day(15) }),
      ),
    ).toBe(true);
  });

  test("only the latest pass per form counts", () => {
    expect(isLearned(item({ "f-image": day(18), "f-text": day(18) }))).toBe(
      false,
    );
  });

  test("a midnight boundary splits days", () => {
    const before = new Date(2026, 0, 15, 23, 59, 0).getTime();
    const after = new Date(2026, 0, 16, 0, 1, 0).getTime();
    expect(isLearned(item({ "f-image": before, "f-text": after }))).toBe(true);
  });
});

describe("themeProgress", () => {
  const ids = ["a", "b", "c", "d"];

  test("counts learned items over the theme's total", () => {
    const progress = progressOf({
      a: item({ "f-image": day(15), "f-text": day(16) }),
      b: item({ "f-image": day(15), "f-text": day(15) }),
      c: item({ "f-image": day(14) }),
      d: item({ "f-image": day(15), "f-scenario": day(17) }),
    });
    expect(themeProgress(ids, progress)).toEqual({ learned: 2, total: 4 });
  });

  test("items without progress count as not learned", () => {
    const progress = progressOf({
      a: item({ "f-image": day(15), "f-text": day(16) }),
    });
    expect(themeProgress(["a", "missing"], progress)).toEqual({
      learned: 1,
      total: 2,
    });
  });

  test("an empty theme is 0/0", () => {
    expect(themeProgress([], progressOf({}))).toEqual({ learned: 0, total: 0 });
  });
});
