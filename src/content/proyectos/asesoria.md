---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Automatización de la documentación de una asesoría
sector: Servicios profesionales
summary: Un portal para clientes y un sistema que recibe facturas, extrae los datos, los clasifica y los registra en el programa contable.
categories: [ia, integracion, web]
tags: [Automatización, Portal de clientes]
cover: ../../assets/photos/proyecto-asesoria.jpg
coverAlt: Documentos fiscales, calculadora y bolígrafo sobre una mesa
metrics:
  - { value: "−70 %", label: "tiempo de gestión documental" }
  - { value: "+2.000", label: "documentos al mes registrados automáticamente" }
challenge: Los clientes enviaban sus facturas por correo, mensajería o en papel, y el equipo las clasificaba y registraba a mano en el programa contable.
solution: Creamos un portal donde los clientes suben su documentación y un sistema que extrae los datos de cada factura, la clasifica y la registra en el programa contable. El equipo se ocupa únicamente de la revisión.
results:
  - { value: "−70 %", label: "tiempo de gestión documental" }
  - { value: "+2.000", label: "documentos al mes procesados" }
  - { value: "24/7", label: "portal disponible para los clientes" }
stack: [Python, Amazon Textract, Node.js, PostgreSQL, AWS]
duration: 3 meses
order: 15
---

## Qué construimos

- Portal de clientes para subir facturas y consultar su documentación.
- Extracción automática de los datos de cada factura.
- Clasificación y registro en el programa contable, con revisión humana.
- Avisos a clientes cuando falta documentación del trimestre.

## Cómo lo hicimos

- **Mes 1 · Portal.** Portal de clientes para subir documentos, con la imagen corporativa de la asesoría y acceso seguro.
- **Mes 2 · Extracción con IA.** Lectura automática de facturas probada con miles de documentos reales del año anterior, hasta alcanzar la precisión acordada.
- **Mes 3 · Contabilidad y avisos.** Registro en el programa contable con revisión humana de los casos dudosos, y avisos automáticos a clientes.

## Tecnologías que usamos

- **Amazon Textract y Python:** lectura de facturas en PDF o fotografía y extracción de emisor, fechas, bases e impuestos.
- **Node.js:** portal de clientes e integración con el programa contable.
- **PostgreSQL:** documentos, datos extraídos y estado de revisión de cada factura.
- **AWS:** alojamiento en región europea, almacenamiento cifrado de los documentos y copias de seguridad.
