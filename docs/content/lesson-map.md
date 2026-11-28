# Lesson Map — V1 content seed

Task T7. Source of candidate facts for `src/content`, following `spec/SPEC.md` (themes and order, MVP seed 3 lessons × 6 items) and `docs/learning-architecture.md` (form kinds). Date: 2026-11-28.

All fact statements are original paraphrase in Russian — no book sentence is reproduced. Book titles and page numbers are metadata only.

## Page-reference convention

Every page below is a **PDF page number** from the pypdf extraction (the number a reader can jump to in the local file), not a printed page number:

- Фасхутдинов ПДД (Автошкола): printed page = PDF − 1 (verified from its TOC: section 1 is printed p.5 and appears on PDF p.6).
- Шумский booklets: printed page = PDF − 1 (cover p.1, TOC p.2, content starts printed p.1 on PDF p.3). The printed number is visible at the bottom of extracted pages.
- Громов: printed page mapping unverified — references marked "≈" are chunk-level and need re-checking before use as a `Source.page`.

## 1. Book inventory (`Source.book` values)

| id | book | PDF pages | good for |
|---|---|---|---|
| `pdd-commented` | Фасхутдинов Р. (ред.) — ПДД 2026 с комментариями, фотографиями и 3D иллюстрациями (Автошкола), 2025 | 250 | **Primary source of truth**: ПДД text clause-by-clause + commentary; annexes: signs p.121–156, markings p.157–166, ОП/неисправности p.166–192, штраф-таблица p.193+ |
| `pdd-fingers` | Громов Павел — ПДД на пальцах (ПДД 3D), 2026 | 290 | Plain-language cross-check of the same rules; annexes ≈ p.161–200 |
| `signs-markings` | Шумский — Что скрывают знаки и разметка | 61 | Practical traps for signs and markings: zones, plates, tram priority, roundabout combos |
| `intersections` | Шумский — Перекрестки (70 подстав) | 82 | Complex intersections, lane-choice traps, dedicated lanes, who may deviate from signs |
| `traffic-lights` | Шумский — Светофоры (50 ловушек) | 71 | Blinking signals, yellow ambiguity, repeat-violation rules |
| `road-traps` | Шумский — 100 ловушек на дорогах | 76 | Overtaking, U-turns, roundabout maneuvering |
| `parking` | Шумский — Парковки | 34 | Parking definitions, sidewalk parking, fines, эвакуация |
| `rules-2026` | Шумский — Новые правила 2025–2026 | 43 | Recent changes: new signs/plates, parking sign combos, child transport rules |
| `accident-guide` | Шумский — Что делать при ДТП | 70 | Accident procedure, self-protocol, fraud traps |
| `cop-stop` | Шумский — Что делать, если остановил гаишник | 39 | Inspection procedure: stop grounds, осмотр vs досмотр, refusal rights |
| `violations` | Шумский — Библиотека водителя (20 нарушений) | 26 | Common violations with exact fine amounts and maneuver legality |
| `exam-tickets` | Экзаменационные билеты А, В, М | 164 | **Skipped** — scanned, no text layer; ticket bank is out of V1 scope |

## 2. Theme → candidate facts + form fit + asset

★ = selected for the MVP. Facts ≤ ~25 words. `forms` = which kinds fit; `asset` = what must be drawn.

### Theme 1 — Дорожные знаки (12 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| ★ | Знак 2.1 «Главная дорога» даёт право преимущественного проезда нерегулируемых перекрёстков. | `pdd-commented` p.125 | image-to-text, text-to-image, scenario | sign 2.1 |
| ★ | Знак 2.2 «Уступите дорогу»: уступить дорогу ТС, движущимся по пересекаемой дороге. | `pdd-commented` p.126 | image-to-text, text-to-image, scenario | sign 2.2 |
| ★ | Знак 2.5 требует обязательной остановки перед стоп-линией, а без неё — перед краем пересекаемой проезжей части. | `pdd-commented` p.126 | image-to-text, text-to-image, scenario | sign 2.5 + scene с stop-линией |
| ★ | Знак 3.1 «Въезд запрещён» («кирпич») запрещает въезд всех ТС в данном направлении. | `pdd-commented` p.128 | image-to-text, text-to-image | sign 3.1 |
| ★ | Знак 3.24 запрещает движение со скоростью больше указанной на знаке числа. | `pdd-commented` p.131 | image-to-text, text-to-image, text | sign 3.24 с числом |
| ★ | 3.27 запрещает остановку; 3.28 — только стоянку; крест и «парковка» различаются по форме. | `pdd-commented` p.131 | image-to-text, text-to-image | signs 3.27, 3.28 |
| | Зона действия знаков 3.24 и 3.27–3.30 заканчивается на ближайшем перекрёстке. | `pdd-commented` p.132–134 | scenario, text | scene: знак + перекрёсток |
| | Конец жёлтой разметки не отменяет знак 3.27 — зона действует до перекрёстка или знака парковки (правка 2022 г.). | `rules-2026` p.6 | scenario, text | scene: знак + жёлтая линия |
| | Знак 4.3 «Круговое движение» предписывает ехать только против часовой стрелки вокруг островка. | `pdd-commented` p.135; `signs-markings` p.32 | image-to-text, scenario | sign 4.3 + scene круг |
| | Табличка 8.1.1 без стрелок — расстояние до ограничения; 8.2.1 со стрелками — длина зоны действия знака. | `signs-markings` p.42–43 | text-to-image, text | signs + таблички |
| | Знак 1.22 «Пешеходный переход» только предупреждает о переходе впереди, но не обозначает его. | `pdd-commented` p.123 | image-to-text, text | sign 1.22 |
| | Предупреждающие знаки ставят за 50–100 м в населённых пунктах и за 150–300 м вне их. | `pdd-commented` p.124 | text | none (text form) |

