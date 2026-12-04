# SKY RIFT COMPLEX

Статическая сборка сайта **SKY RIFT COMPLEX**, готовая к мгновенному запуску на **GitHub Pages** и любом другом статическом хостинге (Netlify, Vercel, Cloudflare Pages, обычный веб-сервер).

## Публикация на GitHub Pages (автоматически)

1. Загрузите проект в репозиторий на `github.com` (ветка `main` или `master`).
2. Откройте в репозитории **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` автоматически соберёт проект и опубликует сайт.

## Локальная сборка

```bash
npm install
npm run build
```

Готовые файлы появятся в папке `dist/` (относительные пути `./`, включая `404.html` и `.nojekyll` — работает в корне домена и в любой подпапке репозитория).
