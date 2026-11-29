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
      <p className="reading instrument">{strings.summary.xp(xp)}</p>
      <p className="measured">
        {strings.summary.done(stats.correct, stats.wrong)}
      </p>
      <button type="button" className="cta" onClick={onReady}>
        {strings.summary.ready}
      </button>
    </section>
  );
}
