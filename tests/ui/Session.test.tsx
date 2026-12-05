import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { contentVersion, items, lessons } from "../../src/content/index";
import type { Question } from "../../src/domain/session";
import { strings } from "../../src/strings";
import { Session } from "../../src/ui/screens/Session";

const questions: Question[] = [
  { itemId: "sign.3.1", formId: "sign.3.1.meaning" },
  { itemId: "sign.2.4", formId: "sign.2.4.meaning" },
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

test("the report link prefills a GitHub issue with the question data", () => {
  render(
    <Session
      questions={questions}
      onAnswer={vi.fn()}
      onDone={vi.fn()}
      onExit={vi.fn()}
    />,
  );
  const link = screen.getByRole("link", { name: strings.session.reportIssue });
  const href = link.getAttribute("href");
  expect(href).not.toBeNull();
  const url = new URL(href as string);
  expect(`${url.origin}${url.pathname}`).toBe(
    "https://github.com/Avalan4er/learn-to-drive/issues/new",
  );
  expect(url.searchParams.get("labels")).toBe("content-bug");

  const first = questions[0]!;
  const item = items.find((entry) => entry.id === first.itemId);
  const form = item?.forms.find((entry) => entry.id === first.formId);
  const lesson = lessons.find((entry) => entry.id === item?.lessonId);
  expect(item).toBeDefined();
  expect(form).toBeDefined();
  expect(lesson).toBeDefined();

  const title = url.searchParams.get("title") ?? "";
  const body = url.searchParams.get("body") ?? "";
  expect(title).toContain(item!.id);
  expect(body).toContain(item!.lessonId);
  expect(body).toContain(lesson!.title);
  expect(body).toContain(item!.id);
  expect(body).toContain(item!.concept);
  expect(body).toContain(form!.prompt);
  for (const option of form!.options) {
    expect(body).toContain(option.text ?? option.alt ?? "");
  }
  expect(body).toContain(`Правильный ответ: ${form!.answerId}`);
  if (form!.imageAlt !== undefined) {
    expect(body).toContain(form!.imageAlt);
  }
  expect(body).toContain(contentVersion);
});
