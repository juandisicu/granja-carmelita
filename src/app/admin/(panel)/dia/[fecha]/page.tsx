import { requireAdmin } from '@/lib/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from '@/components/icons';
import { db } from '@/lib/db';
import { esFecha, fechaLarga, isoADate } from '@/lib/fechas';
import { cambiarEstadoReserva, crearBloqueo, crearReserva, eliminarBloqueo } from '../../../actions';
import { FormAccion } from '../../../FormAccion';

type Props = { params: Promise<{ fecha: string }>; searchParams: Promise<{ solicitud?: string; ok?: string }> };

const SIGUIENTE: Record<string, { estado: string; texto: string }[]> = {
  apartada: [{ estado: 'confirmada', texto: 'Confirmar' }, { estado: 'cancelada', texto: 'Cancelar (liberar)' }],
  confirmada: [{ estado: 'completada', texto: 'Marcar completada' }, { estado: 'cancelada', texto: 'Cancelar (liberar)' }],
  cancelada: [{ estado: 'apartada', texto: 'Reactivar' }],
  completada: [],
};

const dinero = (v: unknown) => (v == null ? '—' : `$${Number(v).toLocaleString('es-MX')}`);

export default async function DiaAdmin({ params, searchParams }: Props) {
  await requireAdmin();
  const { fecha } = await params;
  if (!esFecha(fecha)) notFound();
  const { solicitud: solicitudId, ok } = await searchParams;
  const dia = isoADate(fecha);

  const [reservas, bloqueos, servicios, solicitud] = await Promise.all([
    db().reserva.findMany({ where: { fecha: dia }, include: { servicio: true, cliente: true, admin: { select: { nombre: true } } }, orderBy: { createdAt: 'asc' } }),
    db().bloqueo.findMany({ where: { fechaInicio: { lte: dia }, fechaFin: { gte: dia } }, include: { servicio: { select: { nombre: true } } } }),
    db().servicio.findMany({ where: { activo: true }, orderBy: { orden: 'asc' } }),
    solicitudId ? db().solicitud.findUnique({ where: { id: Number(solicitudId) } }) : null,
  ]);

  return (
    <>
      <Link href={`/admin?mes=${fecha.slice(0, 7)}`} className="back"><ChevronLeft width={16} height={16} /> Calendario</Link>
      <h1 style={{ textTransform: 'capitalize' }}>{fechaLarga(fecha)}</h1>
      {ok === 'reserva' && <p className="form-msg form-msg--ok">Reserva creada. El calendario público ya muestra la fecha ocupada.</p>}
      {ok === 'bloqueo' && <p className="form-msg form-msg--ok">Bloqueo guardado.</p>}

      <h2>Reservas del día</h2>
      {reservas.length === 0 && <p className="muted">Sin reservas.</p>}
      <div className="cards-adm">
        {reservas.map((r) => (
          <div key={r.id} className="item">
            <div className="item-head">
              <strong>{r.servicio.nombre}</strong>
              <span className={`chip chip--${r.estado}`}>{r.estado}</span>
            </div>
            <span className="muted">{r.codigo} · creada por {r.admin.nombre}</span>
            <span>{r.cliente.nombre} · <a href={`https://wa.me/52${r.cliente.telefono.replace(/\D/g, '').slice(-10)}`} target="_blank" rel="noopener noreferrer">{r.cliente.telefono}</a></span>
            <span className="muted">{r.numPersonas} personas{r.horaInicio ? ` · desde ${r.horaInicio}` : ''} · total {dinero(r.total)} · anticipo {dinero(r.anticipo)}</span>
            {r.notas && <p className="muted">{r.notas}</p>}
            <div className="acciones">
              {SIGUIENTE[r.estado].map((s) => (
                <form key={s.estado} action={cambiarEstadoReserva}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="estado" value={s.estado} />
                  <button className={`btn btn--sm ${s.estado === 'cancelada' ? 'btn--ghost' : 'btn--wa'}`}>{s.texto}</button>
                </form>
              ))}
            </div>
          </div>
        ))}
      </div>

      {bloqueos.length > 0 && (
        <>
          <h2>Bloqueos</h2>
          <div className="cards-adm">
            {bloqueos.map((b) => (
              <div key={b.id} className="item">
                <strong>{b.servicio?.nombre ?? 'Toda la granja'}</strong>
                <span className="muted">
                  {b.fechaInicio.toISOString().slice(0, 10)} → {b.fechaFin.toISOString().slice(0, 10)}{b.motivo ? ` · ${b.motivo}` : ''}
                </span>
                <form action={eliminarBloqueo}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="volver" value={fecha} />
                  <button className="btn btn--ghost btn--sm">Quitar bloqueo (liberar)</button>
                </form>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="booking" style={{ marginTop: 28 }}>
        <div className="panel">
          <h3 style={{ marginBottom: 14 }}>Apartar fecha</h3>
          {solicitud && <p className="notice" style={{ marginTop: 0, marginBottom: 14 }}>Convirtiendo la solicitud de <strong>{solicitud.nombre}</strong>.</p>}
          <FormAccion action={crearReserva} boton="Apartar">
            <input type="hidden" name="fecha" value={fecha} />
            {solicitud && <input type="hidden" name="solicitudId" value={solicitud.id} />}
            <div className="field">
              <label htmlFor="servicioId">Paquete</label>
              <select id="servicioId" name="servicioId" defaultValue={solicitud?.servicioId ?? servicios[0]?.id}>
                {servicios.map((s) => <option key={s.id} value={s.id}>{s.nombre} ({s.tipo === 'exclusivo' ? 'exclusivo' : `cupo ${s.capacidadMax ?? 'libre'}`})</option>)}
              </select>
            </div>
            <div className="grid-2">
              <div className="field"><label htmlFor="nombre">Cliente</label><input id="nombre" name="nombre" defaultValue={solicitud?.nombre} required /></div>
              <div className="field"><label htmlFor="telefono">Teléfono</label><input id="telefono" name="telefono" type="tel" defaultValue={solicitud?.telefono} required /></div>
            </div>
            <div className="grid-2">
              <div className="field"><label htmlFor="email">Correo</label><input id="email" name="email" type="email" defaultValue={solicitud?.email ?? ''} /></div>
              <div className="field"><label htmlFor="numPersonas">Personas</label><input id="numPersonas" name="numPersonas" type="number" min={1} defaultValue={solicitud?.numPersonas ?? ''} required /></div>
            </div>
            <div className="grid-2">
              <div className="field"><label htmlFor="horaInicio">Hora de llegada</label><input id="horaInicio" name="horaInicio" type="time" /></div>
              <div className="field">
                <label htmlFor="estado">Estado</label>
                <select id="estado" name="estado" defaultValue="apartada">
                  <option value="apartada">Apartada (falta anticipo)</option>
                  <option value="confirmada">Confirmada</option>
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="field"><label htmlFor="total">Total ($)</label><input id="total" name="total" type="number" min={0} step="any" /></div>
              <div className="field"><label htmlFor="anticipo">Anticipo recibido ($)</label><input id="anticipo" name="anticipo" type="number" min={0} step="any" /></div>
            </div>
            <div className="field"><label htmlFor="notas">Notas</label><textarea id="notas" name="notas" defaultValue={solicitud?.mensaje ?? ''} /></div>
          </FormAccion>
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: 14 }}>Bloquear fechas</h3>
          <p className="muted" style={{ marginBottom: 14 }}>Para mantenimiento, uso personal o días cerrados. Se ven como ocupadas en el sitio.</p>
          <FormAccion action={crearBloqueo} boton="Bloquear">
            <div className="grid-2">
              <div className="field"><label htmlFor="fechaInicio">Desde</label><input id="fechaInicio" name="fechaInicio" type="date" defaultValue={fecha} required /></div>
              <div className="field"><label htmlFor="fechaFin">Hasta</label><input id="fechaFin" name="fechaFin" type="date" defaultValue={fecha} /></div>
            </div>
            <div className="field">
              <label htmlFor="bloq-servicio">¿Qué se bloquea?</label>
              <select id="bloq-servicio" name="servicioId" defaultValue="">
                <option value="">Toda la granja</option>
                {servicios.map((s) => <option key={s.id} value={s.id}>Solo {s.nombre}</option>)}
              </select>
            </div>
            <div className="field"><label htmlFor="motivo">Motivo (interno)</label><input id="motivo" name="motivo" /></div>
          </FormAccion>
        </div>
      </div>
    </>
  );
}
