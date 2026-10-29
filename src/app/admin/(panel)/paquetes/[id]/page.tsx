import { requireAdmin } from '@/lib/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from '@/components/icons';
import { db } from '@/lib/db';
import { guardarServicio } from '../../../actions';
import { FormAccion } from '../../../FormAccion';

export default async function EditarPaquete({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [s, extras] = await Promise.all([
    id === 'nuevo' ? null : db().servicio.findUnique({ where: { id: Number(id) || -1 }, include: { extras: { select: { id: true } } } }),
    db().extra.findMany({ orderBy: [{ orden: 'asc' }, { id: 'asc' }] }),
  ]);
  if (id !== 'nuevo' && !s) notFound();
  const precios = Array.isArray(s?.precios)
    ? (s.precios as { concepto: string; monto: number }[]).map((p) => `${p.concepto} | ${p.monto}`).join('\n')
    : '';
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
            <div className="field"><label htmlFor="animalImg">URL de la ilustración</label><input id="animalImg" name="animalImg" defaultValue={s?.animalImg ?? ''} placeholder="https://…" /></div>
          </div>
          <div className="field">
            <label htmlFor="incluye">Incluye (uno por línea)</label>
            <textarea id="incluye" name="incluye" defaultValue={incluye} />
          </div>
          <div className="field">
            <label htmlFor="precios">Precios (uno por línea: concepto | monto)</label>
            <textarea id="precios" name="precios" defaultValue={precios} placeholder={'1 cabaña · 2 personas | 3500\n2 cabañas · 4 personas | 6000'} />
            <span className="hint">El sitio muestra el más bajo como precio “desde”. Vacío = precio pendiente.</span>
          </div>
          <div className="field"><label htmlFor="duracion">Duración</label><input id="duracion" name="duracion" defaultValue={s?.duracion ?? ''} placeholder="6 horas" /></div>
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
            <div className="field"><label htmlFor="capacidadMax">Personas máximo</label><input id="capacidadMax" name="capacidadMax" type="number" min={1} defaultValue={s?.capacidadMax ?? ''} /></div>
          </div>
          <div className="field">
            <label htmlFor="capacidadDetalle">Cupo en texto (opcional)</label>
            <input id="capacidadDetalle" name="capacidadDetalle" defaultValue={s?.capacidadDetalle ?? ''} placeholder="4–8 personas en cabañas · 10–50 en el evento" />
            <span className="hint">Si lo llenas, reemplaza al “mínimo–máximo personas” en el sitio.</span>
          </div>
          {extras.length > 0 && (
            <fieldset className="field">
              <legend className="label">Extras que aplican</legend>
              {extras.map((e) => (
                <label key={e.id} className="check">
                  <input type="checkbox" name="extras" value={e.id} defaultChecked={s?.extras.some((x) => x.id === e.id)} /> {e.nombre}
                </label>
              ))}
            </fieldset>
          )}
          <div className="field">
            <label htmlFor="imagenUrl">Imagen del paquete</label>
            <input id="imagenUrl" name="imagenUrl" defaultValue={s?.imagenUrl ?? ''} placeholder="/paquetes/nogal.webp o https://…" />
            <span className="hint">Se muestra en el slider del inicio y en la ficha del paquete.</span>
          </div>
          <label className="check"><input type="checkbox" name="activo" defaultChecked={s?.activo ?? true} /> Visible en el sitio</label>
        </FormAccion>
      </div>
    </>
  );
}
