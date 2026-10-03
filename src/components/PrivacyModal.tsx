'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { EVENTO_AVISO } from './AvisoLink';
import { Close } from './icons';

// <dialog> nativo con showModal(): atrapa el foco, cierra con Esc,
// y el resto de la página queda inerte. Solo se abre por clic del usuario.
export function PrivacyModal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const abrir = () => {
      // En /privacidad el contenido ya está en la página.
      if (pathname === '/privacidad') return window.scrollTo({ top: 0 });
      ref.current?.showModal();
    };
    window.addEventListener(EVENTO_AVISO, abrir);
    return () => window.removeEventListener(EVENTO_AVISO, abrir);
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="aviso-titulo"
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close(); // clic en el fondo
      }}
    >
      <div className="modal-head">
        <h2 id="aviso-titulo">Aviso de privacidad</h2>
        <button type="button" className="icon-btn" aria-label="Cerrar" onClick={() => ref.current?.close()} autoFocus>
          <Close />
        </button>
      </div>
      <div className="modal-body prose">{children}</div>
    </dialog>
  );
}
