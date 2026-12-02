---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Previsión de demanda con IA para miles de referencias
sector: Industria
summary: Modelos de previsión de ventas por referencia y familia sobre los datos de Sage 200, conectados con la planificación de compras y de producción.
categories: [ia, datos, dashboard]
tags: [IA, Previsión, Sage 200]
cover: ../../assets/photos/proyecto-prevision-demanda.jpg
coverAlt: Portátil con gráficos de análisis de datos en pantalla
metrics:
  - { value: "−32 %", label: "error de previsión" }
  - { value: "−18 %", label: "stock inmovilizado" }
challenge: Un fabricante de accesorios para automoción, con miles de referencias y ventas muy estacionales, planificaba compras y producción con una previsión en Excel que solo sabía mantener una persona. El resultado eran roturas de stock en temporada alta, exceso de inventario en las referencias de poca rotación y muchas horas cada mes recalculando cifras.
solution: Construimos un sistema de previsión que se alimenta cada noche de las ventas y la producción registradas en Sage 200, entrena modelos por referencia y familia, y publica la previsión a 18 meses en un cuadro de mando y como propuesta de compras y fabricación. Ahora el equipo revisa y ajusta las previsiones en lugar de calcularlas.
results:
  - { value: "−32 %", label: "error de previsión frente al Excel anterior" }
  - { value: "−18 %", label: "stock inmovilizado en el primer año" }
  - { value: "18 meses", label: "de horizonte, con la previsión actualizada cada semana" }
stack: [Python, LightGBM, StatsForecast, Azure Machine Learning, SQL Server, Sage 200, FastAPI, Power BI]
duration: 8 meses
featured: true
order: 3
---

## Qué construimos

- Extracción diaria de ventas, pedidos, producción y stock desde la base de datos de Sage 200, sin modificar el ERP.
- Limpieza del histórico: roturas de stock, promociones, referencias sustituidas y lanzamientos nuevos.
- Modelos de previsión por referencia, familia y canal, que combinan métodos estadísticos y machine learning según cómo se vende cada producto.
- Un cuadro de mando con la previsión, su fiabilidad y las desviaciones frente a lo que realmente se vendió.
- Una propuesta automática de compras y órdenes de fabricación que el planificador revisa y valida.
- Una pantalla para que el equipo comercial ajuste la previsión con lo que los datos no saben, como la llegada de un cliente nuevo.

## Cómo lo hicimos

- **Meses 1-2 · Diagnóstico de datos.** Calidad del histórico, estructura de referencias y listas de materiales, y medición de la precisión del método actual como punto de partida.
- **Meses 3-5 · Modelos.** Pruebas con varios enfoques según el tipo de referencia, validados sobre meses pasados que los modelos no habían visto.
- **Meses 6-7 · Integración.** Cuadro de mando, propuesta de compras y fabricación, y conexión de los resultados con la planificación.
- **Mes 8 · Puesta en marcha.** Funcionamiento en paralelo con el Excel durante una campaña completa y formación del equipo.

## Tecnologías que usamos

- **Python:** preparación de los datos, entrenamiento y evaluación de los modelos.
- **LightGBM y StatsForecast:** machine learning para las referencias con mucho histórico y métodos estadísticos para las de poca venta.
- **Azure Machine Learning:** reentrenamiento programado, versionado de los modelos y seguimiento de su precisión.
- **SQL Server y Sage 200:** origen de los datos y destino de las previsiones, a través de una base de datos intermedia.
- **FastAPI:** servicio desde el que el ERP y el cuadro de mando consultan las previsiones.
- **Power BI:** previsión, fiabilidad y desviaciones por referencia, familia y cliente.
