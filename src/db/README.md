# `src/db/` — Base de datos SQLite y esquema

Administra la conexión nativa a SQLite (`node:sqlite` / `DatabaseSync`), las migraciones incrementales y el mantenimiento del archivo `.db`.

## Archivos

- **`database.ts`**:
  - `createDatabase(databasePath)`: Crea el directorio si no existe, abre SQLite, habilita `PRAGMA journal_mode = WAL`, `PRAGMA foreign_keys = ON` y `PRAGMA busy_timeout = 5000`, ejecuta `SCHEMA_SQL` y corre migraciones ligeras (`runMigrations`, p. ej. columna `chunk_index` en `outbound_messages`).
  - `compactDatabase(db)`: Ejecuta `PRAGMA wal_checkpoint(TRUNCATE)` y `VACUUM` sobre bases en disco para recuperar espacio tras limpiezas de historial.
  - `toPlainRow` / `toPlainRows`: Convierte filas con prototipo nulo de `node:sqlite` en objetos planos estándar de JavaScript.
- **`schema.ts`**:
  - Exporta `SCHEMA_SQL` con la definición de tablas e índices:
    - `batches`: Cabecera de lotes cargados (`PENDIENTE`, `EN_PROCESO`, `PAUSADO`, `COMPLETADO`, `COMPLETADO_CON_ERRORES`, `CANCELADO`).
    - `outbound_messages`: Cola individual de envíos por lote y tanda (`chunk_index`), con borrado en cascada (`ON DELETE CASCADE`).
    - `worker_state`: Clave-valor persistente para pausas entre tandas, pausas manuales y cuota diaria preservada.
    - `messages`: Historial de mensajes entrantes y salientes (webhooks y respuestas), incluyendo `payload_json`.
    - `lid_mappings`: Caché de resolución `@lid -> @c.us` de WhatsApp.
    - `sso_used_jtis`: Registro de `jti` consumidos para garantizar tokens SSO de un solo uso.
    - `conversation_dismissals`: Registro de conversaciones descartadas/ocultas en la bandeja.
