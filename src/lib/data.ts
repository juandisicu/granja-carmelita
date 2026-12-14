// Lecturas públicas. Si no hay DATABASE_URL (desarrollo local), se usa
// el contenido de ejemplo de src/content/sitio.ts.
import 'server-only';
import { SERVICIOS_DEMO, type PrecioPaquete, type ServicioPublico, type TestimonioPublico } from '@/content/sitio';
import { hasDatabase } from './env';
import { db } from './db';

const lista = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export async function getServicios(): Promise<ServicioPublico[]> {
  if (!hasDatabase()) return SERVICIOS_DEMO;
  const rows = await db().servicio.findMany({
    where: { activo: true },
    orderBy: [{ orden: 'asc' }, { id: 'asc' }],
    include: { extras: { where: { activo: true }, orderBy: { orden: 'asc' } } },
  });
  return rows.map((s) => ({
    id: s.id,
    slug: s.slug,
    nombre: s.nombre,
    descripcion: s.descripcion,
    historiaCorta: s.historiaCorta,
    chips: lista<string>(s.chips),
    animal: s.animal,
    animalImg: s.animalImg,
    incluye: lista<string>(s.incluye),
    precioBase: Number(s.precioBase),
    precios: lista<PrecioPaquete>(s.precios),
    tipo: s.tipo,
    capacidadMin: s.capacidadMin,
    capacidadMax: s.capacidadMax,
    capacidadDetalle: s.capacidadDetalle,
    duracion: s.duracion,
    imagenUrl: s.imagenUrl,
    extras: s.extras.map((e) => ({ slug: e.slug, nombre: e.nombre, monto: e.monto == null ? null : Number(e.monto), unidad: e.unidad })),
  }));
}

export async function getServicio(slug: string) {
  return (await getServicios()).find((s) => s.slug === slug) ?? null;
}

export async function getTestimonios(): Promise<TestimonioPublico[]> {
  // Sin base de datos no hay reseñas: nunca se muestran reseñas de ejemplo.
  if (!hasDatabase()) return [];
  const rows = await db().testimonio.findMany({
    where: { aprobado: true, autorizaPublicar: true },
    orderBy: { createdAt: 'desc' },
    take: 9,
  });
  return rows.map(({ id, nombre, texto, estrellas, origen }) => ({ id, nombre, texto, estrellas, origen }));
}
