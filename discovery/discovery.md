# Discovery del rediseño de Natalia Lucero Salafia

**Fecha de revisión** 12 de diciembre de 2026. Alcance de producto y auditoría de lectura del blog en producción y en el repositorio.

## 1. Problema

El sitio todavía presenta a dos profesionales bajo la marca BLS. La nueva web debe representar exclusivamente a Natalia Lucero Salafia, facilitar la consulta de sus credenciales y dar acceso directo a sus canales de contacto.

## 2. Usuarios y roles

- Personas que buscan asesoramiento jurídico en Mendoza.
- Visitantes que llegan a un artículo o quieren consultar la formación de Natalia.
- Natalia, responsable de confirmar los datos profesionales, los certificados y el contenido editorial que quedará publicado.
- Operadores del panel actual, con permisos definidos por las cuentas existentes.

## 3. Casos de uso

1. Identificar a Natalia, conocer sus áreas de práctica y llamarla o escribirle.
2. Leer una descripción breve de una credencial y abrir su PDF.
3. Encontrar un artículo desde el blog o un enlace directo y saber quién lo firma.
4. Gestionar publicaciones desde el panel existente.

## 4. Solución actual y hallazgos del blog

| Evidencia | Hallazgo | Acción propuesta |
|---|---|---|
| [Listado público](https://www.belmontesalafia.com/blog) y [detalle dinámico](https://www.belmontesalafia.com/blog/fallo-consumo) respondieron 200 | El listado muestra «Fallo consumo» desde la API y el enlace abre su detalle | Conservar este recorrido y verificarlo al relanzar |
| [Artículo estático](https://www.belmontesalafia.com/blog/reformas-codigo-civil-2024) respondió 200 | Se puede abrir por enlace directo y queda fuera del listado de la API | Confirmar vigencia y autoría con Natalia, e incorporar al catálogo si se aprueba |
| [Sitemap público](https://www.belmontesalafia.com/sitemap.xml) y [código del sitemap](../app/sitemap.ts) | El sitemap observado omite ambos artículos. El código consulta una URL pública fija y salta la carga dinámica durante el build Docker | Alimentar el sitemap con el catálogo canónico y comprobar las URLs publicadas |
| [Detalle dinámico](../app/blog/%5Bslug%5D/page.tsx) y [modelo de datos](../lib/api/types.ts) | El modelo guarda autoría. El detalle no firma el cuerpo y usa la marca compartida en Open Graph | Mostrar autoría editorial confirmada y actualizar los metadatos |
| [Listado](../app/blog/page.tsx) y [detalle dinámico](../app/blog/%5Bslug%5D/page.tsx) | El listado muestra el mensaje técnico de la API. El detalle devuelve 404 ante cualquier falla de la consulta | Distinguir artículo inexistente, listado vacío y servicio temporalmente no disponible |

La auditoría se concentró en el sitio actual. Se observaron dos artículos accesibles, uno procedente de la API y uno estático.

## 5. Funcionalidades necesarias

- Identidad NLS, navegación actualizada y una presentación individual coherente en páginas, footer y metadatos.
- Pestaña Certificados con texto profesional y acceso a los PDF que aporte el usuario.
- Contacto con `natal00203@gmail.com`, correo público existente de Natalia, y `+54 261 207 1333`.
- Blog legible en móvil con catálogo coherente, autoría confirmada y errores comprensibles.

## 6. Funcionalidades opcionales

Una foto profesional de Natalia puede incorporarse si entrega o confirma una imagen. Búsqueda, filtros y categorías quedan como opciones si el volumen editorial crece y lo justifica.

## 7. Reglas de negocio

- La identidad pública del sitio corresponde exclusivamente a Natalia.
- Los datos de cada credencial deben estar respaldados por su PDF o una confirmación editorial.
- La autoría histórica se confirma por artículo antes de atribuirlo a Natalia.
- Los enlaces a publicaciones vigentes deben conservar su destino o contar con una redirección pertinente.

## 8. Integraciones

Next.js consulta la API de blog, con persistencia en PostgreSQL según la configuración del repositorio. El rediseño usará enlaces de correo, teléfono y PDF.

## 9. Restricciones

Se conservan los colores de [la paleta pública](../app/globals.css). La interfaz debe funcionar en móvil, con teclado y con movimiento reducido. El seguimiento es local y el modo visual aprobado requiere revisión del sistema y de los mockups.

## 10. Riesgos

- Referencias a BLS pueden permanecer en imágenes compartidas, manifiesto, datos estructurados, páginas antiguas o metadatos de artículos.
- Las rutas duplicadas o ausentes del catálogo afectan la visibilidad y el mantenimiento editorial.
- Los documentos originales pueden requerir revisión de sus datos antes de publicarse.
- El repositorio incluye un backend Spring y una implementación Java independiente. Conviene verificar qué runtime se usa en cada entorno antes de modificar la publicación.

## 11. Preguntas abiertas

- ¿Qué PDF se publicarán y en qué orden?
- ¿Qué artículos existentes confirma Natalia como vigentes y con qué autoría?
- ¿Hay un retrato autorizado de Natalia para el nuevo sitio?
