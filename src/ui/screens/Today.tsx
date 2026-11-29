import { dueCount, nextLesson, nextReview } from "../../app/selectors";
import { REVIEW_CAP } from "../../domain/session";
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
  const finished = due === 0 && lesson === null;

  return (
    <section>
      <p className="measured">
        <span className="person">
          {strings.today.streakDays(progress.streak.current)}
        </span>
        {" · "}
        <span className="instrument">{strings.today.xp(progress.xp)}</span>
      </p>
      {finished ? (
        <>
          <p className="lede">{strings.today.allDone}</p>
          {review !== null && (
            <p className="measured instrument">
              {strings.today.nextReview(formatDate(review))}
            </p>
          )}
        </>
      ) : (
        <>
          {due > 0 && (
            <p className="measured instrument">{strings.today.due(due)}</p>
          )}
          {lesson !== null && (
            <p className="lede">{strings.today.nextLesson(lesson.title)}</p>
          )}
          <button type="button" className="cta" onClick={onStart}>
            {lesson !== null && due === 0
              ? strings.today.startLesson
              : strings.today.continue}
          </button>
          {due > REVIEW_CAP && (
            <p>{strings.today.moreReviews(due - REVIEW_CAP)}</p>
          )}
        </>
      )}
    </section>
  );
}
