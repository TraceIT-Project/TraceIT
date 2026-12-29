---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Agentes de IA para atención al cliente y gestión de pedidos
sector: Distribución industrial
summary: Agentes de IA que leen los correos de los clientes, consultan el ERP y preparan respuestas y pedidos para que el equipo los revise y confirme.
categories: [ia, integracion]
tags: [Agentes de IA, Automatización, ERP]
cover: ../../assets/photos/proyecto-agentes-ia.jpg
coverAlt: Auriculares con micrófono junto a un portátil en una oficina
metrics:
  - { value: "−55 %", label: "tiempo de respuesta a clientes" }
  - { value: "65 %", label: "pedidos por email registrados automáticamente" }
challenge: El equipo de atención al cliente recibía cada día cientos de correos con pedidos en PDF, consultas de plazos, dudas técnicas sobre productos y reclamaciones. Todo se leía, se consultaba en el ERP y se introducía a mano, y en temporada alta las respuestas se retrasaban días.
solution: Desarrollamos un sistema de agentes de IA que clasifica cada correo, extrae los datos de los pedidos, consulta stock, precios y plazos en Sage 200, busca en el catálogo técnico y prepara la respuesta o el pedido. Una persona valida cada respuesta antes de enviarla y todas las acciones quedan registradas para su revisión.
results:
  - { value: "−55 %", label: "tiempo medio de respuesta a clientes" }
  - { value: "65 %", label: "de los pedidos por email registrados automáticamente" }
  - { value: "24/7", label: "clasificación y preparación de respuestas" }
stack: [Python, LangGraph, Azure OpenAI, PostgreSQL, pgvector, Sage 200, Microsoft Graph, React]
duration: 9 meses
featured: true
order: 2
---

## Qué construimos

- Clasificación automática de cada correo: pedido, consulta de plazo, duda técnica, reclamación u otros.
- Extracción de los datos de pedidos que llegan en PDF, Excel o texto libre, con validación de referencias, precios y condiciones de cada cliente.
- Un agente que consulta stock, pedidos y albaranes en el ERP para responder sobre plazos y estado de los envíos.
- Un asistente técnico que responde con la información de fichas, manuales y compatibilidades, y cita siempre el documento de origen.
- Una bandeja de revisión donde el equipo aprueba, corrige o descarta cada propuesta con un clic.
- Un panel con volumen, tiempos, precisión de los agentes y horas ahorradas.

## Cómo lo hicimos

- **Meses 1-2 · Diagnóstico.** Analizamos seis meses de correos para medir qué tipos de consulta llegaban y cuánto tiempo consumía cada uno, y dimos prioridad a los de mayor ahorro potencial.
- **Meses 3-5 · Primer agente.** Registro de pedidos por email, el caso con más volumen. Al principio funcionó en paralelo, sin enviar nada, para compararlo con el trabajo manual.
- **Meses 6-8 · Más casos.** Consultas de plazos, asistente técnico y reclamaciones, cada uno con su batería de pruebas de calidad.
- **Mes 9 · Formación y traspaso.** Formación a los usuarios y medición del ahorro real frente a la situación de partida.

## Tecnologías que usamos

- **Azure OpenAI:** modelos de lenguaje desplegados en una región europea de Azure, sin que los datos del cliente se usen para entrenarlos.
- **Python y LangGraph:** orquestación de los agentes, de sus herramientas y de los pasos que necesitan aprobación humana.
- **PostgreSQL y pgvector:** búsqueda semántica sobre el catálogo, las fichas técnicas y los manuales.
- **Sage 200:** consulta de stock, pedidos y clientes, y alta de los pedidos validados.
- **Microsoft Graph:** lectura de los buzones compartidos y envío de las respuestas aprobadas desde Outlook.
- **React:** bandeja de revisión y panel de seguimiento para el equipo.
