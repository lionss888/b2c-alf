# Правила канала B2C

Агент в любой IDE читает этот файл как контракт канала. Полный канон лежит рядом: [`RULES.md`](RULES.md). Skill канала: [`.agents/skills/b2c-channel/SKILL.md`](.agents/skills/b2c-channel/SKILL.md).

Skill Core не копировать. Props контрола брать из skill/MCP Core или из типов установленного пакета. Если API нельзя проверить — не выдумывать.

## Короткий контракт

- B2C часть Core, B2C модуль Core.
- Pin: `@alfalab/core-components@50.48.0`, themes `15.2.2`, vars `11.6.1`, config `1.1.0`, stack-context `1.0.1`.
- Тема страницы: `click`. Палитра: `bluetint`. Одна тема и одна палитра.
- Пути pin `50.48.0`: `@alfalab/core-components-themes/click.css`, `@alfalab/core-components-vars/bundle/click.css`.
- Цвет / радиус / шрифт / плотность → тема `click`.
- Сценарий / композиция / оболочка → этот kit, внутри контролы Core.
- Поведение для всех каналов → RFC Core.
- Временный обход → обёртка с датой возврата.
- Не копировать исходники Core. Не создавать второй Button, NavigationBar, AccountSelect.
- Airbar не реализован. `tab-bar-island` не доказан как airbar.
- 13 пробелов темы `click` — открытый вопрос до макета, не долг «написать mixin».
- `latest` и `^` на pin канала запрещены.
- `CDNIcon` в kit и на экранах канала запрещён. Совет skill Core про имя иконки с бэкенда для канала не действует.
- Приёмка правки kit: `npm run gate`. `npm test` сам по себе gate не заменяет. Demo smoke и consumer fixture идут отдельными CI jobs.

Клон Core только читать.

### Этот репозиторий Core не форкает.
