import { requireAdmin } from '@/lib/auth';
import { getGaleria } from '@/lib/contenido';
import { guardarGaleria } from '../../actions';
import { FormAccion } from '../../FormAccion';

// Fotos del muro animado de la galería, en el orden en que se escriben.
export default async function GaleriaAdmin() {
  await requireAdmin();
  const fotos = await getGaleria();
  return (
    <>
      <h1>Galería</h1>
      <p className="muted" style={{ marginBottom: 16 }}>
        Sube las fotos a <code>public/galeria/</code> (o usa una URL https://) y escribe una por línea. Con 8 o más fotos el muro se ve mejor.
      </p>
      <div className="item">
        <FormAccion action={guardarGaleria} boton="Guardar galería">
          <div className="field">
            <label htmlFor="fotos">Fotos</label>
            <textarea id="fotos" name="fotos" rows={12} defaultValue={fotos.map((f) => `${f.image} | ${f.title}`).join('\n')} />
            <span className="hint">Una foto por línea: ruta o URL | descripción. Ej.: /galeria/atardecer.webp | Atardecer entre nogales. Déjalo vacío para volver a las fotos de respaldo.</span>
          </div>
        </FormAccion>
      </div>
      <div className="cards-adm" style={{ marginTop: 20, gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        {fotos.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={f.image} alt={f.title} style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 10 }} />
        ))}
      </div>
    </>
  );
}
