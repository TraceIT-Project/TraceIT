---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Data warehouse y consolidación financiera de un grupo
sector: Grupo empresarial
summary: Un data warehouse que integra la contabilidad de cinco sociedades con ERP distintos y permite cerrar el mes con una única versión de las cifras.
categories: [datos, dashboard, integracion]
tags: [Data warehouse, Finanzas, Power BI]
cover: ../../assets/photos/proyecto-finanzas.jpg
coverAlt: Documento con gráficos de barras y de sectores sobre una mesa de oficina
metrics:
  - { value: "8 → 3 días", label: "cierre mensual consolidado" }
  - { value: "5", label: "sociedades con cifras comparables" }
challenge: Un grupo con cinco sociedades y tres ERP distintos (Sage 200, a3ERP y Business Central) consolidaba sus cifras cada mes copiando exportaciones en una hoja de cálculo. Cada sociedad tenía su propio plan de cuentas y sus propios criterios, el cierre tardaba más de una semana y dirección recibía las cifras demasiado tarde para tomar decisiones.
solution: Construimos un data warehouse en la nube que integra cada noche la contabilidad, las ventas y las compras de las cinco sociedades, las traduce a un plan de cuentas y unas dimensiones comunes y elimina automáticamente las operaciones entre empresas del grupo. Con esos datos, un modelo de Power BI muestra la cuenta de resultados, el balance y la tesorería de todo el grupo.
results:
  - { value: "8 → 3 días", label: "para el cierre mensual consolidado" }
  - { value: "1", label: "única versión de las cifras para dirección y sociedades" }
  - { value: "Diario", label: "ventas y márgenes del grupo actualizados" }
stack: [Azure SQL, Azure Data Factory, dbt, Python, Power BI, Sage 200, a3ERP, Business Central]
duration: 10 meses
order: 10
---

## Qué construimos

- Conexión con los tres ERP del grupo, tanto en la nube como en los servidores de cada sociedad.
- Correspondencia de cada plan de cuentas con un plan de grupo, que el equipo financiero mantiene sin necesidad de programar.
- Eliminaciones entre empresas del grupo automáticas y conciliación de saldos entre sociedades.
- Cuenta de resultados, balance, tesorería y presupuesto frente a real, por sociedad y consolidados.
- Ventas, márgenes y compras por cliente, producto y sociedad, con las mismas definiciones para todas.
- Controles de calidad que avisan de asientos descuadrados o cuentas sin asignar antes del cierre.

## Cómo lo hicimos

- **Meses 1-2 · Modelo financiero.** Plan de cuentas de grupo, dimensiones comunes y reglas de consolidación, definidos con dirección financiera.
- **Meses 3-6 · Integración.** Conexión con cada ERP, carga de tres ejercicios de histórico y conciliación con las cuentas auditadas.
- **Meses 7-9 · Informes.** Modelo de Power BI, presupuesto y paneles para dirección y para cada sociedad.
- **Mes 10 · Cierres en paralelo.** Dos cierres mensuales en paralelo con el método anterior antes de retirarlo.

## Tecnologías que usamos

- **Azure SQL Database:** data warehouse del grupo, con un modelo en estrella pensado para el análisis.
- **Azure Data Factory:** cargas nocturnas desde los tres ERP, también desde los servidores locales.
- **dbt:** reglas de correspondencia, consolidación y eliminaciones en SQL versionado y con tests.
- **Python:** extracciones a medida y validaciones contables.
- **Power BI:** cuenta de resultados, balance, tesorería y presupuesto, con permisos por sociedad.
