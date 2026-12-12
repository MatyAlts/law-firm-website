# Identidad del sitio público

## Purpose

Presentar a Natalia Lucero Salafia de forma coherente en los recorridos públicos y facilitar una consulta por correo o teléfono.

## ADDED Requirements

### Requirement: Identidad de Natalia en páginas y metadatos

La web pública MUST identificar a Natalia Lucero Salafia como profesional y usar el logo original de cabecera, la paleta existente y el sistema visual aprobado.

#### Scenario: Visitante navega por el sitio público

- **WHEN** una persona abre Inicio, Áreas, Certificados o Contacto en móvil o escritorio
- **THEN** la cabecera muestra el logo original junto al nombre de Natalia y el footer identifica a Natalia
- **AND** la ruta actual se identifica en la navegación

#### Scenario: Una página se comparte o se instala

- **WHEN** se consulta el nombre público del sitio en metadatos, datos estructurados, imagen de compartir o manifiesto
- **THEN** la marca del sitio identifica a Natalia
- **AND** la identidad del sitio se mantiene separada de la autoría registrada para artículos existentes

### Requirement: Recorrido por áreas

Áreas MUST conservar las áreas de práctica existentes y ofrecer un modo de consultar sus descripciones y llegar a Contacto.

#### Scenario: Visitante consulta un área

- **WHEN** una persona abre o cierra una descripción desde su control
- **THEN** el contenido y el estado del control reflejan la acción
- **AND** la acción funciona con teclado

### Requirement: Canales directos de consulta

Contacto MUST presentar únicamente el correo `natal00203@gmail.com` y el teléfono `+54 261 207 1333` como datos de contacto y ofrecer acciones directas.

#### Scenario: Visitante pulsa correo o teléfono

- **WHEN** una persona activa un enlace de consulta de Natalia
- **THEN** el correo usa `mailto:natal00203@gmail.com` y la llamada usa `tel:+542612071333` según la acción elegida

### Requirement: Navegación accesible y movimiento reducido

Las nuevas páginas MUST permitir navegación con teclado y mantener comprensibles los estados cuando se activa la preferencia de movimiento reducido.

#### Scenario: Visitante usa el menú móvil con teclado

- **WHEN** se abre el menú con teclado y se elige una página
- **THEN** el foco del control es visible y el enlace abre la página seleccionada

#### Scenario: Visitante prefiere movimiento reducido

- **WHEN** la preferencia de movimiento reducido está activa
- **THEN** se muestran la portada y el contenido de los paneles sin el movimiento de entrada o de expansión
