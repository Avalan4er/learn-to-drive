import { strings } from "../strings";
import { Today } from "../ui/screens/Today";
import { href, navigate, type Route, useRoute } from "./router";
import { AppProvider, useApp } from "./state";

/** Session, Summary, Themes and Settings bodies arrive in tasks 16–17 and 23–24. */
function body(
  route: Route,
  progress: ReturnType<typeof useApp>["progress"],
  now: number,
) {
  if (route === "today") {
    return (
      <Today
        progress={progress}
        now={now}
        onStart={() => navigate("session")}
      />
    );
  }
  return <p>{strings.screens[route]}</p>;
}

function Shell() {
  const route = useRoute();
  const { progress, corrupted } = useApp();
  const now = Date.now();
  const navRoutes = ["today", "themes", "settings"] as const;

  return (
    <>
      {corrupted && <p role="status">{strings.corruptNotice}</p>}
      <h1>{strings.screens[route]}</h1>
      {body(route, progress, now)}
      <nav aria-label={strings.navLabel}>
        {navRoutes.map((target) => (
          <a key={target} href={href(target)}>
            {strings.nav[target]}
          </a>
        ))}
      </nav>
    </>
  );
}

export function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
