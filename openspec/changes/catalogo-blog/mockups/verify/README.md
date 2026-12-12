# Verificación de C-03

Verificación del 12 de diciembre de 2026 en Chromium contra el [mockup aprobado revisión 1](../README.md) y el [sistema visual revisión 3](../../../../../design-system/README.md). El sitio se ejecutó con el build de producción y una API local con respuestas controladas.

| Pantalla comprobada | Móvil 390 × 844 | Escritorio 1440 × 900 |
|---|---|---|
| Listado con publicación | [Captura](listado-mobile.png) | [Captura](listado-desktop.png) |
| Detalle | [Captura](detalle-mobile.png) | [Captura](detalle-desktop.png) |
| Catálogo vacío | [Captura](vacio-mobile.png) | [Captura](vacio-desktop.png) |
| Listado temporalmente indisponible | [Captura](listado-indisponible-mobile.png) | [Captura](listado-indisponible-desktop.png) |
| Artículo no encontrado | [Captura](detalle-ausente-mobile.png) | [Captura](detalle-ausente-desktop.png) |
| Detalle temporalmente indisponible | [Captura](detalle-indisponible-mobile.png) | [Captura](detalle-indisponible-desktop.png) |

## Diferencias visuales

- **Menor, listado y detalle en ambos tamaños.** El mockup usa un resumen de muestra. La vista muestra el resumen entregado por la API. Para comparar, abrir «Fallo consumo» desde el listado y revisar el texto bajo el título.
- **Menor, detalle en ambos tamaños.** El mockup usa una nota de referencia diferenciada. La vista presenta esa línea con el estilo del cuerpo cuando llega como texto ordinario. En móvil la última línea de la referencia de muestra se distribuye en dos renglones. Para comparar, revisar el último párrafo antes de «Contactar a Natalia» en las dos capturas de detalle.

## Comprobaciones

- Encabezados, ancho de lectura, acciones con teclado, enlace de salto, foco visible y movimiento reducido. Se probó el regreso al blog y la recuperación desde ambos enlaces «Reintentar». En el recorrido de navegador no hubo errores de consola ni solicitudes fallidas.
- Respuesta 200 para la publicación de prueba y 404 para la ausencia confirmada en la API por slug. Falla de origen, datos inválidos y espera de cuatro segundos producen 503. Con la respuesta HTML en streaming, Next.js puede servir el estado visual de ausencia con HTTP 200 y `noindex`.
- El sitemap incluye la URL canónica una sola vez cuando la fuente lista duplicados. Ante una falla, devuelve las siete rutas públicas estáticas. El build completó con la API apagada.
- `/blog/fallo-consumo` y `/blog/reformas-codigo-civil-2024` respondieron 200. El campo operativo se excluye de la firma, de los metadatos de autor y del proxy por slug. La incorporación del artículo histórico al listado y al sitemap sigue sujeta a confirmación.
- Las tres pruebas del controlador Spring pasaron con repositorio simulado. La prueba de producción con Next.js usó una API controlada.
- La ejecución de TypeScript conserva errores previos de parámetros asíncronos en `/admin/blogs/[id]/delete` y `/api/blogs/[id]`. Con JavaScript deshabilitado, el detalle dinámico conserva el comportamiento de carga del layout compartido y Chromium no mostró el artículo en el tiempo de prueba.
- Las seis vistas se comprobaron con JavaScript activo. La ruta histórica se comprobó por HTTP. La revisión integral del resto del sitio corresponde a C-04.
