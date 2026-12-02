---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Plataforma de datos en la nube para un grupo de servicios
sector: Servicios a empresas
summary: Migración del data warehouse a un lakehouse en Azure con Databricks, dbt y Power BI, con cargas por dominio, seguridad centralizada y autoservicio.
categories: [datos, dashboard, modernizacion]
tags: [Data warehouse, Cloud, Power BI]
cover: ../../assets/photos/proyecto-plataforma-datos.jpg
coverAlt: Sala de servidores de un centro de datos con racks y cableado
metrics:
  - { value: "5 h → 40 min", label: "ciclo diario de carga de datos" }
  - { value: "Bajo demanda", label: "actualización urgente por dominio" }
challenge: Un grupo de servicios con miles de empleados y cientos de clientes tenía su data warehouse en Oracle, en sus propios servidores, alimentado por procesos nocturnos en Python, Talend y PL/SQL que tardaban horas. No había alertas, así que los fallos los descubrían los usuarios al abrir los informes. La seguridad por filas se resolvía informe a informe en dos herramientas de BI distintas, y cada informe nuevo dependía del equipo de IT.
solution: Diseñamos una plataforma lakehouse en Azure y migramos a ella los datos dominio a dominio, sin interrumpir el servicio. La ingesta combina cargas incrementales, captura de cambios y cargas completas según cada origen. Los datos se organizan en capas en Delta Lake, la lógica de negocio vive en dbt y Power BI sirve modelos certificados con una única tabla de permisos. Oracle quedó solo como sistema transaccional, y hoy el equipo de datos del cliente opera la plataforma de forma autónoma.
results:
  - { value: "5 h → 40 min", label: "ciclo diario de carga y transformación" }
  - { value: "1", label: "tabla de permisos para todos los informes y el autoservicio" }
  - { value: "100 %", label: "de los procesos con alertas de fallo y retraso" }
stack: [Azure, Databricks, Delta Lake, dbt, Apache Airflow, Debezium, Power BI, Terraform]
duration: 16 meses
featured: true
order: 1
---

## Qué construimos

- Ingesta desde Oracle, APIs y ficheros con la estrategia adecuada a cada dominio: incremental, captura de cambios (CDC) o carga completa.
- Lakehouse en tres capas (Bronze, Silver y Gold) sobre Azure Data Lake y Delta Lake, con histórico y versiones de cada tabla.
- Los procesos PL/SQL heredados, convertidos en modelos dbt versionados en Git, documentados y con tests de calidad.
- Seguridad por filas definida una sola vez y aplicada igual en Power BI, en el autoservicio y en los informes que siguen en Tableau.
- Alertas de fallo, retraso y cambios de esquema en Teams y por email, y un botón para actualizar un dominio con urgencia sin esperar a la noche.
- Espacios de autoservicio en Power BI con datasets certificados para los usuarios clave de cada área.

## Cómo lo hicimos

- **Meses 1-2 · Estudio y decisión.** Inventario de procesos y volumetría, comparativa entre Microsoft Fabric, una plataforma 100 % open source y un modelo híbrido, y prueba de concepto de la opción elegida.
- **Meses 3-4 · Fundamentos.** Plataforma definida como código, redes privadas, inicio de sesión único y alertas sobre los procesos antiguos desde el primer día.
- **Meses 5-10 · Migración por dominios.** Cada dominio funcionó en paralelo con Oracle y se compararon filas y totales antes de cada cambio.
- **Meses 11-14 · Autoservicio y BI.** Modelos semánticos certificados, seguridad centralizada y plan de retirada progresiva de Tableau.
- **Meses 15-16 · Traspaso.** Formación práctica y operación conjunta hasta que el equipo de datos del cliente llevó la plataforma por su cuenta.

## Tecnologías que usamos

- **Azure Data Lake y Delta Lake:** almacenamiento elástico en formato abierto, sin atar los datos a un único proveedor.
- **Azure Databricks y Unity Catalog:** procesamiento escalable bajo demanda y permisos a nivel de fila y de columna.
- **dbt:** toda la lógica de negocio en SQL versionado, probado y documentado.
- **Apache Airflow:** orquestación de las cargas por dominio, con dependencias, reintentos y actualizaciones urgentes.
- **Debezium:** captura de cambios en las tablas transaccionales de más volumen, con un impacto mínimo en Oracle.
- **Power BI y Microsoft Fabric:** modelos semánticos certificados y autoservicio para negocio.
- **Terraform y Azure Monitor:** infraestructura como código y observabilidad de toda la plataforma.