### Theme 2 — Дорожная разметка (8 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | Сплошную 1.1 и двойную сплошную 1.3 пересекать запрещается; 1.2 — только к обочине. | `pdd-commented` p.163 | image-to-text, scenario | marking 1.1/1.3 scene |
| | Разметка 1.12 обозначает место остановки при знаке 2.5 или запрещающем сигнале светофора. | `pdd-commented` p.160 | image-to-text, text | marking 1.12 |
| | Разметка 1.14 («зебра») обозначает пешеходный переход; стрелки 1.14.2 указывают направление пешеходов. | `pdd-commented` p.161 | image-to-text, text-to-image | marking 1.14 |
| | Жёлтый «зигзаг» 1.17.1/1.17.2 — место остановки автобусов/такси и трамваев. | `pdd-commented` p.161 | image-to-text, text | marking 1.17 |
| | Жёлтая «вафельница» 1.26: нельзя въезжать на участок перекрёстка, если впереди затор. | `pdd-commented` p.163 (правило 13.2 — p.88) | scenario, image-to-text | scene: вафельница + затор |
| | Если знаки и разметка противоречат друг другу — действует знак; временная (оранжевая) разметка — над постоянной. | `pdd-commented` p.164; `signs-markings` p.44 | text, scenario | scene: знак vs разметка |
| | Жёлтая линия 1.4 запрещает остановку, жёлтая 1.10 — стоянку. | `pdd-commented` p.158–160 | image-to-text, text | markings 1.4, 1.10 |
| | Сплошная 1.1 может обозначать границы стояночных мест — «ловушка» на парковке: пересечение формально запрещено. | `signs-markings` p.45 | scenario, text | scene: парковка со сплошной |

### Theme 3 — Светофоры и регулировщик (11 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| ★ | Зелёный разрешает движение; зелёный мигающий разрешает и предупреждает, что его время истекает. | `pdd-commented` p.57 | image-to-text, text | светофор green/green-blink |
| ★ | Жёлтый мигающий разрешает движение и означает нерегулируемый перекрёсток или переход. | `pdd-commented` p.58 | image-to-text, scenario | светофор yellow-blink + scene |
| ★ | Красный (в том числе мигающий) запрещает; сочетание красного и жёлтого запрещает и ждёт зелёный. | `pdd-commented` p.58 | image-to-text, text | светофор red, red+yellow |
| ★ | При запрещающем сигнале нужно остановиться перед стоп-линией (разметка 1.12 / знак 6.16), а без неё — перед перекрёстком/переездом/светофором. | `pdd-commented` p.62 | image-to-text, scenario | scene stop-line + красный |
| ★ | Если при жёлтом остановиться можно только экстренным торможением — разрешено продолжить движение. | `pdd-commented` p.63 | text, scenario | scene: машина у стоп-линии |
| ★ | Регулировщик главнее: его сигналы выполняются, даже если они противоречат светофору, знакам и разметке. | `pdd-commented` p.63 | text, scenario | scene: регулировщик |
| | Зелёная стрелка в допсекции разрешает поворот налево и разворот, если знак не запрещает; погасшая секция или красный контур = запрет в этом направлении. | `pdd-commented` p.58–59 | image-to-text, scenario | светофор со стрелкой |
| | Регулировщик: правая рука вытянута вперёд — со стороны левого бока всем всем направлениям, со стороны груди — только направо. | `pdd-commented` p.61 | image-to-text, text | регулировщик жесты |
| | Рука регулировщика поднята вверх — движение всех ТС и пешеходов во всех направлениях запрещено. | `pdd-commented` p.62 | image-to-text, text | регулировщик жест вверх |
| | Зелёный мигающий по ГОСТ горит ~3 с; проехать можно на любое мигание — но ускоряться на нём опасно. | `traffic-lights` p.6–7 | text | optional: green-blink |
| | Жёлтый на практике почти везде трактуется камерами как запрещающий (кроме Москвы) — штраф, хотя формально по Правилам можно ехать, если не успеваешь остановиться. | `traffic-lights` p.8; `cop-stop` p.17 | text | none — **enforcement divergence, flag** |

