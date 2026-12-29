---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Data warehouse de ventas y stock para una cadena de tiendas
sector: Comercio y retail
summary: Ventas de tiendas físicas y online, stock y márgenes en un único data warehouse, con propuestas de reposición por tienda calculadas cada noche.
categories: [datos, dashboard, integracion]
tags: [Data warehouse, Retail, Reposición]
cover: ../../assets/photos/proyecto-retail-datos.jpg
coverAlt: Pantalla con un panel de métricas y gráficos de ventas
metrics:
  - { value: "−25 %", label: "roturas de stock en tienda" }
  - { value: "Diario", label: "ventas y stock por tienda" }
challenge: Una cadena con más de 40 tiendas y venta online tenía las ventas en el TPV de cada tienda, el canal online en otra plataforma y el stock en el ERP. Cada lunes, el equipo de compras cruzaba exportaciones en Excel para decidir qué reponer, y las roturas de stock en las tiendas con más venta se detectaban cuando el producto ya no estaba disponible para el cliente.
solution: Construimos un data warehouse en la nube que reúne cada noche las ventas de todas las tiendas y de la tienda online, el stock y los costes del ERP, con las mismas definiciones de producto, tienda y margen. Con esos datos hicimos un cuadro de mando para dirección y compras, y un cálculo de reposición que propone qué enviar a cada tienda.
results:
  - { value: "−25 %", label: "roturas de stock en las tiendas" }
  - { value: "1 día → 1 h", label: "para preparar la reposición semanal" }
  - { value: "Diario", label: "ventas, stock y margen por tienda y canal" }
stack: [Google BigQuery, dbt, Airbyte, Python, Cloud Run, Power BI]
duration: 9 meses
featured: true
order: 1
---

## Qué construimos

- Carga diaria de las ventas de los TPV de todas las tiendas, de la tienda online y del stock, costes y compras del ERP.
- Un catálogo de productos unificado: referencias, tallas, colores y familias iguales en todos los canales.
- Un modelo de datos con ventas, devoluciones, márgenes y stock por tienda, día y producto.
- Un cálculo de reposición por tienda según la venta reciente, la estacionalidad y el stock mínimo de cada punto de venta.
- Un cuadro de mando de ventas, márgenes, rotación y roturas, con vistas para dirección, compras y encargados de tienda.
- Avisos automáticos cuando una tienda se queda sin stock de un producto de alta rotación.

## Cómo lo hicimos

- **Meses 1-2 · Modelo de datos.** Definimos con dirección y compras qué es una venta, un margen o una rotura, y unificamos el catálogo de productos.
- **Meses 3-5 · Integración.** Conexión con los TPV, la tienda online y el ERP, y carga de dos años de histórico conciliada con la contabilidad.
- **Meses 6-7 · Cuadro de mando.** Paneles por perfil, probados primero con un grupo de encargados de tienda.
- **Meses 8-9 · Reposición.** El cálculo de reposición funcionó varias semanas en paralelo con el proceso manual, hasta que el equipo de compras validó los resultados.

## Tecnologías que usamos

- **Google BigQuery:** data warehouse en la nube, con pago por uso y consultas en segundos sobre varios años de ventas.
- **Airbyte:** conectores con la tienda online y el ERP, sin desarrollar integraciones desde cero.
- **Python y Cloud Run:** extracción de los TPV y cálculo nocturno de la reposición.
- **dbt:** modelo de datos y reglas de negocio en SQL versionado, documentado y con tests.
- **Power BI:** cuadro de mando con permisos por tienda y por zona.
