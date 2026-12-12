# Certificados profesionales

## Purpose

Dar un destino público a las credenciales de Natalia y explicar el estado de la sección mientras se preparan los documentos.

## ADDED Requirements

### Requirement: Acceso público a Certificados

La navegación pública MUST ofrecer «Certificados» en `/certificados` en el lugar de «Nosotros».

#### Scenario: Visitante abre la sección desde el menú

- **WHEN** se elige Certificados en el menú móvil o de escritorio
- **THEN** se abre la página de Certificados en `/certificados`
- **AND** la pestaña «Nosotros» está ausente del menú

#### Scenario: Visitante llega por un enlace antiguo

- **WHEN** se solicita `/nosotros`
- **THEN** se redirige al destino `/certificados`
- **AND** el sitemap público anuncia `/certificados` como destino canónico

### Requirement: Estado inicial sin documentos

La sección MUST comunicar con claridad que aún no hay certificados disponibles cuando el catálogo está vacío.

#### Scenario: Todavía no hay PDF aprobados

- **WHEN** una persona visita Certificados antes de que se publique el primer PDF
- **THEN** se indica que los certificados todavía no están disponibles
- **AND** la página carece de fichas inventadas y acciones de descarga sin documento
