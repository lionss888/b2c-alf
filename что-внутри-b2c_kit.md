# Код

Здесь снимок локального пакета B2C kit и код CDNIcon.

- как запустить: [`b2c-kit/README.md`](b2c-kit/README.md)
- опубликованное demo: https://lionss888.github.io/b2c-alf/
- demo поднимается локально или через Docker: [`b2c-kit/README.md`](b2c-kit/README.md)
- контроль качества kit: `npm run gate` из папки [`b2c-kit`](b2c-kit/README.md) или `docker compose run --rm gate`; сборка пакета: `npm run build` или `docker compose run --rm build`; demo smoke и consumer fixture — отдельные CI jobs
- как подключить в своё приложение: [`мастер-подключения.md`](мастер-подключения.md)
- pin и зависимости: [`b2c-kit/package.json`](b2c-kit/package.json)
- исходники: [`b2c-kit/src/index.ts`](b2c-kit/src/index.ts)
- код CDNIcon: [`код-CDNIcon/README.md`](код-CDNIcon/README.md)

В снимок kit не входят `node_modules`, `dist` и `.git`. Полные исходники Core сюда не копируются: Core остаётся внешней зависимостью на pin `50.48.0`. В [`код-CDNIcon`](код-CDNIcon/README.md) лежат только файлы правки `CDNIcon`.

Канон канала: [`правила-канала-b2c.md`](правила-канала-b2c.md). Карта репозитория: [`README.md`](README.md).
