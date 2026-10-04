// Reglas del calendario (BASE_DATOS_Y_HOSTING.md §3):
// - exclusivo: una sola reserva activa por fecha.
// - por_cupo: la suma de personas no puede pasar capacidad_max.
// - bloqueos: servicio_id null = toda la finca.
import 'server-only';
import type { ServicioPublico } from '@/content/sitio';
import { hasDatabase } from './env';
import { db } from './db';
import { dateAIso, diasDelMes, hoyMx, isoADate } from './fechas';

export type EstadoDia = 'libre' | 'casi_lleno' | 'ocupado' | 'pasado';

// PENDIENTE (cliente): ¿un evento exclusivo ocupa TODA la granja ese día?
// Con true, una reserva exclusiva cierra la fecha para todos los paquetes.
export const EXCLUSIVO_OCUPA_FINCA = true;
const UMBRAL_CASI_LLENO = 0.75;
const ESTADOS_ACTIVOS = ['apartada', 'confirmada'] as const;

type ReservaDia = { fecha: string; servicioId: number; tipo: ServicioPublico['tipo']; personas: number };
type BloqueoDia = { inicio: string; fin: string; servicioId: number | null };

export function estadoDelDia(
  fecha: string,
  servicio: Pick<ServicioPublico, 'id' | 'tipo' | 'capacidadMax'>,
  reservas: ReservaDia[],
  bloqueos: BloqueoDia[],
  hoy = hoyMx(),
): EstadoDia {
  if (fecha < hoy) return 'pasado';
  if (bloqueos.some((b) => b.inicio <= fecha && fecha <= b.fin && (b.servicioId === null || b.servicioId === servicio.id))) {
    return 'ocupado';
  }
  const delDia = reservas.filter((r) => r.fecha === fecha);
  if (EXCLUSIVO_OCUPA_FINCA && delDia.some((r) => r.tipo === 'exclusivo')) return 'ocupado';

  if (servicio.tipo === 'exclusivo') {
    const conflicto = EXCLUSIVO_OCUPA_FINCA ? delDia.length > 0 : delDia.some((r) => r.servicioId === servicio.id);
    return conflicto ? 'ocupado' : 'libre';
  }
  const cupo = servicio.capacidadMax ?? Infinity; // sin cupo definido no se llena
  const personas = delDia.filter((r) => r.servicioId === servicio.id).reduce((n, r) => n + r.personas, 0);
  if (personas >= cupo) return 'ocupado';
  if (personas >= cupo * UMBRAL_CASI_LLENO) return 'casi_lleno';
  return 'libre';
}

async function cargarMes(mes: string) {
  const dias = diasDelMes(mes);
  const desde = isoADate(dias[0]);
  const hasta = isoADate(dias[dias.length - 1]);
  const prisma = db();
  const [reservas, bloqueos] = await Promise.all([
    prisma.reserva.findMany({
      where: { fecha: { gte: desde, lte: hasta }, estado: { in: [...ESTADOS_ACTIVOS] } },
      select: { fecha: true, servicioId: true, numPersonas: true, servicio: { select: { tipo: true } } },
    }),
    prisma.bloqueo.findMany({
      where: { fechaInicio: { lte: hasta }, fechaFin: { gte: desde } },
      select: { fechaInicio: true, fechaFin: true, servicioId: true },
    }),
  ]);
  return {
    reservas: reservas.map((r) => ({ fecha: dateAIso(r.fecha), servicioId: r.servicioId, tipo: r.servicio.tipo, personas: r.numPersonas })),
    bloqueos: bloqueos.map((b) => ({ inicio: dateAIso(b.fechaInicio), fin: dateAIso(b.fechaFin), servicioId: b.servicioId })),
  };
}

// Sin base de datos: ocupación ficticia y estable para ver el calendario en local.
function mesDemo(mes: string, servicioId: number) {
  const reservas: ReservaDia[] = diasDelMes(mes)
    .filter((f) => {
      const d = Number(f.slice(8));
      return (d * 7 + servicioId * 3 + Number(mes.slice(5))) % 5 === 0;
    })
    .map((fecha) => ({ fecha, servicioId, tipo: 'exclusivo' as const, personas: 20 }));
  return { reservas, bloqueos: [] as BloqueoDia[] };
}

export async function disponibilidadMes(mes: string, servicio: ServicioPublico) {
  const { reservas, bloqueos } = hasDatabase() ? await cargarMes(mes) : mesDemo(mes, servicio.id);
  const hoy = hoyMx();
  return {
    mes,
    servicio: servicio.slug,
    demo: !hasDatabase(),
    dias: diasDelMes(mes).map((fecha) => ({ fecha, estado: estadoDelDia(fecha, servicio, reservas, bloqueos, hoy) })),
  };
}

// Para /admin: ¿se puede apartar esta fecha?
export async function puedeApartar(fechaIso: string, servicio: ServicioPublico, personas: number, ignorarReservaId?: number) {
  const fecha = isoADate(fechaIso);
  const prisma = db();
  const [reservas, bloqueos] = await Promise.all([
    prisma.reserva.findMany({
      where: { fecha, estado: { in: [...ESTADOS_ACTIVOS] }, ...(ignorarReservaId ? { id: { not: ignorarReservaId } } : {}) },
      select: { servicioId: true, numPersonas: true, servicio: { select: { tipo: true } } },
    }),
    prisma.bloqueo.findMany({ where: { fechaInicio: { lte: fecha }, fechaFin: { gte: fecha } }, select: { servicioId: true } }),
  ]);
  const lista = reservas.map((r) => ({ fecha: fechaIso, servicioId: r.servicioId, tipo: r.servicio.tipo, personas: r.numPersonas }));
  // Se simula la nueva reserva para respetar el cupo.
  const conNueva = [...lista, { fecha: fechaIso, servicioId: servicio.id, tipo: servicio.tipo, personas }];
  const antes = estadoDelDia(fechaIso, servicio, lista, bloqueos.map((b) => ({ inicio: fechaIso, fin: fechaIso, servicioId: b.servicioId })), '0000-00-00');
  if (antes === 'ocupado') return false;
  if (servicio.tipo === 'por_cupo') {
    const total = conNueva.filter((r) => r.servicioId === servicio.id).reduce((n, r) => n + r.personas, 0);
    return total <= (servicio.capacidadMax ?? Infinity);
  }
  return true;
}
