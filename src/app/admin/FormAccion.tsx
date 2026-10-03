'use client';

import { useActionState, type ReactNode } from 'react';
import type { EstadoForm } from './actions';

// Formulario con server action que muestra el error o el aviso devuelto.
export function FormAccion({
  action,
  children,
  boton,
  className = 'form-stack',
}: {
  action: (estado: EstadoForm, form: FormData) => Promise<EstadoForm>;
  children: ReactNode;
  boton: string;
  className?: string;
}) {
  const [estado, accion, pendiente] = useActionState(action, undefined);
  return (
    <form action={accion} className={className}>
      {children}
      {estado?.error && <p className="form-msg form-msg--err" role="alert">{estado.error}</p>}
      {estado?.ok && <p className="form-msg form-msg--ok" role="status">{estado.ok}</p>}
      <button className="btn btn--primary" disabled={pendiente}>{pendiente ? 'Guardando…' : boton}</button>
    </form>
  );
}
