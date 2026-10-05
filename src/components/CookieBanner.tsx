'use client';

import Link from 'next/link';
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

export const EVENTO_ABRIR_COOKIES = 'cookies-abrir';

/** Vuelve a mostrar el popup (enlace “Preferencias de cookies” del pie). */
export function abrirPreferencias() {
  window.dispatchEvent(new Event(EVENTO_ABRIR_COOKIES));
}

// Hoy solo el mapa de Google usa cookies de terceros. Si después se agregan
// Google Analytics o Meta Pixel, cargarlos solo con preferencia 'todas'.
// El detalle de cada cookie está en /cookies (enlazado desde el popup).
export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(leerPreferencia() === null);
    const abrir = () => setVisible(true);
    window.addEventListener(EVENTO_ABRIR_COOKIES, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR_COOKIES, abrir);
  }, []);

  if (!visible) return null;
  const elegir = (v: PreferenciaCookies) => {
    guardarPreferencia(v);
    setVisible(false);
  };

  return (
    <div className="cookies" role="dialog" aria-modal="false" aria-labelledby="cookies-titulo" aria-describedby="cookies-texto">
      <p className="cookies-titulo" id="cookies-titulo">Tu privacidad</p>
      <p id="cookies-texto">
        Usamos cookies necesarias para que el sitio funcione y, si lo aceptas, cookies de terceros como el mapa de Google.
        Consulta cuáles son en nuestra <Link href="/cookies">Política de cookies</Link> y el <AvisoLink>Aviso de privacidad</AvisoLink>.
      </p>
      <div className="cookies-actions">
        <button type="button" className="btn btn--primary" onClick={() => elegir('todas')}>Aceptar todas</button>
        <button type="button" className="btn btn--ghost" onClick={() => elegir('necesarias')}>Solo necesarias</button>
      </div>
    </div>
  );
}
