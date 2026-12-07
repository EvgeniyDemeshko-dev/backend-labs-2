# Лабораторна робота №2. REST API на NestJS

**Студент:** Демешко Євгеній

API категорій і товарів за специфікацією `node-api-spec.yaml`. Бекенд зібраний Nest CLI, дані зберігаються в PostgreSQL через TypeORM, списки віддаються з пагінацією `nestjs-paginate`.

## Що входить у проєкт

- `node-app` — NestJS API: модулі, контролери, сервіси, сутності, міграція, валідація, обробка помилок, сиди
- `frontend` — тестовий Vue-застосунок. Запити йдуть через проксі `/node`
- `nginx` — роздає зібраний фронтенд і проксує `/node` на API
- `docker-compose.yml` — Nginx, API, PostgreSQL, Adminer

## Як запустити

Потрібні Docker і Node.js.

```bash
cd frontend
npm install
npm run build
cd ..
docker compose up --build -d
```

Після старту:

- фронтенд: http://localhost/products
- API напряму: http://localhost:3000/categories
- API через Nginx: http://localhost/node/categories
- Swagger: http://localhost:3000/api
- Adminer: http://localhost:8080 (система PostgreSQL, сервер `pg`, користувач `pguser`, пароль `password`, база `nestjs`)

На хості PostgreSQL опублікований на порту **5433**, бо 5432 часто зайнятий локальною базою. Усередині Docker API підключається до сервісу `pg:5432`.

Зупинити:

```bash
docker compose down
```

## Локальний запуск API без Docker-образу

```bash
docker compose up -d pg
cd node-app
npm install
copy .env.example .env
npm run build
npm run seed
npm run start:dev
```

Повторно заповнити порожню базу: `npm run seed`. Скинути дані й заповнити знову: `npm run seed:refresh`.
