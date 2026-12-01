# Screen Design — LearnToDrive V1

Task T9. Mobile-first wireframes (360 × 640 base) for the five screens in `docs/SPEC.md`, their states, and the navigation path. Labels are the real Russian UI strings. Date: 2026-11-28.

## Visual direction

The app is a study tool about roads, not a game. Visual theme: **Console** (Hallmark) — graphite ground in three lightness steps, hairline panels cut from one surface, no shadow, no glow. Two meanings, never swapped: **amber = the person** (streak, the one primary control, the current nav page), **cool blue = the instrument** (readings, counts, progress fill, content version). Green/red exist only for the answer verdict.

| Token | Value | Use |
|---|---|---|
| `--paper` | `oklch(17% 0.008 250)` | page background |
| `--paper-2` | `oklch(21% 0.009 250)` | panels, option buttons |
| `--paper-3` | `oklch(13.5% 0.007 250)` | pressed/hover step |
| `--ink` | `oklch(95% 0.005 250)` | titles, large readings |
| `--ink-2` | `oklch(83% 0.008 250)` | lede, question, measured text |
| `--ink-muted` | `oklch(71% 0.01 250)` | body and captions |
| `--rule` / `--rule-2` | `oklch(31% / 42% … 250)` | hairlines, selected spine |
| `--accent` / `--accent-ink` | `oklch(82% 0.15 80)` / `oklch(18% 0.04 75)` | amber: primary control, person |
| `--cool` | `oklch(77% 0.12 245)` | instrument readings and progress fill |
| `--correct` / `--wrong` | `oklch(76% 0.15 150)` / `oklch(70% 0.17 25)` | verdict only |

Type: **IBM Plex Sans** 400/500 for display and body — the theme's Host Grotesk has no Cyrillic, so a Cyrillic grotesk stands in. **JetBrains Mono** 400/500 for what the system measured (counts, XP, version), tabular figures with a slashed zero; mono never on a label, head or button. Sizes: 26px title (−0.03em tracking), 20px question, 16px body, 14px measured, 13px caption, 34px reading (Summary XP). Two weights, no bold headings.
Both families are self-hosted in `public/fonts/` (latin + Cyrillic subsets, SIL OFL) so the offline PWA keeps its typography.
Spacing scale: 4 / 8 / 12 / 16 / 24 / 32. Radius 10px on panels, 6px on controls, 1px borders, no drop shadows.
Motion: 120ms ease-out on color and surface changes only; full stop under `prefers-reduced-motion`.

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
- **First run** — streak «0», due «0», next lesson «Первые знаки: запрет и приоритет», CTA «Начать урок».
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
│ Знаки: свой вектор по ГОСТ   │
│ Версия контента 2026.12      │
├─────────────────────────────┤
│ Сегодня  Темы  Настройки     │
└─────────────────────────────┘
```

Import result is inline, never a toast: «Прогресс загружен» or «Файл нечитаем — ничего не изменено».

## Accessibility

- Everything reachable by keyboard; option buttons are real `<button>`s in DOM order = display order (shuffle happens in data, not visually reordered by CSS).
- Visible focus ring: 2px `--accent` offset, never removed.
- Feedback block is `role="status"` with `aria-live="polite"`, so correct/incorrect is announced.
- Every image has alt text naming the object, never the answer: «Знак 2.4» / «Перекрёсток равнозначных дорог». Sign SVGs carry the GOST number in alt.
- Contrast: ink on bg and on surface ≥ 7:1; `--correct`/`--wrong` used on white for text ≥ 5:1. State is also conveyed by text, not color alone.
- Touch targets ≥ 44px; option buttons full-width, 48px tall minimum.
- Layout holds at 360px (single column) and 768px (content max-width 620px, centered); no horizontal scroll.
- Reduced motion: state changes swap instantly.
