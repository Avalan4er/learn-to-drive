# Screen Design — LearnToDrive V1

Task T9. Mobile-first wireframes (360 × 640 base) for the five screens in `spec/SPEC.md`, their states, and the navigation path. Labels are the real Russian UI strings. Date: 2026-11-28.

## Visual direction

The app is a study tool about roads, not a game. Flat surfaces, one ink color, one accent, real typographic hierarchy, no gradients, glows, emoji, or uppercase-tracked labels.

| Token | Value | Use |
|---|---|---|
| `--ink` | `#1B1F23` | all text |
| `--ink-muted` | `#5B646C` | secondary text, sources |
| `--surface` | `#FFFFFF` | cards |
| `--bg` | `#F4F2EE` | page background |
| `--line` | `#D8D4CC` | borders, dividers |
| `--accent` | `#0E5C8A` | primary action, progress fill |
| `--correct` | `#1E6B3A` | correct state |
| `--wrong` | `#B3261E` | wrong state |

Type scale: 26px title, 20px question, 16px body/options, 13px metadata. One weight pair (regular + medium); no bold everywhere.
Spacing scale: 4 / 8 / 12 / 16 / 24 / 32. Radius 10px, 1px borders, no drop shadows.
Motion: 120ms ease-out on state changes only; full stop under `prefers-reduced-motion`.

## Navigation path

```
                 ┌────────────┐
      ┌──────────│  Session   │──────────┐
      │          └────────────┘          │
      ▼                ▲                ▼
┌──────────┐   exit confirm      ┌──────────┐
│  Today   │◀────── "Готово" ────│ Summary  │
└──────────┘                     └──────────┘
   │  │  │
   │  └─┼──────────────┐
   ▼    ▼              ▼
┌──────────┐    ┌────────────┐
│  Themes  │    │  Settings  │
└──────────┘    └────────────┘
```

Routes: `#/` Today, `#/session`, `#/summary`, `#/themes`, `#/settings`. Bottom nav holds Сегодня / Темы / Настройки; Session and Summary are reached only from Today and each other. Exit from Session asks for confirmation.

## Today

```
┌─────────────────────────────┐
│ LearnToDrive          Темы ⚙ │   header: app name, nav links
├─────────────────────────────┤
│ Серия 12 дней   XP 148       │   streak + XP, muted
│                               │
│ Сегодня: 7 повторений        │   due count, ink
│ Новый урок: Кто проезжает    │   next lesson title
│ первым                       │
│                               │
│ ┌───────────────────────────┐ │
│ │      Продолжить           │ │  primary CTA, accent fill
│ └───────────────────────────┘ │
├─────────────────────────────┤
│ Сегодня  Темы  Настройки     │   bottom nav
└─────────────────────────────┘
```

States:
- **First run** — streak «0», due «0», next lesson «Первые знаки: запрет и приоритет», CTA «Начать первый урок».
- **Nothing to do** — «На сегодня всё», next review «Повторения — 28 ноября», CTA disabled with the reason as text (not a tooltip).
- **Backlog** — due count shown exactly (e.g. «18 повторений, в уроке — 15»); a short line «Остальные — завтра».
- **Corrupt data notice** — one banner above the counts: «Файл прогресса повреждён — сохранена копия», plus a link to Settings.

## Session

```
┌─────────────────────────────┐
│ ✕            ▮▮▮▮▮▯▯ 3/9    │   exit button + progress bar
├─────────────────────────────┤
│                ┌───────────┐ │
│                │  2.2 SVG  │ │  prompt image, 160px square
│                └───────────┘ │
│ Что означает этот знак?      │   question, 20px
│                               │
│ ┌───────────────────────────┐ │
│ │ Уступите дорогу           │ │  option button
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Главная дорога            │ │
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Движение без остановки    │ │
│ │ запрещено                 │ │
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Въезд запрещён            │ │
│ └───────────────────────────┘ │
└─────────────────────────────┘
```

Feedback state replaces the option list region, keeping the image:

