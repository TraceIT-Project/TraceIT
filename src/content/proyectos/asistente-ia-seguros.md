---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Asistente de IA para la tramitación de siniestros
sector: Seguros
summary: Un asistente de IA que lee la documentación de cada siniestro, comprueba las coberturas de la póliza y prepara el expediente para que el tramitador decida.
categories: [ia, integracion, web]
tags: [IA, Documentos, Seguros]
cover: ../../assets/photos/proyecto-seguros.jpg
coverAlt: Oficina luminosa con personas trabajando en sus puestos
metrics:
  - { value: "−45 %", label: "tiempo de apertura de un siniestro" }
  - { value: "90 %", label: "documentos clasificados sin intervención" }
challenge: Una correduría de seguros recibía cada mes miles de documentos de siniestros (partes, fotos, facturas, informes periciales) por email y por su portal. Los tramitadores dedicaban buena parte del día a clasificarlos, copiar datos en la aplicación de gestión y buscar en condicionados de decenas de páginas si cada daño estaba cubierto.
solution: Desarrollamos un asistente de IA integrado en su aplicación de gestión que clasifica cada documento, extrae los datos del siniestro y consulta las condiciones de la póliza para señalar coberturas, franquicias y exclusiones, citando siempre la cláusula. El tramitador revisa un expediente ya preparado y toma la decisión.
results:
  - { value: "−45 %", label: "tiempo para abrir y preparar un siniestro" }
  - { value: "90 %", label: "de los documentos clasificados sin intervención" }
  - { value: "100 %", label: "de las respuestas con la cláusula de origen citada" }
stack: [Python, Claude (AWS Bedrock), LlamaIndex, OpenSearch, FastAPI, Vue.js, AWS]
duration: 7 meses
order: 4
---

## Qué construimos

- Clasificación automática de los documentos de cada siniestro: parte, fotografías, facturas, presupuestos e informes periciales.
- Extracción de fechas, importes, matrículas, direcciones e implicados, con validación contra los datos de la póliza.
- Un buscador sobre los condicionados generales y particulares que responde en lenguaje natural y cita la cláusula exacta.
- Un resumen del expediente con lo que falta por aportar y las posibles exclusiones, listo para que el tramitador decida.
- Avisos al cliente cuando falta documentación, redactados por la IA y enviados solo tras revisarlos.
- Un panel de calidad con la precisión del asistente y las correcciones de los tramitadores, para mejorarlo de forma continua.

## Cómo lo hicimos

- **Mes 1 · Diagnóstico.** Muestra de expedientes reales, tipos de documento más frecuentes y medición del tiempo de tramitación como punto de partida.
- **Meses 2-3 · Documentos.** Clasificación y extracción probadas con miles de documentos anonimizados hasta alcanzar la precisión acordada.
- **Meses 4-5 · Pólizas.** Búsqueda sobre los condicionados con respuestas citadas, evaluada con preguntas reales de los tramitadores.
- **Meses 6-7 · Integración y despliegue.** Conexión con la aplicación de gestión, piloto con un equipo y extensión al resto.

## Tecnologías que usamos

- **Claude en AWS Bedrock:** modelo de lenguaje en una región europea de AWS, sin que los datos de los clientes se usen para entrenarlo.
- **LlamaIndex y OpenSearch:** búsqueda semántica sobre condicionados y documentación, con la cláusula de origen en cada respuesta.
- **Python y FastAPI:** servicios de clasificación, extracción y resumen, conectados con la aplicación de gestión.
- **Vue.js:** panel del tramitador dentro de su herramienta habitual.
- **AWS:** alojamiento en Europa, cifrado de los documentos y registro de cada acción para auditoría.
