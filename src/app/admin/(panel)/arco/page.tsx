import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { cambiarEstadoArco } from '../../actions';

const DERECHO = { A: 'Acceso', R: 'Rectificación', C: 'Cancelación', O: 'Oposición', revocacion: 'Revocación' };

export default async function ArcoAdmin() {
  await requireAdmin();
  const solicitudes = await db().solicitudArco.findMany({ orderBy: [{ estado: 'asc' }, { createdAt: 'desc' }], take: 100 });

  return (
    <>
      <h1>Privacidad (ARCO)</h1>
      <p className="muted" style={{ marginBottom: 16 }}>
        Solicitudes de derechos ARCO. Pide identificación por correo y responde dentro del plazo que marca la LFPDPPP.
      </p>
      {solicitudes.length === 0 && <p className="muted">No hay solicitudes.</p>}
      <div className="cards-adm">
        {solicitudes.map((s) => (
          <div key={s.id} className="item">
            <div className="item-head">
              <strong>{DERECHO[s.tipo]} · {s.nombre}</strong>
              <span className="badge">{s.estado.replace('_', ' ')}</span>
            </div>
            <a href={`mailto:${s.email}`}>{s.email}</a>
            <p className="muted">{s.detalle}</p>
            <span className="muted">
              Recibida {s.createdAt.toLocaleDateString('es-MX', { timeZone: 'America/Mexico_City' })}
              {s.fechaRespuesta ? ` · respondida ${s.fechaRespuesta.toLocaleDateString('es-MX', { timeZone: 'America/Mexico_City' })}` : ''}
            </span>
            <div className="acciones">
              {(['en_proceso', 'respondida'] as const).filter((e) => e !== s.estado).map((e) => (
                <form key={e} action={cambiarEstadoArco}>
                  <input type="hidden" name="id" value={s.id} />
                  <input type="hidden" name="estado" value={e} />
                  <button className="btn btn--ghost btn--sm">{e === 'en_proceso' ? 'En proceso' : 'Marcar respondida'}</button>
                </form>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
