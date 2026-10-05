import type { MetadataRoute } from 'next';
import { getServicios } from '@/lib/data';
import { SITE_URL } from '@/lib/public';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const servicios = await getServicios().catch(() => []);
  const fijas = ['', '/reservas', '/privacidad', '/cookies'].map((ruta) => ({
    url: `${SITE_URL}${ruta}`,
    changeFrequency: 'monthly' as const,
    priority: ruta === '' ? 1 : 0.5,
  }));
  return [...fijas, ...servicios.map((s) => ({ url: `${SITE_URL}/servicios/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 }))];
}
