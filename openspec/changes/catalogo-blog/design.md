# Diseño de C-03

## Context

El listado de [Blog](../../../app/blog/page.tsx) consulta la API configurada y expone su mensaje técnico al fallar. El [detalle dinámico](../../../app/blog/%5Bslug%5D/page.tsx) trata cualquier excepción como ausencia. El [proxy por slug](../../../app/api/blogs/slug/%5Bslug%5D/route.ts) usa parámetros síncronos y aplana todas las fallas a 404. [El sitemap](../../../app/sitemap.ts) consulta una URL pública fija y omite los artículos durante un build Docker.

En producción, el listado sirvió «Fallo consumo» y la consulta del mismo slug por el proxy público devolvió 404. El sitio separa la identidad de Natalia de la autoría de cada artículo.

## Goals / Non-Goals

**Objetivos**

- Compartir catálogo entre el listado, la navegación al detalle y el sitemap.
- Alinear los estados que ve una persona con el resultado real de la consulta.
- Integrar el blog al diseño visual de `new-design`, con lectura accesible.

**Límites**

- Conservar la composición exterior de C-01, el dominio vigente y los slugs públicos.
- La administración del blog, los permisos, Certificados y la revisión jurídica del contenido quedan fuera de C-03.

## Decisions

1. **Lectura pública compartida.** Definir una integración de solo lectura que use la API configurada con tiempo de espera y conserve el código de respuesta. Extender el proxy público para resolver parámetros asíncronos y devolver un estado coherente. La ruta Spring de lectura por slug debe representar la ausencia con 404, separada de sus operaciones de escritura. Mantener el resto de consumidores de autenticación y administración fuera del cambio.
2. **Catálogo y sitemap bajo la misma política.** Usar la lectura compartida para alimentar el listado y la sección de artículos del sitemap en ejecución. La construcción del sitio sigue independiente del servicio. Cuando falla, el sitemap sirve las rutas públicas estáticas. Los slugs de artículos se deduplican y se validan al construir sus URLs.
3. **Rutas y estados.** Conservar la ruta histórica estática mientras se revisa su inclusión. En el detalle dinámico, solo una ausencia confirmada activa la vista de artículo no encontrado; el estado temporal ofrece un reintento. Verificar el estado HTTP de la API por separado de la respuesta HTML, que puede salir por streaming.
4. **Firma y lectura.** Mantener el correo que puede venir de la API fuera de la firma pública. Aplicar únicamente atribuciones confirmadas editorialmente y usar la misma firma en cuerpo y metadatos. Preservar el contenido existente al presentar párrafos y subtítulos con HTML semántico.
5. **Diseño compartido.** Reutilizar tokens, logo, tipografía y navegación de la revisión 3. La portada editorial del blog sitúa la publicación principal en primer plano. El detalle usa un ancho de lectura acotado, metadatos breves y una salida hacia el blog o Contacto.

## Risks / Trade-offs

- **La API usa un correo como autor en registros existentes.** La firma permanece pendiente hasta confirmar la autoría real.
- **El artículo estático existe fuera del catálogo y ya tiene una URL pública.** Conservar la ruta evita romper enlaces. Incorporarlo al catálogo es una decisión editorial.
- **El proxy y el backend pueden responder con códigos distintos.** Verificar con datos controlados un slug conocido, una ausencia confirmada y una falla de origen.
- **La API puede caer mientras se solicita el sitemap.** Conservar las páginas estáticas y evitar listar rutas no comprobadas.

## Estado editorial

La firma de «Fallo consumo» sigue pendiente. Se preservan su URL y el contenido de la API; el detalle y sus metadatos quedan sin atribución personal. «Nuevas reformas en el Código Civil» conserva su URL histórica fuera del catálogo y del sitemap mientras se revisa su incorporación.

## UI Mockups

- Design system revision: 3
- Decision: yes (2026-12-12)
- Mockups: [pantallas y capturas](mockups/README.md)
- Approval: approved (2026-12-12, by user), mockups revision 1
- Preview: rendered (2026-12-12, [capturas e índice](mockups/README.md))
- Visual verify: differences (2026-12-12, [comparación y capturas](mockups/verify/README.md))

La revisión cubre el listado, la lectura de artículo, el catálogo vacío, el listado temporalmente indisponible, el artículo no encontrado y el detalle temporalmente indisponible. Se muestran a 390 × 844 y 1440 × 900 con el sistema aprobado y la misma navegación pública.
