# Сайт STEALTHNET RW SYSTEM

Исходники сайта [rw.stealthnet.app](https://rw.stealthnet.app): обзор панели, установка, модули, история релизов и форум.

Панель: [STEALTHNET-APP/STEALTHNET-RW-SYSTEM](https://github.com/STEALTHNET-APP/STEALTHNET-RW-SYSTEM).

## Запуск

Нужен Node.js 24.7 или новее.

```bash
npm ci
npm run dev -- -p 4187
```

Сайт откроется на http://127.0.0.1:4187. Статическая сборка попадает в папку `out`:

```bash
npm run build
```

## Модули

Архивы модулей прикреплены к релизу [«Модули»](https://github.com/STEALTHNET-APP/stealthnet-rw-site/releases/tag/modules) и в git не хранятся. Описания, версии, имена файлов и размеры задаёт `data/modules.js`. Новая версия модуля: загрузить архив в релиз, удалить прежний и поправить запись в `data/modules.js`.

## Форум

Темы и ответы хранятся в [GitHub Discussions](https://github.com/STEALTHNET-APP/STEALTHNET-RW-SYSTEM/discussions) репозитория панели. Перед сборкой `scripts/sync-forum.mjs` записывает их в `data/forum.json`:

- локально берётся образец `data/forum-sample.json`, GitHub API не вызывается;
- в GitHub Actions задаются `FORUM_FROM_GITHUB=1` и `GITHUB_TOKEN`, и обсуждения загружаются через GraphQL.

Порядок и адреса разделов задаёт `data/forum-sections.js`. HTML из обсуждений очищается при сборке. Ответить в теме можно через виджет [giscus](https://giscus.app) или прямо на GitHub.

## Публикация

Workflow `.github/workflows/pages.yml` собирает сайт и публикует его на GitHub Pages после каждого push в `main` и каждые 15 минут, чтобы новые темы и ответы появлялись на сайте.
