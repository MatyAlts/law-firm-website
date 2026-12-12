# Flujos principales

## Consultar y contactar

Una persona llega a Inicio o Áreas, identifica a Natalia y abre Contacto. Los enlaces de correo y teléfono delegan la acción al dispositivo.

## Consultar un certificado

La persona abre Certificados, lee el título y la descripción de una credencial y selecciona «Ver PDF». Cada enlace se verifica con el archivo final antes de publicar.

## Leer un artículo

El lector entra desde el listado o desde un enlace directo. Next.js consulta el catálogo para mostrar el detalle; el usuario puede volver al blog y contactar a Natalia.

## Estados de error

- Listado vacío. Mostrar un estado editorial comprensible.
- Artículo inexistente. Mostrar 404 con acceso al blog.
- API temporalmente indisponible. Mostrar información comprensible y acceso para volver a intentar o navegar.
