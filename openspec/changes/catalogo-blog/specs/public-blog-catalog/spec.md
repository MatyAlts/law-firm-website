# Catálogo público del blog

## Purpose

Permitir que los lectores encuentren y consulten las publicaciones del sitio con enlaces estables, información editorial fiable y estados de lectura claros.

## ADDED Requirements

### Requirement: Acceso a publicaciones del catálogo

El blog MUST listar las publicaciones incluidas en el catálogo público y dirigir cada entrada a su URL de lectura.

#### Scenario: Una publicación está incluida en el catálogo

- **WHEN** una persona abre el blog y el catálogo devuelve publicaciones disponibles
- **THEN** cada publicación incluida aparece una vez con título, fecha y enlace a su detalle
- **AND** el detalle se abre directamente por su URL vigente

#### Scenario: Un enlace histórico está fuera del catálogo

- **WHEN** se abre la URL directa del artículo «Nuevas reformas en el Código Civil» mientras su incorporación está pendiente
- **THEN** el artículo sigue accesible por su URL vigente

### Requirement: Sitemap coherente con el listado

El sitemap MUST incluir las URLs canónicas de los artículos que el catálogo público muestra cuando la fuente está disponible.

#### Scenario: El catálogo está disponible en ejecución

- **WHEN** se solicita el sitemap y el catálogo devuelve publicaciones
- **THEN** sus artículos aparecen con URLs únicas y canónicas

#### Scenario: El catálogo no está disponible en ejecución

- **WHEN** el servicio del catálogo no puede responder
- **THEN** el sitemap sigue sirviendo las rutas públicas estáticas y se abstiene de publicar URLs de artículos inventadas

### Requirement: Firma editorial verificable

El detalle y sus metadatos MUST publicar una firma únicamente cuando exista una atribución editorial pública confirmada para ese artículo.

#### Scenario: Existe firma confirmada

- **WHEN** se abre un artículo cuya firma pública está confirmada
- **THEN** esa firma se muestra consistentemente en el detalle y en sus metadatos

#### Scenario: La autoría está pendiente

- **WHEN** el único dato disponible es un correo operativo, un dato interno o una firma histórica sin confirmar
- **THEN** la lectura está disponible y carece de una atribución personal nueva

### Requirement: Estados públicos de lectura

El blog MUST distinguir un catálogo vacío, una publicación inexistente y una indisponibilidad temporal con mensajes y acciones adecuados.

#### Scenario: Catálogo sin publicaciones

- **WHEN** el servicio devuelve correctamente un catálogo vacío
- **THEN** el listado informa que todavía no hay artículos publicados

#### Scenario: Ausencia confirmada

- **WHEN** la fuente confirma que el slug no existe
- **THEN** el detalle muestra el estado de artículo no encontrado y ofrece volver al blog
- **AND** la consulta pública por slug devuelve 404

#### Scenario: Falla temporal

- **WHEN** la fuente del listado o detalle falla o excede el tiempo de espera
- **THEN** la interfaz informa que el contenido está temporalmente indisponible y permite volver a intentar
- **AND** el detalle carece de una indicación de ausencia confirmada

### Requirement: Lectura accesible

Las pantallas del blog MUST conservar el orden semántico de encabezados y permitir el acceso a sus acciones con teclado, foco visible y movimiento reducido.

#### Scenario: Lectura en móvil o escritorio

- **WHEN** una persona navega el listado y abre un artículo o un estado de falla
- **THEN** el contenido y sus acciones se mantienen legibles y accesibles en ambos tamaños
