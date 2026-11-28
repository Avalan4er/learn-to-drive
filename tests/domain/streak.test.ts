import { expect, test } from "vitest";
import { bumpStreak } from "../../src/domain/streak";

const noon = (date: string) => Date.parse(`${date}T12:00:00`);

test("the first finished session starts the streak at 1", () => {
  expect(
    bumpStreak({ current: 0, lastStudyDate: "" }, noon("2026-11-29")),
  ).toEqual({
    current: 1,
    lastStudyDate: "2026-11-29",
  });
});

test("a second session on the same day leaves the streak alone", () => {
  const streak = { current: 1, lastStudyDate: "2026-11-29" };
  expect(bumpStreak(streak, noon("2026-11-29"))).toBe(streak);
});

test("the next day extends it by one", () => {
  expect(
    bumpStreak({ current: 3, lastStudyDate: "2026-11-29" }, noon("2026-11-30")),
  ).toEqual({ current: 4, lastStudyDate: "2026-11-30" });
});

test("a missed day restarts it at 1", () => {
  expect(
    bumpStreak({ current: 7, lastStudyDate: "2026-11-26" }, noon("2026-11-29")),
  ).toEqual({ current: 1, lastStudyDate: "2026-11-29" });
});
