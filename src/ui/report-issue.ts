import { contentVersion, lessons } from "../content/index";
import type { Form, Item } from "../content/types";

const ISSUE_BASE = "https://github.com/Avalan4er/learn-to-drive/issues/new";

/**
 * Prefilled «report a mistake» link. Pure string building: it sends nothing
 * anywhere and keeps the PWA offline-capable (the link itself only needs a
 * network when clicked). The body carries everything a maintainer needs to
 * judge a wrong fact without reopening the app.
 */
export function buildReportUrl(item: Item, form: Form): string {
  const lesson = lessons.find((entry) => entry.id === item.lessonId);
  const title = `Ошибка в материале: ${item.id}`;
  const body = [
    lesson === undefined
      ? `Урок: ${item.lessonId}`
      : `Урок: ${item.lessonId} — ${lesson.title}`,
    `Элемент: ${item.id} — ${item.concept}`,
    `Вопрос: ${form.prompt}`,
    "Варианты ответа:",
    ...form.options.map(
      (option) => `- ${option.id}: ${option.text ?? option.alt ?? ""}`,
    ),
    `Правильный ответ: ${form.answerId}`,
    ...(form.imageAlt === undefined
      ? []
      : [`Описание картинки: ${form.imageAlt}`]),
    `Версия контента: ${contentVersion}`,
  ].join("\n");
  return `${ISSUE_BASE}?labels=content-bug&title=${encodeURIComponent(
    title,
  )}&body=${encodeURIComponent(body)}`;
}
