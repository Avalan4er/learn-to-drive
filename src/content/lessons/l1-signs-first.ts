import type { Item, Lesson } from "../types";

export const lesson: Lesson = {
  id: "l1-signs-first",
  themeId: "signs",
  title: "Первые знаки: запрет и приоритет",
  order: 1,
  itemIds: [
    "sign.3.1",
    "sign.2.2",
    "sign.2.5",
    "sign.2.1",
    "sign.3.24",
    "sign.3.27-vs-3.28",
  ],
};

export const items: Item[] = [
  {
    id: "sign.3.1",
    lessonId: "l1-signs-first",
    concept: "Знак 3.1 «Въезд запрещён»",
    explanation:
      "«Кирпич» висит там, куда въезжать нельзя: он закрыт для всех машин в этом направлении.",
    source: { book: "pdd-commented", page: 128 },
    forms: [
      {
        id: "sign.3.1.meaning",
        kind: "image-to-text",
        prompt: "Что означает этот знак?",
        image: { kind: "sign", id: "3.1" },
        options: [
          {
            id: "a",
            text: "Въезд всех транспортных средств в данном направлении запрещён",
          },
          { id: "b", text: "Движение без остановки запрещено" },
          { id: "c", text: "Остановка и стоянка запрещены" },
          { id: "d", text: "Это главная дорога — проезжай первым" },
        ],
        answerId: "a",
      },
      {
        id: "sign.3.1.pick",
        kind: "text-to-image",
        prompt: "Какой знак означает «Въезд запрещён»?",
        options: [
          { id: "a", image: { kind: "sign", id: "3.1" }, alt: "Знак 3.1" },
          { id: "b", image: { kind: "sign", id: "2.5" }, alt: "Знак 2.5" },
          { id: "c", image: { kind: "sign", id: "3.27" }, alt: "Знак 3.27" },
          { id: "d", image: { kind: "sign", id: "3.24" }, alt: "Знак 3.24" },
        ],
        answerId: "a",
      },
    ],
  },
  {
    id: "sign.2.2",
    lessonId: "l1-signs-first",
    concept: "Знак 2.2 «Уступите дорогу»",
    explanation:
      "Знак не запрещает ехать — он требует пропустить машины, которые движутся по пересекаемой дороге.",
    source: { book: "pdd-commented", page: 126 },
    forms: [
      {
        id: "sign.2.2.meaning",
        kind: "image-to-text",
        prompt: "Что предписывает этот знак?",
        image: { kind: "sign", id: "2.2" },
        options: [
          {
            id: "a",
            text: "Уступить дорогу транспортным средствам на пересекаемой дороге",
          },
          { id: "b", text: "Остановиться перед стоп-линией" },
          { id: "c", text: "Ехать первым: здесь главная дорога" },
          { id: "d", text: "Не превышать 60 км/ч" },
        ],
        answerId: "a",
      },
      {
        id: "sign.2.2.pick",
        kind: "text-to-image",
        prompt: "Какой знак требует уступить дорогу на пересекаемой дороге?",
        options: [
          { id: "a", image: { kind: "sign", id: "2.2" }, alt: "Знак 2.2" },
          { id: "b", image: { kind: "sign", id: "2.1" }, alt: "Знак 2.1" },
          { id: "c", image: { kind: "sign", id: "2.5" }, alt: "Знак 2.5" },
          { id: "d", image: { kind: "sign", id: "3.1" }, alt: "Знак 3.1" },
        ],
        answerId: "a",
      },
    ],
  },
  {
    id: "sign.2.5",
    lessonId: "l1-signs-first",
    concept: "Знак 2.5 «Движение без остановки запрещено»",
    explanation:
      "Знак STOP требует полную остановку: перед стоп-линией, а если её нет — перед краем пересекаемой проезжей части.",
    source: { book: "pdd-commented", page: 126 },
    forms: [
      {
        id: "sign.2.5.meaning",
        kind: "image-to-text",
        prompt: "Что требует этот знак?",
        image: { kind: "sign", id: "2.5" },
        options: [
          {
            id: "a",
            text: "Остановиться перед стоп-линией, а без неё — перед краем пересекаемой проезжей части",
          },
          {
            id: "b",
            text: "Уступить дорогу, не останавливаясь, если пересекаемая дорога свободна",
          },
          { id: "c", text: "Въезд всех транспортных средств запрещён" },
          { id: "d", text: "Остановиться после перекрёстка, освободив его" },
        ],
        answerId: "a",
      },
      {
        id: "sign.2.5.pick",
        kind: "text-to-image",
        prompt: "Какой знак требует обязательной остановки перед перекрёстком?",
        options: [
          { id: "a", image: { kind: "sign", id: "2.5" }, alt: "Знак 2.5" },
          { id: "b", image: { kind: "sign", id: "2.2" }, alt: "Знак 2.2" },
          { id: "c", image: { kind: "sign", id: "2.1" }, alt: "Знак 2.1" },
          { id: "d", image: { kind: "sign", id: "3.1" }, alt: "Знак 3.1" },
        ],
        answerId: "a",
      },
      {
        id: "sign.2.5.stop-line",
        kind: "scenario",
        prompt:
          "Вы подъезжаете к перекрёстку по своей полосе: перед вами знак 2.5 и стоп-линия. Что нужно сделать?",
        image: { kind: "scene", id: "stop-line" },
        options: [
          {
            id: "a",
            text: "Остановиться перед стоп-линией и продолжить, когда пересекаемая дорога свободна",
          },
          {
            id: "b",
            text: "Остановиться за стоп-линией, уже на пересекаемой проезжей части",
          },
          {
            id: "c",
            text: "Проехать без остановки, если по пересекаемой дороге никто не едет",
          },
          {
            id: "d",
            text: "Уступить машину справа и проехать перекрёсток первым",
          },
        ],
        answerId: "a",
      },
    ],
  },
  {
    id: "sign.2.1",
    lessonId: "l1-signs-first",
    concept: "Знак 2.1 «Главная дорога»",
    explanation:
      "На нерегулируемом перекрёстке знак 2.1 даёт право ехать первым, а водители с пересекаемой дороги уступают вам.",
    source: { book: "pdd-commented", page: 125 },
    forms: [
      {
        id: "sign.2.1.meaning",
        kind: "image-to-text",
        prompt: "Что даёт этот знак на нерегулируемом перекрёстке?",
        image: { kind: "sign", id: "2.1" },
        options: [
          {
            id: "a",
            text: "Право преимущественного проезда — вы едете первым",
          },
          { id: "b", text: "Обязанность уступить дорогу пересекаемой дороге" },
          { id: "c", text: "Обязательную остановку перед перекрёстком" },
          { id: "d", text: "Разрешение ехать не быстрее 60 км/ч" },
        ],
        answerId: "a",
      },
      {
        id: "sign.2.1.pick",
        kind: "text-to-image",
        prompt: "Какой знак обозначает главную дорогу?",
        options: [
          { id: "a", image: { kind: "sign", id: "2.1" }, alt: "Знак 2.1" },
          { id: "b", image: { kind: "sign", id: "2.2" }, alt: "Знак 2.2" },
          { id: "c", image: { kind: "sign", id: "3.28" }, alt: "Знак 3.28" },
          { id: "d", image: { kind: "sign", id: "3.24" }, alt: "Знак 3.24" },
        ],
        answerId: "a",
      },
    ],
  },
  {
    id: "sign.3.24",
    lessonId: "l1-signs-first",
    concept: "Знак 3.24 «Ограничение скорости»",
    explanation:
      "Число на знаке — верхний предел скорости: ехать быстрее указанного значения запрещено.",
    source: { book: "pdd-commented", page: 131 },
    forms: [
      {
        id: "sign.3.24.meaning",
        kind: "image-to-text",
        prompt: "Что запрещает этот знак?",
        image: { kind: "sign", id: "3.24" },
        options: [
          { id: "a", text: "Движение со скоростью больше 60 км/ч" },
          {
            id: "b",
            text: "Движение всех транспортных средств по этой дороге",
          },
          { id: "c", text: "Остановку и стоянку всех транспортных средств" },
          { id: "d", text: "Движение с дистанцией менее 60 м" },
        ],
        answerId: "a",
      },
      {
        id: "sign.3.24.pick",
        kind: "text-to-image",
        prompt: "Какой знак ограничивает скорость до 60 км/ч?",
        options: [
          { id: "a", image: { kind: "sign", id: "3.24" }, alt: "Знак 3.24" },
          { id: "b", image: { kind: "sign", id: "3.27" }, alt: "Знак 3.27" },
          { id: "c", image: { kind: "sign", id: "3.1" }, alt: "Знак 3.1" },
          { id: "d", image: { kind: "sign", id: "2.5" }, alt: "Знак 2.5" },
        ],
        answerId: "a",
      },
    ],
  },
  {
    id: "sign.3.27-vs-3.28",
    lessonId: "l1-signs-first",
    concept: "Знаки 3.27 и 3.28: остановка и стоянка",
    explanation:
      "Крест (3.27) запрещает и остановку, и стоянку; одна косая черта (3.28) запрещает только стоянку.",
    source: { book: "pdd-commented", page: 131 },
    forms: [
      {
        id: "sign.3.27.meaning",
        kind: "image-to-text",
        prompt: "Что запрещает этот знак?",
        image: { kind: "sign", id: "3.27" },
        options: [
          { id: "a", text: "Остановку и стоянку всех транспортных средств" },
          { id: "b", text: "Только стоянку — остановиться здесь можно" },
          { id: "c", text: "Движение всех транспортных средств" },
          {
            id: "d",
            text: "Движение всех транспортных средств, кроме маршрутных",
          },
        ],
        answerId: "a",
      },
      {
        id: "sign.3.28.pick",
        kind: "text-to-image",
        prompt: "Какой знак запрещает только стоянку?",
        options: [
          { id: "a", image: { kind: "sign", id: "3.28" }, alt: "Знак 3.28" },
          { id: "b", image: { kind: "sign", id: "3.27" }, alt: "Знак 3.27" },
          { id: "c", image: { kind: "sign", id: "2.1" }, alt: "Знак 2.1" },
          { id: "d", image: { kind: "sign", id: "3.24" }, alt: "Знак 3.24" },
        ],
        answerId: "a",
      },
    ],
  },
];
