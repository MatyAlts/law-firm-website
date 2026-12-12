# C-03 · Catálogo del blog

## Why

El blog muestra «Fallo consumo», mientras que un artículo anterior solo se alcanza por su enlace directo. El sitemap omite ambos, y el sitio presenta los problemas de carga y los artículos inexistentes de forma poco clara.

## What Changes

- Rediseñar el listado y la lectura del blog según la revisión visual 3, con estados de catálogo vacío, indisponibilidad temporal y artículo no encontrado.
- Compartir un catálogo entre el listado y las entradas del blog en el sitemap. Generar las entradas en ejecución con la API configurada, sin depender del dominio público durante el build.
- Mantener los enlaces existentes a «Fallo consumo» y «Nuevas reformas en el Código Civil». El segundo queda accesible por URL directa hasta que se confirme su incorporación al catálogo.
- Mostrar la firma de un artículo cuando haya una atribución pública confirmada. Un correo operativo o la identidad del sitio por sí solos no acreditan autoría.
- Corregir el contrato de lectura por slug para distinguir una publicación inexistente de una falla del servicio.

## Capabilities

### New Capabilities

- `public-blog-catalog`: catálogo, detalle, firma editorial, descubrimiento y estados públicos de lectura del blog.

### Modified Capabilities

El inventario de especificaciones archivadas parte vacío.

## Impact

Afecta el blog público, su integración de lectura con la API y el sitemap. Conserva las rutas vigentes y la funcionalidad de administración. C-03 se prepara para un PR a `new-design`. [Ficha del roadmap](../../../CHANGES.md#c-03-catalogo-blog)
