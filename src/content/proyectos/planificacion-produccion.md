---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Planificación de producción y MRP conectados al ERP
sector: Fabricación metálica
summary: Un planificador que calcula los materiales necesarios, ordena el trabajo de cada máquina y sigue la planta en tiempo real, conectado con Sage 200.
categories: [web, integracion, dashboard]
tags: [MRP, Planificación, Control de planta]
cover: ../../assets/photos/proyecto-planificacion.jpg
coverAlt: Nave industrial de fabricación metálica con maquinaria y estanterías
metrics:
  - { value: "1 día → 1 h", label: "para preparar el plan semanal" }
  - { value: "78 → 92 %", label: "pedidos entregados en plazo" }
challenge: Un fabricante de estructuras y componentes metálicos, con líneas de corte, plegado, soldadura y pintura, planificaba la producción en una pizarra y varias hojas de cálculo. Las necesidades de material se calculaban a mano, las urgencias obligaban a reorganizar la planta varias veces al día y no se podía prever con certeza qué pedidos se entregarían a tiempo.
solution: Desarrollamos un planificador que calcula las necesidades de material a partir de pedidos y previsiones, propone la mejor secuencia en cada máquina según capacidades, cambios de utillaje y fechas de entrega, y recibe desde la planta el avance real de cada orden. Todo está conectado con Sage 200, que sigue siendo el sistema de gestión de la empresa.
results:
  - { value: "1 día → 1 h", label: "para preparar el plan semanal" }
  - { value: "−40 %", label: "paradas por falta de material" }
  - { value: "78 → 92 %", label: "pedidos entregados en plazo" }
stack: [.NET, Angular, SQL Server, Google OR-Tools, SignalR, Sage 200, Power BI]
duration: 12 meses
order: 8
---

## Qué construimos

- Cálculo de necesidades de material (MRP) a partir de pedidos, previsiones, listas de materiales y stock, con propuestas de compra.
- Un planificador visual por máquina, tipo diagrama de Gantt, que permite arrastrar y soltar y avisa de los conflictos de capacidad.
- Un motor de secuenciación que reduce los cambios de utillaje y los retrasos.
- Terminales en planta para iniciar, parar y cerrar órdenes, y registrar incidencias y consumos.
- Simulación de escenarios ante un pedido urgente o una avería.
- Indicadores de eficiencia (OEE), cumplimiento de plazos y carga por sección.

## Cómo lo hicimos

- **Meses 1-2 · Análisis en planta.** Varias semanas en la nave con los jefes de sección y el equipo de planificación, y revisión de las listas de materiales y rutas del ERP.
- **Meses 3-5 · MRP.** Cálculo de necesidades validado durante varias semanas frente al método manual.
- **Meses 6-9 · Planificador y planta.** Secuenciación, Gantt y terminales de planta, implantados sección a sección.
- **Meses 10-12 · Indicadores y ajuste.** Cuadro de mando, ajuste del motor con datos reales y formación por turnos.

## Tecnologías que usamos

- **.NET y SQL Server:** núcleo del planificador y del MRP, instalado en los servidores del cliente.
- **Angular:** planificador visual y terminales táctiles de planta.
- **Google OR-Tools:** optimización de la secuencia de órdenes en cada máquina.
- **SignalR:** el plan y el avance de la planta se actualizan en tiempo real en todas las pantallas.
- **Sage 200:** pedidos, artículos, listas de materiales y stock; las órdenes y los consumos vuelven al ERP.
- **Power BI:** OEE, cumplimiento de plazos y carga por sección.
