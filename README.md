# Granja Carmelita

Sitio web de Granja Carmelita (El Charco, Chihuahua): landing pública con calendario de disponibilidad de solo lectura y panel `/admin` donde los administradores apartan las fechas.

**Stack:** Next.js 16 · React 19 · Prisma 7 + PostgreSQL (adaptador pg, base en Neon) · Upstash Redis (límite de intentos) · next-themes · Vercel.

## Desarrollo local

```bash
npm install
npx prisma generate
npm run dev        # http://localhost:3000
```

Sin `DATABASE_URL` el sitio público funciona con el contenido de ejemplo de `src/content/sitio.ts` (el calendario muestra ocupación ficticia). El panel `/admin` necesita base de datos.

## Base de datos y primer administrador

1. Copia `.env.example` como `.env.local` y llena `DATABASE_URL` y `AUTH_SECRET` (mínimo 32 caracteres: `openssl rand -base64 32`).
2. Crea las tablas y carga los paquetes de ejemplo:
   ```bash
   npm run db:push
   npm run db:seed
   ```
3. Crea un administrador:
   ```bash
   npm run admin:create -- correo@dominio "Nombre"   # pide la contraseña (12 o más)
   ```

Para probar con Postgres en tu PC sin instalar nada: `npx prisma dev -n granja -d` levanta uno local y muestra su `DATABASE_URL`.

## Deploy en Vercel

- En Vercel: *Add New Project* → el repositorio de GitHub. Vercel detecta Next.js; el build es `npm run build` (incluye `prisma generate`).
- Variables de entorno: las de `.env.example`, en *Settings → Environment Variables* (nunca en el código; ver `GIT.md`).
  - `DATABASE_URL`: la URL **pooled** de Neon (la que lleva `-pooler` en el host), para no agotar las conexiones con varias instancias.
  - `NEXT_PUBLIC_SITE_URL`: la dirección pública (`https://….vercel.app` mientras no haya dominio propio). Si falta, el build se detiene.
  - `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`: sin ellas el límite de intentos no se comparte entre instancias.
- Antes del primer uso del panel, desde tu PC con la `DATABASE_URL` de producción en `.env.local`: `npm run db:push` y `npm run admin:create`.
- https: Vercel redirige http a https solo; la cabecera HSTS la pone `next.config.ts`.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Páginas públicas | `src/app/(sitio)/` |
| Panel admin | `src/app/admin/` (acciones en `actions.ts`) |
| API pública | `src/app/api/` |
| Reglas del calendario | `src/lib/disponibilidad.ts` |
| Textos de ejemplo, FAQ, rutas | `src/content/sitio.ts` |
| Aviso de privacidad | `src/content/AvisoIntegral.tsx` |
| Colores (paleta B, claro/oscuro) | `src/app/globals.css` (`:root`) |

Antes de publicar en `main`: buscar `[` en el sitio para encontrar los textos placeholder.
