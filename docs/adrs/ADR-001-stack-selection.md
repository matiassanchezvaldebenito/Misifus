# ADR-001: Selección de Stack

## Estado
Aprobado

## Contexto
El proyecto necesita un stack moderno de UI, un backend de procesamiento capaz en Python y un camino de despliegue que no genere arrepentimiento cuando el producto crezca.

## Decisión
- Frontend: `React + TypeScript + Vite`
- Server state: `TanStack Query`
- Local editor state: `Zustand`
- Frontend tests: `Vitest`, `Playwright`
- Backend: `Python + FastAPI`
- Portability and deployment: `Docker`

## Consecuencias
- El stack soporta tipado fuerte, límites explícitos, feedback local rápido y despliegue posterior en VPS.
- Python sigue siendo el lugar preferido para integrar procesamiento de imagen.
