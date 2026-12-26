# Заявка: починка CDNIcon

Это код правки общего контрола Core, не форк kit и не смена pin поставки.

Pin архива остаётся `@alfalab/core-components@50.48.0`. Пока Core не выпустит исправление, канал не ставит `CDNIcon` на экран.

## Что меняется в контроле

- скачанный SVG проходит `sanitizeSvgMarkup` до кэша и до отрисовки;
- ответ не 2xx считается ошибкой загрузки;
- в `dangerouslySetInnerHTML` попадает только очищенная разметка.

Исходные файлы правки лежат в [`packages/cdn-icon/src`](packages/cdn-icon/src). Их можно перенести в репозиторий Core как patch к `@alfalab/core-components-cdn-icon`. Changeset: [`.changeset/cdn-icon-sanitize.md`](.changeset/cdn-icon-sanitize.md).

Проверка в PR Core, не в этом репозитории:

```sh
yarn jest packages/cdn-icon --watchAll=false
```

Санитайзер канала: [`../b2c-kit/src/svg-sanitize/sanitize-svg-markup.ts`](../b2c-kit/src/svg-sanitize/sanitize-svg-markup.ts).
