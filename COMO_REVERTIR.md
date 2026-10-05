# Cómo revertir los componentes de React Bits

Si al cliente no le gustan, cada cambio se deshace con **un solo comando**. Se usa `git revert`: crea un commit nuevo que deshace el anterior, sin borrar historia. Más adelante se puede volver a aplicar.

| Cambio | Commit | Archivos que toca |
| --- | --- | --- |
| Galería con muro animado (DriftWall) | `f47a207` | `src/components/DriftWall.tsx`, `DriftWall.css`, `src/components/home/Galeria.tsx`, `src/app/globals.css` |
| Estrellas animadas en reseñas (PeekRating) | `7a8ebd3` | `src/components/PeekRating.tsx`, `PeekRating.css`, `src/components/TestimonioForm.tsx`, `src/components/home/Testimonios.tsx`, `package.json`, `package-lock.json` |

Antes de empezar: estar en la rama `dev` y sin cambios pendientes (`git status` debe salir limpio).

## Quitar solo la galería animada

```bash
git revert --no-edit f47a207
```

Vuelve la galería anterior: cuadrícula de 7 cuadros de ejemplo (casa blanca, nogales, caballos…), en espera de las fotos reales.

## Quitar solo las estrellas animadas

```bash
git revert --no-edit 7a8ebd3
npm install
```

Vuelve el menú desplegable “★★★★★ (5)” en el formulario y las estrellas fijas en las tarjetas. `npm install` quita los paquetes `@hugeicons/react` y `@hugeicons/core-free-icons`, que solo usaba este componente.

## Quitar las dos

Primero el más nuevo, luego el más viejo:

```bash
git revert --no-edit f47a207
git revert --no-edit 7a8ebd3
npm install
```

## Comprobar que quedó bien

```bash
npx tsc --noEmit
npm run dev
```

Abrir http://localhost:3000 y revisar las secciones **Galería** y **Reseñas**.

## Si un revert da conflicto

Pasa solo si después se editaron los mismos archivos (por ejemplo, al agregar fotos en `Galeria.tsx`). Git marca el archivo; se arregla a mano dejando la versión deseada y luego:

```bash
git add <archivo>
git revert --continue
```

Para cancelar y dejar todo como estaba: `git revert --abort`.

## Volver a ponerlos después de revertir

Se revierte el commit del revert (su hash sale en `git log --oneline`):

```bash
git revert --no-edit <hash-del-revert>
```
