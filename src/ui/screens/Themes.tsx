import { themeRows } from "../../app/selectors";
import type { Progress } from "../../domain/types";
import { strings } from "../../strings";

/** Read-only mastery list; the daily session decides curriculum order. */
export function Themes({ progress }: { progress: Progress }) {
  return (
    <ul className="themes">
      {themeRows(progress).map(({ theme, learned, total }) => (
        <li key={theme.id}>
          <h2>{theme.title}</h2>
          {total === 0 ? (
            <p className="muted">{strings.themes.noContent}</p>
          ) : (
            <>
              <progress value={learned} max={total} aria-label={theme.title} />
              <p className="measured instrument">
                {strings.themes.count(learned, total)}
              </p>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
