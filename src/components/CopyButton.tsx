'use client';

import { useState } from 'react';
import { Copy } from './icons';

export function CopyButton({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      className="btn btn--ghost"
      style={{ minHeight: 40, padding: '6px 14px', fontSize: 14 }}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        } catch {}
      }}
    >
      <Copy /> <span aria-live="polite">{copiado ? 'Copiada' : 'Copiar'}</span>
    </button>
  );
}
