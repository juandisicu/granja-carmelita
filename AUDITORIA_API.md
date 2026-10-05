# Auditoría de la API — Granja Carmelita

Auditoría tipo Postman de todos los endpoints del sitio, corrida el 2026-10-05 contra el servidor de desarrollo con una base MySQL de prueba.

**Resultado: 39 de 39 pruebas pasan.** Tiempo promedio de respuesta: 43 ms (la más lenta: “Inicio”, 253 ms, incluye compilar la página en modo desarrollo).

La auditoría encontró **3 problemas de seguridad** que ya están corregidos en el commit `361ef78` (detalle abajo). Las pruebas de esta tabla son las de después de la corrección.

## Cómo repetir la auditoría en Postman

1. En Postman: **Import** → elige `docs/postman/granja-carmelita.postman_collection.json`.
2. En la colección, cambia la variable `baseUrl` (por defecto `http://localhost:3000`) por la URL que quieras probar.
3. **Run collection**: cada petición trae su prueba (código esperado). Las de envío tienen límite de 5 cada 10 minutos por IP; si corres la colección dos veces seguidas, algunas darán 429 (es lo correcto).
4. Las pruebas usan el mes 2026-11; cuando ese mes ya haya pasado, cámbialo en las peticiones de disponibilidad y solicitudes.

## Endpoints

| Endpoint | Método | Qué hace | Protección |
| --- | --- | --- | --- |
| `/api/servicios` | GET | Lista los paquetes visibles | Pública, solo lectura |
| `/api/disponibilidad` | GET | Días libres/ocupados de un mes para un paquete | Valida mes (AAAA-MM, hasta 18 meses) y paquete |
| `/api/solicitudes` | POST | El visitante pide una fecha | Zod, honeypot, límite 5/10 min por IP, solo JSON |
| `/api/testimonios` | GET, POST | Reseñas publicadas / enviar reseña (queda pendiente) | Zod, honeypot, límite 3/10 min, solo JSON |
| `/api/arco` | POST | Solicitud de derechos ARCO (LFPDPPP) | Zod, honeypot, límite 3/10 min, solo JSON |
| `/admin/*` | — | Panel | Cookie JWT httpOnly de 8 h, verificada en el proxy y en cada página/acción |

## Resultados

### Servicios

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Listar paquetes | `GET /api/servicios` | 200 | 200 | 96 ms | Pasa |
| 2 | Método no permitido (POST) | `POST /api/servicios` | 405 | 405 | 19 ms | Pasa |

### Disponibilidad

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | Mes y paquete válidos | `GET /api/disponibilidad?mes=2026-11&servicio=nogal` | 200 | 200 | 40 ms | Pasa |
| 4 | Sin parámetros (mes actual, primer paquete) | `GET /api/disponibilidad` | 200 | 200 | 30 ms | Pasa |
| 5 | Mes con formato inválido | `GET /api/disponibilidad?mes=2026-13` | 400 | 400 | 13 ms | Pasa |
| 6 | Mes en el pasado | `GET /api/disponibilidad?mes=2020-01` | 400 | 400 | 14 ms | Pasa |
| 7 | Mes a más de 18 meses | `GET /api/disponibilidad?mes=2030-01` | 400 | 400 | 15 ms | Pasa |
| 8 | Paquete inexistente | `GET /api/disponibilidad?mes=2026-11&servicio=no-existe` | 404 | 404 | 17 ms | Pasa |
| 9 | Intento de inyección SQL en servicio | `GET /api/disponibilidad?mes=2026-11&servicio=nogal' OR '1'='1` | 404 | 404 | 21 ms | Pasa |

### Solicitudes

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | Solicitud válida | `POST /api/solicitudes` | 201 | 201 | 49 ms | Pasa |
| 11 | Sin aceptar aviso de privacidad | `POST /api/solicitudes` | 422 | 422 | 17 ms | Pasa |
| 12 | Teléfono inválido | `POST /api/solicitudes` | 422 | 422 | 16 ms | Pasa |
| 13 | Correo inválido | `POST /api/solicitudes` | 422 | 422 | 18 ms | Pasa |
| 14 | Fecha imposible (31 feb) | `POST /api/solicitudes` | 422 | 422 | 16 ms | Pasa |
| 15 | Personas fuera de rango (9999) | `POST /api/solicitudes` | 422 | 422 | 18 ms | Pasa |
| 16 | Mensaje demasiado largo (5000) | `POST /api/solicitudes` | 422 | 422 | 16 ms | Pasa |
| 17 | Cuerpo vacío | `POST /api/solicitudes` | 422 | 422 | 17 ms | Pasa |
| 18 | JSON mal formado | `POST /api/solicitudes` | 422 | 422 | 16 ms | Pasa |
| 19 | Honeypot lleno (bot) _(Responde ok sin guardar, para no avisarle al bot.)_ | `POST /api/solicitudes` | 200 | 200 | 16 ms | Pasa |
| 20 | HTML en el nombre (XSS) _(Se guarda como texto; React lo escapa al mostrarlo en /admin.)_ | `POST /api/solicitudes` | 201 | 201 | 31 ms | Pasa |
| 21 | Método no permitido (GET) | `GET /api/solicitudes` | 405 | 405 | 12 ms | Pasa |

