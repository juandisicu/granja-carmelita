import { headers } from 'next/headers';
import { getContenido } from '@/lib/contenido';
import { getServicios } from '@/lib/data';
import { CONTACTO_EMAIL, INSTAGRAM, MAP_LAT, MAP_LNG, SITE_URL, WHATSAPP } from '@/lib/public';

// Datos estructurados (schema.org, JSON-LD) para Google: ficha del negocio.
// Solo datos reales que ya están en el sitio. Lo que sigue pendiente del cliente
// (calle exacta, horario, pin del mapa) se omite mientras falte: la dirección
// del panel se usa cuando ya no tenga [corchetes], y las coordenadas cuando
// NEXT_PUBLIC_MAP_LAT/LNG tengan valor.
const pendiente = (v?: string) => !v || v.includes('[');

export async function DatosNegocio() {
  const [nonce, contenido, paquetes] = await Promise.all([
    headers().then((h) => h.get('x-nonce') ?? undefined),
    getContenido(),
    getServicios(),
  ]);

  const precios = paquetes.map((p) => Number(p.precioBase)).filter((n) => n > 0);
  const direccion = contenido.llegada?.direccion;

  const datos = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'EventVenue'],
    '@id': `${SITE_URL}/#negocio`,
    name: 'Granja Carmelita',
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image.jpg`,
    description: 'Granja en El Charco, Chihuahua. Paquetes para reuniones, eventos y camping entre nogales.',
    ...(WHATSAPP && { telephone: `+${WHATSAPP}` }),
    email: CONTACTO_EMAIL,
    address: {
      '@type': 'PostalAddress',
      ...(!pendiente(direccion) && { streetAddress: direccion }),
      addressLocality: 'El Charco',
      addressRegion: 'Chihuahua',
      addressCountry: 'MX',
    },
    ...(MAP_LAT && MAP_LNG && { geo: { '@type': 'GeoCoordinates', latitude: Number(MAP_LAT), longitude: Number(MAP_LNG) } }),
    ...(precios.length > 0 && {
      priceRange: `$${Math.min(...precios).toLocaleString('es-MX')} a $${Math.max(...precios).toLocaleString('es-MX')} MXN`,
    }),
    sameAs: [`https://www.instagram.com/${INSTAGRAM}/`],
  };

  // `<` escapado: ningún texto del panel puede cerrar la etiqueta <script>.
  const json = JSON.stringify(datos).replace(/</g, '\\u003c');
  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: json }} />;
}
