import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from '@/components/icons';
import { db } from '@/lib/db';
import { guardarServicio } from '../../../actions';
import { FormAccion } from '../../../FormAccion';

export default async function EditarPaquete({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = id === 'nuevo' ? null : await db().servicio.findUnique({ where: { id: Number(id) || -1 } });
  if (id !== 'nuevo' && !s) notFound();
  const lista = (v: unknown) => (Array.isArray(v) ? (v as string[]).join('\n') : '');
  const incluye = lista(s?.incluye);
  const chips = lista(s?.chips);

  return (
    <>
      <Link href="/admin/paquetes" className="back"><ChevronLeft width={16} height={16} /> Paquetes</Link>
      <h1>{s ? s.nombre : 'Nuevo paquete'}</h1>
      <div className="panel" style={{ maxWidth: 760 }}>
        <FormAccion action={guardarServicio} boton="Guardar">
          {s && <input type="hidden" name="id" value={s.id} />}
          <div className="grid-2">
            <div className="field"><label htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" defaultValue={s?.nombre} required /></div>
            <div className="field">
              <label htmlFor="slug">Slug (URL)</label>
              <input id="slug" name="slug" defaultValue={s?.slug} pattern="[a-z0-9-]+" required />
              <span className="hint">/servicios/<em>slug</em> · minúsculas y guiones</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="descripcion">Descripción corta</label>
            <input id="descripcion" name="descripcion" defaultValue={s?.descripcion} maxLength={300} required />
            <span className="hint">Una frase para el slider: “Evento de 6 horas entre nogales.”</span>
          </div>
          <div className="field">
            <label htmlFor="historiaCorta">Historia corta</label>
            <textarea id="historiaCorta" name="historiaCorta" defaultValue={s?.historiaCorta ?? ''} maxLength={600} />
            <span className="hint">Dos líneas que cuentan qué se vive en este paquete.</span>
          </div>
          <div className="field">
            <label htmlFor="chips">Chips (uno por línea, máx. 5)</label>
            <textarea id="chips" name="chips" defaultValue={chips} placeholder={'2–30 personas\n6 horas\n$3,500'} />
            <span className="hint">Si lo dejas vacío se arman solos: personas · duración · precio.</span>
          </div>
          <div className="grid-2">
            <div className="field"><label htmlFor="animal">Animal del paquete</label><input id="animal" name="animal" defaultValue={s?.animal ?? ''} placeholder="Oveja" /></div>
            <div className="field"><label htmlFor="animalImg">URL de la ilustración</label><input id="animalImg" name="animalImg" type="url" defaultValue={s?.animalImg ?? ''} placeholder="https://…" /></div>
          </div>
          <div className="field">
            <label htmlFor="incluye">Incluye (uno por línea)</label>
            <textarea id="incluye" name="incluye" defaultValue={incluye} />
          </div>
          <div className="grid-2">
            <div className="field"><label htmlFor="precioBase">Precio “desde” ($)</label><input id="precioBase" name="precioBase" type="number" min={0} step="any" defaultValue={s ? Number(s.precioBase) : ''} /></div>
            <div className="field"><label htmlFor="duracion">Duración</label><input id="duracion" name="duracion" defaultValue={s?.duracion ?? ''} placeholder="6 horas" /></div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="tipo">Tipo de reserva</label>
              <select id="tipo" name="tipo" defaultValue={s?.tipo ?? 'exclusivo'}>
                <option value="exclusivo">Exclusivo (uno por fecha)</option>
                <option value="por_cupo">Por cupo (varias reservas)</option>
              </select>
            </div>
            <div className="field"><label htmlFor="orden">Orden en la página</label><input id="orden" name="orden" type="number" defaultValue={s?.orden ?? 0} /></div>
          </div>
          <div className="grid-2">
            <div className="field"><label htmlFor="capacidadMin">Personas mínimo</label><input id="capacidadMin" name="capacidadMin" type="number" min={1} defaultValue={s?.capacidadMin ?? ''} /></div>
            <div className="field"><label htmlFor="capacidadMax">Personas máximo</label><input id="capacidadMax" name="capacidadMax" type="number" min={1} defaultValue={s?.capacidadMax ?? ''} required /></div>
          </div>
          <div className="field">
            <label htmlFor="imagenUrl">URL de la foto</label>
            <input id="imagenUrl" name="imagenUrl" type="url" defaultValue={s?.imagenUrl ?? ''} placeholder="https://…" />
          </div>
          <label className="check"><input type="checkbox" name="activo" defaultChecked={s?.activo ?? true} /> Visible en el sitio</label>
          <label className="check"><input type="checkbox" name="esExtra" defaultChecked={s?.esExtra ?? false} /> Es un extra (se muestra aparte, sin calendario)</label>
        </FormAccion>
      </div>
    </>
  );
}
