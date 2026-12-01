# `src/services/` — Servicios y lógica de negocio

Contiene la lógica de dominio reutilizable e integraciones externas, independiente de la capa HTTP.

## Archivos

- **`batchService.ts`**:
  - `prepareBatchPreview`: Valida filas de entrada, normaliza teléfonos, renderiza plantillas o texto directo, detecta duplicados, asigna tandas (`chunkIndex`), calcula duración/días estimados y genera advertencias antes de encolar un lote.
- **`businessHours.ts`**:
  - Cálculos de reloj local con zona horaria (`getLocalClock`, `localWallTimeToUtc`, `getStartOfLocalDayUtc`), validación de ventana de horario y días hábiles (`checkBusinessHours`) y cálculo de la próxima apertura comercial (`getNextBusinessDayStart`).
- **`eventBus.ts`**:
  - Bus de eventos interno basado en `EventEmitter` (`EventBus`) que desacopla worker, webhooks y rutas de la transmisión SSE (`batch.updated`, `batches.cleared`, `outbound.updated`, `message.received`, `message.sent`, `messages.cleared`, `session.status`, `worker.status`).
- **`fileParser.ts`**:
  - `parseSpreadsheetBuffer`: Parsea archivos `.xlsx` (con `exceljs`) y `.csv` / `.txt` (con `csv-parse`, detectando delimitador `,`, `;` o tabulación), limpia filas vacías y sugiere automáticamente las columnas de teléfono y texto.
- **`jidNormalizer.ts`**:
  - `normalizeIncomingJid`: Normaliza JIDs entrantes de WAHA/GOWS (`@s.whatsapp.net`, sufijos `:0`, `@lid`, `@g.us`, `@broadcast`).
  - `normalizeOutboundRecipient`: Normaliza teléfonos argentinos (AMBA e Interior, `tel:`, `0`, `15` interno, prefijos `111`/`1111`/`9`) e internacionales a formato `chatId` (`549...@c.us`).
- **`templateRenderer.ts`**:
  - `extractTemplateVariables`, `renderTemplate` (reemplazo insensible a mayúsculas/espacios de placeholders `{{variable}}`) y `analyzeMessageVariety` (alerta cuando todos los mensajes del lote son idénticos).
- **`wahaClient.ts`**:
  - Interfaz `WahaClient`, error tipado `WahaApiError` e implementación HTTP (`HttpWahaClient`) para comunicarse con la API de WAHA: gestión de sesiones, QR, pairing code, envío de texto/multimedia, listado de chats/mensajes y resolución de `@lid`.
- **`webhookService.ts`**:
  - `verifyWahaHmac` (validación SHA-512 en tiempo constante) y clase `WebhookService`: procesa eventos entrantes (`message`, `message.any`, `session.status`), resuelve identidades `@lid` usando payload/caché/WAHA, persiste mensajes, emite eventos SSE y permite sincronización histórica (`syncMessagesFromWaha`).
