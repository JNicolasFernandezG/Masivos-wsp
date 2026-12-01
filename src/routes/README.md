# `src/routes/` — Rutas HTTP (API REST y SSE)

Plugins de Fastify que exponen la API REST del backend y el stream de eventos en tiempo real.

## Archivos

- **`authRoutes.ts`**:
  - Autenticación de sesión por cookie `HttpOnly` firmada (`masivos_session`, 12 h), protección contra fuerza bruta por IP y SSO mediante JWT `HS256` de un solo uso (`createSsoToken`, `verifySsoToken`, `isRequestAuthenticated`).
  - Endpoints: `GET /api/auth/status`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/sso`, `POST /api/auth/sso`.
- **`batchRoutes.ts`**:
  - Carga de planillas, previsualización, creación y control de lotes, control manual del worker y descarga de plantilla Excel.
  - Endpoints: `GET /api/batches/sample.xlsx`, `GET /api/batches` (paginado), `GET /api/batches/:id`, `POST /api/batches/parse-file`, `POST /api/batches/preview`, `POST /api/batches`, `POST /api/batches/:id/{pause|resume|cancel|retry-failed}`, `DELETE /api/batches/history`, `POST /api/worker/pause`, `POST /api/worker/resume`.
- **`messageRoutes.ts`**:
  - Bandeja de conversaciones, historial, respuestas de texto y multimedia, descarga de adjuntos, sincronización manual desde WAHA y limpieza de historial.
  - Endpoints: `GET /api/messages`, `GET /api/conversations`, `POST /api/conversations/:chatId/dismiss`, `POST /api/messages/reply`, `POST /api/messages/reply-media`, `GET /api/messages/:id/media`, `POST /api/messages/sync`, `DELETE /api/messages/history`.
- **`wahaRoutes.ts`**:
  - Control de la sesión de WhatsApp en WAHA y vinculación por QR o código numérico.
  - Endpoints: `GET /api/waha/session`, `POST /api/waha/session/{start|stop|restart|logout}`, `GET /api/waha/qr`, `POST /api/waha/request-code`.
- **`webhookRoutes.ts`**:
  - Receptor interno de webhooks enviados por WAHA con parser de `rawBody` y validación HMAC SHA-512 (`X-Webhook-Hmac`).
  - Endpoint: `POST /api/webhooks/waha`.
- **`eventRoutes.ts`**:
  - Stream **Server-Sent Events (SSE)** con heartbeat cada 20 s para actualizar el panel web en tiempo real.
  - Endpoint: `GET /api/events`.
- **`healthRoutes.ts`**:
  - Chequeo de salud para Docker y monitoreo; si la petición está autenticada, incluye además conectividad con WAHA, estado del worker y configuración activa.
  - Endpoint: `GET /api/health`.
