// Qué puede cargar el navegador. Se arma en proxy.ts con un nonce nuevo en cada
// visita: solo corren los scripts que lo llevan (Next se lo pone a los suyos y
// layout.tsx a los propios), así un script inyectado no se ejecuta.
// Scripts, fuentes, video y estilos salen del propio sitio; las fotos pueden
// venir de cualquier https (la galería del panel acepta URLs externas); el único
// iframe es el mapa de Google.
export function csp(nonce: string) {
  const dev = process.env.NODE_ENV !== 'production';
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "media-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}`,
    'frame-src https://www.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ');
}
