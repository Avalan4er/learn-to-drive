import { dueCount, nextLesson, nextReview } from "../../app/selectors";
import type { Progress, Timestamp } from "../../domain/types";
import { strings } from "../../strings";

function formatDate(ts: Timestamp): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  }).format(ts);
}

export function Today({
  progress,
  now,
  onStart,
}: {
  progress: Progress;
  now: Timestamp;
  onStart: () => void;
}) {
  const due = dueCount(progress, now);
  const lesson = nextLesson(progress);
  const review = nextReview(progress, now);

  if (due === 0 && lesson === null) {
    return (
      <section>
        <p>{strings.today.allDone}</p>
        {review !== null && (
          <p>{strings.today.nextReview(formatDate(review))}</p>
        )}
      </section>
    );
  }

  return (
    <section>
      <p>
        {strings.today.streakDays(progress.streak.current)}
        {" · "}
        {strings.today.xp(progress.xp)}
      </p>
      {due > 0 && <p>{strings.today.due(due)}</p>}
      {lesson !== null && <p>{strings.today.nextLesson(lesson.title)}</p>}
      <button type="button" onClick={onStart}>
        {lesson !== null && due === 0
          ? strings.today.startFirst
          : strings.today.continue}
      </button>
      {due > 15 && <p>{strings.today.moreReviews(due - 15)}</p>}
    </section>
  );
}
