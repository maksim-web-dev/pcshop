# PCShop Backend — Технічний огляд

REST API для PCShop. Побудований на **Fastify 4**, **Prisma 5**, **TypeScript 5**, **PostgreSQL 16**.

---

## Запуск

### З Docker Compose (рекомендовано)

```bash
# З кореня проєкту
cp .env.example .env
docker compose up -d postgres backend

# Виконати міграції та залити seed-дані
make migrate
make seed
```

API слухає на `http://localhost:4000`.

### Локально (без Docker)

```bash
# Потрібно: PostgreSQL запущений, .env заповнений
cd backend
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

---

## Структура коду

```
backend/
  src/
    config/     env.ts — Zod-валідація змінних середовища
    controllers/  тонкі HTTP-адаптери
    errors/     AppError — доменна помилка з HTTP-статусом
    plugins/    prisma.ts, metrics.ts, otel.ts
    repositories/ всі Prisma-запити (єдиний шар ORM)
    routes/     Fastify route declarations + Zod schemas
    services/   бізнес-логіка
    utils/      допоміжні функції
    server.ts   createServer() — будує та конфігурує Fastify instance
  tests/
    products.test.ts
    categories.test.ts
    productTypes.test.ts
    helpers/setup.ts — buildServer() + register.clear()
  prisma/
    schema.prisma
    seed.ts
```

### Шарування: Routes → Controllers → Services → Repositories

Кожен шар має одну відповідальність:

```typescript
// Routes — декларація ендпойнту + Zod-схема
fastify.get('/products', {
  schema: { querystring: ProductListQuerySchema },
}, productsController.list);

// Controller — переклад HTTP у виклик сервісу
async list(req, reply) {
  const result = await productsService.list(req.query);
  reply.send(result);
}

// Service — бізнес-логіка
async list(filters) {
  if (!filters.productTypeId) throw new AppError(400, '...');
  return productRepository.findMany(filters);
}

// Repository — єдине місце Prisma-запитів
async findMany(filters) {
  return prisma.product.findMany({ where: ..., include: ... });
}
```

---

## Модель даних

```
ProductType (keyboard, laptop, monitor, mouse, pc)
  └── Category
        └── CategoryParameter (key, type: STRING|NUMBER|BOOLEAN|ENUM, unit?, options[])
              └── ProductParameter (value)
                    ↑
              Product (productTypeId →, categoryId →)
```

Атрибути продуктів зберігаються як `ProductParameter`-рядки, пов'язані з `CategoryParameter`. Це дозволяє мати різні схеми атрибутів для кожної категорії без міграцій схеми.

Приклад: Laptop має параметри `ram`, `gpu`, `cpu`; Monitor — `resolution`, `panel_type`, `refresh_rate`. Обидва — продукти, але з різними наборами атрибутів.

---

## API-ендпойнти

Усі маршрути мають префікс `/api`.

### Product Types

```
GET /api/product-types
→ ProductType[]
```

### Categories

```
GET /api/categories?productTypeId=UUID
GET /api/categories/:id
GET /api/categories/:id/parameters/:key/values
```

### Products

```
GET /api/products
  ?page=1 &limit=12 &productTypeId=UUID &categoryId=UUID
  &search=... &sortBy=price|name|createdAt &sortDir=asc|desc
  &params.brand=ASUS &params.ram=16GB
→ { data: Product[], meta: { total, page, limit, totalPages } }

GET /api/products/:id
→ Product (з parameters[])
```

`GET /api/products` повертає `parameters[]` для кожного продукту через batched IN-clause JOIN — 2 SQL-запити незалежно від розміру сторінки (без N+1).

### System

```
GET /health  → { status: "ok" }
GET /metrics → Prometheus metrics
```

---

## Обробка помилок

Throw `AppError` з HTTP-статусом — глобальний Fastify error handler перехоплює та відповідає:

```json
{ "error": "Product not found" }
```

Zod-валідація: `400` з масивом `details`.

Несподівані помилки: `500`, логуються на рівні `error` через Pino.

```typescript
// Приклад з сервісу
const product = await productRepository.findById(id);
if (!product) throw new AppError(404, 'Product not found');
if (!product.isActive) throw new AppError(404, 'Product not found');
```

---

## Змінні середовища

Валідуються при старті через Zod (`src/config/env.ts`). Відсутні обов'язкові змінні → hard exit з повідомленням.

| Змінна | Обов'язкова | За замовчуванням | Опис |
|---|---|---|---|
| `DATABASE_URL` | так | — | PostgreSQL connection string |
| `PORT` | ні | `4000` | HTTP порт |
| `NODE_ENV` | ні | `development` | `development` / `production` / `test` |
| `LOG_LEVEL` | ні | `info` | Pino log level |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | ні | — | OTLP endpoint (OTel вимкнено якщо відсутній) |

---

## Тести

Інтеграційні тести: будують реальний Fastify instance, використовують `app.inject()` проти тестової БД. Без моків.

```bash
cd backend && npm test
# 27 тестів у 3 файлах одночасно
```

**Важливо:** `register.clear()` викликається перед кожним `buildServer()` у `tests/helpers/setup.ts`. Це запобігає конфлікту реєстру `fastify-metrics` при паралельному запуску файлів тестів.

---

## Observability

- **Трейсинг:** OpenTelemetry Node SDK + auto-instrumentations. Активується при наявності `OTEL_EXPORTER_OTLP_ENDPOINT`. Graceful shutdown на `SIGTERM`.
- **Метрики:** Prometheus endpoint `/metrics`. Кастомний gauge `pcshop_active_products_total` — кількість активних продуктів (запит до БД при кожному scrape).
- **Логування:** Pino JSON. У development — `pino-pretty`. У test — логер пригнічений, OTel не ініціалізується.
- **Prisma query events:** Логуються `{ level: 'query', emit: 'event' }` — текст запиту, час виконання, параметри.