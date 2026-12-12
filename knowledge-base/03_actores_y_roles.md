# Actores y roles

## Actores del sistema

| Actor | Uso |
|---|---|
| Visitante | Consulta páginas, artículos, certificados y canales de contacto |
| Operador autorizado | Usa el panel para gestionar publicaciones según sus permisos existentes |
| Natalia | Confirma marca, datos, credenciales y decisiones editoriales |

## Matriz de acceso

| Recurso | Público | Operador con autorización vigente |
|---|---|---|
| Páginas y PDF publicados | Lectura | Lectura |
| Artículos publicados | Lectura | Lectura y gestión desde el panel |
| Administración de cuentas | Acceso restringido | Según la autorización del sistema actual |

## Rutas públicas

`/`, `/areas`, `/blog`, `/blog/[slug]`, `/contacto`, `/aviso-legal` y `/politica-privacidad`. El rediseño propone `/certificados` y resolver el destino de la antigua URL `/nosotros`.
