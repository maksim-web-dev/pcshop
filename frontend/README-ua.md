# PCShop Frontend — Довідник для Java/Kotlin розробника

Цей документ пояснює фронтенд PCShop з точки зору досвідченого Java/Kotlin backend-розробника, який вперше стикається з React. Акцент — на аналогіях з JVM-екосистемою та поясненні специфіки React-підходу.

> Приклади коду в цьому документі є **ілюстративними** — вони спрощені для пояснення концепцій. Точні реалізації дивись у відповідних файлах (`src/components/`, `src/store/`, `src/services/` тощо).

---

## Точки входу та послідовність запуску

```
frontend/
  index.html          ← точка входу Vite (як war/jar у Java)
  src/
    main.tsx          ← ініціалізація (як main() у Java)
    App.tsx           ← кореневий компонент, routing, провайдери
```

`main.tsx`:
```typescript
// Аналог Spring Boot Application.run():
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>  {/* DI контейнер для server state */}
      <App />
    </QueryClientProvider>
  </StrictMode>
);
```

`App.tsx` налаштовує React Router (маршрутизація) та ініціалізує тему з `localStorage`.

---

## Структура папок

```
src/
  components/
    ui/        ← "чисті" UI-примітиви без знання бізнесу (як utility-класи)
    domain/    ← бізнес-компоненти (ProductCard, FilterDrawer, PurchaseSection)
  hooks/       ← TanStack Query hooks (useProducts, useCategories…)
  pages/       ← сторінки (HomePage, CatalogPage, ProductPage, NotFoundPage)
  services/    ← Axios HTTP-клієнт та service-функції
  store/       ← Zustand stores (cartStore, themeStore)
  types/       ← TypeScript типи (api.ts, catalog.ts, theme.ts)
  utils/       ← чисті функції (formatPrice, isValidUuid, mapProductToCard…)
  test/        ← Vitest + RTL тести
```

**Аналогія з Spring MVC:**
- `services/` ≈ HTTP-клієнт (аналог Feign/RestTemplate)
- `hooks/` ≈ репозиторний шар (кешування + інвалідація)
- `store/` ≈ singleton-bean зі станом
- `components/ui/` ≈ View helpers
- `components/domain/` ≈ бізнес-специфічні View компоненти
- `pages/` ≈ Controllers у MVC

---

## React компоненти — базові концепції

### Функціональний компонент

```typescript
// Компонент — це функція, що приймає props і повертає JSX
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({ label, onClick, disabled }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
```

JSX — це синтаксичний цукор над `React.createElement()`. Компілюється Babel/TypeScript.

### Props

Аналог параметрів конструктора або @Value в Spring. Props незмінні в межах рендеру — батьківський компонент передає значення, дочірній тільки читає.

### State (useState)

Аналог приватного поля з getter/setter, зміна якого викликає перерендер:

```typescript
function QuantitySelector() {
  const [quantity, setQuantity] = useState(1); // аналог private int quantity = 1

  return (
    <div>
      <button onClick={() => setQuantity(q => q - 1)}>-</button>
      <span>{quantity}</span>
      <button onClick={() => setQuantity(q => q + 1)}>+</button>
    </div>
  );
}
```

**Важливо:** `setQuantity(quantity - 1)` ≠ `setQuantity(q => q - 1)`. Завжди використовуй функціональну форму при залежності від попереднього значення.

### useEffect

Аналог `@PostConstruct` / `afterPropertiesSet()` — сайд-ефекти після рендеру:

```typescript
// Встановити title документа
useEffect(() => {
  document.title = '404 — Page Not Found | PCShop';
}, []); // [] = виконати один раз при монтуванні (як @PostConstruct)

// Підписка з cleanup (аналог @PreDestroy)
useEffect(() => {
  const sub = eventBus.subscribe(handler);
  return () => sub.unsubscribe(); // cleanup при розмонтуванні
}, [dependency]);
```

---

## Маршрутизація

```typescript
// App.tsx
<Routes>
  <Route path="/" element={<Suspense fallback={<Spinner />}><HomePage /></Suspense>} />
  <Route path="/catalog" element={<Suspense ...><CatalogPage /></Suspense>} />
  <Route path="/product/:id" element={<Suspense ...><ProductPage /></Suspense>} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

`lazy()` + `Suspense` — аналог lazy loading бінів. Код сторінки завантажується лише при першому переході.

**URL як source of truth в CatalogPage:**

```typescript
// Читаємо параметри з URL
const [searchParams, setSearchParams] = useSearchParams();
const productTypeId = searchParams.get('productTypeId') ?? '';
const page = Number(searchParams.get('page') ?? '1');

