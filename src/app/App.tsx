import { useState } from "react";
import { contentVersion, items, lessons } from "../content/index";
import { buildSession, type Question } from "../domain/session";
import { grade, newItem } from "../domain/srs";
import { bumpStreak } from "../domain/streak";
import { type Progress, XP_PER_CORRECT, XP_PER_SESSION } from "../domain/types";
import { exportJson, parseImport } from "../storage/export";
import { emptyProgress } from "../storage/progress";
import { strings } from "../strings";
import { Session, type SessionStats } from "../ui/screens/Session";
import { Settings } from "../ui/screens/Settings";
import { Summary } from "../ui/screens/Summary";
import { Themes } from "../ui/screens/Themes";
import { Today } from "../ui/screens/Today";
import { href, navigate, useRoute } from "./router";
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

function downloadProgress(progress: Progress) {
  const url = URL.createObjectURL(
    new Blob([exportJson(progress, Date.now())], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "ltd-progress.json";
  link.click();
  URL.revokeObjectURL(url);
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
      streak: bumpStreak(progress.streak, Date.now()),
      xp: progress.xp + stats.correct * XP_PER_CORRECT + XP_PER_SESSION,
      sessionsCompleted: progress.sessionsCompleted + 1,
    });
    setLastSession(stats);
    navigate("summary");
  }

  function importProgress(raw: string) {
    const result = parseImport(
      raw,
      items.map((item) => item.id),
    );
    if ("error" in result) return false;
    dispatch(result.progress);
    return true;
  }

  return (
    <div className="app">
      {/* One main landmark; nav is the other. axe reports content outside landmarks. */}
      <main>
        <h1>{strings.screens[route]}</h1>
        {corrupted && (
          <p role="status" className="notice">
            {strings.corruptNotice}
          </p>
        )}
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
        {route === "themes" && <Themes progress={progress} />}
        {route === "settings" && (
          <Settings
            contentVersion={contentVersion}
            onExport={() => downloadProgress(progress)}
            onImport={importProgress}
            onReset={() => dispatch(emptyProgress(contentVersion))}
          />
        )}
      </main>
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
