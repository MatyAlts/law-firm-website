# Descripción general

## Stack tecnológico

| Capa | Implementación comprobada |
|---|---|
| Web | Next.js 16.0.8 con App Router, React 19 y TypeScript |
| Estilos y movimiento | Tailwind CSS 4, tokens en `app/globals.css` y Framer Motion disponible |
| Backend del build Docker | Java 17, Maven y Spring Boot 3.2.5 |
| Persistencia | PostgreSQL 16 en la composición Docker |

## Arquitectura general

Las páginas públicas y el panel viven en Next.js. El blog obtiene los datos de la API Java. La variante Spring usa un repositorio JPA para persistir publicaciones. El repositorio conserva un ejecutable Java independiente en `backend/run.sh`; el Dockerfile y el script `backend` de `package.json` seleccionan Spring.

## Integraciones externas

| Integración | Uso |
|---|---|
| API Java | Lectura pública y edición administrativa de publicaciones |
| PostgreSQL | Persistencia en el entorno Docker |
| Correo, teléfono y PDF | Enlaces directos desde la interfaz pública |

## API REST del blog

`GET /api/blogs` lista entradas y `GET /api/blogs/slug/{slug}` devuelve un artículo. El controlador Spring también define lectura por ID y operaciones de creación, edición y borrado. Se documenta la interfaz existente. [Controlador](../backend/src/main/java/com/example/lawfirm/blog/BlogController.java)
