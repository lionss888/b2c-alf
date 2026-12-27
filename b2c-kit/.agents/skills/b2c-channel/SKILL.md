---
name: b2c-channel
description: Правила канала B2C поверх Core Components. Использовать при работе с розничным UI, темой click, pin Core, kit, токенами и маршрутом отличия. Не заменяет skill core-components.
---

# Канал B2C

Читать канон [`../../../RULES.md`](../../../RULES.md) и указатель [`../../../AGENTS.md`](../../../AGENTS.md).

Этот skill не описывает props Button и не копирует skill Core. Каталог контролов — skill `core-components`, MCP Core или типы установленного пакета.

## Когда применять

- сборка или правка розничного экрана;
- выбор между темой `click`, kit, RFC Core и временной обёрткой;
- подключение Core, темы и палитры;
- работа агента в любой IDE с этим репозиторием.

## Порядок

1. Проверить pin в `package.json`: `@alfalab/core-components@50.48.0`, themes `15.2.2`, vars `11.6.1`, config `1.1.0`, stack-context `1.0.1`.
2. Проверить, что на странице одна тема `click` и палитра `bluetint`.
3. Для контрола взять API из skill/MCP Core или `node_modules`. Не выдумывать props.
4. Отличие положить по маршруту канона.
5. Если данных нет — остановиться и сказать, чего не хватает.

## Жёсткие запреты

- `latest` и каретка на pin канала
- вторая тема или палитра на той же странице
- копия исходников Core
- второй Button / NavigationBar / AccountSelect
- пустой mixin `click` без макета
- пакет `airbar` как будто он уже есть
- пути `@alfalab/core-components/vars/...` как канон pin `50.48.0`
- `CDNIcon` в kit и на экранах канала; совет skill Core про имя иконки с бэкенда для канала не действует

Канон путей канала: `@alfalab/core-components-themes/click.css` и `@alfalab/core-components-vars/bundle/click.css`.

После правки kit запускать именованный gate `npm run gate`. `npm test` сам по себе gate не заменяет. Demo smoke и consumer fixture идут отдельными CI jobs.
