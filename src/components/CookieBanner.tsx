'use client';

import { useEffect, useState } from 'react';
import { AvisoLink } from './AvisoLink';

const CLAVE = 'cookies';
export type PreferenciaCookies = 'todas' | 'necesarias';
export const EVENTO_COOKIES = 'cookies-cambio';

export function leerPreferencia(): PreferenciaCookies | null {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'todas' || v === 'necesarias' ? v : null;
  } catch {
    return null;
  }
}

export function guardarPreferencia(v: PreferenciaCookies) {
  try {
    localStorage.setItem(CLAVE, v);
  } catch {}
  window.dispatchEvent(new Event(EVENTO_COOKIES));
}

// Hoy solo el mapa de Google usa cookies de terceros. Si después se agregan
// Google Analytics o Meta Pixel, cargarlos solo con preferencia 'todas'.
export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(leerPreferencia() === null), []);

  if (!visible) return null;
  const elegir = (v: PreferenciaCookies) => {
    guardarPreferencia(v);
    setVisible(false);
  };

  return (
    <div className="cookies" role="region" aria-label="Aviso de cookies">
      <p>
        Usamos cookies necesarias para que el sitio funcione y, si lo aceptas, cookies de terceros (como el mapa de Google).{' '}
        <AvisoLink>Más información</AvisoLink>.
      </p>
      <div className="cookies-actions">
        <button type="button" className="btn btn--primary" onClick={() => elegir('todas')}>Aceptar</button>
        <button type="button" className="btn btn--ghost" onClick={() => elegir('necesarias')}>Solo necesarias</button>
      </div>
    </div>
  );
}
