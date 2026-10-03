'use client';

import { AvisoLink } from './AvisoLink';
import { useEnvio } from './useEnvio';

export function TestimonioForm() {
  const { estado, enviar, error } = useEnvio('/api/testimonios');

  if (estado.tipo === 'ok') {
    return <p className="form-msg form-msg--ok" role="status">¡Gracias! Publicaremos tu reseña en cuanto la revisemos.</p>;
  }

  return (
    <form
      className="form-stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        enviar({
          nombre: f.get('nombre'),
          texto: f.get('texto'),
          estrellas: f.get('estrellas'),
          autorizaPublicar: f.get('autorizaPublicar') === 'on',
          aceptaAviso: f.get('aceptaAviso') === 'on',
          empresa: f.get('empresa'),
        });
      }}
    >
      <div className="grid-2">
        <div className="field">
          <label htmlFor="tes-nombre">Tu nombre</label>
          <input id="tes-nombre" name="nombre" autoComplete="name" aria-invalid={!!error('nombre')} />
          {error('nombre') && <span className="hint">{error('nombre')}</span>}
        </div>
        <div className="field">
          <label htmlFor="tes-estrellas">Calificación</label>
          <select id="tes-estrellas" name="estrellas" defaultValue="5">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="tes-texto">Tu experiencia</label>
        <textarea id="tes-texto" name="texto" aria-invalid={!!error('texto')} />
        {error('texto') && <span className="hint">{error('texto')}</span>}
      </div>
      <label className="check"><input type="checkbox" name="autorizaPublicar" /> Autorizo publicar mi reseña con mi nombre en este sitio.</label>
      <label className="check">
        <input type="checkbox" name="aceptaAviso" required />
        <span>He leído y acepto el <AvisoLink>Aviso de Privacidad</AvisoLink> (obligatorio).</span>
      </label>
      {error('aceptaAviso') && <span className="hint">{error('aceptaAviso')}</span>}
      <div className="hp" aria-hidden>
        <label>Empresa <input name="empresa" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {estado.tipo === 'error' && <p className="form-msg form-msg--err" role="alert">{estado.mensaje}</p>}
      <button className="btn btn--primary" disabled={estado.tipo === 'enviando'}>
        {estado.tipo === 'enviando' ? 'Enviando…' : 'Enviar reseña'}
      </button>
    </form>
  );
}
