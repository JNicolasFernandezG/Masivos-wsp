# `src/worker/` — Worker de envío secuencial y reglas anti-baneo

Procesa en segundo plano la cola `outbound_messages` almacenada en SQLite, enviando de a un mensaje por vez a través de WAHA.

## Archivos

- **`batchWorker.ts`**:
  - Implementa la clase `BatchWorker` con ciclo de vida controlado (`start`, `stop`, `processSingleTick`, `getStatus`).
  - Aplica las protecciones anti-baneo configuradas:
    - Verificación estricta de horario y días hábiles (`businessHours`).
    - Límite máximo diario (`WORKER_DAILY_LIMIT`), sumando envíos activos y cuota preservada tras limpiezas de historial.
    - Pausas persistentes entre tandas (`WORKER_CHUNK_SIZE`, `WORKER_CHUNK_PAUSE_MIN_MS`–`MAX_MS`).
    - Jitter aleatorio entre mensajes (`WORKER_MIN_DELAY_MS`–`MAX_DELAY_MS`).
    - Verificación de sesión WAHA en estado `WORKING` antes de reclamar cada envío.
  - Recupera mensajes atascados en `PROCESANDO` tras reinicios, soporta pausa/reanudación manual, formatea errores legibles (p. ej. números sin WhatsApp) y emite actualizaciones en tiempo real por `EventBus`.
- **`standalone.ts`**:
  - Punto de entrada alternativo (`npm run worker`) para ejecutar `BatchWorker` como un proceso independiente cuando el servidor API corre con `WORKER_ENABLED=false`.
