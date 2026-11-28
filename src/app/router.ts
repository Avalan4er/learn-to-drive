import { useEffect, useState } from "react";

export const ROUTES = [
  "today",
  "session",
  "summary",
  "themes",
  "settings",
] as const;
export type Route = (typeof ROUTES)[number];

/** Unknown or empty hashes fall back to Today. */
export function routeFromHash(hash: string): Route {
  const name = hash.replace(/^#\/?/, "");
  return ROUTES.includes(name as Route) ? (name as Route) : "today";
}

export function href(route: Route): string {
  return `#/${route}`;
}

export function navigate(route: Route): void {
  window.location.hash = href(route);
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    routeFromHash(window.location.hash),
  );
  useEffect(() => {
    const onChange = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
