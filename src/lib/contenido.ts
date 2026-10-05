// Textos editables del sitio (/admin/contenido y /admin/galeria).
// Cada sección sale de la base de datos si ya se guardó; si no, de CONTENIDO_DEMO.
import 'server-only';
import { CONTENIDO_DEMO, GALERIA_DEMO, type ContenidoSitio, type FotoGaleria } from '@/content/sitio';
import { hasDatabase } from './env';
import { db } from './db';

export const SECCIONES = ['hero', 'historia', 'numeros', 'faq', 'llegada'] as const;
export type Seccion = (typeof SECCIONES)[number];

export async function getContenido(): Promise<ContenidoSitio> {
  if (!hasDatabase()) return CONTENIDO_DEMO;
  try {
    const filas = await db().contenido.findMany();
    const guardado = Object.fromEntries(filas.map((f) => [f.clave, f.valor]));
    return Object.fromEntries(
      SECCIONES.map((s) => [s, guardado[s] ?? CONTENIDO_DEMO[s]]),
    ) as ContenidoSitio;
  } catch (e) {
    // Si la tabla aún no existe (falta `npm run db:push`), el sitio no se cae.
    console.error('[contenido] usando respaldo:', (e as Error).message);
    return CONTENIDO_DEMO;
  }
}

export async function getGaleria(): Promise<FotoGaleria[]> {
  if (!hasDatabase()) return GALERIA_DEMO;
  try {
    const filas = await db().galeria.findMany({ orderBy: [{ orden: 'asc' }, { id: 'asc' }] });
    return filas.length ? filas.map((f) => ({ image: f.url, title: f.alt })) : GALERIA_DEMO;
  } catch (e) {
    console.error('[galeria] usando respaldo:', (e as Error).message);
    return GALERIA_DEMO;
  }
}