### Reseñas

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 22 | Listar reseñas publicadas (sin datos personales) | `GET /api/testimonios` | 200 | 200 | 25 ms | Pasa |
| 23 | Reseña válida (queda pendiente) | `POST /api/testimonios` | 201 | 201 | 27 ms | Pasa |
| 24 | Estrellas fuera de rango (6) | `POST /api/testimonios` | 422 | 422 | 22 ms | Pasa |
| 25 | Texto muy corto | `POST /api/testimonios` | 422 | 422 | 34 ms | Pasa |
| 26 | Sin aceptar aviso | `POST /api/testimonios` | 422 | 422 | 16 ms | Pasa |

### ARCO

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 27 | Solicitud ARCO válida | `POST /api/arco` | 201 | 201 | 27 ms | Pasa |
| 28 | Tipo de derecho inválido | `POST /api/arco` | 422 | 422 | 17 ms | Pasa |
| 29 | Correo faltante | `POST /api/arco` | 422 | 422 | 17 ms | Pasa |

### Panel

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 30 | /admin sin sesión | `GET /admin` | 307 | 307 | 12 ms | Pasa |
| 31 | /admin/contenido sin sesión | `GET /admin/contenido` | 307 | 307 | 11 ms | Pasa |
| 32 | /admin con cookie falsificada | `GET /admin` | 307 | 307 | 12 ms | Pasa |
| 33 | Página de login | `GET /admin/login` | 200 | 200 | 94 ms | Pasa |

### Sitio

| # | Prueba | Método y ruta | Esperado | Obtenido | Tiempo | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 34 | Inicio | `GET /` | 200 | 200 | 253 ms | Pasa |
| 35 | Paquete existente | `GET /servicios/nogal` | 200 | 200 | 229 ms | Pasa |
| 36 | Paquete eliminado (escolar) | `GET /servicios/escolar` | 404 | 404 | 196 ms | Pasa |
| 37 | Política de cookies | `GET /cookies` | 200 | 200 | 122 ms | Pasa |
| 38 | robots.txt | `GET /robots.txt` | 200 | 200 | 16 ms | Pasa |
| 39 | sitemap.xml | `GET /sitemap.xml` | 200 | 200 | 22 ms | Pasa |

## Pruebas de seguridad

| Prueba | Resultado | Estado |
| --- | --- | --- |
| Límite de envíos: 6 solicitudes seguidas desde la misma IP | 201, 201, 201, 201, 201, 429 | La 6a se bloquea con 429 |
| Evasión del límite cambiando `x-forwarded-for` | 201, 201, 201, 201, 201, 429 | **Corregido**: antes las 6 pasaban (201) |
| Solicitud desde otro sitio con `Content-Type: text/plain` (CSRF) | 422 | **Corregido**: antes se guardaba (201) |
| Fecha imposible (31 de febrero) | 422 | **Corregido**: antes se guardaba como 3 de marzo |
| Intento de inyección SQL en `servicio` | 404 | Prisma usa consultas parametrizadas |
| HTML/JS en el nombre (XSS) | Se guarda como texto | React lo escapa al mostrarlo |
| Cookie de sesión falsificada | Redirige al login | Firma JWT verificada |
| Respuestas de reseñas sin teléfono ni correo | Sí | Solo se exponen nombre, texto, estrellas y origen |

### Encabezados de seguridad (página de inicio)

| Encabezado | Valor |
| --- | --- |
| `x-content-type-options` | `nosniff` |
| `x-frame-options` | `DENY` |
| `referrer-policy` | `strict-origin-when-cross-origin` |
| `permissions-policy` | `camera=(), microphone=(), geolocation=(), interest-cohort=()` |
| `strict-transport-security` | `max-age=31536000; includeSubDomains` |
| `content-security-policy` | **No se envía** (ver recomendaciones) |
| `x-powered-by` | No se envía (bien: no revela que es Next.js) |

## Problemas encontrados y corregidos

1. **El límite de envíos se podía evadir.** La IP se tomaba del primer valor de `x-forwarded-for`, que el visitante puede inventar. Un bot podía mandar solicitudes sin límite. Ahora se toma el último valor, que agrega el proxy del hosting. Archivo: `src/lib/peticion.ts` (y el login del panel en `src/app/admin/actions.ts`).
2. **Otro sitio podía crear solicitudes a nombre de un visitante (CSRF).** La API aceptaba cuerpos `text/plain`, que un formulario de cualquier página puede mandar sin permiso del navegador. Ahora solo acepta `application/json`. Archivo: `src/lib/peticion.ts`.
3. **Se aceptaban fechas que no existen** (`2026-02-31`); la base las guardaba como otro día. Ahora se valida que el día exista. Archivo: `src/lib/fechas.ts`.

Cómo revertir estas correcciones (no recomendado): `git revert --no-edit 361ef78`.

## Recomendaciones pendientes

| Prioridad | Recomendación | Por qué |
| --- | --- | --- |
| Media | Agregar `Content-Security-Policy` con nonce | Segunda barrera contra XSS. Requiere configurar el nonce en `proxy.ts` para los scripts de Next; conviene hacerlo con el dominio final. |
| Media | Confirmar en Hostinger que su proxy agrega la IP real al final de `x-forwarded-for` | La corrección del límite de envíos depende de eso. Probar con `/api/solicitudes` ya publicado. |
| Baja | Guardar el límite de envíos en la base o en Redis | Hoy vive en la memoria del servidor: se reinicia al redeployar y no se comparte si hubiera varias instancias. |
| Baja | Avisar por correo cuando falle el envío de correo (SMTP) | Hoy solo queda en el log; si SMTP falla, la solicitud se guarda pero nadie se entera hasta abrir el panel. |
| Baja | Poner `npm run env:check` en el deploy | Detecta variables faltantes antes de publicar. |
