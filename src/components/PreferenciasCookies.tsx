'use client';

import { abrirPreferencias } from './CookieBanner';

export function PreferenciasCookies({ className }: { className?: string }) {
  return (
    <button type="button" className={className ?? 'link-btn'} onClick={abrirPreferencias}>
      Preferencias de cookies
    </button>
  );
}
