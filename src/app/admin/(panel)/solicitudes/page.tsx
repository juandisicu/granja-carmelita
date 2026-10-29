import { requireAdmin } from '@/lib/auth';
import Link from 'next/link';
import { db } from '@/lib/db';
import { dateAIso, fechaLarga, hoyMx } from '@/lib/fechas';
import { cambiarEstadoSolicitud } from '../../actions';

const ESTADOS = ['nueva', 'contactada', 'convertida', 'descartada'] as const;

export default async function SolicitudesAdmin({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  await requireAdmin();
  const q = (await searchParams).estado;
  const estado = ESTADOS.find((e) => e === q);
  const solicitudes = await db().solicitud.findMany({
    where: estado ? { estado } : { estado: { in: ['nueva', 'contactada'] } },
    include: { servicio: { select: { nombre: true } }, consentimientos: { select: { aceptaPromos: true } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  return (
    <>
      <div className="toolbar">
        <h1 style={{ margin: 0 }}>Solicitudes</h1>
        <div className="acciones">
          <Link className="btn btn--ghost btn--sm" href="/admin/solicitudes">Pendientes</Link>
          {ESTADOS.slice(2).map((e) => <Link key={e} className="btn btn--ghost btn--sm" href={`/admin/solicitudes?estado=${e}`}>{e}</Link>)}
        </div>
      </div>
      {solicitudes.length === 0 && <p className="muted">No hay solicitudes aquí.</p>}
      <div className="cards-adm">
        {solicitudes.map((s) => {
          const fecha = s.fechaDeseada ? dateAIso(s.fechaDeseada) : null;
          const tel = s.telefono.replace(/\D/g, '').slice(-10);
          const msg = `Hola ${s.nombre}, te escribimos de Granja Carmelita por tu solicitud${s.servicio ? ` del ${s.servicio.nombre}` : ''}${fecha ? ` para el ${fechaLarga(fecha)}` : ''}.`;
          return (
            <div key={s.id} className="item">
              <div className="item-head">
                <strong>{s.nombre}</strong>
                <span className="badge">{s.estado}</span>
              </div>
              <span>{s.servicio?.nombre ?? 'Consulta general'}{fecha ? ` · ${fechaLarga(fecha)}` : ''}{s.numPersonas ? ` · ${s.numPersonas} personas` : ''}</span>
              <span className="muted">{s.telefono}{s.email ? ` · ${s.email}` : ''} · recibida {s.createdAt.toLocaleDateString('es-MX', { timeZone: 'America/Mexico_City' })}</span>
              {s.mensaje && <p className="muted">“{s.mensaje}”</p>}
              <span className="muted">Promociones: {s.consentimientos[0]?.aceptaPromos ? 'sí' : 'no'}</span>
              <div className="acciones">
                <a className="btn btn--wa btn--sm" href={`https://wa.me/52${tel}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                {s.estado !== 'convertida' && (
                  <Link className="btn btn--primary btn--sm" href={`/admin/dia/${fecha ?? hoyMx()}?solicitud=${s.id}`}>
                    Convertir en reserva
                  </Link>
                )}
                {s.estado === 'nueva' && <EstadoBtn id={s.id} estado="contactada" texto="Ya la contacté" />}
                {(s.estado === 'nueva' || s.estado === 'contactada') && <EstadoBtn id={s.id} estado="descartada" texto="Descartar" />}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function EstadoBtn({ id, estado, texto }: { id: number; estado: string; texto: string }) {
  return (
    <form action={cambiarEstadoSolicitud}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="estado" value={estado} />
      <button className="btn btn--ghost btn--sm">{texto}</button>
    </form>
  );
}
