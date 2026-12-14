# Bitácora de mejoras — 5 de octubre de 2026

Todo quedó en la rama `dev`, un commit por cambio, sin subir a GitHub. Cada cambio se puede quitar por separado con `git revert` (crea un commit nuevo que lo deshace; no borra historia).

**Resumen:** panel para editar el sitio, popup y página de cookies, variables en `.env`, 4 componentes de React Bits, optimización con headers y SEO, y una auditoría de la API que encontró y corrigió 3 fallas de seguridad.

## Lo que tienes que hacer tú

- [ ] **En la base real (Postgres en Neon desde el cambio a Vercel del 2026-12-13; antes era Hostinger), correr `npm run db:push`.** El panel de contenido usa una tabla nueva (`contenido`). Sin ella el sitio no se cae (usa los textos de respaldo), pero guardar en el panel daría error.
- [ ] Revisar `npm run env:check`: dice qué variables faltan. Hoy faltan `DATABASE_URL`, `AUTH_SECRET` y `NEXT_PUBLIC_WHATSAPP`.
- [ ] Creé `.env.local` (no se sube a git) con los valores públicos y los secretos vacíos.
- [ ] Ver la sección “Recomendaciones pendientes” de [AUDITORIA_API.md](AUDITORIA_API.md).

## Cambios

