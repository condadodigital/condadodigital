# Condado Digital

Sitio estático (HTML, CSS y JS, sin build) de **Condado Digital**, el rincón honesto del marketing digital.
Publicado en https://www.condadodigital.cl

## Estructura
Cloudflare Pages publica **solo la carpeta `public/`** (directorio de salida: `public`). Todo lo que está fuera de ella (este README, `borradores/`, `contenido/`, `.gitignore`) queda en el repositorio pero no existe en el sitio.

- `public/`: el sitio completo. `index.html` y demás páginas (incluidas las 5 landings de servicios y `gracias.html`), `styles.css`, `script.js`, los módulos de página, `img/`, `fonts/`, `favicon.svg`, `logo.svg`, `robots.txt`, `sitemap.xml`, `llms.txt`, `404.html`, `_headers` y `_redirects`
  - `styles.css`: sistema de diseño del rediseño 2026 (fuentes locales, cabecera `k-*`, páginas `pg-*`, artículos `ar-*`, El Conde `ec-*`, cookies `ck-*`)
  - `script.js`: script global de todas las páginas: menú móvil, buscador de `/buscar` (agrega cada contenido nuevo al arreglo `INDICE`), aviso y panel de cookies, formulario emergente, botón de El Conde, compartir, «¿Te sirvió este artículo?» y eventos de medición
  - Módulos que se cargan solo en su página: `inicio.js` (intro, pasos, teléfono con chat y calculadora del inicio; los videos con portada `[data-video]` los maneja `script.js`), `calculadoras.js` (las 20 calculadoras de `/calculadoras` y de `/calculadoras/<x>`), `enciclopedia.js` (filtros, buscador y autodiagnóstico), `glosario.js` (pestañas A–Z, filtros, buscador y quiz) y `articulo.js` (índice activo de los artículos)
  - `img/`: avatar.jpg, retrato.webp (foto del fundador en `/acerca#fundador`), logo-condado-digital-512.png (logo cuadrado para el JSON-LD de Organization), manifiesto-2026.mp4 y manifiesto-portada-2026.jpg (video del inicio), og-condado-digital.jpg (imagen para compartir en redes, 1200x630) y `conde/` (El Conde).
  - `fonts/`: Fraunces y DM Sans alojadas en el sitio (antes Google Fonts)
  - `_headers`: caché de Cloudflare Pages (1 año para imágenes, fuentes y SVG)
  - Enciclopedia: `enciclopedia.html` (índice) y 45 artículos de referencia con URL plana (`que-es-el-marketing-digital`, `marketing-tradicional-vs-digital`, `embudo-de-marketing`, `publicidad-pagada-vs-organica`, `analitica-digital`, `marketing-con-ia`, `core-update-google-noviembre-2026`, `chatgpt-ads-chile`, `sitio-web`, `tienda-online`, `crear-sitio-web-con-ia`, `perfil-de-empresa-google`, `whatsapp-business`, `meta-ads-vs-google-ads`, `biblioteca-de-anuncios`, `fechas-comerciales-chile`, `meta-andromeda`, `advantage-plus-meta`, `ai-max-google-ads`, `anuncios-con-ia`, `como-usar-ia-en-marketing`, `agentes-de-ia-marketing`, `ia-para-tu-marca`, `ia-para-redes-sociales`, `meta-business-agent`, `trafico-de-ia-en-ga4`, `agencia-freelance-o-equipo-interno`, `asesoria-de-marketing-digital`, `como-elegir-agencia-marketing-digital`, `brief-para-agencia-de-marketing`, `precio-agencia-marketing-digital`, `cuanto-invertir-en-publicidad-digital`, `cuentas-publicitarias-a-tu-nombre`, `auditoria-de-campanas-publicitarias`, `google-partner-meta-business-partner`, `kpis-para-evaluar-agencia-de-marketing`, `marketing-de-navidad`, `marketing-de-verano`, `plan-de-marketing-2027`, `retail-media-chile`, `tiktok-shop-chile`, `conversiones-en-el-dispositivo-meta`, `google-tag-y-tag-manager`, `aparecer-en-respuestas-de-ia`, `comercio-agentico`). Llevan referencias numeradas, schema Article + FAQPage + BreadcrumbList y su historial de actualizaciones: si cambias un dato, agrega una línea al historial y actualiza `dateModified`
- `DISENO.md`: sistema de diseño (colores, tipografías, componentes y reglas de movimiento). No se publica
- `contenido/`: borradores e investigación de los artículos (no se publica, está en `.gitignore`)
- `scripts/`: verificaciones que no se publican (`auditar-enlaces.mjs` con su `package.json`; `node_modules/` y el reporte no se suben)
- `borradores/`: plantillas y contenido aún no publicado. Está en el repositorio, pero **no se publica** porque está fuera de `public/`

