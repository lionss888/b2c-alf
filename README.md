# Вступление

Репозиторий для ознакомления с предложением по выделению канала сегмента B2C.

Ниже что сделано, что лежит в репозитории и как это читать человеку. Отдельный индекс для агентов и роботов стоит в конце файла.

## Что сделано

Разобран каталог Core, тема `click` и розничные паттерны, которые уже лежат в библиотеке: выбор счёта, обложка карты, шапка, нижняя навигация.

Собран прототип B2C kit на pin `@alfalab/core-components@50.48.0`, теме `click` и палитре `bluetint`. В kit есть пресеты шапки экрана и шторки, потребление tab-bar, account-select, product-cover, card-image, bank-card, карточка счёта и промо-блок. Контролы Core не копируются.

Рядом зафиксированы правила канала для людей и skill для агентов. Storybook Core остаётся каталогом контролов: https://core-ds.github.io/core-components/master/ 

```sh
Demo kit публикуется тем же способом
```

GitHub Pages: https://lionss888.github.io/b2c-alf/

Отдельно найдена дыра в `CDNIcon`: контрол скачивает SVG и вставляет разметку в страницу. В kit стоит санитайзер `sanitizeSvgMarkup`. Починка самого контрола — код CDNIcon: санитайз SVG, проверка HTTP-статуса, без вставки сырой разметки. Пока опубликованный pin `50.48.0` этой правки не содержит, `CDNIcon` на экран канала не ставится.

В Figma показан конструктор экранов. Слоты остаются сменными: Header, Intro, блоки Main, Footer. Дефолтная замена уже на Core и B2C kit.

Kit закрывает сценарии розницы поверх Core. Если каналу не хватает вида, это тема `click`. Если не хватает сценария, это kit. Если не хватает поведения, нужного всем каналам, это заявка в Core.

## Что лежит в репозитории

Корень — вход. Код kit лежит в `b2c-kit/`. Исходники Core сюда не копируются: приложение берёт опубликованные пакеты Core из npm.

| Путь | Что это | Кому открывать |
|---|---|---|
| [`README.md`](README.md) | Этот файл: что сделано и карта репозитория | человек и агент |
| [`правила-канала-b2c.md`](правила-канала-b2c.md) | Канон канала: pin, тема, маршрут отличия, запреты | человек и агент |
| [`мастер-подключения.md`](мастер-подключения.md) | Пошагово: demo, pin Core, первая композиция в своём приложении | разработчик |
| [`что-внутри-b2c_kit.md`](что-внутри-b2c_kit.md) | Короткая карта папки kit и кода CDNIcon | человек |
| [`b2c-kit/`](b2c-kit/README.md) | Прототип розничных композиций, demo, тесты, gate | разработчик |
| [`b2c-kit/README.md`](b2c-kit/README.md) | Как запустить kit, pin, композиции, иконки | человек |
| [`b2c-kit/RULES.md`](b2c-kit/RULES.md) | Тот же канон канала внутри пакета kit | человек и агент |
| [`b2c-kit/AGENTS.md`](b2c-kit/AGENTS.md) | Короткий контракт для агента в IDE | агент |
| [`b2c-kit/.agents/skills/b2c-channel/SKILL.md`](b2c-kit/.agents/skills/b2c-channel/SKILL.md) | Skill канала для агента | агент |
| [`b2c-kit/src/index.ts`](b2c-kit/src/index.ts) | Публичные экспорты kit | разработчик и агент |
| [`код-CDNIcon/`](код-CDNIcon/README.md) | Код CDNIcon | команда Core |

В репозитории нет исходников Core, публикации npm банка, готовой Figma-библиотеки B2C и пакета `airbar`.

## Как смотреть человеку

1. Прочитать этот файл: что сделано и карта репозитория.
2. Открыть [`правила-канала-b2c.md`](правила-канала-b2c.md) и понять маршрут: тема, kit или заявка в Core.
3. Открыть demo kit. Опубликованная витрина, как Storybook Core на GitHub Pages: https://lionss888.github.io/b2c-alf/

Локально то же demo поднимается так:

```sh
cd b2c-kit
npm install
npm run dev
```

Либо через Docker из корня поставки или из папки `b2c-kit`:

```sh
docker compose up --build --wait
```

Локальное demo: `http://localhost:5173`. На странице тема `click` и палитра `bluetint`. Приёмка в контейнере: `docker compose run --rm gate`. Сборка пакета: `docker compose run --rm build`. Если репозиторий лежит в другом GitHub owner, Pages публикует demo по адресу `https://<owner>.github.io/<repo>/`.

