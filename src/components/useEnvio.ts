'use client';

import { useState } from 'react';

type Estado = { tipo: 'inicial' | 'enviando' | 'ok' | 'error'; mensaje?: string; campos?: Record<string, string> };

// Envía JSON a una ruta de la API y expone el estado del formulario.
export function useEnvio(url: string) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'inicial' });

  async function enviar(datos: unknown) {
    setEstado({ tipo: 'enviando' });
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setEstado({ tipo: 'error', mensaje: body.error ?? 'No se pudo enviar. Intenta de nuevo.', campos: body.campos });
        return false;
      }
      setEstado({ tipo: 'ok' });
      return true;
    } catch {
      setEstado({ tipo: 'error', mensaje: 'Sin conexión. Intenta de nuevo.' });
      return false;
    }
  }

  return { estado, enviar, error: (campo: string) => estado.campos?.[campo] };
}
