# `tests/` — Suite de pruebas automatizadas (Vitest)

Pruebas unitarias y de integración ejecutadas con `npm test` (`vitest run`) sobre bases SQLite en memoria (`:memory:`) y mocks de WAHA.

## Archivos

- **`api.test.ts`**: Pruebas de integración HTTP contra `buildApp` (`app.inject`): autenticación (`ADMIN_API_TOKEN`, cookies `HttpOnly`/`Secure`, bloqueo por intentos fallidos, SSO JWT `HS256` por `GET`/`POST` y protección anti-replay), creación/control/paginación/limpieza de lotes, descarga de plantilla `.xlsx`, webhooks HMAC SHA-512, conversaciones, respuestas y cabeceras de seguridad.
- **`batchWorker.test.ts`**: Pruebas determinísticas de `BatchWorker` con reloj y `sleep` inyectados: jitter entre mensajes, bloqueo fuera de horario comercial, pausas persistentes entre tandas, tope diario, preservación de cuota diaria tras limpiar historial, recuperación de mensajes en `PROCESANDO` y formateo de errores de números sin WhatsApp.
- **`businessHours.test.ts`**: Pruebas de zona horaria (`America/Argentina/Buenos_Aires`), ventanas horarias y cálculo del próximo día/horario hábil (`checkBusinessHours`, `getNextBusinessDayStart`).
- **`fileParser.test.ts`**: Pruebas de lectura de `.xlsx`, `.csv` (con distintos delimitadores), rechazo de `.xls` legado y autodetección de columnas de teléfono y texto.
- **`jidNormalizer.test.ts`**: Pruebas de normalización de JIDs entrantes (`@s.whatsapp.net`, `:0`, `@lid`, `@g.us`) y teléfonos salientes argentinos (AMBA e Interior, `tel:`, `0`, `15`, prefijos `111`/`1111`/`9`) e internacionales.
- **`templateRenderer.test.ts`**: Pruebas de extracción y reemplazo de variables `{{...}}` (insensible a mayúsculas/espacios), detección de faltantes y análisis de mensajes idénticos.
- **`webhookService.test.ts`**: Pruebas de verificación HMAC SHA-512, resolución de `@lid` mediante payload/caché/WAHA, persistencia deduplicada y sincronización de mensajes.
