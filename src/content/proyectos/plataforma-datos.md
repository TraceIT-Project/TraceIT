---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Migración del data warehouse a la nube
sector: Gran empresa
summary: De servidores propios a un lakehouse en Azure con Databricks, dbt y Power BI, con cargas por dominio, seguridad centralizada y autoservicio.
categories: [datos, dashboard, modernizacion]
tags: [Data warehouse, Cloud, Power BI]
cover: ../../assets/photos/proyecto-plataforma-datos.jpg
coverAlt: Sala de servidores de un centro de datos con racks y cableado
metrics:
  - { value: "4 h → 35 min", label: "ciclo diario de carga de datos" }
  - { value: "Bajo demanda", label: "actualización urgente por dominio" }
challenge: El data warehouse de la compañía vivía en sus propios servidores y se alimentaba con procesos nocturnos que tardaban horas y no avisaban cuando fallaban, así que los errores los descubrían los usuarios al abrir los informes. Cada informe aplicaba sus propias reglas de acceso, y cualquier cambio dependía del equipo de IT.
solution: Diseñamos una plataforma lakehouse en Azure y migramos a ella los datos dominio a dominio, sin interrumpir el servicio. La ingesta combina cargas incrementales, captura de cambios y cargas completas según cada origen. Los datos se organizan en capas en Delta Lake, la lógica de negocio vive en dbt y Power BI sirve modelos certificados con una única tabla de permisos. Hoy el equipo de datos del cliente opera la plataforma de forma autónoma.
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

- **Azure Data Lake y Delta Lake:** almacenamiento elástico en formato abierto, sin atar los datos a un único proveedor.
- **Azure Databricks:** procesamiento escalable bajo demanda y permisos a nivel de fila y de columna.
- **dbt:** toda la lógica de negocio en SQL versionado, probado y documentado.
- **Apache Airflow:** orquestación de las cargas por dominio, con dependencias, reintentos y actualizaciones urgentes.
- **Power BI:** modelos semánticos certificados y autoservicio para negocio.
- **Terraform y Azure Monitor:** infraestructura como código y observabilidad de toda la plataforma.