### Theme 4 — Перекрёстки и приоритет (13 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| ★ | На перекрёстке неравнозначных дорог с второстепенной уступить всем приближающимся по главной — независимо от их направления. | `pdd-commented` p.91 | scenario | scene: главная/второстепенная |
| ★ | На перекрёстке равнозначных дорог без знаков уступить приближающемуся справа. | `pdd-commented` p.93 | scenario, image-to-text | scene: помеха справа |
| ★ | Поворот налево или разворот на равнозначной: уступить встречным, едущим прямо или направо. | `pdd-commented` p.93 | scenario | scene: поворот налево |
| ★ | При повороте направо или налево уступить пешеходам и велосипедистам, пересекающим проезжую часть дороги, на которую ты поворачиваешь. | `pdd-commented` p.88 | scenario, image-to-text | scene: поворот + зебра |
| ★ | Въезжая на круг (знак 4.3) по неглавной дороге, уступить всем, кто уже движется по кругу. | `pdd-commented` p.93–94 | scenario, image-to-text | scene: круг + 4.3 |
| ★ | Если покрытие/приоритет дороги не определены (ночь, снег, грязь) — считай себя на второстепенной. | `pdd-commented` p.94 | text, scenario | optional night scene |
| | Жёлтый мигающий или выключенные светофоры — перекрёсток нерегулируемый; действует приоритет знаков. | `pdd-commented` p.88 | scenario, text | scene: жёлтый мигающий |
| | Нельзя выезжать на перекрёсток, если впереди образовался затор, заставивший бы остановиться поперек движения. | `pdd-commented` p.88 | scenario | scene: затор на перекрёстке |
| | При одновременном разрешении трамваю и машине трамвай имеет преимущество независимо от направления. | `pdd-commented` p.90 | scenario, text | scene: трамвай |
| | Главная дорога меняет направление — участники по главной между собой едут по правилам равнозначных. | `pdd-commented` p.92 | scenario | scene: главная по диагонали |
| | Выезд с прилегающей территории (двор) не перекрёсток: правила приоритета перекрёстков там не действуют. | `pdd-commented` p.11; `intersections` p.6 | text, scenario | scene: выезд из двора |
| | Исключения приоритета трамвая («три Д»): автомобиль на главной; трамвай по допсекции при красном/жёлтом; трамвай из депо. | `signs-markings` p.11–12 | scenario, text | scene: трамвай x3 |
| | Знак 2.1 при въезде на круг + знак 2.2 на кругу: преимущество у въезжающего, машины на круге пропускают. | `signs-markings` p.31 | scenario | scene: круг со знаками приоритета |

### Theme 5 — Скорость и дистанция (8 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | В населённых пунктах разрешено не более 60 км/ч; в жилых и велосипедных зонах и во дворах — не более 20 км/ч. | `pdd-commented` p.77 ( agrees `pdd-fingers` ≈p.89) | text, image-to-text | sign 5.11/жилзона optional |
| | Вне населённых пунктов легковые и мотоциклы: не более 90 км/ч; на автомагистрали — не более 110 км/ч. | `pdd-commented` p.77–78 | text | scene: автомагистраль + 5.1 |
| | Владельцы дорог могут поднять скорость до 130 км/ч на дорогах со знаком 5.1 и до 110 со знаком 5.3. | `pdd-commented` p.78 | text | sign 5.1 |
| | При буксировке механического ТС разрешено не более 50 км/ч. | `pdd-commented` p.78 | text | scene: буксировка |
| | Запрещено ехать без необходимости слишком медленно и резко тормозить без нужды. | `pdd-commented` p.78–79 | text | none |
| | На дороге с двумя полосами в одном направлении водители с ограничением скорости и ТС длиннее 7 м держат дистанцию, позволяющая обгоняющему вернуться. | `pdd-commented` p.76 | scenario, text | scene: 2 полосы + обгон |
| | Знак 3.16 запрещает движение с дистанцией между ТС меньше указанной на знаке. | `pdd-commented` p.130 | image-to-text, text | sign 3.16 |
| | Грузовики, перевозящие людей в кузове, и автобусы с организованными детскими группами — не более 60 км/ч. | `pdd-commented` p.78 | text | none |

