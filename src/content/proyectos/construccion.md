---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Partes de trabajo digitales y control de costes por obra
sector: Construcción
summary: Una app que funciona sin conexión en obra para los partes diarios, y un panel para la oficina con horas, materiales y costes de cada obra.
categories: [movil, web]
tags: [App móvil, Aplicación web]
cover: ../../assets/photos/proyecto-construccion.jpg
coverAlt: Vista aérea de trabajadores en una obra de construcción
metrics:
  - { value: "0", label: "partes en papel" }
  - { value: "5 → 1 día", label: "para cerrar el mes" }
challenge: Los encargados rellenaban partes en papel que llegaban a la oficina días después. Calcular las horas por obra y preparar las nóminas llevaba casi una semana cada mes.
solution: Desarrollamos una app que funciona sin conexión para registrar los partes diarios con fotos y firma. En la oficina, un panel web muestra las horas, los materiales y los costes de cada obra, y prepara los datos para las nóminas.
results:
  - { value: "0", label: "partes en papel" }
  - { value: "5 → 1 día", label: "para cerrar el mes" }
  - { value: "Tiempo real", label: "coste actualizado de cada obra" }
stack: [React, Laravel, MySQL]
duration: 4 meses
order: 14
---

## Qué construimos

- App para encargados con partes diarios, fotos y firma, disponible también sin cobertura.
- Panel de oficina con horas, materiales y costes por obra.
- Exportación mensual preparada para nóminas.
- Avisos de desviaciones de coste respecto al presupuesto de la obra.

## Cómo lo hicimos

- **Mes 1 · Diseño en obra.** Prototipo de la app probado por encargados en dos obras reales, con y sin cobertura.
- **Meses 2-3 · App y panel.** App de partes que funciona sin conexión y panel de oficina con horas, materiales y costes.
- **Mes 4 · Nóminas y despliegue.** Exportación para nóminas, avisos de desviación y puesta en marcha obra a obra.

## Tecnologías que usamos

- **React:** app de partes que funciona sin conexión y panel web para la oficina.
- **Laravel:** backend, cálculo de costes por obra y exportación mensual para nóminas.
- **MySQL:** base de datos de obras, partes, horas y materiales.
