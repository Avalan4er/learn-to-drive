import type { LocalDate, Timestamp } from "./types";

/** Calendar date in the runtime's local timezone — the app's "day" boundary. */
export function localDate(ts: Timestamp): LocalDate {
  const d = new Date(ts);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}
