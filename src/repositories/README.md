# `src/repositories/` — Capa de acceso a datos

Encapsula todas las lecturas, escrituras y transacciones SQL contra SQLite para mantener desacopladas las rutas, servicios y el worker.

## Archivos

- **`batchRepository.ts`**:
  - Gestiona `batches`, `outbound_messages` y `worker_state`.
  - Creación transaccional de lotes (`createBatch`), listado paginado con estadísticas (`listBatches`, `countBatches`), detalle y mensajes (`getBatchById`, `getBatchMessages`).
  - Operaciones de cola para el worker: `findNextPendingMessage`, `claimMessageForProcessing`, `markMessageSent`, `markMessageError`, `recoverStuckProcessing`, `refreshBatchStatus`, `countSentSince` y `getLastSentMessage`.
  - Control operativo de lotes (`pauseBatch`, `resumeBatch`, `cancelBatch`, `retryFailedMessages`).
  - Limpieza segura de historial (`clearFinishedBatches`): elimina únicamente lotes finalizados conservando en `worker_state` la cuota diaria ya enviada (`getPreservedDailySentCount`) y permite compactar la base (`compact`).
- **`messageRepository.ts`**:
  - Gestiona `messages` y `conversation_dismissals`.
  - Inserción deduplicada por `waha_message_id` (`saveMessage`), consulta filtrada por chat, dirección o búsqueda (`listMessages`), obtención individual (`getMessageById`), resumen de conversaciones ordenadas por último mensaje (`listConversations`), descarte de conversaciones (`dismissConversation`), limpieza total de historial (`clearAllMessages`) y compactación (`compact`).
- **`lidRepository.ts`**:
  - Gestiona la tabla `lid_mappings` con `findByLid` y `upsert` para cachear la correspondencia entre identificadores `@lid` de WhatsApp y sus números reales `@c.us`.