## Cómo publicar
- Cada push a `main` se publica solo en Cloudflare Pages (sin comando de build, directorio de salida `public`). En uno o dos minutos el cambio está en https://www.condadodigital.cl.
- **No hace falta purgar la caché después de un deploy.** Cloudflare no guarda en caché el HTML (se sirve siempre la versión recién publicada), y `styles.css`, `script.js`, `conde.js` y los módulos de página llevan la versión en `?v=`, así que una versión nueva es una URL nueva. Las imágenes, fuentes y SVG se renuevan cambiando el nombre del archivo (ver más abajo en esta sección).
- **Verificación obligatoria antes de publicar: auditoría de clics.** Tiene que terminar con `RESULTADO: 0 errores`, primero en local y después contra la vista previa de la rama:
  ```
  cd scripts && npm install && cd ..        # solo la primera vez: instala playwright-core y usa el Chrome del sistema (no descarga navegadores)
  node scripts/auditar-enlaces.mjs          # sirve public/ con las reglas de Cloudflare Pages (URL sin .html y _redirects)
  node scripts/auditar-enlaces.mjs --base https://<rama>.condadodigital.pages.dev
  ```
  Recorre el sitemap, `/calculadoras`, cada `/calculadoras/<x>` y las páginas de Condado Gadgets a 1440 px y a 390 px (táctil, también con el menú móvil abierto). Hace clic real en cada enlace visible y marca error si el clic queda cancelado, si otro elemento tapa el enlace (con el banner de cookies cerrado y abierto), si un destino interno no responde 200, si falta un `#ancla`, si un botón, pestaña, slider o campo no hace nada, si hay errores de consola o desborde a 390 px. Excepciones que cancelan el clic a propósito y que el script verifica: `.abrir-contacto` (abre el formulario), `.abrir-cookies`, `[data-copiar]`, `[data-compartir]`, `[data-ir-calc]` y `[data-calc]` del hub `/calculadoras`, «Cambiar» del simulador de Meta (`[data-go-set]`, cambia el nivel), las pestañas de letra del glosario (filtran) y las tarjetas de la Enciclopedia en pantalla táctil (el primer toque la destapa y el segundo navega). Los enlaces del reverso de las tarjetas del glosario se prueban después de voltearlas. El reporte queda en `scripts/reporte-enlaces.md` (no se sube). Opciones: `--solo /ruta1,/ruta2`, `--hilos 4`, `--chrome <ruta>`.
- **No uses credenciales guardadas en el equipo** (`~/.zshrc`, variables de entorno, llavero) para ninguna tarea del sitio: ni tokens de Cloudflare ni otros. Si una tarea parece necesitar purgar la caché o usar una credencial, detente y consúltalo con la responsable del sitio.
- Cloudflare quita la extensión `.html`: los enlaces internos, canonical, schema y `sitemap.xml` usan URL sin extensión (por ejemplo, `/glosario`).
- **`lastmod` del sitemap = `dateModified` de la página.** Cuando cambies el contenido de una página (texto, datos, FAQ, referencias o, en un listado, los elementos que muestra), sube su `dateModified` en el JSON-LD y pon esa misma fecha en su `<lastmod>`. Los cambios de plantilla (menú, pie, caja de autor, `?v=`, botones o enlaces «Véase también») no cambian ninguna de las dos fechas. Las páginas sin `dateModified` (inicio, landings, legales) solo cambian su `lastmod` cuando cambia su contenido.
- `/recursos` ya no existe: redirige con 301 a `/calculadoras` (`_redirects`).
- Cuando `/blog` y `/noticias` tengan contenido: quita su `<meta name="robots" content="noindex, follow">` y vuelve a agregarlas a `sitemap.xml`, `llms.txt` y al `INDICE` de `script.js` (el blog también al pie). Para reactivar el contenido que estaba oculto, cópialo desde `borradores/inicio-proximos-articulos.html` y `borradores/blog-filtros-y-articulos.html`: cada bloque indica en qué página y en qué posición va. `/aprendizaje` ya está activa desde el 2 de diciembre de 2026 con las cápsulas en video (indexada, en el sitemap, `llms.txt` y el `INDICE`); `borradores/aprendizaje-capsulas.html` quedó obsoleto.
- No usar la etiqueta «Nuevo» en tarjetas ni artículos, ni en los actuales ni en los futuros.
- Imágenes, fuentes y SVG tienen caché de 1 año: si reemplazas uno, usa un nombre de archivo nuevo y actualiza las referencias. `styles.css`, `script.js`, `conde.js` y los módulos de página llevan una misma versión en su URL (`?v=20261201j`): **cada vez que cambies uno de ellos, sube la versión en todas las páginas y en `script.js`** (que carga `conde.js`), por ejemplo:
  `sed -i '' 's/?v=20261201j/?v=20261201k/g' public/*.html public/calculadoras/*.html public/script.js`
