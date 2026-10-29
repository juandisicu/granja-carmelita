import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { guardarExtra } from '../../actions';
import { FormAccion } from '../../FormAccion';

type ExtraForm = { id?: number; nombre?: string; slug?: string; monto?: number | null; unidad?: string; activo?: boolean };

// Adicionales que se suman a los paquetes (cuatrimoto, persona adicional…).
// Qué extra aplica a qué paquete se elige en la ficha de cada paquete.
export default async function ExtrasAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await requireAdmin();
  const { ok } = await searchParams;
  const extras = await db().extra.findMany({ orderBy: [{ orden: 'asc' }, { id: 'asc' }], include: { _count: { select: { servicios: true } } } });

  return (
    <>
      <h1>Extras</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Deja el precio vacío si aún no está definido: el sitio dirá “costo adicional”.</p>
      {ok && <p className="form-msg form-msg--ok" style={{ marginBottom: 14 }}>Extra guardado.</p>}
      <div className="cards-adm">
        {extras.map((e) => (
          <div key={e.id} className="item">
            <span className="muted">En {e._count.servicios} paquete{e._count.servicios === 1 ? '' : 's'}</span>
            <CamposExtra e={{ ...e, monto: e.monto == null ? null : Number(e.monto) }} />
          </div>
        ))}
        <div className="item">
          <strong>Nuevo extra</strong>
          <CamposExtra e={{ unidad: 'pieza', activo: true }} />
        </div>
      </div>
    </>
  );
}

function CamposExtra({ e }: { e: ExtraForm }) {
  const p = e.id ? `x${e.id}-` : 'nuevo-';
  return (
    <FormAccion action={guardarExtra} boton={e.id ? 'Guardar' : 'Crear extra'}>
      {e.id && <input type="hidden" name="id" value={e.id} />}
      <div className="field"><label htmlFor={`${p}nombre`}>Nombre</label><input id={`${p}nombre`} name="nombre" defaultValue={e.nombre} required /></div>
      <div className="field"><label htmlFor={`${p}slug`}>Slug</label><input id={`${p}slug`} name="slug" defaultValue={e.slug} pattern="[a-z0-9-]+" required /></div>
      <div className="grid-2">
        <div className="field"><label htmlFor={`${p}monto`}>Precio ($)</label><input id={`${p}monto`} name="monto" type="number" min={0} step="any" defaultValue={e.monto ?? ''} /></div>
        <div className="field">
          <label htmlFor={`${p}unidad`}>Por</label>
          <select id={`${p}unidad`} name="unidad" defaultValue={e.unidad}>
            <option value="hora">Hora</option>
            <option value="persona">Persona</option>
            <option value="pieza">Pieza</option>
          </select>
        </div>
      </div>
      <label className="check"><input type="checkbox" name="activo" defaultChecked={e.activo} /> Visible en el sitio</label>
    </FormAccion>
  );
}
