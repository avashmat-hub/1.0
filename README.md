# SKY RIFT COMPLEX

Проект **SKY RIFT COMPLEX** настроен для автоматической сборки и публикации на **GitHub Pages**.

## Как открыть сайт на GitHub Pages (3 шага)

1. Загрузите проект в **публичный (Public)** репозиторий на `github.com` (ветка `main` или `master`).
2. Откройте **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions** (либо **Deploy from a branch → `gh-pages` → `/ (root)`**).
3. Дождитесь зелёной галочки во вкладке **Actions** (~1 минута) и откройте ссылку вида `https://<ваш-логин>.github.io/<имя-репозитория>/`.

## Локальная сборка

```bash
npm install
npm run build
```

Готовый сайт собирается в `dist/index.html` (CSS и JS встроены внутрь, пути к фото относительные — открывается на любом хостинге и напрямую в браузере).
