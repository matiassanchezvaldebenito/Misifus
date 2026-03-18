# ADR-003: Objetivo de Despliegue en Hostinger VPS

## Estado
Aprobado

## Contexto
El proyecto podría desplegarse más adelante en Hostinger, pero los servicios Python requieren un modelo de despliegue orientado a VPS.

## Decisión
- Mantener el frontend portable como build estático o app web proxied.
- Mantener el backend como un servicio `FastAPI` standalone.
- Apuntar a un despliegue futuro en VPS detrás de `Caddy` o `Nginx`.
- Usar Docker como modelo de empaquetado por defecto para preparación de despliegue.

## Consecuencias
- El proyecto evita acoplarse en exceso a un único workflow de hosting.
- Moverse entre proveedores sigue siendo viable sin reescritura.
