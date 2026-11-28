import { strings } from "../../strings";
import type { SessionStats } from "./Session";

export function Summary({
  stats,
  xp,
  onReady,
}: {
  stats: SessionStats | null;
  /** XP earned in this session. */
  xp: number;
  onReady: () => void;
}) {
  if (stats === null) return <p>{strings.summary.none}</p>;
  return (
    <section>
      <p className="correct">
        {strings.summary.done(stats.correct, stats.wrong)} ·{" "}
        {strings.summary.xp(xp)}
      </p>
      <button type="button" className="cta" onClick={onReady}>
        {strings.summary.ready}
      </button>
    </section>
  );
}