```
┌─────────────────────────────┐
│ ✓ Верно                     │   correct: green, 20px
│                               │
│ Уступить дорогу нужно ТС,   │   one-line explanation, 16px
│ движущимся по пересекаемой   │
│ дороге.                      │
│ Источник: ПДД 2026, с. 125   │   13px muted
│                               │
│ ┌───────────────────────────┐ │
│ │      Далее                │ │  continue
│ └───────────────────────────┘ │
└─────────────────────────────┘
```

Wrong state: «✗ Неверно» in red, same explanation block, plus «Повтор в этом уроке» (13px, muted) so the retry is expected, not surprising. Exit confirm: dialog «Сохранить текущий прогресс и выйти?» with «Выйти» / «Продолжить».

`text`-kind items omit the image block and start from the question; `text-to-image` shows text options rendered as small sign thumbnails.

## Summary

```
┌─────────────────────────────┐
│ Урок завершён               │   title, 26px
├─────────────────────────────┤
│ Верно 7  ·  Неверно 2        │
│ +7 XP                        │
│ Серия: 13 дней               │
│ Новые: 2 знака изучены       │   items reaching the mastery bar
│ Первый повтор: 29 ноября     │   earliest due
│                               │
│ ┌───────────────────────────┐ │
│ │      Готово               │ │  → Today
│ └───────────────────────────┘ │
└─────────────────────────────┘
```

States: session exited early keeps the same layout with the title «Урок прерван» and counts for what was answered. Milestone days (7/30/100) show one calm line, «Серия 7 дней», no confetti.

## Themes

```
┌─────────────────────────────┐
│ Темы                        │
├─────────────────────────────┤
│ Дорожные знаки              │
│ ▮▮▮▮▮▮▮▮▮▮ 6/6              │   learned/total, accent fill
│                               │
│ Перекрёстки и приоритет     │
│ ▮▮▮▮░░░░░░ 3/6              │
│                               │
│ Светофоры и регулировщик    │
│ ▮░░░░░░░░░░ 1/6              │
│                               │
│ Дорожная разметка           │
│ 0/0 · контент ещё не готов   │   muted, no empty bar
├─────────────────────────────┤
│ Сегодня  Темы  Настройки     │
└─────────────────────────────┘
```

Read-only. No lesson navigation, no "start this theme" — curriculum order is decided by the daily session.

## Settings

```
┌─────────────────────────────┐
│ Настройки                   │
├─────────────────────────────┤
│ Прогресс                    │
│ [Скачать прогресс]          │   downloads ltd-progress.json
│ [Загрузить из файла]        │   file picker; validates first
│                               │
│ Очистить прогресс           │   destructive, red text
│   → confirm 1 → confirm 2   │
├─────────────────────────────┤
│ О приложении                │
│ Учебник по ПДД для понимания │
│ Факты: ПДД 2026 (ред.        │
│ Фасхутдинов), с. 57–131      │
│ Знаки: drawn from GOST       │
│ Версия контента 2026.11      │
├─────────────────────────────┤
│ Сегодня  Темы  Настройки     │
└─────────────────────────────┘
```

Import result is inline, never a toast: «Прогресс загружен» or «Файл нечитаем — ничего не изменено».

## Accessibility

- Everything reachable by keyboard; option buttons are real `<button>`s in DOM order = display order (shuffle happens in data, not visually reordered by CSS).
- Visible focus ring: 2px `--accent` offset, never removed.
- Feedback block is `role="status"` with `aria-live="polite"`, so correct/incorrect is announced.
- Every image has alt text naming the object, never the answer: «Знак 2.2» / «Перекрёсток равнозначных дорог». Sign SVGs carry the GOST number in alt.
- Contrast: ink on bg and on surface ≥ 7:1; `--correct`/`--wrong` used on white for text ≥ 5:1. State is also conveyed by text, not color alone.
- Touch targets ≥ 44px; option buttons full-width, 48px tall minimum.
- Layout holds at 360px (single column) and 768px (content max-width 620px, centered); no horizontal scroll.
- Reduced motion: state changes swap instantly.
