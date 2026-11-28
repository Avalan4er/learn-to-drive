import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { items } from "../../src/content/index";
import type { ItemProgress, Progress } from "../../src/domain/types";
import { emptyProgress } from "../../src/storage/progress";
import { strings } from "../../src/strings";
import { Today } from "../../src/ui/screens/Today";

const NOW = 1_700_000_000_000;
const DAY = 86_400_000;

function withItems(seeded: Record<string, Partial<ItemProgress>>): Progress {
  const base = emptyProgress("2026.11-seed1", NOW);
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

test("first run offers the first lesson", () => {
  render(
    <Today
      progress={emptyProgress("2026.11-seed1", NOW)}
      now={NOW}
      onStart={vi.fn()}
    />,
  );
  expect(
    screen.getByText(
      strings.today.nextLesson("Первые знаки: запрет и приоритет"),
    ),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: strings.today.startFirst }),
  ).toBeInTheDocument();
  expect(screen.getByText(/Серия 0 дней/)).toBeInTheDocument();
});

test("due reviews come first and the CTA continues", () => {
  const progress = withItems({
    "sign.3.1": { dueAt: NOW - 1000 },
    "sign.2.2": { dueAt: NOW - 500 },
  });
  render(<Today progress={progress} now={NOW} onStart={vi.fn()} />);
  expect(screen.getByText(strings.today.due(2))).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: strings.today.continue }),
  ).toBeInTheDocument();
});

test("a finished day states the next review", () => {
  const seeded: Record<string, Partial<ItemProgress>> = {};
  for (const item of items) seeded[item.id] = { dueAt: NOW + 2 * DAY };
  render(<Today progress={withItems(seeded)} now={NOW} onStart={vi.fn()} />);
  expect(screen.getByText(strings.today.allDone)).toBeInTheDocument();
  expect(screen.getByText(/^Повторения — \d+ ноября$/)).toBeInTheDocument();
});

test("a backlog beyond the cap is stated", () => {
  const seeded: Record<string, Partial<ItemProgress>> = {};
  for (let i = 0; i < 18; i++) seeded[`fake.${i}`] = { dueAt: NOW - 1000 - i };
  render(<Today progress={withItems(seeded)} now={NOW} onStart={vi.fn()} />);
  expect(screen.getByText(strings.today.due(18))).toBeInTheDocument();
  expect(screen.getByText(strings.today.moreReviews(3))).toBeInTheDocument();
});

test("the CTA starts a session", () => {
  const onStart = vi.fn();
  render(
    <Today
      progress={emptyProgress("2026.11-seed1", NOW)}
      now={NOW}
      onStart={onStart}
    />,
  );
  fireEvent.click(
    screen.getByRole("button", { name: strings.today.startFirst }),
  );
  expect(onStart).toHaveBeenCalled();
});