### Theme 6 — Обгон, остановка, стоянка (12 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | Перед обгоном убедиться, что полоса для выезда свободна на достаточном расстоянии. | `pdd-commented` p.79 | text, scenario | scene: обгон |
| | Обгон запрещён, если впереди идущее ТС само обгоняет, подаёт сигнал поворота налево, или обгон начало следующее за ним ТС. | `pdd-commented` p.79 | scenario, text | scene: поворот впереди |
| | Обгоняемый водитель не должен мешать обгону повышением скорости. | `pdd-commented` p.79 | text | none |
| | Обгон запрещён на регулируемых перекрёстках, на пешеходных переходах, на мостах, в тоннелях, в конце подъёма и на опасных поворотах. | `pdd-commented` p.79–80 | scenario, text | scene: prohibitions montage |
| | Обгон запрещён на ж/д переезде и за 100 м перед ним, но участок после переезда не запрещён. | `pdd-commented` p.79–80; `signs-markings` p.5 | scenario, text | scene: переезд 100 м |
| | Остановка и стоянка разрешены на правой обочине; на левой — в населённых пунктах на дорогах с одной полосой каждого направления без трамвайных путей посередине. | `pdd-commented` p.83–84; `parking` p.4–5 | scenario, text | scene: left/right обочина |
| | Остановка запрещена на пешеходных переходах и ближе 5 м перед ними; вблизи перехода нельзя и парковаться. | `pdd-commented` p.85–86 | scenario, image-to-text | scene: переход + 5 м |
| | Остановка запрещена ближе 15 м от остановок маршрутных ТС/такси (разметка 1.17) и на перекрёстке ближе 5 м от края пересекаемой. | `pdd-commented` p.86–87 | scenario, text | scene: автобусная остановка |
| | Стоянка запрещена на дорогах со знаком 2.1 вне населённых пунктов и ближе 50 м от ж/д переездов. | `pdd-commented` p.87 | text, scenario | sign 2.1 scene |
| | При вынужденной остановке там, где она запрещена, водитель должен принять меры отвести ТС из этого места. | `pdd-commented` p.87 | text | none |
| | Ребёнка младше 7 лет нельзя оставить в стоящем ТС без взрослого. | `pdd-commented` p.87–88 | text | none |
| | Обгон стоящего автобуса через встречную полосу — нарушение: исправный автобус не препятствие. | `cop-stop` p.13 | scenario | scene: автобус + встречка |

### Theme 7 — Парковка (8 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | Остановка — прекращение движения до 5 минут (или ради посадки/высадки, загрузки); стоянка — прекращение более 5 минут. | `parking` p.3 (термины ПДД 1.2) | text | none |
| | Без табличок способа постановки у знака 6.4 разрешена только параллельная стоянка в один ряд. | `pdd-commented` p.84; `parking` p.6 | scenario, text | sign 6.4 + scene |
| | На краю тротуара парковаться разрешено только легковым, мотоциклам и мопедам при 6.4 с табличкой 8.6.2/8.6.3/8.6.6–8.6.9. | `pdd-commented` p.84–85; `parking` p.7 | scenario, text | sign 6.4 + 8.6.x + scene |
| | Грузовикам свыше 3,5 т парковка на тротуаре запрещена всегда. | `rules-2026` p.9; `pdd-commented` p.85 | text | none |
| | Стоянка для длительного отдыха и ночлега вне населённого пункта — только на специально предусмотренных площадках или за пределами дороги. | `pdd-commented` p.85; `parking` p.7 | text | none |
| | Неправильный способ постановки (перпендикулярно без таблички) — штраф ≈500 ₽ (Москва/СПб 2500 ₽). | `parking` p.6–8 | text | none — enforcement |
| | Новый совмещёный знак: 6.4 «Парковка» теперь ставится вместе с табличкой 8.6 — меньше отдельных знаков. | `rules-2026` p.9 | image-to-text | sign 6.4+8.6 совмещ. |
| | Ширина парковочного места по разметке допускается от 2.25 м (в памятке указано «см» — почти наверняка опечатка). | `rules-2026` p.20 | text | **unit ambiguity flag** |

