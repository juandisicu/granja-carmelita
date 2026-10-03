'use client';

import { startTransition, useActionState, type ReactNode } from 'react';
import type { EstadoForm } from './actions';

// Formulario con server action que muestra el error o el aviso devuelto.
// Se envía con onSubmit para que React no vacíe los campos cuando hay un
// error (con action={...} React 19 resetea el formulario tras cada envío).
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
    <form
      action={accion}
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => accion(datos));
      }}
    >
      {children}
      {estado?.error && <p className="form-msg form-msg--err" role="alert">{estado.error}</p>}
      {estado?.ok && <p className="form-msg form-msg--ok" role="status">{estado.ok}</p>}
      <button className="btn btn--primary" disabled={pendiente}>{pendiente ? 'Guardando…' : boton}</button>
    </form>
  );
}
