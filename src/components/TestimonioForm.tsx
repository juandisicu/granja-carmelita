'use client';

import { useState } from 'react';
import { AvisoLink } from './AvisoLink';
import PeekRating from './PeekRating';
import { useEnvio } from './useEnvio';

export function TestimonioForm() {
  const { estado, enviar, error } = useEnvio('/api/testimonios');
  const [estrellas, setEstrellas] = useState(5);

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
          estrellas,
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
          <span className="label" id="tes-estrellas">Calificación</span>
          <PeekRating
            value={estrellas}
            onChange={setEstrellas}
            labels={['Mala', 'Regular', 'Buena', 'Muy buena', 'Excelente']}
            size={30}
            allowClear={false}
            ariaLabel="Calificación"
          />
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
