import { getServicio, getServicios } from '@/lib/data';
import { disponibilidadMes } from '@/lib/disponibilidad';
import { esMes, mesActualMx, sumarMeses } from '@/lib/fechas';
import { json } from '@/lib/peticion';

export const dynamic = 'force-dynamic';

// GET /api/disponibilidad?mes=2026-11&servicio=paquete-nogal
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mes = searchParams.get('mes') ?? mesActualMx();
  if (!esMes(mes)) return json({ error: 'Parámetro "mes" inválido (AAAA-MM).' }, 400);
  if (mes < mesActualMx() || mes > sumarMeses(mesActualMx(), 18)) return json({ error: 'Mes fuera de rango.' }, 400);

  const slug = searchParams.get('servicio');
  const servicio = slug ? await getServicio(slug) : (await getServicios()).find((s) => !s.esExtra);
  if (!servicio) return json({ error: 'Servicio no encontrado.' }, 404);

  return json(await disponibilidadMes(mes, servicio));
}
