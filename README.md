# TraceIT — Web corporativa

Web de TraceIT (desarrollo de software a medida, Málaga), construida con [Astro 7](https://astro.build). Genera HTML estático: sin frameworks de JavaScript en el navegador, ~7 KB de JS propio, CSS incrustado en cada página e imágenes optimizadas automáticamente.

Páginas: Inicio, Servicios, Proyectos (listado con filtros y una página por proyecto), Cómo trabajamos, Nosotros, Contacto, Aviso legal, Privacidad, Cookies y 404.

## Requisitos

- Node.js 22.23.4 o superior (GitHub Actions usa la 24)

## Comandos

| Comando           | Qué hace                                                |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Instala las dependencias                                |
| `npm run dev`     | Servidor de desarrollo en `http://localhost:4321`       |
| `npm run build`   | Genera la web final en `dist/`                          |
| `npm run preview` | Sirve `dist/` en local para revisarla antes de publicar |

## Estructura

```text
brand/                  Kit de marca en vectorial (no se publica en la web)
public/                 Archivos servidos tal cual: logos, favicon, fuentes, robots.txt, _headers
src/
  assets/photos/        Fotos originales (Astro genera las versiones WebP)
  components/           Piezas reutilizables (cabecera, pie, tarjetas, sectores…)
  content/proyectos/    Un archivo Markdown por proyecto
  data/
    site.ts             Datos de contacto, legales, menú y tecnologías
    equipo.ts           Socios fundadores: área, trayectoria, LinkedIn y foto
    icons.json          Iconos y logotipos de tecnologías usados en la web
    mark-paths.json     Contornos del símbolo animado del fondo
  layouts/Base.astro    Estructura común: <head>, cabecera, pie y metadatos
  pages/                Una página por archivo (la ruta es el nombre)
  scripts/main.js       Interacciones: menú, animaciones, pestañas, formulario
  styles/global.css     Estilos y variables de diseño
worker/index.js         Worker de Cloudflare: redirige www a traceit.es
```

## Dónde se edita cada cosa

| Qué                                                            | Dónde                                         |
| -------------------------------------------------------------- | --------------------------------------------- |
| Email, teléfono, LinkedIn, datos legales, clave del formulario | `src/data/site.ts` (`SITE`)                   |
| Enlace de reservas de reuniones (Cal.com)                      | `src/data/site.ts` (`SITE.bookingUrl`)        |
| Menú y enlaces de servicios del pie                            | `src/data/site.ts` (`NAV`, `SERVICE_LINKS`)   |
| Tecnologías (carrusel de la portada y sección de Servicios)    | `src/data/site.ts` (`TECH`)                   |
| Proyectos                                                      | `src/content/proyectos/*.md`                  |
| Formación en IA (niveles, temarios, casos, preguntas)          | `src/data/formacion.ts`                       |
| Socios fundadores y sus fotos (página Nosotros)                | `src/data/equipo.ts` (`SOCIOS`)               |
| Sectores de la portada                                         | `src/components/Sectors.astro`                |
| Preguntas frecuentes                                           | `src/pages/index.astro` (`faqs`)              |
| Textos de cada página                                          | `src/pages/*.astro`                           |
| Colores, tipografías y estilos                                 | `src/styles/global.css` (variables al inicio) |

### Añadir o cambiar un proyecto

Cada proyecto es un archivo Markdown en `src/content/proyectos/`. El nombre del archivo es su URL (`logistica.md` → `/proyectos/logistica/`). Copia uno existente y cambia:

- `title`, `sector`, `summary`: título, sector del cliente y resumen.
- `categories`: tipos para los filtros (`ia`, `datos`, `web`, `movil`, `intranet`, `dashboard`, `integracion`, `modernizacion`).
- `tags`: etiquetas visibles sobre la foto.
- `cover` y `coverAlt`: foto (en `src/assets/photos/`) y su descripción.
- `metrics` (máx. 2, en la tarjeta) y `results` (máx. 3, en la página del proyecto).
- `challenge`, `solution`, `stack` y, opcionalmente, `duration`.
- `featured: true` para que aparezca en la portada (se muestran los 3 primeros según `order`).
- Debajo del bloque `---`, el texto libre en Markdown con tres apartados: "Qué construimos", "Cómo lo hicimos" (fases) y "Tecnologías que usamos" (cada tecnología y para qué se usó).

Si falta un campo o tiene un formato incorrecto, `npm run build` avisa del error.

### Sectores

Cada sector de `src/components/Sectors.astro` tiene foto, textos, un proyecto relacionado opcional (`project`) y un punto de enfoque (`focus`). El enfoque indica qué parte de la foto queda visible al recortarla: por ejemplo, `"70% 40%"` desplaza el encuadre a la derecha y un poco hacia arriba.

### Tecnologías e iconos

Cada tecnología de `TECH` indica su nombre, su logotipo (`icon`) y su color oficial (`color`), que se usa en las baldosas. Si el número de tecnologías no completa la última fila de 3, se añade sola una baldosa de contacto.

Los iconos están en `src/data/icons.json`: las claves `i-*` son iconos de interfaz de [Lucide](https://lucide.dev) y las `t-*`, logotipos de tecnologías. Para añadir uno, copia el contenido del SVG (lo que va dentro de `<svg>…</svg>`) en una entrada nueva con su `viewBox`. Los logos de un solo color deben ir sin `fill` para que tomen el color de su baldosa.

## Marca y logos

- `brand/`: logo completo con subtítulo (en versión para fondo claro y para fondo oscuro) y símbolo, en vectorial. El kit oficial completo (horizontal, vertical, icono, letras, perfil y favicons, en SVG y PNG) está aparte, fuera del repositorio.
- `public/img/logo.svg` y `logo-light.svg`: logo sin subtítulo usado en la web, con el texto centrado verticalmente respecto al símbolo. Las versiones para fondo oscuro usan el turquesa claro `#2FD0BC` para que se lean bien.
- `public/img/simbolo-macizo-light.svg`: símbolo macizo para tamaños pequeños (menos de ~32 px), donde el de contorno queda demasiado fino.
- `public/favicon.svg`, `favicon.ico`, `favicon-16/32/48.png`, `apple-touch-icon.png` e `img/icon-*.png`: iconos del navegador y de la app (símbolo macizo del kit oficial).
- `public/img/og-image.jpg`: imagen que aparece al compartir la web en redes sociales.
- `src/data/mark-paths.json`: contornos del símbolo que se dibuja animado en el fondo de las portadas.

Colores de marca: azul `#00315B` y turquesa `#00AD9A`.

## Formulario de contacto (Web3Forms)

1. Regístrate gratis en <https://web3forms.com> con el email donde quieres recibir los mensajes.
2. Copia la _Access Key_ que te envían.
3. Pégala en `web3formsKey` dentro de `src/data/site.ts` y vuelve a compilar.

Mientras la clave empiece por `TU_`, el formulario abre el programa de correo del visitante con el mensaje ya preparado, para que ningún contacto se pierda.

Ajustes recomendados en el panel de Web3Forms:

- **Destinatario:** `info@traceit.es`.
- **Redirección:** vacía o `https://traceit.es/` (solo se usa si el visitante no tiene JavaScript).
- **Seguridad:** "Basic" con `traceit.es` y `www.traceit.es` (el formulario deja de funcionar en `localhost`).
- **Borrado de envíos:** 1 año como máximo, que es lo que promete la política de privacidad.

Si cambias de proveedor de formularios, de alojamiento o de correo, actualiza el apartado "Destinatarios" de `src/pages/privacidad.astro`.

## Publicar la web

La web está publicada en **Cloudflare** (Worker `traceit`, configurado en `wrangler.jsonc`) con el dominio `traceit.es`. Sirve los archivos estáticos de `dist/`. El Worker (`worker/index.js`) solo se ejecuta al pedir páginas, no imágenes, fuentes ni scripts, y redirige `www.traceit.es` a `traceit.es` con una redirección permanente (301).

- **Automático:** cada `git push` a `main` compila y publica la web con GitHub Actions (`.github/workflows/deploy.yml`). Necesita el secreto `CLOUDFLARE_API_TOKEN` en el repositorio (token de Cloudflare con la plantilla "Edit Cloudflare Workers").
- **Manual:** `npm run build` y después `npx wrangler deploy` (con la sesión de Cloudflare iniciada mediante `npx wrangler login`).

`public/_headers` añade cabeceras de seguridad a todas las páginas (HTTPS obligatorio con HSTS, política de seguridad de contenido que solo permite enviar el formulario a Web3Forms, bloqueo de iframes) y caché de larga duración a `/_astro/` (archivos con hash) y `/fonts/`. La política de seguridad de contenido solo permite recursos del propio dominio. Si se añade un servicio externo (analítica, chat, vídeos…), hay que añadir su dominio a la directiva correspondiente de `Content-Security-Policy` (`script-src`, `connect-src`, `img-src`, `frame-src`…). El único script en línea, que está en `src/layouts/Base.astro`, está autorizado por su hash en `script-src`: si se cambia, hay que recalcularlo.

Opción **hosting tradicional** (FTP): ejecuta `npm run build` y sube el contenido de `dist/` a la raíz del dominio. En servidores Apache, añade un `.htaccess` con `ErrorDocument 404 /404.html` para usar la página de error propia.

## Textos legales

El aviso legal, la privacidad y la política de cookies (`src/pages/`) describen la web tal como es hoy: sin cookies ni analítica, con Web3Forms, Cloudflare, Hostinger, Cal.com y Google (Calendar y Meet, para las reuniones reservadas) como proveedores. Si eso cambia (por ejemplo, al añadir Google Analytics), hay que actualizar la política de cookies y la de privacidad, añadir un banner de consentimiento y cambiar la fecha de "Última actualización".

## Créditos

- Fotografías: [Unsplash](https://unsplash.com) (licencia Unsplash, uso comercial permitido).
- Iconos: [Lucide](https://lucide.dev) (ISC).
- Logotipos de tecnologías: [Simple Icons](https://simpleicons.org) (CC0), [Devicon](https://devicon.dev) (MIT) y [SVG Logos](https://github.com/gilbarbara/logos) (CC0). Las marcas pertenecen a sus respectivos titulares.
- Tipografías: [Sora](https://fonts.google.com/specimen/Sora) y [Geist](https://vercel.com/font) (SIL Open Font License), alojadas en el propio servidor.
