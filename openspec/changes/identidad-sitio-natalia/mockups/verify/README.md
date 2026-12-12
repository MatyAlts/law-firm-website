# Verificación visual de C-01

12 de diciembre de 2026. Mockups revisión 1 y sistema visual revisión 3. Pruebas en Chromium con el servidor de desarrollo local.

| Pantalla | 390 × 844 | 1440 × 900 |
|---|---|---|
| Inicio | [Referencia](../previews/inicio-mobile.png) · [Implementado](inicio-mobile.png) | [Referencia](../previews/inicio-desktop.png) · [Implementado](inicio-desktop.png) |
| Áreas | [Referencia](../previews/areas-mobile.png) · [Implementado](areas-mobile.png) | [Referencia](../previews/areas-desktop.png) · [Implementado](areas-desktop.png) |
| Certificados | [Referencia](../previews/certificados-mobile.png) · [Implementado](certificados-mobile.png) | [Referencia](../previews/certificados-desktop.png) · [Implementado](certificados-desktop.png) |
| Contacto | [Referencia](../previews/contacto-mobile.png) · [Implementado](contacto-mobile.png) | [Referencia](../previews/contacto-desktop.png) · [Implementado](contacto-desktop.png) |

Estados comprobados. [Menú móvil](menu-mobile.png), [área abierta en móvil](areas-abierta-mobile.png) y [área abierta en escritorio](areas-abierta-desktop.png). Se probó el foco, la navegación por teclado, el toque y el funcionamiento sin JavaScript con movimiento reducido. Las cuatro páginas se revisaron sin errores de consola ni peticiones fallidas. La verificación visual de C-01 cubre estas cuatro pantallas y sus estados. Las páginas de Blog, Aviso legal y Privacidad se comprobaron por HTTP dentro del alcance de identidad.

## Diferencias observadas

| Prioridad | Pantalla y viewport | Referencia y resultado | Reproducción |
|---|---|---|---|
| Menor | Inicio, ambos | La foto del mockup usa el archivo JPEG. La aplicación muestra el mismo encuadre en una versión optimizada por Next.js, con diferencias de compresión | Comparar la foto de la portada en los dos enlaces de Inicio |
| Menor | Certificados y enlaces con ícono, ambos | El mockup usa trazos SVG propios. La aplicación usa iconos Lucide del mismo tamaño; el documento de Certificados tiene bordes más redondeados | Comparar el icono del panel vacío y las flechas de acción |
| Menor | Todas, ambos | Las capturas tienen las mismas dimensiones y distribución. El rasterizado de algunos caracteres cambia levemente | Comparar la cabecera y el cuerpo en las capturas a escala 1:1 |

No se observaron diferencias mayores ni bloqueantes.

## Comprobaciones técnicas

- Build optimizado de Next.js y validación estricta de OpenSpec completados.
- En desarrollo se comprobaron 12 respuestas públicas, la redirección 308, el sitemap, los metadatos de compartir, el manifiesto y los datos estructurados. Las rutas dinámicas de Blog se comprobaron con una respuesta de prueba local. La autoría histórica se conservó.
- El chequeo global de TypeScript informa tres errores previos por parámetros de rutas dinámicas en `app/admin/blogs/[id]/delete/route.ts`, `app/api/blogs/[id]/route.ts` y `app/api/blogs/slug/[slug]/route.ts`.

| Captura del arnés Active Stack | Corrida | Salida |
|---|---|---|
| Rutas y metadatos | `e9e465756883f573456e7e1bfa1bc131` | 0 |
| Build de producción | `705eed45eba6693b567fc595321e3908` | 0 |
| TypeScript global | `d112fcb2eb9c214c928665aa38c6db3c` | 2 |