### Theme 8 — Документы и обязанности (10 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | Водитель обязан иметь при себе ВУ и по требованию полиции передавать его для проверки. | `pdd-commented` p.30 | text | none |
| | ВУ выдаётся на 10 лет; категория B — легковые до 3500 кг; любая открытая категория даёт право на «М». | `pdd-commented` p.30–35 (комментарий) | text | none |
| | При себе нужны регистрационные документы на ТС (кроме мопедов), а с прицепом — и на прицеп. | `pdd-commented` p.33–34 | text | none |
| | Полис ОСАГО по требованию сотрудника полиции предъявляется для проверки (в т.ч. в электронном виде). | `pdd-commented` p.35 | text | none |
| | Водитель обязан пристёгиваться ремнями и не перевозить непристёгнутых пассажиров; мотоциклисту нужен застёгнутый мотошлем. | `pdd-commented` p.36 | text | scene: ремни optional |
| | С 26.07.2025 дети 0–11 лет — только в детских удерживающих устройствах; 7–11 на заднем сиденье допустимо с ремнями. | `rules-2026` p.22 | text | none |
| | В темноте/при ограниченной видимости вне населённых пунктов при вынужденной остановке на проезжей части водитель должен быть в жилете со световозвращающими полосами. | `pdd-commented` p.41–42 | text, scenario | scene: жилет |
| | Эксплуатация ТС без обязательного страхования гражданской ответственности запрещена. | `pdd-commented` p.171 | text | none |
| | Запрещено управление в состоянии опьянения, под лекарственными препаратами, ухудшающими реакцию, и передача руля пьяному. | `pdd-commented` p.47 | text | none |
| | Право остановки ТС имеют регулировщики, транспортный надзор (знак 7.14.2) и таможня (7.14.1); лица обязаны предъявить служебное удостоверение. | `pdd-commented` p.42 | text, scenario | sign 7.14.x |

### Theme 9 — Остановка инспектором (9 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | Требование остановки подаётся жезлом, красным диском, громкоговорящей установкой или рукой; место остановки должно быть указано. | `cop-stop` p.4; `pdd-commented` p.62 (6.11) | text, scenario | scene: инспектор + жест |
| | Инспектор подходит со стороны водителя, обязан сразу представиться и назвать причину и цель остановки. | `cop-stop` p.5 | text | none |
| | Водитель вправе сначала потребовать служебное удостоверение — и только потом передавать свои документы. | `cop-stop` p.5 | text | none |
| | Основания для остановки отменены приказом МВД №264 (2023): инспектор может остановить любой автомобиль без причины. | `cop-stop` p.3 | text | **flag: police regulation, not ПДД** |
| | Выйти из машины инспектор вправе требовать лишь при задержании, отстранении от управления, досмотре, подозрении на опьянение или угрозе ему. | `cop-stop` p.6 | text | none |
| | Открытие дверей или багажника — это досмотр ТС: нужен протокол и два понятых или видеозапись; «осмотра» машины закон не знает. | `cop-stop` p.7–8 | text | none |
| | Пересесть в патрульную машину для проверки документов водитель не обязан — закон такой обязанности не содержит. | `cop-stop` p.9 | text | none |
| | От тестера на месте отказаться законно можно, но отказ от мед. освидетельствования влечет лишение прав. | `cop-stop` p.22 | text | **flag: legal advice nuance** |
| | Опьянение: ≥0,16 мг/л выдыхаемого воздуха (или ≥0,3 г/л крови); признаки — запах, неустойчивость позы, нарушение речи. | `cop-stop` p.21 | text | none |

### Theme 10 — ДТП и неисправности (9 candidates)

| # | Fact (RU) | Source | Forms | Asset |
|---|---|---|---|---|
| | При ДТП: немедленно остановиться (не трогать с места), включить аварийку, выставить знак аварийной остановки, не перемещать предметы. | `pdd-commented` p.42; `accident-guide` p.14 | text, scenario | scene: ДТП + треугольник |
| | Знак аварийной остановки ставится не менее 15 м от ТС в населённых пунктах и 30 м вне их. | `pdd-commented` p.64–65; `accident-guide` p.14; `pdd-fingers` ≈p.79 | text | scene: 15/30 м |
| | Если есть раненые: оказать первую помощь, вызвать скорую и полицию, записать фамилии очевидцев. | `pdd-commented` p.43–44; `accident-guide` p.15 | text, scenario | none |
| | Вред только имуществу: сфотографировать положение ТС, освободить проезжую часть; полиция не обязательна, если ОСАГО позволяет оформить без неё. | `pdd-commented` p.45 | text, scenario | scene: фото/европротокол |
| | Оставление места ДТП лишает прав на 1–1,5 года или дает арест до 15 суток. | `pdd-commented` p.45 (комм.); `accident-guide` p.13 | text | none |
| | ДТП необходимо оформить даже при договорённости на месте и отсутствии претензий — уладить ущерб не отменяет ПДД. | `accident-guide` p.47–48 | text | none |
| | Аварийная сигнализация обязательна: ДТП, вынужденная остановка где нельзя, ослепление фарами, буксировка, посадка/высадка детей в ТС с «Перевозка детей». | `pdd-commented` p.63–64 | text, scenario | scene: аварийка |
| | Эксплуатация запрещена при неисправностях тормозов, рулевого управления, световых приборов, шин и без техосмотра. | `pdd-commented` p.170–171 (Перечень ≈ p.176+) | text | none |
| | Страховая сумма ОСАГО: до 400 тыс. ₽ за имущественный вред и до 500 тыс. ₽ за вред жизни/здоровью каждого потерпевшего. | `pdd-commented` p.45 (комм.) | text | none |

