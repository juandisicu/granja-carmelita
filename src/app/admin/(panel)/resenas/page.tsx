import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { crearTestimonio, moderarTestimonio } from '../../actions';
import { FormAccion } from '../../FormAccion';

export default async function ResenasAdmin() {
  await requireAdmin();
  const testimonios = await db().testimonio.findMany({ orderBy: [{ aprobado: 'asc' }, { createdAt: 'desc' }], take: 100 });

  return (
    <>
      <h1>Reseñas</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Solo se publican las aprobadas y con permiso del cliente.</p>
      <div className="cards-adm">
        {testimonios.map((t) => (
          <div key={t.id} className="item">
            <div className="item-head">
              <strong>{t.nombre} · {'★'.repeat(t.estrellas)}</strong>
              <span className="badge">{t.aprobado ? 'Publicada' : 'Pendiente'}</span>
            </div>
            <p>“{t.texto}”</p>
            <span className="muted">{t.origen} · {t.autorizaPublicar ? 'autoriza publicar' : 'NO autoriza publicar'}</span>
            <div className="acciones">
              {!t.aprobado && t.autorizaPublicar && <Accion id={t.id} accion="aprobar" texto="Aprobar" />}
              {t.aprobado && <Accion id={t.id} accion="ocultar" texto="Ocultar" />}
              <Accion id={t.id} accion="eliminar" texto="Eliminar" />
            </div>
          </div>
        ))}
      </div>

      <h2>Agregar reseña de Google o Instagram</h2>
      <div className="panel" style={{ maxWidth: 640 }}>
        <FormAccion action={crearTestimonio} boton="Publicar reseña">
          <div className="grid-2">
            <div className="field"><label htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" required /></div>
            <div className="field">
              <label htmlFor="origen">Origen</label>
              <select id="origen" name="origen" defaultValue="google">
                <option value="google">Google</option>
                <option value="instagram">Instagram</option>
                <option value="web">Otro</option>
              </select>
            </div>
          </div>
          <div className="field"><label htmlFor="estrellas">Estrellas</label><input id="estrellas" name="estrellas" type="number" min={1} max={5} defaultValue={5} /></div>
          <div className="field"><label htmlFor="texto">Reseña</label><textarea id="texto" name="texto" required /></div>
          <p className="hint muted">Publícala solo si el cliente dio permiso.</p>
        </FormAccion>
      </div>
    </>
  );
}

function Accion({ id, accion, texto }: { id: number; accion: string; texto: string }) {
  return (
    <form action={moderarTestimonio}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="accion" value={accion} />
      <button className={`btn btn--sm ${accion === 'aprobar' ? 'btn--wa' : 'btn--ghost'}`}>{texto}</button>
    </form>
  );
}
