---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Catálogo y gobierno del dato con linaje de extremo a extremo
sector: Servicios a empresas
summary: OpenMetadata conectado a bases de datos, data warehouse y BI, con catálogo, glosario, calidad y linaje para encontrar en minutos el origen de un error.
categories: [datos, integracion]
tags: [Gobierno del dato, Linaje, Calidad]
cover: ../../assets/photos/proyecto-gobierno-dato.jpg
coverAlt: Pantalla con un panel de métricas y gráficos de datos
metrics:
  - { value: "Días → minutos", label: "para localizar el origen de un error" }
  - { value: "+4.000", label: "activos de datos documentados" }
challenge: La compañía llevaba décadas sumando aplicaciones y bases de datos sin catálogo ni documentación. El significado de cada dato estaba en la cabeza de unas pocas personas de IT, y cuando una cifra salía mal en un informe, encontrar su origen era una investigación manual de días entre sistemas y equipos.
solution: Implantamos OpenMetadata como plataforma corporativa de catálogo y gobierno del dato, conectada a las bases de datos transaccionales, al data warehouse, a los procesos de carga y a las herramientas de BI. Con negocio definimos responsables por dominio, un glosario común y reglas de calidad automáticas, y dejamos visible el linaje desde cada origen hasta cada informe.
results:
  - { value: "Días → minutos", label: "para localizar el origen de un error en un informe" }
  - { value: "+4.000", label: "tablas, informes y procesos documentados y con responsable" }
  - { value: "100 %", label: "de los datos personales identificados y etiquetados" }
stack: [OpenMetadata, Kubernetes, Python, dbt, Apache Airflow, Oracle, Power BI, Microsoft Entra ID]
duration: 12 meses
order: 4
---

## Qué construimos

- Un catálogo único con las tablas, vistas, procesos de carga, informes y APIs de toda la compañía, que se puede buscar con términos de negocio.
- Linaje automático desde las bases de datos de origen hasta cada informe, también a nivel de columna, gracias a la integración con dbt, Airflow y las herramientas de BI.
- Un glosario de negocio con las definiciones acordadas (cliente activo, ingresos, centro de trabajo…) enlazadas a las columnas donde se usan.
- Clasificación automática de datos personales y confidenciales, alineada con el RGPD.
- Tests de calidad sobre las tablas críticas, con avisos al responsable de cada dominio.
- Alertas por cambios de estructura en los sistemas de origen antes de que rompan los informes.

## Cómo lo hicimos

- **Meses 1-2 · Inventario y piloto.** Priorizamos las fuentes, comparamos OpenMetadata autogestionado con su versión gestionada (Collate) y conectamos el data warehouse como piloto.
- **Meses 3-5 · Primeros resultados.** Linaje completo del área analítica y primer caso real: el origen de una incidencia, localizado en minutos.
- **Meses 6-10 · Extensión al resto de sistemas.** Conectores nativos donde existían y desarrollos a medida en Python para las aplicaciones propias.
- **Meses 11-12 · Modelo de gobierno.** Responsables y gestores del dato por dominio, comité de gobierno, flujo de aprobación de definiciones y formación.

## Tecnologías que usamos

- **OpenMetadata:** catálogo, linaje, glosario, calidad y observabilidad de metadatos, sin coste de licencia.
- **Kubernetes:** despliegue autogestionado de la plataforma en la nube del cliente, con alta disponibilidad.
- **Python:** conectores a medida para las aplicaciones internas que no tenían conector nativo.
- **dbt y Apache Airflow:** publican automáticamente el linaje y los resultados de los tests de calidad.
- **Oracle y Power BI:** sistemas de origen y de consumo conectados al catálogo con su linaje y sus responsables.
- **Microsoft Entra ID:** inicio de sesión único y permisos por grupos sobre los metadatos.
