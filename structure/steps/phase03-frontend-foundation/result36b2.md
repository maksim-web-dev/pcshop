max@Max-PC:~/IdeaProjects/pcshop$ docker compose up -d
[+] Running 5/5
✔ Container pcshop-postgres-1    Healthy                                                                                                                             5.7s
✔ Container pcshop-backend-1     Started                                                                                                                             0.2s
✔ Container pcshop-prometheus-1  Started                                                                                                                             0.3s
✔ Container pcshop-frontend-1    Started                                                                                                                             0.3s
✔ Container pcshop-grafana-1     Started                                                                                                                             0.4s
max@Max-PC:~/IdeaProjects/pcshop$ docker compose ps -a
NAME                  IMAGE                    COMMAND                  SERVICE      CREATED          STATUS                    PORTS
pcshop-backend-1      pcshop-backend           "docker-entrypoint.s…"   backend      13 minutes ago   Up 10 seconds             0.0.0.0:4000->4000/tcp, [::]:4000->4000/tcp
pcshop-frontend-1     pcshop-frontend          "docker-entrypoint.s…"   frontend     13 minutes ago   Up 10 seconds             0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp
pcshop-grafana-1      grafana/grafana:latest   "/run.sh"                grafana      13 minutes ago   Up 10 seconds             0.0.0.0:3001->3000/tcp, [::]:3001->3000/tcp
pcshop-postgres-1     postgres:16-alpine       "docker-entrypoint.s…"   postgres     13 minutes ago   Up 16 seconds (healthy)   0.0.0.0:5432->5432/tcp, [::]:5432->5432/tcp
pcshop-prometheus-1   prom/prometheus:latest   "/bin/prometheus --c…"   prometheus   13 minutes ago   Up 10 seconds             0.0.0.0:9090->9090/tcp, [::]:9090->9090/tcp

max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/api/product-types"
{"error":"Internal server error"}max@Max-PC:~/IdeaProjects/pcshop$ curl "http://localhost:4000/health"
{"status":"ok"}max@Max-PC:~/IdeaProjects/pcshop$ 

logs on backend:
[10:01:38.436] ERROR (29): Prisma error

    message: "\nInvalid `fastify.prisma.product.count()` invocation in\n/app/src/plugins/metrics.ts:12:50\n\n   9 name: 'pcshop_active_products_total',\n  10 help: 'Total number of active products in the database',\n  11 async collect() {\n→ 12   const count = await fastify.prisma.product.count(\nThe table `public.Product` does not exist in the current database."

    target: "product.count"

[10:01:38.436] ERROR (29): Unexpected error

    reqId: "req-n"

    err: {

      "type": "PrismaClientKnownRequestError",

      "message": "\nInvalid `fastify.prisma.product.count()` invocation in\n/app/src/plugins/metrics.ts:12:50\n\n   9 name: 'pcshop_active_products_total',\n  10 help: 'Total number of active products in the database',\n  11 async collect() {\n→ 12   const count = await fastify.prisma.product.count(\nThe table `public.Product` does not exist in the current database.",

      "stack":

          PrismaClientKnownRequestError: 

          Invalid `fastify.prisma.product.count()` invocation in

          /app/src/plugins/metrics.ts:12:50

          

             9 name: 'pcshop_active_products_total',

            10 help: 'Total number of active products in the database',

            11 async collect() {

          → 12   const count = await fastify.prisma.product.count(

          The table `public.Product` does not exist in the current database.

              at $n.handleRequestError (/app/node_modules/@prisma/client/runtime/library.js:121:7315)

              at $n.handleAndLogRequestError (/app/node_modules/@prisma/client/runtime/library.js:121:6623)

              at $n.request (/app/node_modules/@prisma/client/runtime/library.js:121:6307)

              at async l (/app/node_modules/@prisma/client/runtime/library.js:130:9633)

              at async Gauge.collect (/app/src/plugins/metrics.ts:12:21)

              at async Gauge.get (/app/node_modules/prom-client/lib/gauge.js:111:30)

              at async Registry.getMetricsAsString (/app/node_modules/prom-client/lib/registry.js:35:7)

              at async Promise.all (index 33)

              at async Registry.metrics (/app/node_modules/prom-client/lib/registry.js:94:20)

              at async Object.routeHandler (/app/node_modules/fastify-metrics/src/fastify-metrics.ts:214:22)

      "name": "PrismaClientKnownRequestError",

      "code": "P2021",

      "clientVersion": "5.22.0",

      "meta": {

        "modelName": "Product",

        "table": "public.Product"

      }

    }