- **Portadas de los artículos de la Enciclopedia** (`public/img/portadas/<slug>/`): se generan desde los originales de Magnific (que no se suben al repositorio) en 4 versiones:
  - `<slug>-computador.webp`: 1920×1080, menos de 200 KB.
  - `<slug>-telefono.webp`: **900×1600**, de unos 30 a 70 KB (calidad 76). No uses 1080×1920: con esa versión el LCP en teléfono pasó de 2,5 s.
  - `<slug>-card.webp`: 1200×675, recorte de la mitad derecha de la de computador, menos de 120 KB (para las tarjetas de `/enciclopedia`).
  - `<slug>-card-v.webp` (720×860, menos de 60 KB) y `<slug>-card-v-360.webp` (360×430, menos de 25 KB): recortes de la de teléfono para el fondo de las tarjetas de `/enciclopedia`, con el objeto principal entre el 45 % y el 85 % de la altura (bajo el título). Van como `<img class="ef-bg">` con `srcset` de las dos. Si el objeto queda a un costado, la tarjeta lleva `object-position` en el `<img>`. Bajo «Pasa el cursor» el contraste debe ser AA: si no se cumple, la tarjeta lleva la clase `ef-vr` y `--vh:<opacidad>` (refuerzo del velo desde el 87 %). Las `-card.webp` ya no se usan en las tarjetas, pero siguen en el repositorio.
  - `<slug>-og.jpg`: 1200×630, mismo recorte, menos de 200 KB; va en `og:image`, `twitter:image` y el `image` del JSON-LD.
  En la página van con `.con-portada` / `.ar-pt` / `.ar-portada` y un `<picture>`: `<source media="(max-width: 760px)">` con la de teléfono (`width="900" height="1600"`) e `<img>` con la de computador (`alt=""`, `aria-hidden`, `fetchpriority="high"`), más dos `<link rel="preload" as="image">` con `media="(max-width: 760px)"` y `media="(min-width: 761px)"`. Ejemplo: `public/sitio-web.html`.
- Archivos internos: no hace falta ocultarlos. Si un archivo no debe publicarse, déjalo fuera de `public/` (por ejemplo, en `borradores/` o `contenido/`). Nunca pongas en `public/` notas, borradores ni archivos de trabajo.
- No dejes notas internas en comentarios HTML de las páginas publicadas: cualquiera puede verlas con «Ver código fuente». Las notas van en `borradores/`, en el README o en `contenido/`.

## Condado Gadgets (herramientas)
- Índice en `/calculadoras` (`public/calculadoras.html`); «Condado Gadgets» del menú lleva ahí y va marcado como página actual en todas las páginas de herramientas.
- Calculadoras individuales en `public/calculadoras/<x>.html` (URL `/calculadoras/<x>`): roas, roi, cpa, cpc, cpm, cpv, cpl, ctr, cvr, frecuencia, hook-rate, hold-rate, er-alcance, er-seguidores, seguidores, guardados, cac, ltv, ltv-cac y ticket. Las anclas antiguas (`/calculadoras#roas`) siguen funcionando en el índice.
- Herramientas con URL plana: `panel-de-crecimiento`, `planificar-inversion`, `pruebas-de-campanas`, `simulador-de-embudo`, `simulador-google-ads`, `simulador-meta-ads`, `simulador-tiktok-ads`, `armador-de-nomenclaturas`, `constructor-de-utm`, `link-de-whatsapp`, `plan-de-medicion` y `checklist-pixel-capi`.
- Recursos propios: `gx.css` (estilos), `gadgets.js` (paneles, planificación, pruebas, nomenclaturas, UTM, WhatsApp, medición y checklist), `simuladores.js` (simuladores de anuncios y de embudo), `gx-conv.js` (eventos `gadget_*`) y `Plantilla-nomenclaturas-Condado-Digital.xlsx`. Llevan la misma versión `?v=` que el resto y se suben con el mismo `sed`.
- Cada página define `window.cdCalcHref` (devuelve `"/calculadoras/"+s`) y `window.cdUtmUrl` (`"/constructor-de-utm"`). Todos los enlaces y recursos usan rutas absolutas desde la raíz, porque las calculadoras están en una subcarpeta.
- El `<body>` lleva `data-gadget="<url sin barra inicial>"`, que es el valor del parámetro `gadget` de los eventos.
- La plantilla de nomenclatura se descarga directo, sin pedir datos: el botón `.cv-dl` de la caja `.gx-cv` lleva `data-gx-dl="plantilla"` y mide `plantilla_descarga`. Ninguna página de herramientas envía nada a Formspree.

