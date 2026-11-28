/** Correct option text for lesson 1, in curriculum order (first form of each item). */
export const CORRECT_OPTIONS = [
  "Въезд всех транспортных средств в данном направлении запрещён",
  "Уступить дорогу транспортным средствам на пересекаемой дороге",
  "Остановиться перед стоп-линией, а без неё — перед краем пересекаемой проезжей части",
  "Право преимущественного проезда — вы едете первым",
  "Движение со скоростью больше 60 км/ч",
  "Остановку и стоянку всех транспортных средств",
] as const;

/** One wrong option of the first question, for feedback-state captures. */
export const WRONG_OPTION = "Движение без остановки запрещено";
