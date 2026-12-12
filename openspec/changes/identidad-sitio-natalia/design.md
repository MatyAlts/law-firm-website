# Diseño de C-01

## Context

La navegación y el footer se componen en todas las páginas públicas. La marca anterior también aparece en metadatos locales de rutas, assets de compartir y dos fuentes de datos estructurados. La [propuesta](proposal.md) delimita el cambio. La [revisión visual 3](../../../design-system/README.md) ya está aprobada.

## Goals / Non-Goals

**Objetivos**

- Aplicar un mismo sistema visual y una identidad coherente a los recorridos públicos de C-01.
- Resolver la URL histórica de Nosotros y mostrar un estado claro en Certificados.
- Hacer verificables el uso con teclado, los enlaces y la preferencia de movimiento reducido.

**Límites**

- C-02 publica los documentos y el texto final de credenciales. C-03 decide el catálogo y la autoría histórica del blog.
- El trabajo se ajusta al dominio vigente y a la infraestructura actual.

## Decisions

1. **Identidad pública compartida.** Usar una fuente local para el nombre público, correo y teléfono consumida por navegación, footer, páginas y metadatos de Next.js. Revisar por separado el JSON estático y el manifiesto. Se consideró conservar literales repetidos en cada ruta. Una fuente compartida reduce discrepancias en las superficies dinámicas.
2. **Certificados como ruta propia.** Presentar `/certificados`, añadir una redirección permanente desde `/nosotros` y reemplazar la entrada en el sitemap. Se consideró mantener la URL histórica como alias público. La redirección conserva un destino claro para visitas y buscadores.
3. **Áreas como índice desplegable.** Reusar el catálogo existente y mostrar su detalle con controles semánticos. Se consideró una grilla de tarjetas. El índice permite recorrer todos los servicios y controlar la densidad en móvil.
4. **Interacciones acotadas.** Mantener el gesto de entrada de la imagen y transiciones locales con el sistema aprobado. Resolver la navegación y los desplegables con controles nativos siempre que la interacción lo permita. Los mockups cargan fuentes y activos locales.
5. **Identidad editorial e identidad del sitio.** Actualizar el contenedor público y los metadatos que identifican al sitio. Validar la autoría de cada artículo en C-03 antes de modificar sus atribuciones editoriales.

## Risks / Trade-offs

- **Datos de la marca anterior en assets o páginas secundarias.** Auditar el HTML y los recursos públicos. Revisar por separado los datos identificativos de Aviso legal y Privacidad, con revisión editorial si una afirmación sustantiva requiere cambios.
- **Enlaces existentes a Nosotros.** Probar el código de redirección y el destino en un entorno local antes de publicar.
- **Confusión entre credenciales reales y la ficha del sistema visual.** Los mockups de C-01 muestran el estado vacío. El índice con fichas reales se presenta en C-02.
- **Dependencia de scripts para el primer contenido.** Verificar un estado visible de portada, menú y contacto con JavaScript deshabilitado y movimiento reducido.

## Migration Plan

Aplicar en conjunto la navegación, la ruta de Certificados, el sitemap y la redirección. Verificar coexistencia con las demás rutas de producción. La reversión de este conjunto debe restaurar la navegación y la ruta histórica de forma coordinada.

## UI Mockups

- Design system revision: 3
- Decision: yes (2026-12-12)
- Mockups: [ruta y pantallas](mockups/README.md)
- Approval: approved (2026-12-12, by user), mockups revision 1
- Preview: rendered (2026-12-12, [capturas e índice](mockups/README.md))
- Visual verify: differences (2026-12-12, [comparación y evidencia](mockups/verify/README.md))

El público principal llega desde móvil o escritorio para identificar a Natalia, consultar sus áreas, entrar a Certificados o escribirle directamente. La revisión cubre Inicio, Áreas expandida y colapsada, Certificados vacío, Contacto y el menú móvil abierto. El footer y los controles de navegación se muestran en las cuatro páginas. Usar el logo vigente, tokens y fuentes de la revisión 3. El contenido editorial y los avisos legales mantienen la estructura actual bajo el mismo contenedor global.
