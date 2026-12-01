# `src/` — Código fuente del backend y worker

Contiene la aplicación Node.js / TypeScript (Fastify + `node:sqlite`) organizada por capas.

## Archivos en la raíz de `src/`

- **`server.ts`**: Punto de entrada principal de la aplicación. Carga la configuración (`loadConfig`), inicializa SQLite (`createDatabase`), crea el cliente HTTP hacia WAHA (`HttpWahaClient`), construye el servidor Fastify (`buildApp`), arranca el `BatchWorker` (si `WORKER_ENABLED=true`), escucha en `HOST:PORT` y maneja el cierre ordenado ante `SIGINT` / `SIGTERM`.
- **`app.ts`**: Ensambla la instancia de Fastify (`buildApp`), configura cabeceras de seguridad (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, etc.), registra soporte `multipart`, hooks de autenticación (`ADMIN_API_TOKEN` / cookie de sesión / bloqueo de webhooks desde proxies externos), registra todas las rutas de `routes/` y sirve los archivos estáticos de `public/`.
- **`config.ts`**: Valida y tipa todas las variables de entorno con `zod` (`loadConfig`), normalizando defaults de puertos, WAHA, plantilla por defecto, límites anti-baneo, horario comercial, autenticación (`AUTH_REQUIRED`, `ADMIN_API_TOKEN`) y SSO (`SSO_SECRET`, `SSO_MAX_TTL_SECONDS`, `SSO_ALLOWED_ISSUER`).

## Subcarpetas

- [`db/`](./db/README.md): Conexión SQLite, esquema de tablas, migraciones y compactación.
- [`repositories/`](./repositories/README.md): Capa de acceso a datos (consultas SQL y transacciones).
- [`routes/`](./routes/README.md): Endpoints HTTP REST y stream SSE de Fastify.
- [`services/`](./services/README.md): Lógica de negocio, integraciones con WAHA, parser de planillas, normalización de teléfonos, plantillas y bus de eventos.
- [`worker/`](./worker/README.md): Motor de envíos secuenciales con reglas anti-baneo y modo de ejecución independiente.
