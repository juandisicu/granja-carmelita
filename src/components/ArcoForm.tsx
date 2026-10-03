'use client';

import { useEnvio } from './useEnvio';

export function ArcoForm() {
  const { estado, enviar, error } = useEnvio('/api/arco');

  if (estado.tipo === 'ok') {
    return <p className="form-msg form-msg--ok" role="status">Recibimos su solicitud. Le responderemos por correo dentro del plazo legal.</p>;
  }

  return (
    <form
      className="form-stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        enviar(Object.fromEntries(f));
      }}
    >
      <div className="grid-2">
        <div className="field">
          <label htmlFor="arco-nombre">Nombre completo</label>
          <input id="arco-nombre" name="nombre" autoComplete="name" required aria-invalid={!!error('nombre')} />
          {error('nombre') && <span className="hint">{error('nombre')}</span>}
        </div>
        <div className="field">
          <label htmlFor="arco-email">Correo para responderle</label>
          <input id="arco-email" name="email" type="email" autoComplete="email" required aria-invalid={!!error('email')} />
          {error('email') && <span className="hint">{error('email')}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="arco-tipo">Derecho que desea ejercer</label>
        <select id="arco-tipo" name="tipo" defaultValue="A">
          <option value="A">Acceso</option>
          <option value="R">Rectificación</option>
          <option value="C">Cancelación</option>
          <option value="O">Oposición</option>
          <option value="revocacion">Revocar mi consentimiento</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="arco-detalle">Describa los datos y su solicitud</label>
        <textarea id="arco-detalle" name="detalle" required aria-invalid={!!error('detalle')} />
        {error('detalle') && <span className="hint">{error('detalle')}</span>}
        <span className="hint">Le pediremos una identificación por correo para verificar que es usted.</span>
      </div>
      <div className="hp" aria-hidden>
        <label>Empresa <input name="empresa" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {estado.tipo === 'error' && <p className="form-msg form-msg--err" role="alert">{estado.mensaje}</p>}
      <button className="btn btn--primary" disabled={estado.tipo === 'enviando'}>
        {estado.tipo === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
      </button>
    </form>
  );
}
