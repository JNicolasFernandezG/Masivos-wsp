# `public/` — Panel web (Frontend estático)

Interfaz web servida directamente por Fastify (`@fastify/static`) sin frameworks ni paso de build adicional, compatible con la política CSP estricta (`script-src 'self'`, `style-src 'self'`).

## Archivos

- **`index.html`**: Estructura HTML del panel con pantalla de inicio de sesión (`ADMIN_API_TOKEN`), barra de estado global (WhatsApp, Worker, cuota diaria y SSE) y cuatro pestañas principales: **Cola y Lotes**, **Nuevo Lote**, **Mensajes Entrantes** y **Conexión WAHA / QR**.
- **`app.js`**: Lógica de cliente (módulo ES): consumo de la API REST (`apiFetch`), manejo de login/logout y errores SSO, carga/previsualización de archivos Excel/CSV y listas manuales, botones de variables `{{columna}}`, paginación de lotes, control del worker, bandeja de conversaciones con envío de respuestas y adjuntos, vinculación QR/código y suscripción en tiempo real vía `EventSource('/api/events')`.
- **`styles.css`**: Hoja de estilos en tema oscuro para layout responsivo, tarjetas con scroll interno, encabezados de tabla fijos, paginación, burbujas de chat, badges de estado y alertas.
