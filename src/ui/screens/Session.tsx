import { useEffect, useMemo, useRef, useState } from "react";
import { items } from "../../content/index";
import type { Form, Item } from "../../content/types";
import { shuffle } from "../../domain/rng";
import { insertRetry, type Question } from "../../domain/session";
import { pickForm } from "../../domain/srs";
import type { ItemId } from "../../domain/types";
import { strings } from "../../strings";
import { assetUrl } from "../assets";
import { buildReportUrl } from "../report-issue";

const formsById = new Map<string, { item: Item; form: Form }>(
  items.flatMap((item) =>
    item.forms.map((form) => [form.id, { item, form }] as const),
  ),
);

export type SessionStats = { correct: number; wrong: number };

export function Session({
  questions,
  onAnswer,
  onDone,
  onExit,
}: {
  questions: Question[];
  /** Called for every answer; the caller grades and persists. */
  onAnswer: (question: Question, correct: boolean) => void;
  onDone: (stats: SessionStats) => void;
  onExit: () => void;
}) {
  const [queue, setQueue] = useState<Question[]>(() => questions.slice());
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [stats, setStats] = useState<SessionStats>({ correct: 0, wrong: 0 });
  const [retried, setRetried] = useState<Set<ItemId>>(new Set());
  const [confirming, setConfirming] = useState(false);

  const current = queue[index];
  const content =
    current === undefined ? undefined : formsById.get(current.formId);
  // Hooks run before the guards so their order never changes between questions.
  const options = useMemo(
    () =>
      content === undefined ? [] : shuffle(content.form.options, Math.random),
    [content],
  );
  const optionsRef = useRef<HTMLFieldSetElement>(null);
  // Focus lands on the answer list for every question, so the button just
  // clicked never keeps a highlight.
  useEffect(() => {
    if (picked !== null || options.length === 0) return;
    optionsRef.current?.querySelector("button")?.focus();
  }, [picked, options]);
  if (current === undefined) return null;
  if (content === undefined) throw new Error(`Unknown form: ${current.formId}`);

  // Narrowed copies for the handlers below (TS keeps union types in closures).
  const question = current;
  const { item, form } = content;
  const answered = stats.correct + stats.wrong;
  const isCorrect = picked !== null && picked === form.answerId;

  function answer(optionId: string) {
    if (picked !== null) return;
    const correct = optionId === form.answerId;
    setPicked(optionId);
    setStats((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
    }));
    onAnswer(question, correct);
    if (!correct && !retried.has(question.itemId)) {
      // The retry asks a different form of the same item.
      const retryForm = pickForm(
        item.forms.map((f) => f.id),
        {},
        question.formId,
      );
      setRetried(new Set(retried).add(question.itemId));
      setQueue(
        insertRetry(
          queue,
          { itemId: question.itemId, formId: retryForm },
          index,
          retried,
        ),
      );
    }
  }

  function advance() {
    const next = index + 1;
    if (next >= queue.length) {
      onDone(stats);
      return;
    }
    setIndex(next);
    setPicked(null);
  }

  const promptId = `${current.formId}-prompt`;

  return (
    <section className="session">
      <p className="measured instrument">
        {strings.session.progress(answered, queue.length)}
      </p>
      <progress value={answered} max={queue.length} />
      {form.image !== undefined && (
        <img
          className="q-image"
          data-kind={form.image.kind}
          src={assetUrl(form.image)}
          alt={form.imageAlt ?? ""}
        />
      )}
      <p id={promptId} className="prompt">
        {form.prompt}
      </p>
      <a
        className="report-link"
        href={buildReportUrl(item, form)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {strings.session.reportIssue}
      </a>
      {picked === null ? (
        <fieldset
          ref={optionsRef}
          className="options"
          aria-labelledby={promptId}
        >
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => answer(option.id)}
            >
              {option.image !== undefined && (
                <img
                  className="option-image"
                  src={assetUrl(option.image)}
                  alt={option.alt ?? ""}
                />
              )}
              {option.text}
            </button>
          ))}
        </fieldset>
      ) : (
        <div role="status">
          <p className={isCorrect ? "verdict correct" : "verdict wrong"}>
            {isCorrect ? strings.session.correct : strings.session.wrong}
          </p>
          <p>{item.explanation}</p>
          {!isCorrect && <p className="muted">{strings.session.retryHint}</p>}
          <button type="button" className="cta" onClick={advance}>
            {strings.session.next}
          </button>
        </div>
      )}
      <button
        type="button"
        className="secondary"
        onClick={() => setConfirming(true)}
      >
        {strings.session.finish}
      </button>
      {confirming && (
        <div
          role="alertdialog"
          aria-label={strings.session.exitTitle}
          className="confirm"
        >
          <p>{strings.session.exitTitle}</p>
          <button type="button" className="danger" onClick={onExit}>
            {strings.session.exitConfirm}
          </button>
          <button type="button" onClick={() => setConfirming(false)}>
            {strings.session.exitCancel}
          </button>
        </div>
      )}
    </section>
  );
}
