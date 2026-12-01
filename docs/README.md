# `docs/` — Documentación técnica y guías de integración

Documentación complementaria al `README.md` principal para integraciones externas y operación del sistema.

## Archivos

- **`SSO_INTEGRATION.md`**: Guía autocontenida para integrar un botón de acceso directo (**SSO**) desde una aplicación externa hacia Masivos-wsp usando JWT `HS256` firmado con `SSO_SECRET` de corta duración y un solo uso (`GET` o `POST /api/auth/sso`), con ejemplos en Node.js, Python, PHP y C#/.NET.