| # | Commit | Qué se hizo | Dónde verlo |
| --- | --- | --- | --- |
| 1 | `87665f5` | Panel **Contenido** y **Galería** en el admin | `/admin/contenido`, `/admin/galeria` |
| 2 | `62595f4` | Nuevo popup de cookies con enlaces y página **Política de cookies** | Primera visita al sitio, `/cookies`, pie de página |
| 3 | `7aa57b7` | Correo y pin del mapa a variables de entorno + `npm run env:check` | `.env.example`, `src/lib/public.ts` |
| 4 | `88f65f6` | Grano de película sutil en todo el sitio (React Bits: **Noise**) | Todo el sitio, se nota en fondos lisos |
| 5 | `a8a7a10` | Luz que sigue al cursor en las reseñas (React Bits: **SpotlightCard**) | Sección Reseñas, pasando el mouse |
| 6 | `fbef78f` | Destello sobre las fotos de los paquetes (React Bits: **GlareHover**) | Slider de paquetes, pasando el mouse |
| 7 | `384ddf1` | Borde con destello en “Ver fechas disponibles” (React Bits: **StarBorder**) | Portada |
| 8 | `fcdbd34` | Headers de seguridad y caché, `robots.txt` y `sitemap.xml` | `/robots.txt`, `/sitemap.xml` |
| 9 | `361ef78` | 3 correcciones de seguridad que encontró la auditoría | Ver [AUDITORIA_API.md](AUDITORIA_API.md) |
| 10 | `9eec2c6` | Auditoría tipo Postman + colección importable | [AUDITORIA_API.md](AUDITORIA_API.md), `docs/postman/` |
| 11 | `1b9beb8` | **Se quitó** el grano de película (#4): ensuciaba la vista | — |
| 12 | `f915cb8` | Videos y fotos reales de la granja | Portada, Nuestra historia, Galería, Cómo llegar |
| 13 | `c5d654c` | Galería en pestañas **Fotos / Videos** | Galería |
| 14 | `f8046dc` | Visor de fotos: tocar una foto pausa el muro y la abre en grande; botón “Pausar movimiento” | Galería → pestaña Fotos |
| 15 | `7266d84` | Logos de línea de cada paquete (ver [LOGOS_PAQUETES.md](LOGOS_PAQUETES.md)) | Slider de paquetes y ficha |
| 16 | `a95e4c3` | Logo de la ardilla en la barra, el pie, el panel y como favicon | Todo el sitio |

### 1. Panel de contenido y galería

Ahora el cliente puede cambiar desde el admin, sin tocar código:

- **Portada:** lema, título, frase en cursiva y texto.
- **Nuestra historia:** párrafos (con `**negritas**`), firma y cargo.
- **Números** de “Por qué Carmelita”.
- **Preguntas frecuentes.**
- **Cómo llegar:** dirección, rutas y notas.
- **Galería:** lista de fotos del muro animado.

Cada sección tiene “Restaurar textos originales”. Si una sección nunca se ha guardado, el sitio usa los textos de `src/content/sitio.ts`. Paquetes, extras y reseñas ya se editaban antes en sus propias páginas del admin.

Lo probé de punta a punta con una base de prueba: guardar, que se vea en el inicio, que rechace datos mal escritos, restaurar, y que sin sesión redirija al login. Corregí además el número “5 paquetes” a “4 paquetes”, que había quedado mal al quitar el Escolar.

### 2. Cookies

El popup dice “Tu privacidad” y enlaza a la **Política de cookies** (`/cookies`) y al **Aviso de privacidad**. Tiene dos botones: “Aceptar todas” y “Solo necesarias”.

La página `/cookies` lista cada cookie del sitio (`cookies`, `tema`, `gc_admin`) y los servicios de terceros (Google Maps, WhatsApp, Instagram), con enlace a la política de cada uno.

En el pie de página hay ahora “Política de cookies” y “Preferencias de cookies”; este último vuelve a abrir el popup.

### 3. Variables de entorno

El correo de contacto estaba escrito en el código; ahora es `NEXT_PUBLIC_CONTACT_EMAIL`. El pin del mapa ya era variable, pero se leía directo en un componente; ahora todo lo público se lee en `src/lib/public.ts`.

Los secretos (base de datos, sesión, SMTP) ya estaban solo en variables de servidor. Revisé que ninguno use `NEXT_PUBLIC_`.

`npm run env:check` muestra qué variables faltan sin imprimir sus valores, y falla si alguna variable pública tiene nombre de secreto.

### 4–7. Componentes de React Bits

Elegí los que dan acabado premium sin agregar librerías pesadas: ninguno suma dependencias nuevas. Todos usan los colores del sitio, funcionan en modo oscuro y respetan “reducir movimiento”.

- **Noise:** el original redibuja un millón de píxeles cada dos cuadros. Mi versión genera 6 cuadros chicos una sola vez y los alterna. Lo medí: el cuadro más lento tarda 6 ms, así que no afecta la fluidez.
- **SpotlightCard:** luz rosa suave que sigue al mouse dentro de cada reseña.
- **GlareHover:** un destello cruza la foto del paquete al pasar el mouse por la tarjeta.
- **StarBorder:** un brillo recorre el borde del botón principal de la portada.

Revisé otros que dan más “wow”, como BlurText, ShinyText o ScrollVelocity, pero necesitan la librería `motion` (~30 KB). Los dejé para que tú decidas.

### 8. Optimización

Mediciones en producción (`next build` + `next start`):

| Prueba | Primer contenido | Elemento principal (LCP) | Saltos de diseño (CLS) | Peso total | JS |
| --- | --- | --- | --- | --- | --- |
| Escritorio | 0.3 s | 0.3 s | 0 | 458 KB | 148 KB |
| Celular, 4G lento y CPU 4× más lento | 1.7 s | 2.4 s | 0.002 | 417 KB | 148 KB |

Google considera bueno un LCP menor a 2.5 s y un CLS menor a 0.1. Las fotos ya eran WebP de 33–42 KB y los bloques grandes de JS son React y Next, así que no había mucho que recortar ahí.

Lo que agregué:

- Headers de seguridad: `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y HSTS.
- Caché de 7 días para las fotos de `/paquetes` y `/galeria`.
- `no-store` y `noindex` para el panel.
- `robots.txt`, que bloquea `/admin` y `/api`.
- `sitemap.xml` con todas las páginas y los paquetes.

### 9–10. Auditoría

Corrí 39 pruebas tipo Postman contra todos los endpoints y las 39 pasan. Encontré y corregí tres fallas:

1. El límite de envíos se podía saltar inventando el encabezado de IP.
2. Otro sitio podía mandar solicitudes falsas (CSRF).
3. Se aceptaban fechas imposibles como el 31 de febrero.

Detalle completo, encabezados y recomendaciones en [AUDITORIA_API.md](AUDITORIA_API.md). La colección para importar en Postman está en `docs/postman/`.

### 12. Videos y fotos de la granja

| Material | Dónde quedó |
| --- | --- |
| Video del cuatrimoto entre nogales (16 s en bucle) | **Fondo de la portada**: es lo primero que se ve |
| Video de la palapa con la familia (13 s) | **Primer elemento de la Galería**, en grande, con texto encima |
| Video de la llegada (16 s) | **Cómo llegar**, junto a las rutas |
| Retrato de la señora con collar de perlas | **Nuestra historia**, en el lugar que esperaba la foto de Doña Carmen |
| 3 fotos antiguas de la familia + 7 cuadros fijos de los videos | **Muro animado de la Galería** (reemplazan los flyers de los paquetes) |

- Los videos pasaron de 30 MB a unos 7 MB en total: sin audio, H.264 y una versión de 1.2 MB para celular en la portada.
- Mientras carga el video, primero se ve una imagen fija liviana.
- Si el visitante tiene activado “reducir movimiento” o “ahorro de datos”, no se descarga ningún video.
- Los videos se pausan cuando salen de pantalla.
- La carpeta original `public/fotos granja/` (30 MB) quedó fuera de git; las versiones optimizadas están en `public/video/` y `public/galeria/`.
- El logo (`logo-granja-carmelita.webp`) todavía no se usa.

## Cómo revertir

Antes de empezar, `git status` debe salir limpio. Después de revertir, corre `npx tsc --noEmit` y `npm run dev` para revisar.

| Para quitar… | Comando |
| --- | --- |
| Visor de fotos y botón de pausa | `git revert --no-edit f8046dc` |
| Pestañas Fotos / Videos (quitar antes el visor) | `git revert --no-edit f8046dc c5d654c` |
| Videos y fotos de la granja | (quitar antes visor y pestañas: `git revert --no-edit f8046dc c5d654c f915cb8`) |
| Grano de película | Ya se quitó (`1b9beb8`) |
| Luz en reseñas | `git revert --no-edit a8a7a10` |
| Destello en fotos de paquetes | `git revert --no-edit fbef78f` |
| Borde con destello en el botón | `git revert --no-edit 384ddf1` |
| Headers, robots y sitemap | `git revert --no-edit fcdbd34` |
| Correcciones de seguridad (no recomendado) | `git revert --no-edit 361ef78` |
| Auditoría (solo documentos) | `git revert --no-edit 9eec2c6` |
| Variables de entorno | `git revert --no-edit 7aa57b7` |
| Popup y página de cookies | `git revert --no-edit 7aa57b7 62595f4` |
| Panel de contenido y galería | `git revert --no-edit 7aa57b7 87665f5` |
| **Todo lo de esta noche** | `git revert --no-edit f8046dc c5d654c f915cb8 9eec2c6 361ef78 fcdbd34 384ddf1 fbef78f a8a7a10 7aa57b7 62595f4 87665f5` (el grano ya está quitado) |

Cookies y panel de contenido se revierten **junto con** `7aa57b7`, porque ese commit tocó después los mismos archivos. Si se revierten solos, Git marca conflicto. Probé cada comando de la tabla en una copia aparte del proyecto y ninguno da conflicto.

Al revertir el panel de contenido, la tabla `contenido` se queda en la base de datos sin usarse. No estorba, y se puede borrar con `DROP TABLE contenido;`.

Para volver a poner algo que revertiste, revierte el commit del revert (su hash sale en `git log --oneline`). Los cambios anteriores (DriftWall y PeekRating) siguen documentados en [COMO_REVERTIR.md](COMO_REVERTIR.md).

## Auditoría “vibecoded” (rama `fix/diseno-auditoria`, commit `a0df0cc`)

De [AUDITORIA_VIBECODED.md](AUDITORIA_VIBECODED.md) se aplicó solo lo que pediste. Componentes, animaciones e itálicas no se tocaron.

| Cambio | Antes | Ahora |
| --- | --- | --- |
| Tipografía | Fraunces + Inter | **Young Serif** (títulos, aire de letrero antiguo) + **Work Sans** (texto). Young Serif no tiene itálica: las frases que iban en itálica ahora van rectas. |
| Modo oscuro | Bordes 1.3:1 y líneas 2.9:1 (casi invisibles) | Bordes `#7D6772` (3.3:1) y líneas `#6E8C76` (4:1 o más) |
| Botón “Conocer los paquetes” | Vidrio esmerilado (blur) | Contorno blanco sólido; al pasar el mouse se rellena de blanco |
| Espaciado | 17 valores distintos | Escala `--sp-4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128` en todos los rellenos, márgenes y separaciones; sin márgenes escritos directo en los componentes del sitio |
| Contacto | Tres cajas iguales con ícono | Bloque vino con el botón de WhatsApp (el canal principal) y una lista de texto con Instagram, correo y ubicación |

Para verlo: `git switch fix/diseno-auditoria` y `npm run dev`. Para pasarlo a `dev`: `git switch dev` y `git merge fix/diseno-auditoria`. Si no te gusta, basta con no unir la rama; `dev` sigue como estaba.

