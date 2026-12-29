---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Migración del data warehouse a la nube
sector: Gran empresa
summary: El data warehouse pasó de servidores propios a Azure, con cargas mucho más rápidas, permisos centralizados e informes que cada área puede crear.
categories: [datos, dashboard, modernizacion]
tags: [Data warehouse, Cloud, Power BI]
cover: ../../assets/photos/proyecto-plataforma-datos.jpg
coverAlt: Sala de servidores de un centro de datos con racks y cableado
metrics:
  - { value: "4 h → 35 min", label: "ciclo diario de carga de datos" }
  - { value: "Bajo demanda", label: "actualización urgente de cada área" }
challenge: La compañía tenía el data warehouse en sus propios servidores y lo cargaba con procesos nocturnos que tardaban horas y no avisaban cuando fallaban, por lo que eran los usuarios quienes detectaban los errores al abrir los informes. Cada informe aplicaba sus propias reglas de acceso, y cualquier cambio dependía del equipo de IT.
solution: Diseñamos una plataforma en Azure y migramos los datos área por área, sin interrumpir el servicio. Según el origen, los datos se cargan completos o solo con los cambios, y después se limpian y se ordenan por capas. Todos los informes de Power BI parten de las mismas cifras y de una única tabla de permisos. Hoy el equipo de datos del cliente gestiona la plataforma por su cuenta.
results:
  - { value: "4 h → 35 min", label: "ciclo diario de carga y transformación" }
  - { value: "1", label: "tabla de permisos para todos los informes y el autoservicio" }
  - { value: "100 %", label: "de los procesos con alertas de fallo y retraso" }
stack: [Azure, Databricks, Delta Lake, dbt, Apache Airflow, Power BI, Terraform]
duration: 14 meses
order: 5
---

## Qué construimos

- Ingesta desde bases de datos, APIs y ficheros con la estrategia adecuada a cada dominio: incremental, captura de cambios (CDC) o carga completa.
- Lakehouse en tres capas (Bronze, Silver y Gold) sobre Azure Data Lake y Delta Lake, con histórico y versiones de cada tabla.
- La lógica de los procesos antiguos, convertida en modelos dbt versionados en Git, documentados y con tests de calidad.
- Seguridad por filas definida una sola vez y aplicada igual en todos los informes y en el autoservicio.
- Alertas de fallo, retraso y cambios de esquema en Teams y por email, y un botón para actualizar un dominio con urgencia sin esperar a la noche.
- Espacios de autoservicio en Power BI con datasets certificados para los usuarios clave de cada área.

## Cómo lo hicimos

- **Meses 1-2 · Estudio y decisión.** Inventario de procesos y volumen de datos, comparativa de arquitecturas y prueba de concepto de la elegida.
- **Meses 3-4 · Fundamentos.** Plataforma definida como código, redes privadas, inicio de sesión único y alertas sobre los procesos antiguos desde el primer día.
- **Meses 5-10 · Migración por dominios.** Cada dominio funcionó en paralelo con el sistema anterior y se compararon filas y totales antes de cada cambio.
- **Meses 11-12 · Autoservicio.** Modelos semánticos certificados, seguridad centralizada y formación de los usuarios clave.
- **Meses 13-14 · Traspaso.** Formación práctica y operación conjunta hasta que el equipo de datos del cliente llevó la plataforma por su cuenta.

## Tecnologías que usamos

- **Azure Data Lake y Delta Lake:** almacenamiento elástico en formato abierto, sin depender de un único proveedor.
- **Azure Databricks:** procesamiento escalable bajo demanda y permisos a nivel de fila y de columna.
- **dbt:** toda la lógica de negocio en SQL versionado, probado y documentado.
- **Apache Airflow:** orquestación de las cargas por dominio, con dependencias, reintentos y actualizaciones urgentes.
- **Power BI:** modelos semánticos certificados y autoservicio para negocio.
- **Terraform y Azure Monitor:** infraestructura como código y observabilidad de toda la plataforma.
