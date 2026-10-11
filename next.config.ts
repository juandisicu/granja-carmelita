import type { NextConfig } from 'next';

// Encabezados de seguridad para todo el sitio. El mapa de Google va en un
// iframe hacia google.com, así que no hace falta abrir nada extra aquí.
const seguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Content-Security-Policy', value: csp() },
];

// Qué puede cargar el navegador. Scripts, fuentes, video y estilos salen del
// propio sitio; las fotos pueden venir de cualquier https (la galería del panel
// acepta URLs externas); el único iframe es el mapa de Google.
// 'unsafe-inline' en scripts: Next y next-themes meten scripts en línea al
// hidratar; quitarlo exige un nonce por visita (todo dinámico, sin caché).
function csp() {
  const dev = process.env.NODE_ENV !== 'production';
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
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

const nextConfig: NextConfig = {
  serverExternalPackages: ['mariadb'],
  poweredByHeader: false,
  compress: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // Si el proxy del hosting avisa que la visita llegó por http, se manda a la
  // misma dirección con https (301). En local no hay proxy y no aplica.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          { type: 'header', key: 'x-forwarded-proto', value: 'http' },
          { type: 'host', value: '(?<host>.+)' },
        ],
        destination: 'https://:host/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: seguridad },
      // Fotos y videos de /public: 7 días en caché y se revalidan en segundo plano.
      // (Si se reemplaza una foto con el mismo nombre, tarda hasta 7 días en verse:
      // mejor subirla con otro nombre.)
      {
        source: '/:dir(paquetes|galeria|video)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      // Panel y API: nunca en caché compartida.
      { source: '/admin/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }, { key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default nextConfig;
