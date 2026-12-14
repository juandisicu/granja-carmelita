import { getServicios } from '@/lib/data';
import { CONTACTO_EMAIL, INSTAGRAM, SITE_URL, WHATSAPP } from '@/lib/public';
import { pesos } from '@/lib/servicios';

// /llms.txt: resumen del sitio para asistentes de IA (formato llmstxt.org).
// Se arma con la URL de NEXT_PUBLIC_SITE_URL y con los paquetes y precios que
// estén en el panel, así no queda desactualizado al cambiar dominio o precios.
export const dynamic = 'force-dynamic';

export async function GET() {
  const paquetes = await getServicios();
  const lineas = [
    '# Granja Carmelita',
    '',
    '> Granja familiar en El Charco, Chihuahua (México), con 1.3 hectáreas entre nogales. Renta por día o por 24 horas para reuniones, eventos, cabañas y camping. Las fechas se consultan en el sitio y se apartan por WhatsApp; no se cobra en línea.',
    '',
    '## Paquetes',
    '',
    ...paquetes.map((p) => {
      const precio = Number(p.precioBase) > 0 ? `desde ${pesos(Number(p.precioBase))} MXN` : 'precio por confirmar';
      const datos = [p.duracion, p.capacidadDetalle ?? (p.capacidadMax ? `hasta ${p.capacidadMax} personas` : null), precio].filter(Boolean).join(', ');
      return `- [${p.nombre}](${SITE_URL}/servicios/${p.slug}): ${p.descripcion} ${datos}.`;
    }),
    '',
    '## Reservar',
    '',
    `- [Calendario de fechas disponibles](${SITE_URL}/reservas): elige paquete y día y envía la solicitud. La granja confirma por WhatsApp y aparta la fecha.`,
    ...(WHATSAPP ? [`- WhatsApp: https://wa.me/${WHATSAPP}`] : []),
    `- Correo: ${CONTACTO_EMAIL}`,
    `- Instagram: https://www.instagram.com/${INSTAGRAM}/`,
    '',
    '## Optional',
    '',
    `- [Aviso de privacidad](${SITE_URL}/privacidad)`,
    `- [Política de cookies](${SITE_URL}/cookies)`,
    '',
  ];
  return new Response(lineas.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
