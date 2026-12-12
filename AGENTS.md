# Natalia Lucero Salafia — Instrucciones para agentes

<!-- active-stack:agent-instruction -->
## Stack tecnológico

| Capa | Implementación comprobada |
|---|---|
| Web | Next.js 16.0.8 con App Router, React 19 y TypeScript |
| Estilos y movimiento | Tailwind CSS 4, tokens en `app/globals.css` y Framer Motion disponible |
| Backend del build Docker | Java 17, Maven y Spring Boot 3.2.5 |
| Persistencia | PostgreSQL 16 en la composición Docker |

Los puntos de entrada del backend y las integraciones están documentados en la [descripción general](knowledge-base/02_descripcion_general.md). Para reproducir el entorno de Docker, tomar como referencia la configuración ejecutable y el Dockerfile.

## Base de conocimiento

| Tema | Referencia |
|---|---|
| Alcance y resultados | [Visión y objetivos](knowledge-base/01_vision_y_objetivos.md) |
| Visitantes y panel | [Actores y roles](knowledge-base/03_actores_y_roles.md) |
| Artículos y credenciales | [Modelo de datos](knowledge-base/04_modelo_de_datos.md) |
| Marca, contacto y publicación | [Reglas de negocio](knowledge-base/05_reglas_de_negocio.md) |
| Comportamiento esperado | [Funcionalidades](knowledge-base/06_funcionalidades.md), [flujos](knowledge-base/07_flujos_principales.md) |
| Integración y rutas | [Arquitectura propuesta](knowledge-base/08_arquitectura_propuesta.md) |
| Decisiones y datos editoriales pendientes | [Decisiones](knowledge-base/09_decisiones_y_supuestos.md), [preguntas abiertas](knowledge-base/10_preguntas_abiertas.md) |

## Skills disponibles

| Uso | Skill |
|---|---|
| Composición, tipografía y movimiento | [Impeccable](.agents/skills/impeccable/SKILL.md) |
| Identidad visual compartida | `design-system` y [sistema visual aprobado](design-system/README.md) |
| Reanudar la fundación y consultar sus artefactos | `active-orchestrator`, `kb-creator`, `roadmap-generator` |
| Acordar y verificar una unidad de entrega | `active-delivery` |

## Roadmap de Changes

El [roadmap local](CHANGES.md) organiza cuatro fichas. C-01 aborda la identidad y las páginas públicas. C-02 incorpora los PDF y C-03 revisa el catálogo del blog. C-04 verifica las rutas y contenidos en conjunto.

## Reglas duras específicas del proyecto

El proyecto hereda las reglas globales del cliente sobre fundación, gobernanza, verificación visual y memoria.

## Flujo de trabajo

1. Identificar la ficha y consultar sus dependencias y referencias.
2. Acordar alcance y verificación de la entrega.
3. Para cambios visuales, usar el [sistema visual aprobado](design-system/README.md) y seguir la política de revisión de mockups.
4. Registrar la verificación en el lugar acordado para la ficha y actualizar su estado en el [roadmap local](CHANGES.md).
<!-- /active-stack:agent-instruction -->
