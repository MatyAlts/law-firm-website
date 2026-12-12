# Sistema visual NLS

Mode: system-and-mockups

Revision: 3

Approval: approved (2026-12-12, by user)

Referencia de marca y componentes para el rediseño de Natalia Lucero Salafia. La revisión 3 recupera el logo del encabezado actual y lo integra en la cabecera editorial junto al nombre de Natalia. La muestra incluye acciones de correo y llamada, áreas desplegables y una ficha de ejemplo para Certificados.

## Fuentes

- [Discovery del rediseño](../discovery/discovery.md)
- [Paleta actual](../app/globals.css) y [tipografía actual](../app/layout.tsx)
- [Logo del encabezado actual](../public/images/colegio-abogados-logo.svg)
- [Impeccable](../.agents/skills/impeccable/SKILL.md), con sus guías de composición, movimiento y accesibilidad
- Archivos locales de Playfair Display y Geist, con sus licencias, a partir de las versiones 5.3.1 de Fontsource. [Playfair Display](https://www.npmjs.com/package/@fontsource-variable/playfair-display/v/5.3.1), [Geist](https://www.npmjs.com/package/@fontsource-variable/geist/v/5.3.1)

## Vista de componentes

Abrí [components.html](components.html) en un navegador. La muestra funciona desde el archivo local.

- [Móvil, viewport 390 × 844](previews/mobile.png)
- [Escritorio, viewport 1440 × 900](previews/desktop.png)

Capturas completas renderizadas e inspeccionadas en Chromium el 12 de diciembre de 2026. La revisión 3 comprueba el logo original junto al nombre de Natalia, el ancho del documento en ambas vistas y el acceso al menú desde la cabecera móvil.

El HTML usa Playfair Display y Geist desde [assets/fonts/](assets/fonts/), con alternativas del sistema si el navegador no puede cargarlas.

## Decisiones y reemplazos

| Elemento | Ubicación | Cómo actualizarlo |
|---|---|---|
| Nombre visible | [brand.js](brand.js) | Editar la constante `BRAND_NAME`. Los elementos `data-brand-name` toman ese valor al abrir el HTML |
| Logo de cabecera | [public/images/colegio-abogados-logo.svg](../public/images/colegio-abogados-logo.svg) | La muestra usa el SVG original del sitio. Revisar su proporción y legibilidad en ambos tamaños al sustituirlo |
| Favicon de la muestra | [assets/logo.svg](assets/logo.svg) | Monograma NLS provisional de la vista local |
| Color, tipo, ritmo y movimiento | [tokens.css](tokens.css) | Editar las variables identificadas por su uso. Conservar los valores de la paleta salvo solicitud expresa |
| Imagen de portada | [assets/architecture.jpg](assets/architecture.jpg) | La imagen arquitectónica generada es ilustrativa. Si Natalia aporta un retrato autorizado, evaluar su encuadre en la misma posición y actualizar el mockup afectado |
| Certificados (TBD) | Fichas del futuro mockup de Certificados | Redactar las fichas al recibir los PDF y verificar los enlaces antes de publicar |

El monograma NLS de esta revisión es provisional. Un cambio en un token compartido o recurso aprobado requiere una nueva revisión y nuevas capturas de las vistas afectadas.
