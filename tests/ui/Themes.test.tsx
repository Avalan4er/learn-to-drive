import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { lessons, themes } from "../../src/content/index";
import type { ItemProgress } from "../../src/domain/types";
import { emptyProgress } from "../../src/storage/progress";
import { strings } from "../../src/strings";
import { Themes } from "../../src/ui/screens/Themes";

const NOW = 1_700_000_000_000;
const DAY = 86_400_000;

function progressWithLearned(itemIds: string[]) {
  const progress = emptyProgress("2026.11-seed1");
  for (const itemId of itemIds) {
    const item: ItemProgress = {
      itemId,
      step: 2,
      dueAt: NOW + DAY,
      lapses: 0,
      passes: {
        [`${itemId}.meaning`]: NOW - DAY,
        [`${itemId}.pick`]: NOW,
      },
    };
    progress.items[itemId] = item;
  }
  return progress;
}

const itemsInTheme = (themeId: string) =>
  lessons
    .filter((lesson) => lesson.themeId === themeId)
    .reduce((sum, lesson) => sum + lesson.itemIds.length, 0);

test("counts learned items per theme", () => {
  render(<Themes progress={progressWithLearned(["sign.3.1", "sign.2.4"])} />);
  expect(
    screen.getByText(strings.themes.count(2, itemsInTheme("signs"))),
  ).toBeInTheDocument();
  expect(screen.queryAllByText(strings.themes.noContent)).toHaveLength(
    themes.filter((theme) => itemsInTheme(theme.id) === 0).length,
  );
});

test("an untouched theme shows 0/6", () => {
  render(<Themes progress={emptyProgress("2026.11-seed1")} />);
  expect(screen.getAllByText(strings.themes.count(0, 6))).toHaveLength(
    themes.filter((theme) => itemsInTheme(theme.id) === 6).length,
  );
});
