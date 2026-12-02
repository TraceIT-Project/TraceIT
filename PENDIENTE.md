# Tareas pendientes

Solo lo que falta por hacer. Al terminar una tarea, bórrala de esta lista.

## Antes del lanzamiento

- [ ] **Datos legales de la S.L.** en `src/data/site.ts` (`SITE.legal`): razón social exacta, NIF, domicilio social y datos del Registro Mercantil de Málaga (tomo, folio, hoja e inscripción). Ahora hay datos inventados y salen en el aviso legal, la privacidad y el formulario.
- [ ] **Proyectos de ejemplo** (`src/content/proyectos/`): los 16 son inventados (10 de ellos inspirados en propuestas y oportunidades reales, sin datos que identifiquen a ningún cliente) pero se presentan como trabajos reales, con resultados concretos. Hay que sustituirlos por proyectos reales, presentarlos como «casos tipo» sin cifras de resultados u ocultarlos hasta tenerlos. Afecta también a los textos de la portada («Algunos de los proyectos que hemos desarrollado…») y de la página Proyectos («Trabajamos con acuerdos de confidencialidad…»).
- [ ] **Panel de Web3Forms** (Settings del formulario):
  - Advanced Options → borrado de envíos: **1 año** como máximo (la política de privacidad lo promete).
  - Security Settings → **Basic** con `traceit.es` y `www.traceit.es`.
  - Redirección: vacía o `https://traceit.es/` (ahora tiene el ejemplo `yoursite.com`).
  - Aceptar su acuerdo de encargo del tratamiento (DPA): la privacidad dice que las transferencias fuera de la UE se amparan en él.
- [ ] **Prueba del formulario**: enviar un mensaje desde <https://traceit.es/contacto/> y comprobar que llega a `info@traceit.es` y que «Responder» contesta al remitente.
- [ ] **Revisión legal**: que un asesor revise el aviso legal, la privacidad y las cookies (son una plantilla orientativa).
- [ ] **Textos de «Nosotros»**: confirmar que la misión, el significado del nombre y los valores os representan.

- [ ] **Reserva de reuniones (Cal.com):** crear la cuenta en la versión europea (<https://app.cal.eu>) con `info@traceit.es`, conectar el calendario, crear un evento de 30 minutos con videollamada y pasar el enlace para ponerlo en `bookingUrl` (`src/data/site.ts`). Al activarlo aparecen los botones en la web y Cal.com en la política de privacidad; hay que cambiar la fecha de «Última actualización» de la privacidad.

## Después del lanzamiento

- [ ] **Google Search Console**: verificar `traceit.es`, enviar `https://traceit.es/sitemap-index.xml` y pedir la indexación de la portada (para que Google deje de mostrar el título antiguo).
- [ ] **DMARC del correo** (Cloudflare → DNS → registro TXT `_dmarc`): ahora es `v=DMARC1; p=none`, que solo vigila. Tras unas semanas enviando correos sin problemas, cambiarlo a `v=DMARC1; p=quarantine; rua=mailto:info@traceit.es` para que nadie pueda enviar correos haciéndose pasar por `info@traceit.es`. SPF y DKIM ya están bien configurados.
