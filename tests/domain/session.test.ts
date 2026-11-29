import { describe, expect, test } from "vitest";
import {
  buildSession,
  insertRetry,
  NEW_ITEMS_PER_SESSION,
  type Question,
  REVIEW_CAP,
} from "../../src/domain/session";
import type { ItemProgress, Progress } from "../../src/domain/types";
import { emptyProgress } from "../../src/storage/progress";

const NOW = 1_700_000_000_000;
const DAY = 86_400_000;

const lesson1 = {
  id: "l1",
  order: 1,
  itemIds: ["a.1", "a.2", "a.3", "a.4", "a.5", "a.6"],
};
const lesson2 = { id: "l2", order: 2, itemIds: ["b.1", "b.2", "b.3", "b.4"] };
/** Enough existing items to exceed the review cap. */
const lesson3 = {
  id: "l3",
  order: 3,
  itemIds: Array.from({ length: REVIEW_CAP + 5 }, (_, i) => `old.${i}`),
};
const lessons = [lesson1, lesson2, lesson3];

const items = [lesson1, lesson2, lesson3].flatMap((lesson) =>
  lesson.itemIds.map((id) => ({
    id,
    lessonId: lesson.id,
    forms: [{ id: `${id}.meaning` }, { id: `${id}.pick` }],
  })),
);

function progressWith(seeded: Record<string, Partial<ItemProgress>>): Progress {
  const base = emptyProgress("v");
  for (const [itemId, patch] of Object.entries(seeded)) {
    base.items[itemId] = {
      itemId,
      step: 1,
      dueAt: NOW + DAY,
      lapses: 0,
      passes: {},
      ...patch,
    };
  }
  return base;
}

describe("buildSession", () => {
  test("a first run gets the first lesson, capped at six items", () => {
    const questions = buildSession(emptyProgress("v"), lessons, items, NOW);
    expect(questions.map((q) => q.itemId)).toEqual(lesson1.itemIds);
    expect(questions.every((q) => q.formId.endsWith(".meaning"))).toBe(true);
  });

  test("reviews come first and unseen items follow them", () => {
    const progress = progressWith({
      "b.1": { dueAt: NOW - 400 },
      "b.2": { dueAt: NOW - 100 },
    });
    const questions = buildSession(progress, lessons, items, NOW);
    expect(questions.slice(0, 2).map((q) => q.itemId)).toEqual(["b.1", "b.2"]);
    expect(questions.slice(2).map((q) => q.itemId)).toEqual(lesson1.itemIds);
  });

  test("a failed review is re-asked in its least recently passed form", () => {
    const progress = progressWith({
      "a.1": { dueAt: NOW - 100, passes: { "a.1.meaning": NOW - DAY } },
    });
    const questions = buildSession(progress, lessons, items, NOW);
    expect(questions[0]).toEqual({ itemId: "a.1", formId: "a.1.pick" });
  });

  test("new items are withheld once the review cap is reached", () => {
    const seeded: Record<string, Partial<ItemProgress>> = {};
    for (const id of lesson3.itemIds) seeded[id] = { dueAt: NOW - 1000 };
    const questions = buildSession(progressWith(seeded), lessons, items, NOW);
    expect(questions.length).toBe(REVIEW_CAP);
    expect(questions.every((q) => q.itemId.startsWith("old."))).toBe(true);
  });

  test("items are capped per session", () => {
    const questions = buildSession(
      emptyProgress("v"),
      [lesson1, lesson2],
      items,
      NOW,
    );
    expect(questions.length).toBe(NEW_ITEMS_PER_SESSION);
  });

  test("content missing for an id is skipped, not crashed", () => {
    const progress = progressWith({ "ghost.item": { dueAt: NOW - 100 } });
    const questions = buildSession(progress, lessons, items, NOW);
    expect(questions.map((q) => q.itemId)).toEqual(lesson1.itemIds);
  });

  test("everything studied and none due gives an empty session", () => {
    const seeded: Record<string, Partial<ItemProgress>> = {};
    for (const item of items) seeded[item.id] = { dueAt: NOW + DAY };
    expect(buildSession(progressWith(seeded), lessons, items, NOW)).toEqual([]);
  });
});

describe("insertRetry", () => {
  const queue: Question[] = lesson1.itemIds.map((id) => ({
    itemId: id,
    formId: `${id}.meaning`,
  }));
  const first = { itemId: "a.1", formId: "a.1.meaning" };
  const last = { itemId: "a.6", formId: "a.6.meaning" };

  test("the failed item returns four positions later", () => {
    const out = insertRetry(queue, first, 0, new Set());
    expect(out.at(4)?.itemId).toBe(first.itemId);
    expect(out.length).toBe(queue.length + 1);
  });

  test("a retry near the end lands at the end", () => {
    const out = insertRetry(queue, last, queue.length - 1, new Set());
    expect(out.at(-1)?.itemId).toBe(last.itemId);
  });

  test("the same item is never reinserted twice", () => {
    const out = insertRetry(queue, first, 0, new Set([first.itemId]));
    expect(out).toEqual(queue);
  });
});

describe("content mismatches", () => {
  test("ids the shipped content no longer has are dropped from the queue", () => {
    const progress: Progress = {
      ...emptyProgress("2026.11"),
      items: {
        "gone.1": {
          itemId: "gone.1",
          step: 1,
          dueAt: NOW - DAY,
          lapses: 0,
          passes: {},
        },
      },
    };
    const lessons = [{ id: "l-gone", order: 1, itemIds: ["gone.2"] }];
    expect(buildSession(progress, lessons, [], NOW)).toEqual([]);
  });
});