4. Если нужно подключить kit в своё приложение — [`мастер-подключения.md`](мастер-подключения.md).
5. Если нужно посмотреть код CDNIcon — [`код-CDNIcon/README.md`](код-CDNIcon/README.md).

## Что открыть дальше

1. Правила канала: [`правила-канала-b2c.md`](правила-канала-b2c.md)
2. Иконки и `CDNIcon`: раздел «Иконки» в [`b2c-kit/README.md`](b2c-kit/README.md)
3. Код CDNIcon: [`код-CDNIcon/README.md`](код-CDNIcon/README.md)
4. Прототип kit: [`b2c-kit/README.md`](b2c-kit/README.md). Что лежит в папке: [`что-внутри-b2c_kit.md`](что-внутри-b2c_kit.md)
5. Подключить kit в своём приложении: [`мастер-подключения.md`](мастер-подключения.md)
6. Конструктор в Figma: https://www.figma.com/design/XW4ij2XlsfovsXqkWE7etY/16_17-12-26?node-id=107-559
7. Дефолты слотов: https://www.figma.com/design/XW4ij2XlsfovsXqkWE7etY/16_17-12-26?node-id=164-137

## Для агентов и роботов

Читать этот раздел как индекс. Дальше идти по файлам. API контрола не угадывать.

### Контракт

- Репозиторий: `b2c-alf`
- Слой: B2C рядом с Core, не вместо Core
- Пакет kit: `@local/b2c-kit@0.1.0`, локальный, в npm банка не опубликован
- Pin: `@alfalab/core-components@50.48.0`, themes `15.2.2`, vars `11.6.1`, config `1.1.0`, stack-context `1.0.1`
- Тема страницы: `click`
- Палитра: `bluetint`
- CSS pin: `@alfalab/core-components-vars/bundle/click.css`, `@alfalab/core-components-themes/click.css`
- На одной странице одна тема и одна палитра
- `latest` и `^` на pin канала запрещены

### Порядок чтения

1. [`README.md`](README.md) — карта репозитория
2. [`правила-канала-b2c.md`](правила-канала-b2c.md) — канон канала
3. [`b2c-kit/AGENTS.md`](b2c-kit/AGENTS.md) — короткий контракт IDE
4. [`b2c-kit/RULES.md`](b2c-kit/RULES.md) — полный канон внутри kit
5. [`b2c-kit/.agents/skills/b2c-channel/SKILL.md`](b2c-kit/.agents/skills/b2c-channel/SKILL.md) — skill канала
6. [`b2c-kit/src/index.ts`](b2c-kit/src/index.ts) — что kit экспортирует
7. Props контрола Core брать из skill/MCP Core или из `*.d.ts` установленного пакета. Если API нельзя проверить — остановиться.

Skill Core внутрь skill канала не копировать.

### Маршрут отличия

| Если отличие в… | Куда класть |
|---|---|
| Цвете, радиусе, шрифте, плотности | Тема `click` |
| Сценарии, композиции, оболочке экрана | B2C kit |
| Поведении контрола для всех каналов | Заявка в Core |
| Временном обходе | Обёртка kit с датой возврата |

### Экспорты kit

`ScreenHeader`, `ScreenIntro`, `SheetHeader`, `ChannelTabBar`, `AccountSelectField`, `ProductCoverCard`, `CardImageCover`, `BankCardField`, `AccountCell`, `PromoBlock`, `sanitizeSvgMarkup`, константы pin и темы.

Импорт: `@local/b2c-kit`. Контрол Core без композиции kit: `@alfalab/core-components/<component>`.

### Иконки

- `CDNIcon` в kit и на экранах канала не использовать, пока pin не содержит исправленный контрол
- Локальный SVG или текстовая метка
- Строка SVG проходит `sanitizeSvgMarkup`
- Код CDNIcon: [`код-CDNIcon/`](код-CDNIcon/README.md)

### Приёмка kit

Запустить gate из папки `b2c-kit`:

```sh
npm run gate
```

Порядок: `format:check` → `lint` → `lint:css` → `typecheck` → `test:coverage` (100%) → `test:a11y` → `build` → `dist:check`. `npm test` сам по себе gate не заменяет. Demo smoke и consumer fixture идут отдельными CI jobs. После gate человек сверяет demo с макетом.

### Стоп

Остановиться и сказать, чего не хватает, если дальше нужно:

- скопировать исходники Core или сделать второй Button / NavigationBar / AccountSelect
- поставить вторую тему или палитру
- выдумать пакет `airbar`, mixin `click` или «вид B2C» без макета
- объявить 13 пробелов темы `click` закрытыми
- поставить `CDNIcon` на экран канала
- писать в исходники Core

Airbar не реализован. `tab-bar-island`
