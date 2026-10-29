import { requireAdmin } from '@/lib/auth';
import { getContenido } from '@/lib/contenido';
import { guardarContenido, restaurarContenido } from '../../actions';
import { FormAccion } from '../../FormAccion';

// Textos del inicio. Cada sección se guarda por separado; “Restaurar” borra lo
// guardado y el sitio vuelve a los textos originales (src/content/sitio.ts).
export default async function ContenidoAdmin({ searchParams }: { searchParams: Promise<{ restaurado?: string }> }) {
  await requireAdmin();
  const { restaurado } = await searchParams;
  const c = await getContenido();

  return (
    <>
      <h1>Contenido del sitio</h1>
      <p className="muted" style={{ marginBottom: 16 }}>
        Lo que guardes aquí aparece en la página de inicio al momento. Los textos entre [corchetes] siguen pendientes.
      </p>
      {restaurado && <p className="form-msg form-msg--ok" style={{ marginBottom: 14 }}>Sección restaurada a los textos originales.</p>}
      <div className="cards-adm" style={{ gridTemplateColumns: '1fr', maxWidth: 760 }}>
        <Seccion id="hero" titulo="Portada (hero)">
          <div className="field"><label htmlFor="hero-lema">Lema (separado por comas)</label><input id="hero-lema" name="lema" defaultValue={c.hero.lema.join(', ')} /></div>
          <div className="grid-2">
            <div className="field"><label htmlFor="hero-titulo">Título</label><input id="hero-titulo" name="titulo" defaultValue={c.hero.titulo} required /></div>
            <div className="field"><label htmlFor="hero-sub">Frase en cursiva</label><input id="hero-sub" name="subtitulo" defaultValue={c.hero.subtitulo} /></div>
          </div>
          <div className="field"><label htmlFor="hero-texto">Texto</label><textarea id="hero-texto" name="texto" defaultValue={c.hero.texto} /></div>
        </Seccion>

        <Seccion id="historia" titulo="Nuestra historia">
          <div className="grid-2">
            <div className="field"><label htmlFor="his-etq">Frase en cursiva</label><input id="his-etq" name="etiqueta" defaultValue={c.historia.etiqueta} /></div>
            <div className="field"><label htmlFor="his-tit">Título</label><input id="his-tit" name="titulo" defaultValue={c.historia.titulo} /></div>
          </div>
          <div className="field">
            <label htmlFor="his-par">Párrafos</label>
            <textarea id="his-par" name="parrafos" rows={8} defaultValue={c.historia.parrafos.join('\n\n')} />
            <span className="hint">Deja una línea en blanco entre párrafos. **texto** = negritas.</span>
          </div>
          <div className="grid-2">
            <div className="field"><label htmlFor="his-firma">Firma</label><input id="his-firma" name="firma" defaultValue={c.historia.firma} /></div>
            <div className="field"><label htmlFor="his-rol">Cargo</label><input id="his-rol" name="rol" defaultValue={c.historia.rol} /></div>
          </div>
        </Seccion>

        <Seccion id="numeros" titulo="Por qué Carmelita (números)">
          <div className="field">
            <label htmlFor="num">Números</label>
            <textarea id="num" name="numeros" rows={5} defaultValue={c.numeros.map((n) => `${n.valor} | ${n.unidad} | ${n.texto}`).join('\n')} />
            <span className="hint">Una línea por número: valor | unidad | texto. Ej.: 1.3 | ha | de área entre nogales</span>
          </div>
        </Seccion>

        <Seccion id="faq" titulo="Preguntas frecuentes">
          <div className="field">
            <label htmlFor="faq">Preguntas</label>
            <textarea id="faq" name="faq" rows={14} defaultValue={c.faq.map((f) => `${f.p}\n${f.r}`).join('\n\n')} />
            <span className="hint">Pregunta en una línea, respuesta en la de abajo, y una línea en blanco entre preguntas.</span>
          </div>
        </Seccion>

        <Seccion id="llegada" titulo="Cómo llegar">
          <div className="field"><label htmlFor="lle-dir">Dirección</label><input id="lle-dir" name="direccion" defaultValue={c.llegada.direccion} /></div>
          <div className="field">
            <label htmlFor="lle-rutas">Rutas</label>
            <textarea id="lle-rutas" name="rutas" rows={4} defaultValue={c.llegada.rutas.map((r) => `${r.desde} | ${r.tiempo} | ${r.via} | ${r.referencia}`).join('\n')} />
            <span className="hint">Una línea por ruta: desde | tiempo | vía | referencia</span>
          </div>
          <div className="field">
            <label htmlFor="lle-notas">Notas de llegada</label>
            <textarea id="lle-notas" name="notas" rows={3} defaultValue={c.llegada.notas.join('\n')} />
            <span className="hint">Una nota por línea.</span>
          </div>
        </Seccion>
      </div>
    </>
  );
}

function Seccion({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <div className="item" id={`sec-${id}`} style={{ alignContent: 'start' }}>
      <strong>{titulo}</strong>
      <FormAccion action={guardarContenido} boton="Guardar">
        <input type="hidden" name="seccion" value={id} />
        {children}
      </FormAccion>
      <form action={restaurarContenido}>
        <input type="hidden" name="seccion" value={id} />
        <button className="btn btn--ghost btn--sm">Restaurar textos originales</button>
      </form>
    </div>
  );
}
