import { useState } from "react";
import { items, lessons } from "../content/index";
import { buildSession, type Question } from "../domain/session";
import { grade, newItem } from "../domain/srs";
import { type Progress, XP_PER_CORRECT, XP_PER_SESSION } from "../domain/types";
import { strings } from "../strings";
import { Session, type SessionStats } from "../ui/screens/Session";
import { Summary } from "../ui/screens/Summary";
import { Today } from "../ui/screens/Today";
import { href, navigate, type Route, useRoute } from "./router";
import { AppProvider, useApp } from "./state";

/** The queue is built once per visit, from the progress at entry. */
function SessionFrame({
  progress,
  onAnswer,
  onDone,
  onExit,
}: {
  progress: Progress;
  onAnswer: (question: Question, correct: boolean) => void;
  onDone: (stats: SessionStats) => void;
  onExit: () => void;
}) {
  const [questions] = useState(() =>
    buildSession(progress, lessons, items, Date.now()),
  );
  return (
    <Session
      questions={questions}
      onAnswer={onAnswer}
      onDone={onDone}
      onExit={onExit}
    />
  );
}

/** Themes and Settings arrive in tasks 23–24. */
function placeholder(route: Route) {
  return <p>{strings.screens[route]}</p>;
}

function Shell() {
  const route = useRoute();
  const { progress, dispatch, corrupted } = useApp();
  const [lastSession, setLastSession] = useState<SessionStats | null>(null);

  function answer(question: Question, correct: boolean) {
    const now = Date.now();
    const prev =
      progress.items[question.itemId] ?? newItem(question.itemId, now);
    dispatch({
      ...progress,
      items: {
        ...progress.items,
        [question.itemId]: grade(
          prev,
          correct ? "correct" : "wrong",
          now,
          question.formId,
        ),
      },
    });
  }

  function finish(stats: SessionStats) {
    dispatch({
      ...progress,
      xp: progress.xp + stats.correct * XP_PER_CORRECT + XP_PER_SESSION,
      sessionsCompleted: progress.sessionsCompleted + 1,
    });
    setLastSession(stats);
    navigate("summary");
  }

  return (
    <div className="app">
      {corrupted && <p role="status">{strings.corruptNotice}</p>}
      <h1>{strings.screens[route]}</h1>
      {route === "today" && (
        <Today
          progress={progress}
          now={Date.now()}
          onStart={() => navigate("session")}
        />
      )}
      {route === "session" && (
        <SessionFrame
          progress={progress}
          onAnswer={answer}
          onDone={finish}
          onExit={() => navigate("today")}
        />
      )}
      {route === "summary" && (
        <Summary
          stats={lastSession}
          xp={
            lastSession === null
              ? 0
              : lastSession.correct * XP_PER_CORRECT + XP_PER_SESSION
          }
          onReady={() => navigate("today")}
        />
      )}
      {route === "themes" && placeholder("themes")}
      {route === "settings" && placeholder("settings")}
      <nav aria-label={strings.navLabel}>
        {(["today", "themes", "settings"] as const).map((target) => (
          <a
            key={target}
            href={href(target)}
            aria-current={route === target ? "page" : undefined}
          >
            {strings.nav[target]}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
