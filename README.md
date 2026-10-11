# Granja Carmelita

Sitio web de Granja Carmelita (El Charco, Chihuahua): landing pública con calendario de disponibilidad de solo lectura y panel `/admin` donde los administradores apartan las fechas.

**Stack:** Next.js 16 · React 19 · Prisma 7 + MySQL (adaptador mariadb) · next-themes · Hostinger (Node.js).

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

## Deploy en Hostinger (Business, Node.js)

- Conectar el repositorio de GitHub (rama `main`) en hPanel → Websites → Node.js.
- Build: `npm run build` · Start: `npm start`.
- Variables de entorno: las de `.env.example`, en hPanel (nunca en el código; ver `GIT.md`).
- Después del primer deploy: `npm run db:push` y `npm run admin:create` contra la base de producción.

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
