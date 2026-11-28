/** All Russian UI text. Content lives in `src/content`, not here. */
export const strings = {
  appTitle: "LearnToDrive",
  nav: {
    today: "Сегодня",
    themes: "Темы",
    settings: "Настройки",
  },
  screens: {
    today: "Сегодня",
    session: "Занятие",
    summary: "Итоги",
    themes: "Темы",
    settings: "Настройки",
  },
  navLabel: "Основная навигация",
  corruptNotice:
    "Файл прогресса повреждён — копия сохранена, началось с чистого прогресса.",
  today: {
    streakDays: (n: number) => `Серия ${n} ${plural(n, "день", "дня", "дней")}`,
    xp: (n: number) => `XP ${n}`,
    due: (n: number) =>
      `Сегодня: ${n} ${plural(n, "повторение", "повторения", "повторений")}`,
    nextLesson: (title: string) => `Новый урок: ${title}`,
    startFirst: "Начать первый урок",
    continue: "Продолжить",
    allDone: "На сегодня всё",
    nextReview: (date: string) => `Повторения — ${date}`,
    moreReviews: (n: number) =>
      `Остальные ${n} ${plural(n, "повторение", "повторения", "повторений")} — завтра`,
  },
  session: {
    progress: (answered: number, total: number) => `${answered} из ${total}`,
    correct: "Верно",
    wrong: "Неверно",
    retryHint: "Повтор в этом уроке",
    next: "Далее",
    finish: "Закончить урок",
    exitTitle: "Сохранить текущий прогресс и выйти?",
    exitConfirm: "Выйти",
    exitCancel: "Продолжить",
  },
  summary: {
    done: (correct: number, wrong: number) =>
      `Верно ${correct} · Неверно ${wrong}`,
    xp: (n: number) => `+${n} XP`,
    ready: "Готово",
    none: "Занятие ещё не завершено",
  },
} as const;

/** Russian count agreement. */
export function plural(
  n: number,
  one: string,
  few: string,
  many: string,
): string {
  const tens = n % 100;
  const ones = n % 10;
  if (tens >= 11 && tens <= 14) return many;
  if (ones === 1) return one;
  if (ones >= 2 && ones <= 4) return few;
  return many;
}