## Landings de servicios
- Son 5, con URL plana: `public/paid-media.html`, `public/social-media.html`, `public/mentorias.html`, `public/diseno-web.html` y `public/seo.html`. Usan las clases `pg-*` de `styles.css`.
- `/servicios` (`public/servicios.html`) es la landing general con los 5 servicios; «Servicios» del menú lleva ahí. Cada servicio se enlaza desde las filas del inicio (`/#servicios`), los bloques de `/servicios`, «Otros servicios» de cada landing (que termina en «Ver todos los servicios →»), la columna «Sobre» del pie y el buscador (`INDICE`). Las filas del inicio, los bloques de `/servicios` y el botón del bloque «Hablemos» de los artículos de la Enciclopedia miden `servicio_click` con `ubicacion` (`inicio`, `servicios` o `articulo`), usando `data-servicio-click` y `data-ubicacion`. Todas están en `sitemap.xml` y `llms.txt`.
- Los botones «Cotizar …» y «Hablemos» son elementos `.abrir-contacto` (con `data-servicio="<id>"` cuando corresponde): abren el formulario emergente con ese servicio ya elegido. Los servicios son `paid-media`, `social-media`, `mentorias`, `diseno-web`, `seo` y `diagnostico` (constante `SV` en `script.js`). Sin JavaScript llevan a `/contacto?servicio=<id>`, que también deja el servicio elegido.
- El formulario (emergente y en `/contacto`) envía a Formspree nombre, empresa, correo, teléfono, `autoriza_whatsapp`, servicio, sitio, mensaje, `formulario=asesoria` y `origen`; si el envío sale bien, mide `generate_lead` y **redirige a `/gracias?servicio=<id>`**, que mide `gracias_vista`. `/gracias` es `noindex, nofollow` y no va en `sitemap.xml`.
- Si cambias una pregunta frecuente, cámbiala también en el JSON-LD `FAQPage` de esa página: el texto debe ser idéntico al visible.
- `/servicios/<x>` redirige con 301 a `/<x>` y `/quienes-somos` a `/acerca` (`_redirects`). La sección de servicios del inicio conserva el ancla antigua `#asesorias`. En `/servicios`, el único bloque que abre el formulario es «¿No sabes cuál necesitas?» (servicio `diagnostico`).

## El Conde (asistente guiado)
- Archivos: `public/conde.js` (chat guiado: cotizar, recomendación en 3 preguntas, «¿Qué significa…?» con buscador de los 168 términos, calculadoras y rutas de lectura; se descarga solo al abrirlo), `public/conde-terminos.json` (los términos que busca) e imágenes en `public/img/conde/`. Sus estilos (`ec-*`) están en `styles.css`. El botón y el aviso «¿Te ayudo?» los crea `script.js`. El Conde no aparece en los artículos de la Enciclopedia (clase `sin-conde` en el `<body>`).
- **Cada vez que cambies el glosario** (`public/glosario.html`), regenera los términos de El Conde y publica los dos archivos juntos:
  `node herramientas/generar-conde-terminos.mjs`
  Necesita Node.js 18 o superior. El script avisa cuántos términos escribió; si no encuentra ninguno o falta un dato, se detiene sin tocar el archivo.
- Si cambias `conde.js`, sube la versión como se indica arriba (el `sed` también actualiza la URL de `conde.js` dentro de `script.js`).

## Medición (GTM-NL52B7QZ)
GTM se inserta después del evento `load` (el `gtm.start` y los eventos de `dataLayer` anteriores quedan en cola y se procesan al cargar): así no compite con el contenido inicial y el LCP en celular baja de ~4 s a ~2 s. Si agregas una página, copia el fragmento de GTM de una página existente.

**Fuentes:** no se precargan. Las pilas usan respaldos con métricas ajustadas (`DM Sans Fallback`, `Fraunces Fallback` y `Fraunces H1 Fallback` para el H1 en escritorio) para que el cambio de fuente no mueva el diseño. Si cambias tamaños o pesos del H1 o del párrafo de entrada, vuelve a medir que el hero mida lo mismo con la fuente de respaldo.

