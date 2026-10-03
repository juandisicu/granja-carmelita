// Lecturas públicas. Si no hay DATABASE_URL (desarrollo local), se usa
// el contenido de ejemplo de src/content/sitio.ts.
import 'server-only';
import { SERVICIOS_DEMO, TESTIMONIOS_DEMO, type ServicioPublico, type TestimonioPublico } from '@/content/sitio';
import { hasDatabase } from './env';
import { db } from './db';

export async function getServicios(): Promise<ServicioPublico[]> {
  if (!hasDatabase()) return SERVICIOS_DEMO;
  const rows = await db().servicio.findMany({ where: { activo: true }, orderBy: [{ orden: 'asc' }, { id: 'asc' }] });
  return rows.map((s) => ({
    id: s.id,
    slug: s.slug,
    nombre: s.nombre,
    descripcion: s.descripcion,
    incluye: Array.isArray(s.incluye) ? (s.incluye as string[]) : [],
    precioBase: Number(s.precioBase),
    tipo: s.tipo,
    capacidadMin: s.capacidadMin,
    capacidadMax: s.capacidadMax,
    duracion: s.duracion,
    esExtra: s.esExtra,
    imagenUrl: s.imagenUrl,
  }));
}

export async function getServicio(slug: string) {
  return (await getServicios()).find((s) => s.slug === slug) ?? null;
}

export async function getTestimonios(): Promise<TestimonioPublico[]> {
  if (!hasDatabase()) return TESTIMONIOS_DEMO;
  const rows = await db().testimonio.findMany({
    where: { aprobado: true, autorizaPublicar: true },
    orderBy: { createdAt: 'desc' },
    take: 9,
  });
  return rows.map(({ id, nombre, texto, estrellas, origen }) => ({ id, nombre, texto, estrellas, origen }));
}

export function precioTexto(s: Pick<ServicioPublico, 'precioBase'>) {
  return s.precioBase > 0 ? `$${s.precioBase.toLocaleString('es-MX')}` : '[$X]';
}
