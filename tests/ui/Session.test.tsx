import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { Question } from "../../src/domain/session";
import { strings } from "../../src/strings";
import { Session } from "../../src/ui/screens/Session";

const questions: Question[] = [
  { itemId: "sign.3.1", formId: "sign.3.1.meaning" },
  { itemId: "sign.2.2", formId: "sign.2.2.meaning" },
  { itemId: "sign.2.5", formId: "sign.2.5.meaning" },
  { itemId: "sign.2.1", formId: "sign.2.1.meaning" },
];

function pickAnswer(correct: boolean) {
  const option = correct
    ? screen.getByRole("button", {
        name: "Въезд всех транспортных средств в данном направлении запрещён",
      })
    : screen.getByRole("button", { name: "Движение без остановки запрещено" });
  fireEvent.click(option);
}

test("shows the prompt, options and progress", () => {
  render(
    <Session
      questions={questions}
      onAnswer={vi.fn()}
      onDone={vi.fn()}
      onExit={vi.fn()}
    />,
  );
  expect(screen.getByText("Что означает этот знак?")).toBeInTheDocument();
  expect(
    screen.getByRole("group", { name: "Что означает этот знак?" }),
  ).toBeInTheDocument();
  expect(screen.getByText(strings.session.progress(0, 4))).toBeInTheDocument();
});

test("a correct answer is graded and explained", () => {
  const onAnswer = vi.fn();
  render(
    <Session
      questions={questions}
      onAnswer={onAnswer}
      onDone={vi.fn()}
      onExit={vi.fn()}
    />,
  );
  pickAnswer(true);
  expect(onAnswer).toHaveBeenCalledWith(questions[0], true);
  expect(screen.getByText(strings.session.correct)).toBeInTheDocument();
  expect(
    screen.getByText(/«Кирпич» висит там, куда въезжать нельзя/),
  ).toBeInTheDocument();
});

test("focus moves to the options of the next question", () => {
  render(
    <Session
      questions={questions}
      onAnswer={vi.fn()}
      onDone={vi.fn()}
      onExit={vi.fn()}
    />,
  );
  expect(focusedInOptions()).toBe(true);
  pickAnswer(true);
  fireEvent.click(screen.getByRole("button", { name: strings.session.next }));
  expect(focusedInOptions()).toBe(true);
});

function focusedInOptions() {
  const active = document.activeElement;
  return (
    active instanceof HTMLButtonElement &&
    screen.getByRole("group").contains(active)
  );
}

test("a wrong answer re-asks the item in another form four steps later", () => {
  const onAnswer = vi.fn();
  render(
    <Session
      questions={questions}
      onAnswer={onAnswer}
      onDone={vi.fn()}
      onExit={vi.fn()}
    />,
  );
  pickAnswer(false);
  expect(onAnswer).toHaveBeenCalledWith(questions[0], false);
  expect(screen.getByText(strings.session.wrong)).toBeInTheDocument();
  expect(screen.getByText(strings.session.retryHint)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: strings.session.next }));
  const rest = [
    "Уступить дорогу транспортным средствам на пересекаемой дороге",
    "Остановиться перед стоп-линией, а без неё — перед краем пересекаемой проезжей части",
    "Право преимущественного проезда — вы едете первым",
  ];
  for (const name of rest) {
    fireEvent.click(screen.getByRole("button", { name }));
    fireEvent.click(screen.getByRole("button", { name: strings.session.next }));
  }
  expect(
    screen.getByText("Какой знак означает «Въезд запрещён»?"),
  ).toBeInTheDocument();
  expect(screen.getByText(strings.session.progress(4, 5))).toBeInTheDocument();
});

test("the last answer completes the session", () => {
  const onDone = vi.fn();
  render(
    <Session
      questions={questions.slice(0, 1)}
      onAnswer={vi.fn()}
      onDone={onDone}
      onExit={vi.fn()}
    />,
  );
  pickAnswer(true);
  fireEvent.click(screen.getByRole("button", { name: strings.session.next }));
  expect(onDone).toHaveBeenCalledWith({ correct: 1, wrong: 0 });
});

test("exiting asks for confirmation", () => {
  const onExit = vi.fn();
  render(
    <Session
      questions={questions}
      onAnswer={vi.fn()}
      onDone={vi.fn()}
      onExit={onExit}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: strings.session.finish }));
  fireEvent.click(
    screen.getByRole("button", { name: strings.session.exitCancel }),
  );
  expect(onExit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: strings.session.finish }));
  fireEvent.click(
    screen.getByRole("button", { name: strings.session.exitConfirm }),
  );
  expect(onExit).toHaveBeenCalled();
});
