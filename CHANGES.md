# CHANGES — Secuencia de Implementación

> Índice del rediseño de Natalia Lucero Salafia. El seguimiento se lleva en este repositorio.

## Cómo usar este documento

1. Elegir la ficha y comprobar sus dependencias.
2. Leer las referencias indicadas en «Leer antes».
3. Acordar el alcance, los criterios de aceptación y la forma de verificarlos.
4. Implementar la ficha y registrar la evidencia de verificación.
5. Marcar `[x]` cuando se complete la verificación técnica de la ficha.

Conservá los IDs cuando cambie el orden de trabajo.

La rama de integración del rediseño es `new-design`. Las entregas entran por PR con fusión automática cuando están listas, sin revisión obligatoria en esa rama. La rama principal conserva el sitio publicado durante esta ronda.

## Revisión de PR en equipo

Si el proyecto activa modo equipo, el responsable confirmado de la siguiente ficha elegible revisa el PR. Si esa persona coincide con el autor o está indisponible, el equipo confirma un revisor independiente. El revisor comprueba el SHA actual y los checks requeridos, y solicita cambios si corresponde.

## Árbol de dependencias

```text
C-01 identidad-sitio-natalia
  ├── C-02 certificados-con-pdf (en pausa)
  └── C-03 catalogo-blog
        └── C-04 comprobacion-integral
```

```mermaid
flowchart LR
    C01["C-01 · Identidad y páginas públicas"]
    C02["C-02 · Certificados y PDF en pausa"]
    C03["C-03 · Catálogo del blog"]
    C04["C-04 · Comprobación integral"]
    C01 -.-> C02
    C01 --> C03
    C03 --> C04
```

### Paralelismo por fase

- **GATE 0**. C-01 puede empezar con el sistema visual de [revisión 3](design-system/README.md) aprobado.
- **GATE 1**. C-01 habilita C-03. La firma y la incorporación de artículos históricos dependen de confirmación editorial.
- **GATE 2**. C-03 habilita la verificación integral de esta ronda. Al reanudar C-02 se verificarán las fichas y los enlaces a los PDF.

### Camino crítico

`C-01 → C-03 → C-04`. Certificados conserva su estado sin documentos durante esta ronda.

### Plan óptimo con 3 agentes

| Paso | Área de trabajo | Ficha |
|---|---|---|
| 1 | Diseño y frontend | C-01 |
| 2 | Blog y SEO público | C-03 |
| 3 | Verificación integral | C-04 |
| En pausa | Contenido y frontend | C-02 |

## FASE 1 — Identidad pública

### [C-01] `identidad-sitio-natalia`

- **Estado**: `[x]` completada localmente · [verificación de C-01](openspec/changes/identidad-sitio-natalia/mockups/verify/README.md)
- **Scope**:
  - Preparar mockups de Inicio, Áreas, Certificados sin documentos y Contacto, junto con navegación móvil y footer. Usar el sistema visual aprobado y el logo original de cabecera.
  - Tras la aprobación de los mockups, aplicar la identidad exclusiva de Natalia en páginas, navegación, footer, título, fichas de compartir, manifiesto, datos estructurados y demás superficies públicas de marca.
  - Sustituir Nosotros por Certificados. Comprobar el destino de la URL anterior y mantener visible un estado de Certificados sin datos ficticios.
  - Verificar correo `natal00203@gmail.com`, teléfono `+54 261 207 1333`, uso móvil, teclado y movimiento reducido.
- **Dependencias**: ninguna
- **Governance**: MEDIO
- **Leer antes**:
  - [Objetivos y alcance](knowledge-base/01_vision_y_objetivos.md)
  - [Reglas de identidad y contacto](knowledge-base/05_reglas_de_negocio.md)
  - [Funcionalidades y criterios](knowledge-base/06_funcionalidades.md)

## FASE 2 — Contenido y publicación

### [C-02] `certificados-con-pdf`

- **Estado**: `[ ]` en pausa por decisión del usuario
- **Scope**:
  - Revisar los PDF aportados, confirmar título, institución, fecha y datos aptos para publicación, y redactar textos profesionales basados en los documentos.
  - Presentar el mockup con fichas reales y su acción «Ver PDF». Incorporar los archivos aprobados y verificar que cada ficha abra su documento.
- **Dependencias**: C-01
- **Governance**: MEDIO
- **Leer antes**:
  - [Modelo de una credencial](knowledge-base/04_modelo_de_datos.md)
  - [Reglas de Certificados](knowledge-base/05_reglas_de_negocio.md)
  - [Materiales pendientes](knowledge-base/10_preguntas_abiertas.md)

### [C-03] `catalogo-blog`

- **Estado**: `[x]` completada · [verificación de C-03](openspec/changes/catalogo-blog/mockups/verify/README.md)
- **Scope**:
  - Registrar la confirmación editorial pendiente y mantener accesible la publicación histórica por su URL directa.
  - Preparar los mockups de listado, detalle y estados de vacío o falla. Aplicar una lectura editorial y una firma por artículo basada en autoría confirmada.
  - Mantener enlaces de publicaciones vigentes y alinear listado, detalle y sitemap. Verificar la diferencia entre un artículo inexistente y una falla de la API.
- **Dependencias**: C-01
- **Governance**: MEDIO
- **Leer antes**:
  - [Arquitectura del blog](knowledge-base/02_descripcion_general.md)
  - [Reglas editoriales](knowledge-base/05_reglas_de_negocio.md)
  - [Flujos y errores](knowledge-base/07_flujos_principales.md)

## FASE 3 — Verificación

### [C-04] `comprobacion-integral`

- **Estado**: `[x]` verificación completada con hallazgos · [informe de C-04](knowledge-base/entrega/C-04.md)
- **Scope**:
  - Comprobar los recorridos públicos, rutas históricas, enlaces de contacto, el estado sin documentos de Certificados y el catálogo del blog contra los mockups aprobados.
  - Inspeccionar móvil y escritorio, estados interactivos, errores de consola y de red. Revisar que los metadatos y las vistas previas correspondan a la identidad de Natalia.
- **Dependencias**: C-03. La verificación de los PDF corresponde a C-02 cuando se reanude.
- **Governance**: BAJO
- **Leer antes**:
  - [Resultados verificables](knowledge-base/01_vision_y_objetivos.md)
  - [Criterios de aceptación](knowledge-base/06_funcionalidades.md)
  - [Pendientes de publicación](knowledge-base/10_preguntas_abiertas.md)

## Checklist de validación al cerrar

- [x] Las pantallas se cotejaron con los mockups aprobados en móvil y escritorio. El informe detalla las diferencias menores.
- [x] Se verificaron Contacto, Certificados sin documentos y los enlaces del blog con el catálogo disponible. El informe documenta el enlace fijo de Inicio cuando se retira el artículo.
- [x] La navegación pública y los metadatos identifican a Natalia.
- [x] Se comprobaron las rutas, el foco, la navegación por teclado y los estados de error.
