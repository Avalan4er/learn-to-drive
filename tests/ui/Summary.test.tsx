import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { strings } from "../../src/strings";
import { Summary } from "../../src/ui/screens/Summary";

test("states the result and the XP earned", () => {
  render(
    <Summary stats={{ correct: 5, wrong: 2 }} xp={10} onReady={vi.fn()} />,
  );
  expect(screen.getByText(/Верно 5 · Неверно 2/)).toBeInTheDocument();
  expect(screen.getByText(/\+10 XP/)).toBeInTheDocument();
});

test("«Готово» returns to Today", () => {
  const onReady = vi.fn();
  render(<Summary stats={{ correct: 1, wrong: 0 }} xp={6} onReady={onReady} />);
  fireEvent.click(screen.getByRole("button", { name: strings.summary.ready }));
  expect(onReady).toHaveBeenCalled();
});

test("without a finished session nothing is claimed", () => {
  render(<Summary stats={null} xp={0} onReady={vi.fn()} />);
  expect(screen.getByText(strings.summary.none)).toBeInTheDocument();
});
