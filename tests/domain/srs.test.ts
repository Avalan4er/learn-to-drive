import { describe, expect, test } from "vitest";
import { mulberry32, shuffle } from "../../src/domain/rng";
import {
  DAY,
  dueItems,
  grade,
  INTERVALS_MS,
  intervalFor,
  isDue,
  newItem,
  nextDueAt,
  pickForm,
} from "../../src/domain/srs";
import type { ItemProgress } from "../../src/domain/types";

const NOW = 1_700_000_000_000;

function passed(
  step: number,
  passes: Record<string, number> = {},
): ItemProgress {
  return {
    itemId: "sign.3.1",
    step,
    dueAt: NOW + intervalFor(step),
    lapses: 0,
    passes,
  };
}

describe("grade", () => {
  test("first correct answer of a new item schedules one day", () => {
    const graded = grade(newItem("sign.3.1", NOW), "correct", NOW, "f-image");
    expect(graded.step).toBe(1);
    expect(graded.dueAt).toBe(NOW + DAY);
    expect(graded.passes).toEqual({ "f-image": NOW });
    expect(graded.lapses).toBe(0);
  });

  test("correct answers walk the ladder", () => {
    const cases: Array<[number, number]> = [
      [0, DAY],
      [1, 3 * DAY],
      [2, 7 * DAY],
      [3, 21 * DAY],
      [4, 60 * DAY],
      [5, 120 * DAY],
    ];
    for (const [step, interval] of cases) {
      const graded = grade(passed(step), "correct", NOW, "f-text");
      expect(graded.step).toBe(step + 1);
      expect(graded.dueAt).toBe(NOW + interval);
    }
  });

  test("correct at the last step stays capped", () => {
    const graded = grade(passed(6), "correct", NOW, "f-text");
    expect(graded.step).toBe(6);
    expect(graded.dueAt).toBe(NOW + 120 * DAY);
  });

  test("wrong resets to step 0 and schedules 10 minutes", () => {
    const graded = grade(
      passed(4, { "f-image": NOW - DAY }),
      "wrong",
      NOW,
      "f-image",
    );
    expect(graded.step).toBe(0);
    expect(graded.dueAt).toBe(NOW + INTERVALS_MS[0]);
    expect(graded.lapses).toBe(1);
    expect(graded.passes).toEqual({ "f-image": NOW - DAY });
  });

  test("wrong records no pass for the failed form", () => {
    const graded = grade(newItem("sign.3.1", NOW), "wrong", NOW, "f-image");
    expect(graded.passes).toEqual({});
  });

  test("a correct retry after a wrong answer moves to one day", () => {
    const wrong = grade(newItem("sign.3.1", NOW), "wrong", NOW, "f-image");
    const retry = grade(wrong, "correct", NOW + 10 * 60_000, "f-text");
    expect(retry.step).toBe(1);
    expect(retry.dueAt).toBe(NOW + 10 * 60_000 + DAY);
    expect(retry.passes).toEqual({ "f-text": NOW + 10 * 60_000 });
  });

  test("lapses accumulate across failures", () => {
    let state = newItem("sign.3.1", NOW);
    for (let i = 0; i < 3; i++) {
      state = grade(state, "wrong", NOW, "f-image");
    }
    expect(state.lapses).toBe(3);
  });
});

describe("due selection", () => {
  test("isDue is inclusive of the exact due moment", () => {
    expect(
      isDue({ itemId: "a", step: 1, dueAt: NOW, lapses: 0, passes: {} }, NOW),
    ).toBe(true);
    expect(
      isDue(
        { itemId: "a", step: 1, dueAt: NOW + 1, lapses: 0, passes: {} },
        NOW,
      ),
    ).toBe(false);
  });

  test("due items come oldest first, item id breaks ties", () => {
    const items = {
      b: { itemId: "b", step: 1, dueAt: NOW - 100, lapses: 0, passes: {} },
      c: { itemId: "c", step: 1, dueAt: NOW - 100, lapses: 0, passes: {} },
      a: { itemId: "a", step: 1, dueAt: NOW - 500, lapses: 0, passes: {} },
      future: {
        itemId: "future",
        step: 2,
        dueAt: NOW + 1000,
        lapses: 0,
        passes: {},
      },
    };
    expect(dueItems(items, NOW).map((i) => i.itemId)).toEqual(["a", "b", "c"]);
  });

  test("nextDueAt returns the earliest future due or null", () => {
    const items = {
      a: { itemId: "a", step: 1, dueAt: NOW + 5000, lapses: 0, passes: {} },
      b: { itemId: "b", step: 1, dueAt: NOW + 2000, lapses: 0, passes: {} },
    };
    expect(nextDueAt(items, NOW)).toBe(NOW + 2000);
    expect(nextDueAt({}, NOW)).toBeNull();
    expect(
      nextDueAt(
        { a: { itemId: "a", step: 1, dueAt: NOW, lapses: 0, passes: {} } },
        NOW,
      ),
    ).toBeNull();
  });
});

describe("pickForm", () => {
  const forms = ["f-image", "f-text", "f-scenario"];

  test("prefers an unpassed form", () => {
    expect(pickForm(forms, { "f-image": NOW })).toBe("f-text");
  });

  test("asks the least recently passed form when every form has passed", () => {
    expect(
      pickForm(forms, {
        "f-image": NOW - 3 * DAY,
        "f-text": NOW - DAY,
        "f-scenario": NOW,
      }),
    ).toBe("f-image");
  });

  test("retry excludes the form just answered", () => {
    expect(pickForm(forms, { "f-image": NOW }, "f-image")).toBe("f-text");
    expect(pickForm(forms, {}, "f-image")).toBe("f-text");
  });

  test("falls back to the only form when excluding it", () => {
    expect(pickForm(["f-image"], { "f-image": NOW }, "f-image")).toBe(
      "f-image",
    );
  });

  test("is stable for equally unpassed forms", () => {
    expect(pickForm(forms, {})).toBe("f-image");
  });
});

describe("rng", () => {
  test("shuffle is deterministic for a seed and does not mutate the input", () => {
    const input = ["a", "b", "c", "d"];
    const first = shuffle(input, mulberry32(7));
    const second = shuffle(input, mulberry32(7));
    expect(first).toEqual(second);
    expect(input).toEqual(["a", "b", "c", "d"]);
    expect(first.sort()).toEqual(["a", "b", "c", "d"]);
  });

  test("a different seed produces a different order", () => {
    expect(shuffle(["a", "b", "c", "d", "e"], mulberry32(1))).not.toEqual(
      shuffle(["a", "b", "c", "d", "e"], mulberry32(99)),
    );
  });

  test("shuffle of short lists is safe", () => {
    expect(shuffle([], mulberry32(1))).toEqual([]);
    expect(shuffle(["only"], mulberry32(1))).toEqual(["only"]);
  });
});

describe("defensive edges", () => {
  test("intervalFor clamps out-of-range steps and NaN to a real interval", () => {
    expect(intervalFor(-3)).toBe(INTERVALS_MS[0]);
    expect(intervalFor(INTERVALS_MS.length)).toBe(
      INTERVALS_MS[INTERVALS_MS.length - 1],
    );
    expect(intervalFor(Number.NaN)).toBe(DAY);
  });

  test("pickForm throws when an item has no forms", () => {
    expect(() => pickForm([], {})).toThrow("item has no forms");
  });
});