Todos los eventos se envían con `dataLayer.push` y respetan el modo de consentimiento (`consent_update`, clave `cd_consentimiento`, 6 meses):
`generate_lead`, `gracias_vista`, `formulario_iniciado`, `servicio_click`, `conde_abierto`, `conde_opcion`, `conde_resultado`, `diagnostico_completado`, `glosario_quiz`, `calculadora_usada`, `calculadora_objetivo`, `embudo_usado`, `camila_paso`, `articulo_util`, `compartir` y `video_reproducido` (al darle play a un video con portada `[data-video]`, con `video` = nombre del archivo sin ruta ni extensión). Condado Gadgets suma `gadget_usado`, `gadget_cta_click`, `plantilla_descarga`, `gadget_descarga` y `sim_archivo_subido`.

## Cómo crear contenido nuevo con las plantillas
Las plantillas están en `borradores/` y usan el mismo encabezado, menú, pie y GTM que el resto del sitio:

| Plantilla | Para qué | Dónde se lista |
|---|---|---|
| `borradores/plantilla-articulo.html` | Artículo del blog (opinión del autor) | `blog.html` |
| `borradores/plantilla-noticia.html` | Noticia con análisis | `noticias.html` |
| `borradores/plantilla-capsula.html` | Cápsula de Aprendizaje (tutorial paso a paso) | `aprendizaje.html` |

1. Copia la plantilla **a `public/`** con el nombre de la URL que quieres, en minúsculas y con guiones (por ejemplo, `cp borradores/plantilla-articulo.html public/como-funciona-meta-ads.html`). Si la dejas dentro de `borradores/`, no se publicará.
2. Borra la línea `<meta name="robots" content="noindex">` y el comentario `PLANTILLA` de arriba.
3. Completa `<title>`, `description`, `og:title`, `og:description`, `og:url` y `canonical` con la URL sin `.html` (`https://www.condadodigital.cl/como-funciona-meta-ads`).
4. Reemplaza todo lo que está entre `[corchetes]`, incluidos el schema (fechas `datePublished` y `dateModified` en formato `2026-11-09T09:00:00-03:00`) y los enlaces a contenido recomendado (`[url-…]`).
5. Borra los comentarios de instrucciones que quedaron en el cuerpo.
6. Agrega el contenido a su página de listado (tabla de arriba), a `public/sitemap.xml`, al arreglo `INDICE` de `public/script.js` y, si es relevante, a `public/llms.txt`.
7. Revísalo en local y publica con commit y push.

## Pendientes
- Las plantillas de `borradores/` (artículo, noticia y cápsula) siguen con el diseño anterior: adáptalas a la cabecera, el pie y las clases nuevas antes de usarlas.
- Política de Privacidad 3.0 (23-11-2026): revisarla con un abogado y, si corresponde, sumar el responsable con RUT.
- Crear `glosario-roas.html`, `glosario-seo.html`, `glosario-sem.html` y `glosario-pixel.html`. Al publicar cada uno, enlázalo donde hoy aparece como texto sin enlace y súmalo al glosario y al buscador:
  - ROAS: `glosario.html` (cuadrícula), `script.js` (`INDICE`), `glosario-cpa.html` y `glosario-ltv.html` (Métricas/Términos relacionados), `preguntas-frecuentes.html` (respuesta «¿Qué es ROAS?»)
  - SEO: `glosario.html`, `script.js`, `glosario-aeo.html` y `glosario-geo.html` (texto y Términos relacionados)
  - SEM: `glosario.html`, `script.js`, `glosario-aeo.html` (Términos relacionados)
  - Pixel: `glosario.html`, `script.js`, `glosario-capi.html` y `glosario-gtm.html` (Términos relacionados)
- Enciclopedia: los datos que no se publicaron por falta de fuente están en `contenido/pendientes-enciclopedia.md` (solo local)
- 28 de noviembre de 2026: revisar si se aprobó la postergación de la Ley 21.719. Si cambió, actualizar chatgpt-ads-chile (Críticas y limitaciones, paso 4 de Cómo aplicarlo y pregunta relacionada) y analitica-digital, con línea en el historial y dateModified.
- Cuando Google dé por terminado el core update de noviembre 2026: actualizar core-update-google-noviembre-2026 (tabla de fechas, pregunta ¿Cuándo termina?, historial y dateModified).
- Revisar Core Web Vitals de campo (PageSpeed) de los artículos 09 a 16 hacia el 13-12-2026.
