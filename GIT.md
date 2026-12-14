# Git — Granja Carmelita

Guía de cómo trabajamos con git en este proyecto. **Lee la sección 1 antes de tu primer commit.**

---

## 1. Reglas de seguridad (obligatorias)

### 1.1 Las claves API nunca van en el código
- ❌ **Prohibido** escribir claves, contraseñas, tokens o URLs con contraseña dentro de archivos `.js`, `.ts`, `.tsx`, `.json`, `.md`, etc.
- ✅ Todo secreto vive en **variables de entorno** (variables globales del sistema):
  - **Local:** archivo `.env.local` (ignorado por git).
  - **Producción (Vercel):** el proyecto en Vercel → *Settings* → *Environment Variables*.
  - **GitHub Actions** (si se usa): Settings → Secrets and variables → Actions.
- En el código se leen así, **solo en el servidor** (API routes, server components, server actions):
  ```ts
  const dbUrl = process.env.DATABASE_URL;
  ```
- Centralizar la lectura en un solo archivo, `src/lib/env.ts`, que valide que existan al arrancar:
  ```ts
  // src/lib/env.ts  — solo importar desde código de servidor
  import 'server-only';
  function required(name: string) {
    const v = process.env[name];
    if (!v) throw new Error(`Falta la variable de entorno ${name}`);
    return v;
  }
  export const env = {
    DATABASE_URL: required('DATABASE_URL'),
    AUTH_SECRET:  required('AUTH_SECRET'),
    SMTP_HOST:    required('SMTP_HOST'),
    SMTP_PORT:    Number(process.env.SMTP_PORT ?? 465),
    SMTP_USER:    required('SMTP_USER'),
    SMTP_PASS:    required('SMTP_PASS'),
  };
  ```

### 1.2 `NEXT_PUBLIC_` = visible para todos
- Next.js inyecta en el navegador cualquier variable que empiece con `NEXT_PUBLIC_`. Cualquiera la puede ver con "Ver código fuente".
- Solo usar `NEXT_PUBLIC_` para datos públicos: URL del sitio, número de WhatsApp, usuario de Instagram.
- **Nunca** `NEXT_PUBLIC_DATABASE_URL`, `NEXT_PUBLIC_SMTP_PASS`, etc.

### 1.3 `.env.example`
- Se sube a git con los **nombres** de todas las variables, **sin valores**.
- Si agregas una variable nueva, agrégala también a `.env.example` en el mismo commit.

### 1.4 Si una clave se sube por error
1. **Cambiar (rotar) la clave de inmediato** en el servicio (Vercel, Neon, Upstash, correo, etc.). Borrarla del repo no basta: queda en el historial.
2. Quitarla del código, moverla a `.env.local` y hacer commit.
3. Avisar al equipo.

---

## 2. Qué NO se sube (ver `.gitignore`)

| Categoría | Ejemplos |
|---|---|
| Secretos | `.env`, `.env.local`, `.env.production`, `*.pem`, `*.key` |
| **Inspiración y documentos de trabajo** | Carpeta `inspo/`, `REFERENCIAS_WEB.md`, `ANALISIS_MERCADO_WEB.md`, `AVISO_PRIVACIDAD_BORRADOR.md`, `BASE_DATOS_Y_HOSTING.md`, `*_PREVIEW.html`, `*_DEMO.html` |
| Dependencias y build | `node_modules/`, `.next/`, `out/`, `dist/` |
| Bases de datos locales | `*.db`, `*.sqlite` |
| Sistema/editor | `.DS_Store`, `Thumbs.db`, `.vscode/` |

**Recomendado:** mover todos los archivos de inspo a la carpeta `inspo/` para tenerlos juntos (ya está ignorada completa). Todo archivo nuevo de investigación va ahí.

> El aviso de privacidad **final** sí se sube, pero como contenido del sitio (ej. `src/content/privacidad.md`), no el borrador.

---

## 3. Antes del primer commit

```bash
git init
git add .gitignore .env.example GIT.md package.json
git status          # verificar que NO aparezcan .env*, inspo ni *_PREVIEW.html
git commit -m "chore: estructura inicial, gitignore y plantilla de variables"
git branch -M main
git remote add origin https://github.com/USUARIO/granja-carmelita.git
git push -u origin main
```

Verificar en cualquier momento que un archivo esté ignorado:
```bash
git check-ignore -v REFERENCIAS_WEB.md     # debe imprimir la regla de .gitignore
git ls-files | grep -i -E "env|inspo|preview"  # no debe imprimir nada
```

Si un archivo ya se había subido antes de ignorarlo:
```bash
git rm --cached NOMBRE_DEL_ARCHIVO
git commit -m "chore: dejar de versionar NOMBRE_DEL_ARCHIVO"
```

---

## 4. Ramas

| Rama | Uso |
|---|---|
| `main` | Lo que está publicado. Solo se mezcla desde `dev`. Vercel despliega producción desde aquí. |
| `dev` | Integración y pruebas. |
| `feat/<tema>` | Una función nueva: `feat/calendario`, `feat/modo-oscuro`, `feat/admin` |
| `fix/<tema>` | Corrección: `fix/contraste-botones` |

Flujo: `feat/...` → Pull Request a `dev` → probar → PR de `dev` a `main` → deploy.

---

## 5. Mensajes de commit

Formato: `tipo: descripción corta en minúsculas`

| Tipo | Cuándo |
|---|---|
| `feat` | Nueva función (`feat: calendario público de disponibilidad`) |
| `fix` | Corrección (`fix: texto blanco ilegible en botón cyclamen`) |
| `style` | Solo estilos/CSS |
| `refactor` | Reorganizar código sin cambiar comportamiento |
| `docs` | Documentación |
| `chore` | Configuración, dependencias, gitignore |

---

## 6. Checklist antes de cada push
- [ ] `git status`: no hay `.env*` ni archivos de inspo.
- [ ] No hay claves escritas en el código (buscar `password`, `secret`, `key`, `token`).
- [ ] Si agregaste una variable nueva, también está en `.env.example`.
- [ ] El sitio compila (`npm run build`).
- [ ] No quedan textos placeholder entre corchetes `[ ]` si vas a `main`.
