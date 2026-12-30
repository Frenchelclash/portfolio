# Nova Reyes — Portfolio Template

A light, black-and-white, interactive portfolio for web & interaction designers.

**Pick your language / Выберите язык:**
👉 [🇬🇧 English](#-english)  ·  [🇷🇺 Русский](#-русский)

[Демо для новых кейсов по примеру «Сетки»](#case-demos)

---

# 🇬🇧 English

Hi! 👋 This is your new website. You don't need to be a programmer to use it.
Follow the steps below like a recipe. Take your time. You can't break anything that can't be undone.

## 1. What you need first

Two free things installed on your computer:

1. **Node.js** — download the "LTS" button from [nodejs.org](https://nodejs.org). Install it like any app.
2. **A code editor** — [Visual Studio Code](https://code.visualstudio.com) is free and easy.

That's it. 🎉

## 2. Turn the website on

1. Open the project folder in VS Code.
2. Open the **Terminal** (top menu → *Terminal* → *New Terminal*).
3. Type this and press Enter (do it **once**, ever):

   ```bash
   npm install
   ```

4. Now type this and press Enter (do it **every time** you want to work):

   ```bash
   npm run dev
   ```

5. Open your web browser and go to **http://localhost:3000**

You should see the website! To stop it, click the terminal and press `Ctrl + C`.

> 💡 The website updates **by itself** while you edit. Save a file → the browser refreshes. Keep it open next to your editor.

## 3. Change the words (your name, projects, links)

**Almost all the text lives in ONE file:**

```
src/lib/content.ts
```

Open it. You'll see things in "quotes". **Only change what's inside the quotes.** For example:

```ts
name: "Nova Reyes",       →   name: "Your Name",
role: "Web Designer & Interaction Designer",
email: "hello@novareyes.design",
location: "Lisbon, PT",
```

Same idea for your projects, your "about" text, and your social links — they're all in that one file. Change the words inside the quotes, save, and watch the browser update. ✅

> ⚠️ Don't delete the `"` quotes, the `,` commas, or the `{ }` brackets. Only change the words **between** the quotes.

## 4. Build a case demo

Each new case should show the product in action. Open `/work/setka` locally for examples of a guided preview, interactive details and a synchronized walkthrough. Choose the format that best shows what the user does and what changes. Follow the [implementation and testing guide](#case-demos) below.

Keep copy in `src/lib/content.ts`, demo code in `src/components/<slug>/` and optimized assets in `public/<slug>/`. Load the demo only for its case and pause it offscreen. The optional `video` field alone does not display a demo.

## 5. The big background video 🌊

At the very bottom (the dark "contact" area) there's a soft background video. It's set in a different place:

```
src/app/page.tsx   →   <BgVideo src="/16453162_1920_1080_60fps.mp4" />
```

To change it: put your `.mp4` in `public/` and swap the file name inside the quotes there.

## 6. The grey boxes inside a project

When you open a project page, some images are soft **grey placeholder boxes** with captions. They're there so the layout looks finished before you add real screenshots. They won't look broken to visitors. Putting real pictures everywhere is a slightly more advanced step — ask your developer, or leave the tasteful placeholders. 😌

## 7. Fonts ✍️ (already done)

Good news: the font (**Pliant**) is **already set up** for you — you don't need to do anything. If you ever want a different font, the files live in `src/app/fonts/` and are wired in `src/app/layout.tsx`.

## 8. Put it on the internet 🌍 (publish)

The easiest free way:

1. Make a free account at [vercel.com](https://vercel.com).
2. Connect the project (Vercel has a simple "Import" button).
3. Press deploy. Vercel gives you a real web address you can share. ✨

## 9. Keep it looking beautiful

This template has a specific style (light, black & white, calm). Before you change colors or sizes, please read **[DESIGN.md](DESIGN.md)** — it lists the simple rules that keep it looking professional.

## Quick map of the project

| I want to change… | Open this |
| --- | --- |
| My name, text, projects, links | `src/lib/content.ts` |
| Case demos | [Setka demo guide](#case-demos) |
| Big background video | `src/app/page.tsx` |
| Colors & sizes (advanced) | `src/app/globals.css` + read `DESIGN.md` |
| Fonts (already set up) | `src/app/fonts/` + `src/app/layout.tsx` |

---

# 🇷🇺 Русский

Привет! 👋 Это твой новый сайт. Не нужно быть программистом, чтобы им пользоваться.
Просто делай шаги по порядку, как рецепт. Не спеши. Ничего страшного сломать нельзя.

## 1. Что нужно сначала

Две бесплатные программы на компьютере:

1. **Node.js** — нажми большую кнопку «LTS» на [nodejs.org](https://nodejs.org) и установи, как обычную программу.
2. **Редактор кода** — [Visual Studio Code](https://code.visualstudio.com), он бесплатный и простой.

Всё. 🎉

## 2. Включаем сайт

1. Открой папку проекта в VS Code.
2. Открой **Терминал** (верхнее меню → *Terminal* → *New Terminal*).
3. Напиши это и нажми Enter (делается **один раз** за всё время):

   ```bash
   npm install
   ```

4. Теперь напиши это и нажми Enter (делай **каждый раз**, когда хочешь работать):

   ```bash
   npm run dev
   ```

5. Открой браузер и зайди на **http://localhost:3000**

Ты увидишь сайт! Чтобы выключить — нажми в терминале `Ctrl + C`.

> 💡 Сайт обновляется **сам**, пока ты редактируешь. Сохранил файл → браузер обновился. Держи его открытым рядом с редактором.

## 3. Меняем слова (имя, проекты, ссылки)

**Почти весь текст лежит в ОДНОМ файле:**

```
src/lib/content.ts
```

Открой его. Ты увидишь слова в «кавычках». **Меняй только то, что внутри кавычек.** Например:

```ts
name: "Nova Reyes",       →   name: "Твоё Имя",
role: "Web Designer & Interaction Designer",
email: "hello@novareyes.design",
location: "Lisbon, PT",
```

Так же меняются твои проекты, текст «обо мне» и ссылки на соцсети — всё в этом же файле. Меняй слова внутри кавычек, сохраняй — и смотри, как обновляется браузер. ✅

> ⚠️ Не удаляй кавычки `"`, запятые `,` и скобки `{ }`. Меняй только слова **между** кавычками.

<a id="case-demos"></a>

## 4. Демо для новых кейсов по примеру «Сетки»

**В каждый новый кейс по умолчанию добавляй демо.** Открой [«Сетку» локально](http://localhost:3000/work/setka) и выбери, что лучше показать в новом проекте. Начни с одного сценария, в котором видно действие пользователя и его результат. Добавляй другие демо, если они раскрывают отдельные решения.

> Для нового чата достаточно написать «Добавь кейс про [проект]. Исходники и записи лежат в [путь]». Правила для демо уже подключены через [AGENTS.md](AGENTS.md).

### Как выбрать формат

| Что важно показать | Где разместить | Как сделано в «Сетке» |
| --- | --- | --- |
| Как выглядит и меняется сайт | «О проекте» (`overview`) | [SetkaPreview](src/components/SetkaPreview.tsx) показывает одну версию за раз. [Scene](src/components/setka/Scene.tsx) и [Track](src/components/setka/Track.tsx) воспроизводят прокрутку, движение курсора и переходы в SVG. |
| Как деталь реагирует на действие | «Анимации» (`animations`) | В [AnimationGallery](src/components/setka/AnimationGallery.tsx) можно самому нажать на край кнопки и увидеть, как волна идёт от точки касания. У каждого примера есть подсказка. |
| Как действие на одном экране меняет другой | «Процесс» (`process`) | [RegistrationDemo](src/components/setka/RegistrationDemo.tsx) связывает форму и таблицу заявок. В [CheckinDemo](src/components/setka/CheckinDemo.tsx) главы позволяют перейти к гостю с регистрацией или без неё. |

### Как собрать сцену

1. Изучи доступные исходники, макеты или запись. Сверь с ними ключевые кадры, размеры, порядок действий и паузы. Если версий несколько, отметь источник каждой в комментарии. Если материалов не хватает, перечисли, что нужно, и оставь подписанную заглушку.
2. Воссоздай нужный фрагмент локально на React, CSS и SVG. Для форм используй вымышленные данные и покажи, что это демо. Не отправляй запросы в рабочую систему. Поле `video` само по себе демо не выводит.
3. Сохрани оформление портфолио вокруг сцены. Используй `case-paper`, `pencil-button`, существующую типографику и отступы. Стили исходного проекта ограничь самой сценой. На узком экране ставь связанные панели друг под другом, сохраняя читаемый текст и доступ к управлению.
4. Для воспроизведения добавь паузу, продолжение, перемотку и повтор. Как в [DemoPlayer](src/components/setka/DemoPlayer.tsx), вычисляй состояние экранов, курсора и подписи из одной позиции на шкале времени. При перемотке назад до отправки формы запись должна исчезнуть из таблицы, а после отправки появиться ровно один раз.
5. Для интерактивных деталей поддержи мышь, касание и клавиатуру. Используй кнопки с понятными названиями и видимым фокусом. При `prefers-reduced-motion: reduce` покажи содержательный статичный кадр без автозапуска.

### Где хранить код и материалы

| Место | Что туда положить |
| --- | --- |
| [src/lib/content.ts](src/lib/content.ts) | Одинаковый `slug` в `projects` и `caseDetails`. Все тексты, подписи этапов, подсказки, доступные названия и примеры данных держи в именованных экспортах по образцу `setkaRegistration`. |
| `src/components/<slug>/` | Для нового кейса собери здесь превью, сцены, сценарии, вспомогательные функции и локальные `*.module.css`. Разделяй управление временем и отрисовку экранов. |
| `public/<slug>/` | Только используемые файлы. Группируй по версиям или сценариям, как в [public/setka](public/setka). Оптимизируй SVG и сжимай растровые изображения под размер показа. |
| [CaseStudy.tsx](src/components/CaseStudy.tsx) | Подключи демо по `project.slug` в нужных секциях. Синхронизируй их `id` и список `sections` для навигации. Сохрани обычную разметку остальных кейсов. |

При повторном использовании плеера вынеси общую логику в `src/components/demos/`. Передавай подписи, стили и сцены через параметры. Проверь импорты, потому что текущий `setka/DemoPlayer` зависит от текстов и CSS «Сетки».

### Как сохранить производительность

- Объявляй `next/dynamic` с явным путём на уровне модуля, как в `CaseStudy`. Для тяжёлых сцен ниже первого экрана отложи рендер до приближения к области видимости. Сам по себе динамический импорт не ждёт прокрутки. Заранее зарезервируй место под сцену.
- Монтируй только выбранную версию. Запускай воспроизведение по `useInView`, останавливай за пределами экрана и в скрытой вкладке. При возврате сохраняй позицию и ручную паузу. При размонтировании отменяй анимации, `requestAnimationFrame`, таймеры и подписки.
- Для движения и появления используй `transform` и `opacity`. Обновляй только движущиеся элементы. Избегай перерисовки всей страницы на каждом кадре и новых зависимостей.

### Перед сдачей

- [ ] Запусти `npm run lint` и `npm run build`. Проверь сборку через `npm run start`.
- [ ] На ширине около 390 px и на десктопе сравни сцену с оригиналом. Проверь навигацию, отсутствие скачков и горизонтальной прокрутки страницы, касания, клавиатуру и режим уменьшенного движения.
- [ ] Пройди сценарий, перемотай через ключевое действие в обе стороны, повтори и смени версию. Убедись, что подписи и экраны совпадают, а старые анимации остановились.
- [ ] В DevTools → Network с отключённым кешем сравни загрузку до и после на главной, в другом кейсе и в новом. Проверь, что код и медиа демо не загружаются на посторонних страницах.
- [ ] В DevTools → Performance запиши воспроизведение, прокрутку мимо демо и возврат. Проверь плавность, долгие задачи и остановку покадровой работы вне экрана. В отчёте укажи, что измерено и что осталось проверить.

## 5. Большое фоновое видео 🌊

В самом низу (тёмная зона «контакты») есть мягкое фоновое видео. Оно задаётся в другом месте:

```
src/app/page.tsx   →   <BgVideo src="/16453162_1920_1080_60fps.mp4" />
```

Чтобы поменять: положи своё `.mp4` в `public/` и замени имя файла внутри кавычек здесь.

## 6. Серые квадраты внутри проекта

Когда открываешь страницу проекта, часть картинок — мягкие **серые квадраты-заглушки** с подписями. Они стоят, чтобы страница выглядела законченной, пока ты не добавил(а) настоящие скриншоты. Посетителям они не покажутся «поломкой». Поставить настоящие картинки везде — шаг чуть посложнее: попроси разработчика или оставь аккуратные заглушки. 😌

## 7. Шрифты ✍️ (уже сделано)

Хорошая новость: шрифт (**Pliant**) **уже настроен** — тебе ничего делать не нужно. Если когда-нибудь захочешь другой шрифт — файлы лежат в `src/app/fonts/` и подключаются в `src/app/layout.tsx`.

## 8. Публикуем сайт в интернете 🌍

Самый лёгкий бесплатный способ:

1. Заведи бесплатный аккаунт на [vercel.com](https://vercel.com).
2. Подключи проект (у Vercel есть простая кнопка «Import»).
3. Нажми deploy. Vercel даст тебе настоящий адрес сайта, которым можно делиться. ✨

## 9. Сохраняем красоту

У этого шаблона особый стиль (светлый, чёрно-белый, спокойный). Прежде чем менять цвета или размеры, прочитай **[DESIGN.md](DESIGN.md)** — там простые правила, которые сохраняют профессиональный вид.

## Быстрая карта проекта

| Хочу поменять… | Открой это |
| --- | --- |
| Имя, текст, проекты, ссылки | `src/lib/content.ts` |
| Демо проектов | [Инструкция и примеры «Сетки»](#case-demos) |
| Большое фоновое видео | `src/app/page.tsx` |
| Цвета и размеры (сложно) | `src/app/globals.css` + читай `DESIGN.md` |
| Шрифты (уже настроены) | `src/app/fonts/` + `src/app/layout.tsx` |
