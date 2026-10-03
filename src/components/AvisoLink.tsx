'use client';

import type { ReactNode } from 'react';

export const EVENTO_AVISO = 'abrir-aviso';

// Enlace real a /privacidad; con JS se intercepta y abre el modal
// (AVISO_PRIVACIDAD_BORRADOR.md §5.2: si falla el JS, igual funciona).
export function AvisoLink({ children = 'Aviso de privacidad', className }: { children?: ReactNode; className?: string }) {
  return (
    <a
      href="/privacidad"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        window.dispatchEvent(new Event(EVENTO_AVISO));
      }}
    >
      {children}
    </a>
  );
}
