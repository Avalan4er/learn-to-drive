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
    startLesson: "Начать урок",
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
    reportIssue: "Сообщить об ошибке",
  },
  summary: {
    done: (correct: number, wrong: number) =>
      `Верно ${correct} · Неверно ${wrong}`,
    xp: (n: number) => `+${n} XP`,
    ready: "Готово",
    none: "Занятие ещё не завершено",
  },
  themes: {
    noContent: "0/0 · контент ещё не готов",
    count: (learned: number, total: number) => `${learned}/${total}`,
  },
  settings: {
    progressTitle: "Прогресс",
    export: "Скачать прогресс",
    import: "Загрузить из файла",
    imported: "Прогресс загружен",
    importFailed: "Файл нечитаем — ничего не изменено",
    resetTitle: "Очистить прогресс",
    reset: "Очистить",
    resetConfirm1: "Очистить весь прогресс?",
    resetConfirm2: "Уверены? Это удалит все ответы и серии.",
    confirmContinue: "Да, очистить",
    cancel: "Отменить",
    aboutTitle: "О приложении",
    aboutLine: "Учебник по ПДД для понимания",
    version: (v: string) => `Версия контента ${v}`,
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
