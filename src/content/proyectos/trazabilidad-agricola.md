---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Trazabilidad de campo a palet para una cooperativa
sector: Agroalimentario
summary: Apps de campo y almacén, liquidaciones a socios y trazabilidad de cada palet hasta la parcela, integradas con el ERP de la cooperativa.
categories: [movil, web, integracion]
tags: [App móvil, Trazabilidad, ERP]
cover: ../../assets/photos/proyecto-agricola.jpg
coverAlt: Naranjas en cajas de madera en un almacén de fruta
metrics:
  - { value: "100 %", label: "palets trazados hasta la parcela" }
  - { value: "10 → 2 días", label: "para liquidar a los socios" }
challenge: Una cooperativa hortofrutícola con cientos de socios registraba en papel las entradas de fruta, los tratamientos y los partes de recolección, y después los pasaba a su ERP. La trazabilidad que pedían sus clientes se reconstruía a mano ante cada auditoría, y las liquidaciones a los socios tardaban más de una semana en cerrarse.
solution: Construimos una plataforma con apps que funcionan sin cobertura en el campo y en el almacén, conectada con el ERP de la cooperativa. Cada entrada de fruta queda ligada a su parcela oficial y a sus tratamientos, y cada palet confeccionado, a las entradas que lo forman. Las liquidaciones se calculan automáticamente a partir de esos datos.
results:
  - { value: "100 %", label: "de los palets trazados hasta la parcela" }
  - { value: "10 → 2 días", label: "para cerrar las liquidaciones a socios" }
  - { value: "−80 %", label: "papel en campo y almacén" }
stack: [React Native, .NET, PostgreSQL, PostGIS, Business Central, Azure, Power BI]
duration: 14 meses
order: 9
---

## Qué construimos

- Registro de parcelas con su referencia oficial del SIGPAC, cultivos y mapa, y cuaderno de campo con tratamientos y visitas técnicas.
- Una app de recolección para los capataces, con cuadrillas, partes de trabajo y cajas por parcela, también sin cobertura.
- Entradas de fruta en báscula con etiqueta de trazabilidad y calidad por partida.
- Una app de almacén para la confección, el etiquetado de palets y las cargas, con lectura de códigos de barras.
- Liquidaciones a socios calculadas a partir de las entradas, las calidades y los precios de la campaña.
- Un portal para socios con sus entregas, liquidaciones y documentos.

## Cómo lo hicimos

- **Meses 1-3 · Campo.** Parcelas, cuaderno de campo y app de recolección, probados durante el final de una campaña.
- **Meses 4-7 · Entradas y almacén.** Báscula, confección y etiquetado de palets, con los lectores y las etiquetadoras de los que ya disponía la cooperativa.
- **Meses 8-11 · Liquidaciones e integración.** Cálculo de las liquidaciones y sincronización con el ERP para facturación y contabilidad.
- **Meses 12-14 · Campaña completa.** Puesta en marcha al inicio de la campaña y acompañamiento en las instalaciones durante las primeras semanas.

## Tecnologías que usamos

- **React Native:** apps de campo y almacén que guardan los datos sin conexión y los sincronizan al recuperar la cobertura.
- **.NET, PostgreSQL y PostGIS:** backend de la plataforma y datos geográficos de las parcelas.
- **Microsoft Dynamics 365 Business Central:** socios, artículos y facturación; la plataforma le envía entradas y liquidaciones por API.
- **Azure:** alojamiento, copias de seguridad y sincronización de los dispositivos.
- **Power BI:** kilos por variedad, socio y parcela, calidades y rendimiento de la confección.
