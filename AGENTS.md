# AGENTS.md

## Propósito
- `Misifus v3` es una herramienta `local-first` enfocada en quitar fondo, recortes inteligentes, redimensión y mejora de calidad de imagen.
- El estándar del proyecto es de nivel senior: arquitectura explícita, contratos tipados, entornos reproducibles, entregas predecibles y controles de seguridad proporcionales.
- Este archivo es la constitución del proyecto. Si la implementación y la práctica divergen, este archivo manda hasta que un ADR lo sustituya.

## No Negociables
- Usar inglés para código, carpetas, ramas, commits, símbolos, DTOs, endpoints, nombres de tests e identificadores de infraestructura.
- Usar español para el copy visible al usuario y la documentación del producto cuando mejore la UX.
- Mantener el `server state` en `TanStack Query`.
- Mantener el `local editor state` en `Zustand`.
- Mantener la lógica de dominio independiente de frameworks y de la UI.
- Mantener secretos fuera de Git, de las imágenes Docker, de logs y de capturas.
- Mantener soporte para desarrollo local nativo aunque exista Docker.
- Preferir composición sobre herencia.
- Añadir tests para cada cambio de comportamiento relevante.

## Stack Oficial
- Frontend: `React`, `TypeScript`, `Vite`
- Frontend server state: `TanStack Query`
- Frontend local state: `Zustand`
- Frontend tests: `Vitest`, `Playwright`
- Backend: `Python`, `FastAPI`, `Pydantic`
- Image processing baseline: `Pillow`, `OpenCV`, `NumPy`, `rembg`, `onnxruntime`
- Portabilidad y despliegue: `Docker`, `docker-compose`
- CI: `GitHub Actions`

## Reglas de Arquitectura
### Frontend
- Organizar por feature, no solo por tipo técnico de archivo.
- Los componentes de UI no deben importar librerías de procesamiento de imagen ni codificar reglas de negocio del backend.
- El fetching, caché, retries e invalidation pertenecen a `TanStack Query`.
- El estado de interacción del editor pertenece a `Zustand`.
- Preferir hooks explícitos y clientes de servicio antes que efectos colaterales ocultos.

### Backend
- Usar límites de `Clean Architecture / Hexagonal`.
- Capas obligatorias:
  - `domain`
  - `application`
  - `infrastructure`
  - `interfaces`
- `domain` contiene invariantes, entidades, value objects y errores de dominio.
- `application` contiene casos de uso y DTOs.
- `infrastructure` adapta librerías externas, modelos, filesystems y preocupaciones de transporte.
- `interfaces` expone HTTP, CLI o futuros adaptadores.
- `domain` nunca debe importar `FastAPI`, `Pydantic`, `OpenCV` ni clientes de almacenamiento.

## Guía de Patrones de Diseño
- Usar `Strategy` para pipelines de procesamiento intercambiables.
- Usar `Factory` al seleccionar procesadores o adaptadores desde configuración de runtime.
- Usar `Adapter` para aislar librerías de terceros.
- Usar `Repository` solo si la persistencia se vuelve no trivial.
- No forzar patrones cuando una función simple o un límite modular sea más claro.

## Convenciones de Naming
- Carpetas y archivos: `kebab-case` para assets de frontend e infra, `snake_case` para módulos Python.
- Variables y funciones TypeScript: `camelCase`
- Tipos TypeScript, componentes React y clases: `PascalCase`
- Funciones y variables Python: `snake_case`
- Clases Python: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`
- Ramas:
  - `feature/<scope>`
  - `fix/<scope>`
  - `hotfix/<scope>`
  - `chore/<scope>`
  - `docs/<scope>`

## Comentarios, Docstrings y Logging
- Comentar intención, invariantes, tradeoffs y comportamiento no obvio.
- No comentar asignaciones evidentes, loops o estructura JSX trivial.
- APIs públicas, casos de uso, adaptadores y módulos de borde requieren docstrings o documentación de nivel superior.
- Los logs deben ser lo bastante estructurados para depurar fallos sin filtrar secretos ni datos de imágenes del usuario.
- Nunca registrar secretos crudos, payloads binarios completos ni rutas sensibles del entorno del usuario.

## Flujo Git
- `main` es la única rama de larga vida y debe permanecer liberable.
- Crear ramas cortas desde `main`.
- Usar `Conventional Commits`.
- Mantener los pull requests enfocados; no mezclar refactors no relacionados con trabajo funcional.
- Cada cambio debe incluir contexto suficiente en la descripción del PR para explicar impacto arquitectónico, riesgos y evidencia de tests.
- Usar `scripts/new-branch.ps1` para crear nombres de rama válidos.

## Definition of Done
- Se respetan los límites de arquitectura.
- El type-check pasa.
- El lint pasa.
- Los tests relevantes pasan.
- El comportamiento nuevo queda cubierto por tests o justificado explícitamente.
- Se revisan las implicancias de seguridad.
- La documentación se actualiza cuando cambian convenciones, interfaces o workflows.

## Política de Testing
- Los unit/component tests del frontend usan `Vitest`.
- Los tests end-to-end del frontend usan `Playwright`.
- Los tests unitarios y de integración del backend usan `pytest`.
- Añadir integration tests para adaptadores de imagen y contratos de transporte.
- El smoke E2E debe cubrir el flujo principal del usuario antes de mergear trabajo de release.

## Reglas de Docker y Despliegue
- Docker existe para reproducibilidad, CI y preparación de despliegue.
- El desarrollo local nativo sigue soportado.
- Usar multi-stage builds cuando corresponda.
- Separar imágenes de build y runtime.
- Ejecutar contenedores como non-root cuando sea práctico.
- Usar variables de entorno para configuración.
- Guardar archivos temporales y artefactos de modelos fuera del árbol fuente al correr en contenedores.
- El objetivo de producción es un despliegue estilo VPS detrás de `Caddy` o `Nginx`.

## Línea Base de Seguridad
- Seguir menor privilegio para scripts locales, CI y contenedores.
- Validar tipo, tamaño y dimensiones de archivo en el borde.
- Mantener archivos temporales fuera del árbol del repositorio.
- Fijar y revisar dependencias regularmente.
- Tratar `ISO 27001` como inspiración de gobernanza, no como una falsa certificación.
- Usar `OWASP Top 10` y `OWASP ASVS` como referencias prácticas de ingeniería segura.
- Rechazar diseños que requieran secretos hardcodeados o parches manuales en producción.

## Política de Subagentes
- Los subagentes se permiten solo para tareas acotadas que generen ruido o fragmentación de contexto en el hilo principal.
- Cada subagente debe recibir un objetivo claro, un alcance explícito, una salida esperada y límites de ownership.
- Los subagentes pueden explorar o implementar trabajo acotado, pero no pueden redefinir arquitectura fundacional sin revisión.
- Nunca delegar en paralelo ámbitos de escritura superpuestos.
- El agente principal sigue siendo responsable por la calidad de integración y la consistencia.

## Política de ADRs
- Crear un ADR al cambiar stack, límites de arquitectura, estrategia de despliegue, postura de seguridad o decisiones mayores de state management.
- Los ADRs viven en `docs/adrs`.

## Línea Base del Entorno Local
- Base de Node: `22.x`
- Base de Python: `3.12+`
- Docker es parte del toolchain soportado, pero no es obligatorio para cada ciclo corto de edición local.
- Si falta una herramienta local requerida, documentar la brecha y mantener el repositorio ejecutable mediante comandos nativos alternativos cuando sea viable.
