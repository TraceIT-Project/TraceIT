---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: CRM de ofertas integrado con SAP Business One
sector: Ingeniería
summary: Un CRM sencillo para seguir clientes y ofertas, que guía la reunión comercial semanal y se sincroniza en ambos sentidos con SAP Business One.
categories: [web, movil, integracion]
tags: [CRM, SAP Business One, App móvil]
cover: ../../assets/photos/proyecto-crm-ofertas.jpg
coverAlt: Dos técnicos señalando un plano impreso sobre una mesa
metrics:
  - { value: "2 h → 45 min", label: "reunión comercial semanal" }
  - { value: "100 %", label: "ofertas con próximo paso" }
challenge: Una ingeniería mediana vendía proyectos con decenas de ofertas abiertas a la vez, repartidas entre correos, hojas de cálculo y la memoria de cada técnico. La reunión comercial semanal se dedicaba en gran parte a reconstruir el estado de cada oferta, y los clientes se daban de alta dos veces, en la hoja de cálculo y en SAP Business One.
solution: Construimos un CRM a medida, con pocas pantallas y adaptado a su proceso comercial. Cada oferta tiene un responsable y un próximo paso, y hay una vista preparada para la reunión semanal. La conexión en ambos sentidos con SAP Business One permite que los clientes, las ofertas y los pedidos se den de alta una sola vez.
results:
  - { value: "2 h → 45 min", label: "duración de la reunión comercial semanal" }
  - { value: "100 %", label: "de las ofertas con próximo paso y fecha" }
  - { value: "0", label: "altas duplicadas entre el CRM y el ERP" }
stack: [React, TypeScript, NestJS, PostgreSQL, SAP Business One, React Native, Azure]
duration: 6 meses
order: 7
---

## Qué construimos

- Fichas de cliente y contactos sincronizadas con los interlocutores comerciales de SAP Business One.
- Un embudo de ofertas con importe, probabilidad, responsable, fecha prevista de decisión, próximo paso y PDF de la oferta.
- Una vista para la reunión semanal: ofertas que han cambiado, las que llevan días sin movimiento y las decisiones previstas del mes.
- Motivos de pérdida y previsión de ventas ponderada por probabilidad.
- El paso de oferta ganada a pedido de venta en SAP Business One con un clic.
- Una app móvil sencilla para consultar clientes y registrar visitas desde la obra o desde el cliente.

## Cómo lo hicimos

- **Mes 1 · Diseño con el equipo.** Talleres con dirección comercial y técnicos, y un prototipo navegable probado en una reunión semanal real.
- **Meses 2-4 · Desarrollo.** Entregas periódicas y reglas de sincronización acordadas campo a campo con el responsable de SAP.
- **Mes 5 · Migración.** Carga de los clientes y las ofertas abiertas desde las hojas de cálculo, revisada con cada responsable.
- **Mes 6 · Puesta en marcha.** Formación en la propia reunión semanal y acompañamiento durante las primeras semanas.

## Tecnologías que usamos

- **React y TypeScript:** aplicación web rápida y sencilla, diseñada para que todo el equipo la utilice con una formación mínima.
- **NestJS y PostgreSQL:** backend y base de datos del CRM, con el historial de cada cambio.
- **SAP Business One Service Layer:** la API oficial de SAP para sincronizar clientes, ofertas y pedidos sin modificar la base de datos del ERP.
- **React Native:** app móvil para iOS y Android con un único código.
- **Azure:** alojamiento en la nube con copias de seguridad automáticas e inicio de sesión con Microsoft 365.