## 3. MVP selection — 3 lessons × 6 items, themes 1, 4, 3

Order rationale: a total beginner first learns *what signs mean* (recognition, pure image→text, zero road context), then *who goes first* on a simple top-down intersection (uses sign 2.1/2.2 already learned), then *the traffic light* (adds time-based signals and the stop line, connecting signs to intersections). Every fact is verifiable in the ПДД clause text (`pdd-commented`) and drawable as a sign or simple top-down scene.

### Lesson `l1-signs-first` — «Первые знаки: запрет и приоритет» (theme Дорожные знаки)

Chosen first because it is the alphabet of the road: single-sign recognition, all forms concrete (image-to-text + text-to-image), no ambiguity, and later themes depend on these six.

| item id | concept | fact (RU, one-line paraphrase) | forms | source |
|---|---|---|---|---|
| `sign.3.1` | Знак 3.1 «Въезд запрещён» | Въезд всех ТС в данном направлении запрещён. | image-to-text, text-to-image | `pdd-commented` p.128 |
| `sign.2.2` | Знак 2.2 «Уступите дорогу» | Уступить дорогу ТС, движущимся по пересекаемой дороге. | image-to-text, text-to-image | `pdd-commented` p.126 |
| `sign.2.5` | Знак 2.5 «Движение без остановки запрещено» | Нужно остановиться перед стоп-линией, а без неё — перед краем пересекаемой проезжей части. | image-to-text, scenario | `pdd-commented` p.126 |
| `sign.2.1` | Знак 2.1 «Главная дорога» | Право преимущественного проезда нерегулируемых перекрёстков. | image-to-text, text-to-image | `pdd-commented` p.125 |
| `sign.3.24` | Знак 3.24 «Ограничение скорости» | Движение со скоростью выше числа на знаке запрещено. | image-to-text, text-to-image | `pdd-commented` p.131 |
| `sign.3.27-vs-3.28` | Знаки 3.27 и 3.28 | 3.27 запрещает остановку, 3.28 — только стоянку. | image-to-text, text-to-image | `pdd-commented` p.131 |

### Lesson `l2-intersections-first` — «Кто проезжает первым» (theme Перекрёстки и приоритет)

Chosen second because it turns the lesson-1 signs into decisions on top-down scenes; the six facts are the core ПДД intersection clauses (13.9, 13.11, 13.12, 13.1, 13.11(1), 13.13), each drawable in one shared scene template.

| item id | concept | fact (RU) | forms | source |
|---|---|---|---|---|
| `inter.main-road` | Главная vs второстепенная (13.9) | Со второстепенной уступить всем приближающимся по главной, куда бы они ни ехали. | scenario, text | `pdd-commented` p.91 |
| `inter.right-hand` | Помеха справа (13.11) | На равнозначных без знаков уступить приближающемуся справа. | scenario, text | `pdd-commented` p.93 |
| `inter.left-turn` | Поворот налево (13.12) | Уступить встречным, движущимся прямо или направо. | scenario, text | `pdd-commented` p.93 |
| `inter.turn-pedestrians` | Поворот и пешеходы (13.1) | При повороте уступить пешеходам на пересекаемой дорогу. | scenario, image-to-text | `pdd-commented` p.88 |
| `inter.roundabout-entry` | Въезд на круг (13.11(1)) | Въезжая на круг по неглавной, уступить движущимся по кругу. | scenario, text | `pdd-commented` p.93–94 |
| `inter.dont-know-priority` | Неясный приоритет (13.13) | Не можешь определить категорию дороги — считай себя на второстепенной. | text, scenario | `pdd-commented` p.94 |

### Lesson `l3-lights-stopline` — «Светофор: сигналы и стоп-линия» (theme Светофоры и регулировщик)

Chosen third because it builds on lesson 2 (the intersection is now known) and lesson 1's stop-line sign; all six signal facts are checkable against ПДД clause 6 and each needs only a traffic-light graphic or one scene.

| item id | concept | fact (RU) | forms | source |
|---|---|---|---|---|
| `light.green` | Зелёный и зелёный мигающий | Зелёный разрешает; мигающий зелёный — время сигнала скоро кончится. | image-to-text, text | `pdd-commented` p.57 |
| `light.yellow-blinking` | Жёлтый мигающий | Разрешает движение и означает нерегулируемый перекрёсток/переход. | image-to-text, scenario | `pdd-commented` p.58 |
| `light.red-combo` | Красный и красный+жёлтый | Красный запрещает; сочетание красного с жёлтым запрещает и ждёт зелёный. | image-to-text, text | `pdd-commented` p.58 |
| `light.stop-line` | Остановка при запрещающем сигнале (6.13) | Остановиться перед стоп-линией; без неё — перед пересекаемой проезжей частью, не мешая пешеходам. | scenario, image-to-text | `pdd-commented` p.62 |
| `light.yellow-exception` | Жёлтый и экстренное торможение (6.14) | Если при жёлтом остановиться можно только экстренным торможением — ехать разрешено. | text, scenario | `pdd-commented` p.63 |
| `light.regulator-first` | Регулировщик (6.15) | Сигналы регулировщика выполняются даже если противоречат светофору, знакам, разметке. | text, scenario | `pdd-commented` p.63 |

