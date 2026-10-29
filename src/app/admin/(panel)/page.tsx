import { requireAdmin } from '@/lib/auth';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from '@/components/icons';
import { db } from '@/lib/db';
import { dateAIso, diasDelMes, esMes, hoyMx, isoADate, sumarMeses } from '@/lib/fechas';

const nombreMes = (mes: string) =>
  new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(isoADate(`${mes}-01`));

export default async function CalendarioAdmin({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  await requireAdmin();
  const hoy = hoyMx();
  const q = (await searchParams).mes;
  const mes = q && esMes(q) ? q : hoy.slice(0, 7);
  const dias = diasDelMes(mes);
  const desde = isoADate(dias[0]);
  const hasta = isoADate(dias[dias.length - 1]);

  const [reservas, bloqueos, nuevas] = await Promise.all([
    db().reserva.findMany({
      where: { fecha: { gte: desde, lte: hasta } },
      include: { servicio: { select: { nombre: true } }, cliente: { select: { nombre: true } } },
      orderBy: { horaInicio: 'asc' },
    }),
    db().bloqueo.findMany({ where: { fechaInicio: { lte: hasta }, fechaFin: { gte: desde } }, include: { servicio: { select: { nombre: true } } } }),
    db().solicitud.count({ where: { estado: 'nueva' } }),
  ]);

  const huecos = (isoADate(dias[0]).getUTCDay() + 6) % 7;

  return (
    <>
      <div className="toolbar">
        <h1 style={{ margin: 0, textTransform: 'capitalize' }}>{nombreMes(mes)}</h1>
        <div className="acciones">
          <Link className="icon-btn" aria-label="Mes anterior" href={`/admin?mes=${sumarMeses(mes, -1)}`}><ChevronLeft /></Link>
          <Link className="btn btn--ghost btn--sm" href="/admin">Hoy</Link>
          <Link className="icon-btn" aria-label="Mes siguiente" href={`/admin?mes=${sumarMeses(mes, 1)}`}><ChevronRight /></Link>
        </div>
      </div>

      {nuevas > 0 && (
        <p className="notice" style={{ marginBottom: 16 }}>
          Tienes <strong>{nuevas}</strong> solicitud{nuevas > 1 ? 'es' : ''} nueva{nuevas > 1 ? 's' : ''}.{' '}
          <Link href="/admin/solicitudes">Revisarlas</Link>
        </p>
      )}

      <div className="adm-cal">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => <div key={d} className="cal-dow">{d}</div>)}
        {Array.from({ length: huecos }, (_, i) => <div key={`h${i}`} />)}
        {dias.map((f) => {
          const delDia = reservas.filter((r) => dateAIso(r.fecha) === f);
          const bloq = bloqueos.filter((b) => dateAIso(b.fechaInicio) <= f && f <= dateAIso(b.fechaFin));
          const clases = ['adm-day', f < hoy && 'adm-day--pasado', bloq.some((b) => !b.servicioId) && 'adm-day--bloq', f === hoy && 'adm-day--hoy']
            .filter(Boolean)
            .join(' ');
          return (
            <Link key={f} href={`/admin/dia/${f}`} className={clases}>
              <b>{Number(f.slice(8))}</b>
              {bloq.map((b) => <span key={`b${b.id}`} className="chip chip--bloq">Bloq. {b.servicio?.nombre ?? 'granja'}</span>)}
              {delDia.map((r) => (
                <span key={r.id} className={`chip chip--${r.estado}`}>{r.servicio.nombre} · {r.cliente.nombre}</span>
              ))}
            </Link>
          );
        })}
      </div>
      <div className="legend">
        <span><i className="chip--apartada" />Apartada</span>
        <span><i className="chip--confirmada" />Confirmada</span>
        <span><i className="chip--completada" />Completada</span>
        <span><i className="chip--bloq" />Bloqueo</span>
      </div>
    </>
  );
}
