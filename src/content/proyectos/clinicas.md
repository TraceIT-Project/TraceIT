---
# PROYECTO DE EJEMPLO: sustituir por un proyecto real.
title: Modernización del sistema de citas de una red de clínicas
sector: Salud
summary: Sustitución gradual de una aplicación de escritorio de hace quince años por una plataforma web con agenda multicentro y recordatorios automáticos.
categories: [modernizacion, web]
tags: [Modernización, Aplicación web]
cover: ../../assets/photos/proyecto-clinicas.jpg
coverAlt: Recepción luminosa de una clínica
metrics:
  - { value: "0 días", label: "de parada en la migración" }
  - { value: "−40 %", label: "citas perdidas" }
challenge: La red de clínicas dependía de una aplicación de escritorio de hace quince años, instalada en cada centro, sin acceso remoto y con los datos repartidos.
solution: La sustituimos gradualmente por una aplicación web con agenda para todos los centros, historial centralizado y recordatorios automáticos. Migramos los datos históricos sin detener la actividad.
results:
  - { value: "0 días", label: "de parada durante la migración" }
  - { value: "−40 %", label: "citas perdidas gracias a los recordatorios" }
  - { value: "Todos", label: "los centros con los datos unificados" }
stack: [Angular, .NET, SQL Server, Azure]
duration: 6 meses
order: 16
---

## Qué construimos

- Agenda multicentro con disponibilidad en tiempo real.
- Historial del paciente centralizado y con control de accesos.
- Recordatorios automáticos de cita.
- Migración por fases de quince años de datos, en paralelo con el sistema antiguo.

## Cómo lo hicimos

- **Mes 1 · Auditoría.** Revisión de la aplicación antigua y de sus datos, y plan para sustituirla centro a centro sin cerrar ninguna agenda.
- **Meses 2-4 · Nueva aplicación.** Agenda multicentro, historial y recordatorios, sincronizados con el sistema antiguo durante la transición.
- **Meses 5-6 · Migración y despliegue.** Migración de los datos por centros, formación del personal de recepción y retirada del sistema antiguo.

## Tecnologías que usamos

- **Angular:** aplicación web de agenda e historial, accesible desde cualquier centro y en remoto.
- **.NET:** backend, recordatorios automáticos y sincronización con el sistema antiguo durante la migración.
- **SQL Server:** base de datos central de pacientes, citas y centros, con control de accesos por perfil.
- **Azure:** alojamiento en región europea, cifrado de los datos de salud y copias de seguridad.