// Навігація = оновлення URL
setSearchParams({ ...current, sortBy: 'price', page: '1' });
```

Аналог `/catalog?productTypeId=UUID&sortBy=price&page=2` — URL є станом сторінки, як @RequestParam у Spring MVC.

---

## Zustand — клієнтський стан

Простіший аналог Redux. Схожий на singleton-bean зі станом і методами:

```typescript
// store/cartStore.ts — аналог @Service CartService
interface CartStore {
  items: CartItem[];
  addItem: (productId: string, quantity: number, maxStock?: number) => number;
  removeItem: (productId: string) => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (productId, quantity, maxStock) => {
    // бізнес-логіка: cap 99, перевірка maxStock
    set(state => ({ items: [...] }));
    return addedQuantity;
  },
}));

// Використання в компоненті
function Header() {
  const totalItems = useCartStore(state =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  return <CartIcon count={totalItems} />;
}
```

**Тема** зберігається в `themeStore` і персистується у `localStorage` через `persist` middleware.

**Корзина** — не персистується (немає `persist` для `cartStore`). Скидається при перезавантаженні сторінки — це навмисно.

---

## TanStack Query — серверний стан

Аналог Spring Cache + HTTP-клієнт в одному. Вирішує: кешування, re-fetch, loading/error стани, дедуплікацію запитів.

```typescript
// hooks/useProducts.ts
export function useProducts(params: ProductListParams) {
  return useQuery({
    queryKey: ['products', params], // кеш-ключ — аналог @Cacheable("products", key="#params")
    queryFn: () => productService.list(params),
    placeholderData: keepPreviousData, // показуємо старі дані поки завантажуються нові
    staleTime: 60_000, // 1 хв — аналог TTL кешу
  });
}

// Використання в компоненті
function CatalogPage() {
  const { data, isLoading, isError } = useProducts({ productTypeId, page, limit });
  if (isLoading) return <ProductGridSkeleton />;
  if (isError) return <ErrorState />;
  return <ProductGrid products={data.data} />;
}
```

Три стани серверного запиту (`isLoading`, `isError`, `data`) — обов'язково обробляти всі три.

---

## Axios та сервіси

```typescript
// services/api.ts — base Axios instance (аналог WebClient bean)
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// services/productService.ts — аналог @FeignClient
export const productService = {
  list: (params: ProductListParams) =>
    api.get<PaginatedResponse<Product>>('/products', { params })
      .then(res => res.data),

  getById: (id: string) =>
    api.get<Product>(`/products/${id}`)
      .then(res => res.data),
};
```

---

## TailwindCSS та дизайн-токени

Tailwind генерує utility-класи з `tailwind.config.js`. У PCShop класи не задають хардкодовані кольори — вони вказують на CSS custom properties (змінні):

```css
/* primitive token */
--primitive-purple-600: #7C3AED;

/* semantic token (тема gaming) */
--color-action-primary-bg: var(--primitive-purple-600);

/* Tailwind mapping */
/* bg-action-primary → background-color: var(--color-action-primary-bg) */
```

```typescript
// Правильно — через токени
<button className="bg-action-primary text-action-primary-text">

// НЕПРАВИЛЬНО — хардкодований колір
<button className="bg-purple-600 text-white">
```

Переключення теми — встановлення `data-theme="gaming"` на `<html>`. Кожен файл теми перевизначає semantic tokens.

---

## Component Showcase

`src/showcase/` — інтерактивний каталог усіх 44 компонентів у всіх станах і темах. Аналог Storybook.

```bash
npm run dev
# Перейти на http://localhost:3000/showcase
```

Showcase не входить у production build.

---

## Тести

```bash
cd frontend
npm test          # Vitest + RTL — 1048 unit тестів у 60 файлах
npm run test:e2e  # Playwright E2E — 347 тестів (потрібен dev server)
npx tsc --noEmit  # TypeScript strict mode
npm run lint      # ESLint
npm run build     # production build Vite
```

### Vitest + RTL — підхід

```typescript
// Тест компоненту
it('renders product name', () => {
  render(<ProductCard data={mockProductData} />);
  expect(screen.getByText('ASUS ROG Strix GT35')).toBeInTheDocument();
});

// Тест поведінки
it('increments quantity on click', async () => {
  render(<QuantitySelector value={1} onChange={mockFn} min={1} max={10} />);
  await userEvent.click(screen.getByRole('button', { name: /increment/i }));
  expect(mockFn).toHaveBeenCalledWith(2);
});
```

Перевага `getByRole()` над `getByTestId()` — тест виявляє проблеми доступності.

### Порядок вивчення

1. `src/utils/formatPrice.test.ts` — прості тести чистих функцій
2. `src/test/Button.test.tsx` — UI компонент, основи RTL
3. `src/test/ProductCard.test.tsx` — domain компонент з mock-даними
4. `src/test/cartStore.test.ts` — тест Zustand store
5. `frontend/e2e/catalog.spec.ts` — Playwright E2E з реальним браузером