# B2C kit

Модуль Core (npm-пакет).

Что нужно разработчику, чтобы «быстро начать»

Минимальный рабочий день разработчика kit сейчас такой:

```sh
1. ﻿﻿﻿Поставить Node.js 26 и прm.
2. ﻿﻿﻿Зайти в b2c-kit.
3. ﻿﻿﻿npm install.
4. ﻿﻿﻿pm run gate или хотя бы npm test.
5. ﻿﻿﻿pm run dev открыть [http://localhost](http://localhost): 5173.
6. ﻿﻿﻿Править src, смотреть demo, снова гонять gate.
```

Узкие места на «любой машине»:

- ﻿﻿Node на машине может отсутствовать, быть старым или запрещённым политикой.
- ﻿﻿Версии Node и прт разъезжаются, lockfile один, а дерево пакетов другое.
- ﻿﻿Первый прт install тянет Соге из прт: @alfalab/core-  
  components@50.48.0, themes 15.2.2, vars 11.6.1. Без сети или  
  без доступа к registry работа не стартует.
- ﻿﻿Ha Windows, macOS и Linux пути, права и нативные модули  
  Vite/Vitest ведут себя по-разному.

```sh
Контейнер Docker нужен как раз для этого: зафиксировать Node, npm, зависимости и команды.
```

## Установка докера если у вас нет.

### Linux

```sh
curl -fsSL https://get.docker.com | sh
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"   # чтобы запускать docker без sudo (после перелогина)
```

### Mac

```sh
brew install --cask docker
open -a Docker
```

### Windows

```sh
winget install Docker.DockerDesktop
```

## ВАЖНО ! Ознакомиться с правилами

Правила канала для человека и агента: [`RULES.md`](RULES.md). Короткий указатель для IDE: [`AGENTS.md`](AGENTS.md). Подключить kit в своём приложении: [`../../мастер-подключения.md`](../../мастер-подключения.md).

«Kit полностью» в этой поставке значит: npm-пакет композиций волны 3. Это не Figma, не публикация банка, не все розничные экраны и не закрытие 13 пробелов темы `click`.

## Pin

- `@alfalab/core-components@50.48.0`
- `@alfalab/core-components-themes@15.2.2`
- `@alfalab/core-components-vars@11.6.1`
- `@alfalab/core-components-config@1.1.0`
- `@alfalab/core-components-stack-context@1.0.1`
- тема страницы: `click`
- палитра: `bluetint` через бандл `click.css`

На одной странице одна тема и одна палитра. Тема `dark` не равна inverted-варианту контрола.

## Запуск

Опубликованное demo: https://lionss888.github.io/b2c-alf/

```sh
npm install
npm test
npm run build
npm run dev
```

Локальное demo: `http://localhost:5173`. Подключаются только `click` и палитра `bluetint`.

Если Node.js ставить не нужно, тот же demo поднимается через Docker. Нужны Docker и Compose. Образ фиксирует Node.js 26.

Из папки `b2c-kit` или из корня поставки:

```sh
docker compose up --build --wait
```

Demo то же: `http://localhost:5173`. Остановка: `docker compose down`. Приёмка в контейнере: `docker compose run --rm gate`. Сборка пакета: `docker compose run --rm build`.

## Контроль качества

Именованный gate kit: `npm run gate`.

```sh
npm run gate
```

Gate идёт по порядку и останавливается на первом красном шаге:

1. `npm run format:check` — Prettier.
2. `npm run lint` — ESLint, хуки React и jsx-a11y.
3. `npm run lint:css` — Stylelint, цвет/gap/radius/shadow через токены Core или `--b2c-*`.
4. `npm run typecheck` — типы исходников, тестов и demo.
5. `npm run test:coverage` — unit и покрытие 100% по statements, branches, functions, lines.
6. `npm run test:a11y` — axe на композициях kit, без serious/critical.
7. `npm run build` — типы пакета и `dist`.
8. `npm run dist:check` — `index.js`, `index.d.ts`, `index.css` и публичные экспорты.

В unit уже входят контракты канала: точный pin, запрет `CDNIcon`, запрет копирования исходников Core, allowlist хардкода стилей, композиции потребляют Core, airbar остаётся открытым вопросом.

`npm test` — быстрый прогон unit без покрытия. Приёмка правки kit — зелёный `npm run gate`. `npm run test:demo` проверяет demo в Chromium и WebKit на preview-сборке. `npm run test:consumer` собирает фикстуру подключения. CI на PR гоняет jobs `gate`, `e2e`, `consumer`, `security`. Человек по-прежнему смотрит тему `click`, палитру `bluetint` и макет на `http://localhost:5173`.

Человек после gate смотрит маршрут отличия, макет и открытые вопросы. Gate не закрывает 13 пробелов темы `click` и не объявляет airbar готовым.

## Текущие объекты набора

- пресеты шапки экрана на `navigation-bar`
- пресет шапки шторок на `navigation-bar-private`
- потребление `tab-bar`, `account-select`, `product-cover`, `card-image`, `bank-card`
- пресет карточки счёта на `pure-cell`
- promo-блок на контролах Core

Контролы Core не копируются и не форкаются.

#### Иконки

Для B2C `CDNIcon` не использовать.

Пока pin Core не содержит исправленный контрол, запрет действует и на экранах канала.

- иконка, зашитая в код: локальный SVG композиции или текстовая метка;
- шапка рисует локальный SVG;
- нижняя навигация рисует текстовую метку или переданный узел, не `CDNIcon`;
- kit экспортирует `sanitizeSvgMarkup`: строка SVG проходит allowlist, опасные узлы и атрибуты снимаются;
- unit проверяет санитайзер и то, что продуктовый `src` не импортирует `CDNIcon` / `cdn-icon`.

Починка `CDNIcon` лежит в Core: санитайз скачанного SVG, проверка HTTP-статуса, без вставки сырой разметки. Код CDNIcon: [`../код-CDNIcon/README.md`](../код-CDNIcon/README.md). Pin поставки остаётся `@alfalab/core-components@50.48.0`, пока Core не выпустит исправление. Разбор: [`../../иконки-cdn.md`](../../иконки-cdn.md).

## Открытые вопросы

1. Airbar не реализован.
2. Пакета `airbar` нет.
3. `tab-bar-island` не доказан как airbar и в этот пакет не входит.
4. Нет десктоп приложения (в работе)
