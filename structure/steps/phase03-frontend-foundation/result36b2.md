max@Max-PC:~/IdeaProjects/pcshop$ docker compose exec backend npx prisma db push
Prisma schema loaded from prisma/schema.prisma
Datasource "db": PostgreSQL database "pcshop", schema "public" at "postgres:5432"

🚀  Your database is now in sync with your Prisma schema. Done in 138ms

✔ Generated Prisma Client (v5.22.0) to ./node_modules/@prisma/client in 127ms

max@Max-PC:~/IdeaProjects/pcshop$ docker compose exec backend npm run db:seed

> pcshop-backend@1.0.0 db:seed
> tsx prisma/seed.ts

Seeding database...
  Created ProductType: PC
    Created Product: ASUS ROG Strix GT35
    Created Product: MSI MPG Velox 100R
    Created Product: HP EliteDesk 800 G9
    Created Product: Dell OptiPlex 7090
  Created ProductType: Laptop
    Created Product: ASUS ROG Zephyrus G14
    Created Product: MSI Raider GE76
    Created Product: Lenovo Legion Pro 7i
    Created Product: Apple MacBook Air 15
    Created Product: Dell XPS 13 Plus
  Created ProductType: Monitor
    Created Product: ASUS ROG Swift PG27UQ
    Created Product: LG 27GP850-B
    Created Product: BenQ PD3220U
    Created Product: Dell UltraSharp U2723QE
  Created ProductType: Keyboard
    Created Product: Ducky One 3 TKL
    Created Product: Keychron Q1 Pro
    Created Product: Logitech MX Keys
    Created Product: Keychron K3 Pro
  Created ProductType: Mouse
    Created Product: Logitech G Pro X Superlight 2
    Created Product: Razer DeathAdder V3 Pro
    Created Product: Zowie EC2-C
    Created Product: Logitech MX Master 3S
    Created Product: Microsoft Arc Mouse
