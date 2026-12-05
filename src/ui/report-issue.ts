import { contentVersion } from "../content/index";
import type { Form, Item } from "../content/types";

const ISSUE_BASE = "https://github.com/Avalan4er/learn-to-drive/issues/new";

/**
 * Prefilled «report a mistake» link. Pure string building: it sends nothing
 * anywhere and keeps the PWA offline-capable (the link itself only needs a
 * network when clicked).
 *
 * The body stays compact on purpose: GitHub wraps the whole link into
 * `return_to`, and ~7 KB links fail its sign-in page in in-app browsers.
 * Lesson and form ids plus the content version locate every detail in the
 * repo; the reporter describes the problem in their own words.
 */
export function buildReportUrl(item: Item, form: Form): string {
  const title = `Ошибка в материале: ${item.id}`;
  const body = [
    `id: ${item.lessonId} -> ${form.id}`,
    `content ver: ${contentVersion}`,
    "Опишите проблему:",
  ].join("\n");
  return `${ISSUE_BASE}?labels=content-bug&title=${encodeURIComponent(
    title,
  )}&body=${encodeURIComponent(body)}`;
}
