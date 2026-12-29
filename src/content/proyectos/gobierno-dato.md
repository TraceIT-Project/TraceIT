---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Catálogo y gobierno del dato para una gran empresa
sector: Gran empresa
summary: Un catálogo que explica qué significa cada dato, de dónde viene y quién es su responsable, para encontrar en minutos el origen de un error.
categories: [datos, integracion]
tags: [Gobierno del dato, Linaje, Calidad]
cover: ../../assets/photos/proyecto-gobierno-dato.jpg
coverAlt: Pasillo de un centro de datos entre filas de armarios de servidores
metrics:
  - { value: "Días → minutos", label: "para localizar el origen de un error" }
  - { value: "+3.000", label: "tablas, informes y procesos documentados" }
challenge: La compañía había ido sumando aplicaciones y bases de datos sin catálogo ni documentación. Solo unas pocas personas conocían el significado de cada dato y, cuando un informe mostraba una cifra incorrecta, localizar su origen requería varios días de revisión manual entre sistemas y equipos.
solution: Implantamos una plataforma de catálogo y gobierno del dato conectada a las bases de datos, al data warehouse, a los procesos de carga y a las herramientas de BI. Con cada departamento definimos los responsables, un glosario común y controles de calidad automáticos. Ahora se puede seguir el recorrido de cada dato desde su origen hasta el informe, lo que se conoce como linaje.
results:
  - { value: "Días → minutos", label: "para localizar el origen de un error en un informe" }
  - { value: "+3.000", label: "tablas, informes y procesos documentados y con responsable" }
  - { value: "100 %", label: "de los datos personales identificados y etiquetados" }
stack: [OpenMetadata, Kubernetes, Python, dbt, Apache Airflow, Power BI, Microsoft Entra ID]
duration: 10 meses
order: 6
---

## Qué construimos

- Un catálogo único con las tablas, vistas, procesos de carga, informes y APIs de la compañía, que se puede buscar con términos de negocio.
- Linaje automático desde las bases de datos de origen hasta cada informe, también a nivel de columna, gracias a la integración con dbt, Airflow y Power BI.
- Un glosario de negocio con las definiciones acordadas (cliente activo, ingresos, producto…) enlazadas a las columnas donde se usan.
- Clasificación automática de datos personales y confidenciales, alineada con el RGPD.
- Tests de calidad sobre las tablas críticas, con avisos al responsable de cada dominio.
- Alertas por cambios de estructura en los sistemas de origen antes de que rompan los informes.

## Cómo lo hicimos

- **Meses 1-2 · Inventario y piloto.** Priorizamos las fuentes y conectamos el data warehouse como piloto.
- **Meses 3-4 · Primeros resultados.** Linaje completo del área analítica y primer caso real: el origen de una incidencia, localizado en minutos.
- **Meses 5-8 · Extensión al resto de sistemas.** Conectores nativos donde existían y desarrollos a medida en Python para las aplicaciones propias.
- **Meses 9-10 · Modelo de gobierno.** Responsables y gestores del dato por dominio, comité de gobierno, flujo de aprobación de definiciones y formación.

## Tecnologías que usamos

- **OpenMetadata:** catálogo, linaje, glosario, calidad y observabilidad de metadatos, sin coste de licencia.
- **Kubernetes:** despliegue autogestionado de la plataforma en la nube del cliente, con alta disponibilidad.
- **Python:** conectores a medida para las aplicaciones internas que no tenían conector nativo.
- **dbt y Apache Airflow:** publican automáticamente el linaje y los resultados de los tests de calidad.
- **Power BI:** los informes aparecen en el catálogo con su origen y sus responsables.
- **Microsoft Entra ID:** inicio de sesión único y permisos por grupos sobre los metadatos.
