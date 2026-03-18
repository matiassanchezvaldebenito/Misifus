# Línea Base de Seguridad

## Intención
- Aplicar controles de ingeniería proporcionales inspirados por `ISO 27001`, `OWASP Top 10` y `OWASP ASVS`.
- Priorizar la confidencialidad de los archivos del usuario, la integridad de los resultados de procesamiento y la disponibilidad del flujo `local-first`.

## Controles Obligatorios
- Los secretos deben venir de variables de entorno o de un secret manager.
- Los archivos subidos deben validarse por tipo, tamaño y dimensiones en el borde.
- Los archivos temporales deben vivir fuera del árbol del repositorio.
- Los logs deben evitar payloads sensibles de imágenes, tokens crudos y detalles específicos del filesystem del usuario.
- Las dependencias deben fijarse mediante lockfiles o rangos explícitos de versión y revisarse regularmente.
- Los contenedores deberían ejecutarse como non-root siempre que la etapa de runtime lo permita.

## Seguimiento de Corto Plazo
- Añadir escaneo de vulnerabilidades de dependencias en CI.
- Añadir estrategia de escaneo de archivos y manejo de malware para assets importados.
- Definir política de retención para archivos temporales y artefactos generados.
