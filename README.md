# Misifus v3

Herramienta `local-first` para quitar fondo, recortes inteligentes, redimensión y mejora de calidad de imagen.

## Qué incluye
- Configuración guiada por gobernanza con [`AGENTS.md`](./AGENTS.md)
- `frontend/` con `React + TypeScript + Vite + TanStack Query + Zustand`
- `backend/` con `FastAPI` y límites de capas para `domain`, `application`, `infrastructure` e `interfaces`
- `Playwright`, `Vitest`, `pytest`, scaffold de CI, Dockerfiles y configuración de reverse proxy

## Estructura del Repositorio
- `frontend/`: cliente web
- `backend/`: API y servicios de procesamiento
- `docs/`: ADRs y guía de seguridad
- `infra/`: reverse proxy y plantillas de despliegue
- `scripts/`: scripts de automatización del repositorio

## Inicio Rápido
### Frontend
```powershell
npm install
npm run dev:frontend
```

### Backend
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -e .\backend[dev]
python -m uvicorn misifus_api.main:app --app-dir .\backend\src --reload
```

### Docker Compose
```powershell
docker compose up --build
```

## Quality Gates
```powershell
npm run lint
npm run typecheck
npm run test
python -m pytest .\backend\tests
```

## Notas
- El repositorio está preparado para un despliegue futuro en VPS sobre proveedores como Hostinger.
- Docker está soportado desde el día uno, pero el desarrollo local nativo sigue siendo de primera clase.
