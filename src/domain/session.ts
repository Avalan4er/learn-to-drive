import { dueItems, pickForm } from "./srs";
import type { FormId, ItemId, LessonId, Progress, Timestamp } from "./types";

export const REVIEW_CAP = 15;
export const NEW_ITEMS_PER_SESSION = 6;
/** Positions skipped before a failed item comes back. */
export const RETRY_DELAY = 4;

export type Question = { itemId: ItemId; formId: FormId };

/** Minimal shapes the session needs; content types satisfy them structurally. */
export type SessionItem = {
  id: ItemId;
  lessonId: LessonId;
  forms: { id: FormId }[];
};
export type SessionLesson = { id: LessonId; order: number; itemIds: ItemId[] };

/** Due reviews first (oldest, capped), then unseen items of the next lesson. */
export function buildSession(
  progress: Progress,
  lessons: readonly SessionLesson[],
  items: readonly SessionItem[],
  now: Timestamp,
): Question[] {
  const itemsById = new Map(items.map((item) => [item.id, item]));

  const reviews = dueItems(progress.items, now)
    .slice(0, REVIEW_CAP)
    .map((item) => {
      const content = itemsById.get(item.itemId);
      if (!content) return null;
      return {
        itemId: item.itemId,
        formId: pickForm(
          content.forms.map((f) => f.id),
          item.passes,
        ),
      };
    })
    .filter((question) => question !== null);

  if (reviews.length >= REVIEW_CAP) return reviews;

  const unseen = [...lessons]
    .sort((a, b) => a.order - b.order)
    .flatMap((lesson) =>
      lesson.itemIds.filter((id) => progress.items[id] === undefined),
    )
    .slice(0, NEW_ITEMS_PER_SESSION);

  const fresh = unseen.map((itemId) => {
    const content = itemsById.get(itemId);
    if (!content) return null;
    return {
      itemId,
      formId: pickForm(
        content.forms.map((f) => f.id),
        {},
      ),
    };
  });

  return [...reviews, ...fresh.filter((question) => question !== null)];
}

/**
 * Reinsert a failed item later in the queue, at most once per session.
 * Returns the queue unchanged when the retry was already used.
 */
export function insertRetry(
  questions: readonly Question[],
  question: Question,
  answeredIndex: number,
  retriedItemIds: ReadonlySet<ItemId>,
): Question[] {
  if (retriedItemIds.has(question.itemId)) return questions.slice();
  const position = Math.min(answeredIndex + RETRY_DELAY, questions.length);
  const out = questions.slice();
  out.splice(position, 0, question);
  return out;
}