Seeding complete.
max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/api/product_types"
{"message":"Route GET:/api/product_types not found","error":"Not Found","statusCode":404}max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/api/product-types"
[{"id":"ea8a2cb2-8557-4ef4-b7ac-17413d83e263","name":"Keyboard","slug":"keyboard","createdAt":"2026-12-08T10:06:19.143Z"},{"id":"44560349-d83e-4240-8019-e0ab4cacfbc2","name":"Laptop","slug":"laptop","createdAt":"2026-12-08T10:06:19.014Z"},{"id":"e51738fd-9b2d-4f17-8395-79e1c0540d9c","name":"Monitor","slug":"monitor","createdAt":"2026-12-08T10:06:19.081Z"},{"id":"d08382a7-95a9-40d3-94bd-7433851526bd","name":"Mouse","slug":"mouse","createdAt":"2026-12-08T10:06:19.203Z"},{"id":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","name":"PC","slug":"pc","createdAt":"2026-12-08T10:06:18.940Z"}]max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/api/categories"
[{"id":"9d9d61ff-53a2-4e26-a0f9-9ff48b4a70c4","name":"Gaming Laptop","slug":"gaming-laptop","productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","createdAt":"2026-12-08T10:06:19.016Z"},{"id":"1f105dbd-36f0-48cc-a1d8-76ed1679db64","name":"Gaming Monitor","slug":"gaming-monitor","productTypeId":"e51738fd-9b2d-4f17-8395-79e1c0540d9c","createdAt":"2026-12-08T10:06:19.082Z"},{"id":"43c7016b-ef75-4957-9c7e-221d90a58b8b","name":"Gaming Mouse","slug":"gaming-mouse","productTypeId":"d08382a7-95a9-40d3-94bd-7433851526bd","createdAt":"2026-12-08T10:06:19.205Z"},{"id":"c79f4f22-5903-467d-b920-748d1f313dd9","name":"Gaming PC","slug":"gaming-pc","productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","createdAt":"2026-12-08T10:06:18.951Z"},{"id":"4899c851-2fe2-435a-8d19-9b9e787ebeed","name":"Mechanical Keyboard","slug":"mechanical-keyboard","productTypeId":"ea8a2cb2-8557-4ef4-b7ac-17413d83e263","createdAt":"2026-12-08T10:06:19.145Z"},{"id":"61ae77e1-c390-4c21-9e30-81f5319b0b4c","name":"Office Mouse","slug":"office-mouse","productTypeId":"d08382a7-95a9-40d3-94bd-7433851526bd","createdAt":"2026-12-08T10:06:19.247Z"},{"id":"9c12244a-e1a3-41f7-a2b1-27a82d262200","name":"Office PC","slug":"office-pc","productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","createdAt":"2026-12-08T10:06:18.985Z"},{"id":"66708101-8ab3-4a06-b08f-680ed36f3879","name":"Professional Monitor","slug":"professional-monitor","productTypeId":"e51738fd-9b2d-4f17-8395-79e1c0540d9c","createdAt":"2026-12-08T10:06:19.113Z"},{"id":"716929fd-ca76-4f78-b295-d8a8e06aeb9a","name":"Ultrabook","slug":"ultrabook","productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","createdAt":"2026-12-08T10:06:19.051Z"},{"id":"4f1e9253-645d-4f47-ab6d-ea85c495a57f","name":"Wireless Keyboard","slug":"wireless-keyboard","productTypeId":"ea8a2cb2-8557-4ef4-b7ac-17413d83e263","createdAt":"2026-12-08T10:06:19.174Z"}]max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/api/products?page=1&limit=10"
{"data":[{"id":"9982194b-34bc-4e0b-b3eb-e6bcba928e3a","name":"ASUS ROG Strix GT35","slug":"asus-rog-strix-gt35","description":"High-end gaming tower with RTX 4090 and liquid cooling.","price":"3499.99","stock":8,"imageUrls":["https://placehold.co/600x400?text=ASUS+ROG+Strix+GT35"],"productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","categoryId":"c79f4f22-5903-467d-b920-748d1f313dd9","isActive":true,"createdAt":"2026-12-08T10:06:18.964Z","updatedAt":"2026-12-08T10:06:18.964Z"},{"id":"6e5ecf54-9f2d-4df8-9cbd-76256af2582e","name":"MSI MPG Velox 100R","slug":"msi-mpg-velox-100r","description":"Compact gaming powerhouse in a Mini-ITX chassis.","price":"1999.99","stock":12,"imageUrls":["https://placehold.co/600x400?text=MSI+MPG+Velox"],"productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","categoryId":"c79f4f22-5903-467d-b920-748d1f313dd9","isActive":true,"createdAt":"2026-12-08T10:06:18.976Z","updatedAt":"2026-12-08T10:06:18.976Z"},{"id":"5ff4e3e2-a792-47f1-bf3d-54af1577b81f","name":"HP EliteDesk 800 G9","slug":"hp-elitedesk-800-g9","description":"Reliable SFF office PC with energy-efficient design.","price":"899.99","stock":25,"imageUrls":["https://placehold.co/600x400?text=HP+EliteDesk+800"],"productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","categoryId":"9c12244a-e1a3-41f7-a2b1-27a82d262200","isActive":true,"createdAt":"2026-12-08T10:06:18.996Z","updatedAt":"2026-12-08T10:06:18.996Z"},{"id":"bc8b99ac-0ef3-4eb7-a414-6f3d3ab17f89","name":"Dell OptiPlex 7090","slug":"dell-optiplex-7090","description":"Business-class desktop with expandable storage.","price":"1299.99","stock":18,"imageUrls":["https://placehold.co/600x400?text=Dell+OptiPlex+7090"],"productTypeId":"78ce8e94-ca4e-4586-a57b-788d5ed704d0","categoryId":"9c12244a-e1a3-41f7-a2b1-27a82d262200","isActive":true,"createdAt":"2026-12-08T10:06:19.005Z","updatedAt":"2026-12-08T10:06:19.005Z"},{"id":"7fbd1e45-f63a-4f3f-bb4b-bcf3e9d45714","name":"ASUS ROG Zephyrus G14","slug":"asus-rog-zephyrus-g14","description":"14\" gaming laptop with AMD Ryzen 9 and RTX 4090.","price":"2499.99","stock":10,"imageUrls":["https://placehold.co/600x400?text=ASUS+ROG+Zephyrus+G14"],"productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","categoryId":"9d9d61ff-53a2-4e26-a0f9-9ff48b4a70c4","isActive":true,"createdAt":"2026-12-08T10:06:19.024Z","updatedAt":"2026-12-08T10:06:19.024Z"},{"id":"fe6a6d2d-8f28-4967-aa72-002bff20dbb2","name":"MSI Raider GE76","slug":"msi-raider-ge76","description":"17.3\" powerhouse with 240Hz display for competitive gaming.","price":"3299.99","stock":6,"imageUrls":["https://placehold.co/600x400?text=MSI+Raider+GE76"],"productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","categoryId":"9d9d61ff-53a2-4e26-a0f9-9ff48b4a70c4","isActive":true,"createdAt":"2026-12-08T10:06:19.033Z","updatedAt":"2026-12-08T10:06:19.033Z"},{"id":"bd1ff1b2-c6d1-4c67-a74c-bab168670a33","name":"Lenovo Legion Pro 7i","slug":"lenovo-legion-pro-7i","description":"16\" gaming laptop with excellent thermal management.","price":"2199.99","stock":14,"imageUrls":["https://placehold.co/600x400?text=Lenovo+Legion+Pro+7i"],"productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","categoryId":"9d9d61ff-53a2-4e26-a0f9-9ff48b4a70c4","isActive":true,"createdAt":"2026-12-08T10:06:19.043Z","updatedAt":"2026-12-08T10:06:19.043Z"},{"id":"51c48ca0-3765-4266-a10e-4e969d763b68","name":"Apple MacBook Air 15","slug":"apple-macbook-air-15","description":"Ultra-thin 15\" laptop with Apple M3 and all-day battery.","price":"1699.99","stock":20,"imageUrls":["https://placehold.co/600x400?text=MacBook+Air+15"],"productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","categoryId":"716929fd-ca76-4f78-b295-d8a8e06aeb9a","isActive":true,"createdAt":"2026-12-08T10:06:19.061Z","updatedAt":"2026-12-08T10:06:19.061Z"},{"id":"6777355d-8d18-4f75-9bfd-d69af58c8037","name":"Dell XPS 13 Plus","slug":"dell-xps-13-plus","description":"Premium thin-and-light with OLED display option.","price":"1499.99","stock":15,"imageUrls":["https://placehold.co/600x400?text=Dell+XPS+13+Plus"],"productTypeId":"44560349-d83e-4240-8019-e0ab4cacfbc2","categoryId":"716929fd-ca76-4f78-b295-d8a8e06aeb9a","isActive":true,"createdAt":"2026-12-08T10:06:19.070Z","updatedAt":"2026-12-08T10:06:19.070Z"},{"id":"318eaeda-a267-4d76-b25e-74a6c336354c","name":"ASUS ROG Swift PG27UQ","slug":"asus-rog-swift-pg27uq","description":"27\" 4K 144Hz IPS gaming monitor with HDR.","price":"899.99","stock":9,"imageUrls":["https://placehold.co/600x400?text=ASUS+ROG+Swift+PG27UQ"],"productTypeId":"e51738fd-9b2d-4f17-8395-79e1c0540d9c","categoryId":"1f105dbd-36f0-48cc-a1d8-76ed1679db64","isActive":true,"createdAt":"2026-12-08T10:06:19.091Z","updatedAt":"2026-12-08T10:06:19.091Z"}],"meta":{"total":22,"page":1,"limit":10,"totalPages":3}}max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:3000/showcase"
<!doctype html>
<html lang="en">
  <head>
    <script type="module">import { injectIntoGlobalHook } from "/@react-refresh";
injectIntoGlobalHook(window);
window.$RefreshReg$ = () => {};
window.$RefreshSig$ = () => (type) => type;</script>

    <script type="module" src="/@vite/client"></script>

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PCShop</title>
    <!--
      Font loading strategy (Step 33):
      Professional theme: Inter (body + display) — loaded eagerly (default theme).
      Premium theme: DM Sans (body) + Playfair Display (display) — loaded on demand / prefetch.
      Gaming theme: Rajdhani (display) + Inter (body) — shared with Professional.

      Self-hosting WOFF2: attempted in Step 33. See §12 in result33.md for status.
      Google Fonts CDN is retained as fallback; remove once self-hosted assets are verified.

      Note: loading all four families at startup is acceptable for the dev token preview.
      In production, consider lazy-loading Premium/Gaming font families.
    -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=Playfair+Display:wght@400;700&family=Rajdhani:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <!--
      Early theme bootstrap: applies the persisted theme before first paint to avoid
      a visible flash of incorrect theme. Defaults to 'professional' when storage is
      missing, invalid, or unavailable (e.g. private browsing).

      Storage key and value format: raw string 'pcshop-theme' = 'professional' | 'premium' | 'gaming'.
      This matches the runtime themeStore — do NOT change either without updating both.

      Small duplication between this script and themeStore.ts is intentional:
      the bootstrap runs before React loads, so it cannot import TypeScript modules.
    -->
    <script>
      (function () {
        try {
          var VALID = ['professional', 'premium', 'gaming'];
          var stored = localStorage.getItem('pcshop-theme');
          var theme = VALID.indexOf(stored) !== -1 ? stored : 'professional';
          document.documentElement.dataset.theme = theme;
        } catch (_e) {
          // localStorage unavailable — apply professional CSS fallback.
          document.documentElement.dataset.theme = 'professional';
        }
      })();
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:9090/targets"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!--
      Placeholders replaced by Prometheus during serving:
      -  is replaced and set to the consoles link if it exists.
        It will render a "Consoles" link in the navbar when it is non-empty.
      - false is replaced by a boolean indicating if Prometheus is running in agent mode.
        It true, it will disable querying capacities in the UI and generally adapt the UI to the agent mode.
        It has to be represented as a string, because booleans can be mangled to !1 in production builds.
      - true is replaced by a boolean indicating whether Prometheus was ready at the time the
        web app was served. It has to be represented as a string, because booleans can be mangled to !1 in
        production builds.
      - 5m is replaced by the default lookback delta duration used for queries.
    -->
    <script>
      const GLOBAL_CONSOLES_LINK='';
      const GLOBAL_AGENT_MODE='false';
      const GLOBAL_READY='true';
      const GLOBAL_LOOKBACKDELTA='5m';
    </script>

    <!--
        The Prometheus Time Series Collection and Processing Server magic value is replaced during serving by Prometheus.
        We need it dynamic because it can be overridden by the command line flag `web.page-title`.
    -->
    <title>Prometheus Time Series Collection and Processing Server</title>
    <script type="module" crossorigin src="./assets/index-CmezSgth.js"></script>
    <link rel="stylesheet" crossorigin href="./assets/index-BcMucWQA.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>