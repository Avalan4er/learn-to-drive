import type { Theme } from "./types";

/** Curriculum order from `docs/SPEC.md`. Themes may stay empty until their batch lands. */
export const themes: Theme[] = [
  {
    id: "signs",
    title: "Дорожные знаки",
    order: 1,
    description: "Что означает каждый знак и где его действие заканчивается.",
  },
  {
    id: "marking",
    title: "Дорожная разметка",
    order: 2,
    description:
      "Линии, зебра, стоп-линия: что разрешено и что запрещено пересекать.",
  },
  {
    id: "lights",
    title: "Светофоры и регулировщик",
    order: 3,
    description:
      "Сигналы светофора, мигающие сигналы и приоритет регулировщика.",
  },
  {
    id: "intersections",
    title: "Перекрёстки и приоритет",
    order: 4,
    description:
      "Кто проезжает первым: главная дорога, помеха справа, повороты.",
  },
  {
    id: "speed",
    title: "Скорость и дистанция",
    order: 5,
    description: "Ограничения скорости и дистанция в разных условиях.",
  },
  {
    id: "maneuvers",
    title: "Обгон, остановка, стоянка",
    order: 6,
    description: "Когда маневр разрешён и где его запрещают.",
  },
  {
    id: "parking",
    title: "Парковка",
    order: 7,
    description: "Способы постановки, тротуар, эвакуация и штрафы.",
  },
  {
    id: "documents",
    title: "Документы и обязанности",
    order: 8,
    description: "Что должно быть в машине и что обязан делать водитель.",
  },
  {
    id: "inspection",
    title: "Остановка инспектором",
    order: 9,
    description: "Основания остановки, осмотр и досмотр, порядок действий.",
  },
  {
    id: "accident",
    title: "ДТП и неисправности",
    order: 10,
    description:
      "Что делать при ДТП и при неисправности, которая мешает ехать.",
  },
  {
    id: "others",
    title: "Другие участники движения",
    order: 11,
    description:
      "Велосипедисты, мопеды, средства индивидуальной мобильности и гужевые повозки.",
  },
  {
    id: "rules",
    title: "Правила и термины",
    order: 12,
    description:
      "Единый порядок движения, обязанности участников, ответственность и основные термины.",
  },
];
