# `deploy/` — Scripts de despliegue en servidor Linux

Recursos auxiliares para actualizar y levantar los contenedores en producción.

## Archivos

- **`deploy.sh`**: Script Bash ejecutable en servidor Linux que valida la existencia de `.env` (aplicando `chmod 600`), actualiza la rama `main` desde `origin` (`git pull --ff-only`), prepara `./data/app`, reconstruye y levanta los servicios con `docker compose up -d --build --remove-orphans` y verifica que `/api/health` responda correctamente antes de finalizar.
