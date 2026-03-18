# ADR-002: Límites de State Management

## Estado
Aprobado

## Contexto
La versión anterior mezclaba estado de UI, estado de transporte y supuestos de procesamiento en un solo script client-side.

## Decisión
- `TanStack Query` owns server state.
- `Zustand` owns local editor state.
- Form state stays local to components unless it needs cross-feature coordination.

## Consecuencias
- La lógica de caché, loading state y retries queda fuera de los componentes de UI.
- El editor sigue siendo responsivo sin convertir la aplicación en un store global mutable.
