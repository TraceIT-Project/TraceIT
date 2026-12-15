---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Portal de operaciones para una red de cuatro almacenes
sector: Logística y distribución
summary: Una intranet conectada al ERP que muestra cada pedido, las incidencias y las rutas en tiempo real, con una app para los operarios de almacén.
categories: [intranet, dashboard, movil, integracion]
tags: [Intranet, Dashboard, App móvil]
cover: ../../assets/photos/proyecto-logistica.jpg
coverAlt: Pasillo de un almacén logístico con estanterías altas
metrics:
  - { value: "−60 %", label: "llamadas entre almacenes" }
  - { value: "Tiempo real", label: "estado de cada pedido" }
challenge: La empresa coordinaba cuatro almacenes con hojas de cálculo compartidas, llamadas y correos. Nadie tenía una visión fiable del estado de los pedidos y las incidencias se detectaban tarde.
solution: Diseñamos una intranet de operaciones conectada al ERP, que muestra cada pedido en tiempo real y reúne las incidencias y las rutas. También hicimos una app para que los operarios registren la preparación desde el propio almacén.
results:
  - { value: "−60 %", label: "llamadas internas entre almacenes" }
  - { value: "Tiempo real", label: "visibilidad del estado de cada pedido" }
  - { value: "1", label: "única fuente de datos para dirección y almacenes" }
stack: [React, .NET, SQL Server, Azure]
duration: 5 meses
order: 11
---

## Qué construimos

- Panel de operaciones con el estado de cada pedido y alertas de retraso.
- Registro y seguimiento de incidencias, con fotos desde el móvil.
- App para operarios: preparación de pedidos con lector de códigos de barras.
- Integración en ambos sentidos con el ERP e informes automáticos para dirección.

## Cómo lo hicimos

- **Mes 1 · Análisis.** Visitas a los cuatro almacenes, recorrido completo de un pedido y prototipo de las pantallas principales validado con los jefes de almacén.
- **Meses 2-3 · Panel e integración.** Conexión con el ERP y panel de operaciones, probado primero en un solo almacén.
- **Mes 4 · App de operarios.** Preparación de pedidos con lector de códigos de barras e incidencias con fotos.
- **Mes 5 · Despliegue.** Puesta en marcha almacén a almacén y formación por turnos.

## Tecnologías que usamos

- **React:** intranet y panel de operaciones, con el estado de los pedidos actualizado al momento.
- **.NET:** backend e integración en ambos sentidos con el ERP.
- **SQL Server:** base de datos de operaciones, incidencias y rutas.
- **Azure:** alojamiento, inicio de sesión con las cuentas corporativas y copias de seguridad.
