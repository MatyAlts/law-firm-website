# Modelo de datos

## Dominios y relaciones

El blog almacena publicaciones y el panel almacena cuentas. En el modelo Spring, el nombre de autor es un campo de la publicación. Las credenciales se plantean como contenido editorial acompañado de PDF.

## Entidades

### Publicación

`BlogPost` usa una clave UUID, título, `slug` único, resumen, cuerpo, `authorName` y fechas de creación y última edición. El detalle interpreta encabezados `##` en el contenido. [Entidad Spring](../backend/src/main/java/com/example/lawfirm/blog/BlogPost.java)

### Cuenta de administración

El modelo incluye una identidad de cuenta, su correo y su rol. Los datos internos de la cuenta pertenecen al panel. [Entidad Spring](../backend/src/main/java/com/example/lawfirm/admin/AdminUser.java)

### Credencial propuesta

Título validado, entidad emisora, fecha cuando esté acreditada, descripción editorial breve y un enlace al archivo. La estructura final se decide al revisar los PDF.

## Datos iniciales

El backend tiene un inicializador de cuentas. El contenido de certificados se incorporará desde documentos aprobados y no requiere datos ficticios.