## 4. Asset inventory for the MVP (deduplicated)

| asset id | kind | what | alt (RU) | simple to draw? |
|---|---|---|---|---|
| `signs/3.1.svg` | sign | red circle, white horizontal bar | «Въезд запрещён» | yes |
| `signs/2.1.svg` | sign | blue square, yellow diamond | «Главная дорога» | yes |
| `signs/2.2.svg` | sign | inverted red-bordered triangle, white | «Уступите дорогу» | yes |
| `signs/2.5.svg` | sign | red octagon, white «STOP» | «Движение без остановки запрещено» | yes |
| `signs/3.24.svg` | sign | red ring on white, number 60 inside | «Ограничение скорости 60 км/ч» | yes |
| `signs/3.27.svg` | sign | blue square, red cross | «Остановка запрещена» | yes |
| `signs/3.28.svg` | sign | blue square, single red diagonal | «Стоянка запрещена» | yes |
| `lights/tl-stack.svg` (variants: green, green-blink, yellow-blink, red, red-yellow) | light | three-circle vertical stack, one active | «Светофор: зелёный сигнал» etc. — alt must name the active signal | yes (one template, 5 variants) |
| `scenes/stop-line.svg` | marking+scene | top-down intersection, lane, red stop-line, red light | «Перекрёсток со стоп-линией и запрещающим сигналом» — answer-neutral | yes |
| `scenes/inter-main.svg` | scene | top-down main/secondary cross, sign 2.1 on main, 2.2 on secondary | «Перекрёсток главной и второстепенной дорог» | yes (shared template) |
| `scenes/inter-right.svg` | scene | equivalent roads, blinking yellow, cars approaching from left/right | «Перекрёсток равнозначных дорог» | yes |
| `scenes/turn-left.svg` | scene | ego turning left at green, oncoming cars straight/right | «Поворот налево на зелёный сигнал» | yes |
| `scenes/turn-ped.svg` | scene | turn onto road with zebra and pedestrians | «Поворот к пешеходному переходу» | yes |
| `scenes/roundabout.svg` | scene | roundabout, sign 4.3, car on ring, ego at entry | «Перекрёсток с круговым движением» | yes |
| `scenes/regulator.svg` | scene | regulator figure with arm gesture (up / forward) | «Регулировщик подаёт сигнал» | medium (needs 2 poses) |

License note: all signs drawn from GOST shapes and all scenes from the shared template — no book illustration copied or traced; record in `src/content/assets/LICENSE.md`.

## 5. Backlog (candidates not selected, ordered)

Theme 1: знак 4.3 против часовой (p.135 + `signs-markings` p.32) → зона запрещающих знаков до ближайшего перекрёстка (p.132–134) → конец жёлтой линии не отменяет 3.27 (`rules-2026` p.6) → таблички 8.1.1 vs 8.2.1 (`signs-markings` p.42–43) → знак 1.22 предупреждает, но не обозначает переход (p.123) → расстояние установки предупреждающих знаков (p.124).

Theme 2: 1.1/1.3 запрещены к пересечению (p.163) → «вафельница» 1.26 + затор (p.163, rule 13.2 p.88) → приоритет знака над разметкой и временной над постоянной (p.164 + `signs-markings` p.44) → жёлтые 1.4/1.10 запрет остановки/стоянки (p.158–160) → разметка 1.12 (p.160) → 1.14 «зебра» (p.161) → зигзаг 1.17.1/1.17.2 (p.161) → сплошная на границе парковки (`signs-markings` p.45).

Theme 3: зелёная стрелка допсекции + разворот (p.58–59) → жесты регулировщика «правая рука вперёд» (p.61) и «рука вверх» (p.62) → длительность мигающего зелёного ≈3 с (`traffic-lights` p.6–7) → жёлтый как запрет на практике камер (`traffic-lights` p.8, `cop-stop` p.17 — enforcement flag).

Theme 4: нерегулируемый перекрёсток при жёлтом мигающем (p.88) → запрет въезда на затор перекрёстка (p.88) → преимущество трамвая (p.90) → главная меняет направление (p.92) → двор не перекрёсток (p.11 + `intersections` p.6) → трамвай «три Д» (`signs-markings` p.11–12) → круг + 2.1/2.2 комбо (`signs-markings` p.31).

