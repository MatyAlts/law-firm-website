# Arquitectura propuesta

## Patrones y puntos de integración

| Patrón | Aplicación |
|---|---|
| Navegación compartida | Actualizar `components/navigation.tsx` y `components/footer.tsx` |
| Identidad pública común | Aplicar la marca y los contactos a páginas, metadatos, manifiesto e imágenes de compartir |
| Publicación coherente | Usar el catálogo editorial como fuente verificable del listado, detalle y sitemap |
| PDF como recurso público | Vincular solo los documentos aprobados desde Certificados |

## Directorios

Las rutas públicas viven en `app/`, los componentes compartidos en `components/`, la integración con la API en `lib/api/`, las imágenes en `public/` y el backend en `backend/`.

## Acceso y publicación

El rediseño conserva el alcance del panel actual. Antes de publicar los PDF se verifican sus datos y los destinos públicos. Las configuraciones sensibles se manejan mediante variables de entorno.

## Variables de entorno observadas

| Variable | Uso | Sensible |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Base de la API leída por la web | No |
| `DB_USER`, `DB_PASSWORD` | Conexión PostgreSQL en Docker | Sí |
| `JWT_SECRET` | Configuración de sesiones del backend Docker | Sí |

Ver [configuración de API](../lib/api/config.ts) y [composición Docker](../docker-compose.yml).