Theme 5: 60/20 в населённых и жилых зонах (p.77) → 90/110 вне городов и магистраль (p.77–78) → 130/110 по решению владельца дороги (p.78) → буксировка 50 (p.78) → медленная езда без необходимости и резкое торможение (p.78–79) → дистанция на двух полосах (p.76) → знак 3.16 (p.130) → грузовик с людьми/детские группы 60 (p.78).

Theme 6: проверка полосы перед обгоном (p.79) → обгон при сигнале поворота впереди (p.79) → обгоняемый не ускоряется (p.79) → список запретов обгона (p.79–80) → 100 м перед переездом, после можно (p.79 + `signs-markings` p.5) → остановка на правой/левой обочине (p.83–84 + `parking` p.4–5) → 5 м перед переходом (p.85) → 15 м от остановки автобуса / 5 м от перекрёстка (p.86–87) → стоянка 50 м от переезда / знак 2.1 (p.87) → отвод ТС при вынужденной остановке (p.87) → ребёнок < 7 без взрослого (p.87–88) → обгон автобуса через встречку (`cop-stop` p.13).

Theme 7: определение остановка ≤5 мин / стоянка >5 (`parking` p.3) → один ряд параллельно без табличок (p.84 + `parking` p.6) → тротуар только легковые/мото/мопед с табличками (p.84–85 + `parking` p.7) → грузовики > 3,5 т не на тротуаре (`rules-2026` p.9) → ночлег вне города только на площадках (p.85 + `parking` p.7) → штраф за способ постановки (`parking` p.6–8, enforcement) → совмещёный знак 6.4+8.6 (`rules-2026` p.9) → ширина парковки 2.25 (`rules-2026` p.20, unit flag).

Theme 8: ВУ при себе по требованию (p.30) → 10 лет, категории B/M (p.30–35) → регистрационные документы (p.33–34) → ОСАГО по требованию (p.35) → ремни и шлем (p.36) → дети 0–11 по правилам 26.07.2025 (`rules-2026` p.22) → световозвращающий жилет (p.41–42) → запрет эксплуатации без страхования (p.171) → опьянение запрещено (p.47) → кто вправе остановить ТС (p.42).

Theme 9: сигнал остановки и место остановки (p.62 + `cop-stop` p.4) → представиться и назвать причину (p.5) → служебное удостоверение до своих документов (`cop-stop` p.5) → основания остановки отменены (`cop-stop` p.3, regulation flag) → выход из машины только по основаниям (`cop-stop` p.6) → досмотр с понятыми/видео (`cop-stop` p.7–8) → не обязан садиться в патрульную (`cop-stop` p.9) → отказ от тестера vs мед. освидетельствования (`cop-stop` p.22, flag) → пороги опьянения (`cop-stop` p.21).

Theme 10: действия при ДТП по п. 2.5 (p.42 + `accident-guide` p.14) → треугольник 15/30 м (p.64–65 + `accident-guide` p.14) → раненые: скорая + полиция + очевидцы (p.43–44 + `accident-guide` p.15) → имущественный вред: фото + европротокол (p.45) → оставление места: лишение 1–1,5 лет (`accident-guide` p.13) → оформлять даже при договорённости (`accident-guide` p.47–48) → аварийка обязательна в 5 случаях (p.63–64) → неисправности и техосмотр запрет эксплуатации (p.170–171) → суммы ОСАГО 400/500 тыс. (p.45).

## 6. Notes: disagreements, ambiguities, thin themes

- **Book-vs-book**: Фасхутдинов and Громов agree on all cross-checked MVP facts (speed limits, 15/30 m triangle, STOP behavior). The Шумский items flagged above are enforcement/regulatory nuance (yellow-signal fines, МВД stop grounds order, alcohol refusal advice), not ПДД-text contradictions; they must be worded carefully in items or deferred.
- **Page ambiguity**: `pdd-fingers` printed pages were not verified (references are chunk-level, marked ≈); re-check before shipping a `Source` pointing there. `rules-2026` p.20 writes parking width as «2.25 см» — almost certainly metres; don't ship that fact without re-checking the source. `signs-markings` p.45 was read truncated (heading + first sentence); verify before authoring that item.
- **Thin themes for the MVP**: themes 2 (8 candidates), 7 (8) and 9 (9) are thin compared with 4 (13) — acceptable since the MVP uses themes 1, 4, 3 only. Themes 5–8 and 10 have facts but mostly text-only forms and fewer drawable assets; the first content batches after MVP should be theme 2 (markings — very drawable) then theme 6/7 (parking scenes).
- Ticket bank PDF has no text layer — extraction pipeline cannot touch it; consistent with V1 scope (tickets deferred).
