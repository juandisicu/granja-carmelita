'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/admin', texto: 'Calendario' },
  { href: '/admin/solicitudes', texto: 'Solicitudes' },
  { href: '/admin/paquetes', texto: 'Paquetes' },
  { href: '/admin/extras', texto: 'Extras' },
  { href: '/admin/resenas', texto: 'Reseñas' },
  { href: '/admin/contenido', texto: 'Contenido' },
  { href: '/admin/galeria', texto: 'Galería' },
  { href: '/admin/arco', texto: 'Privacidad (ARCO)' },
];

export function AdminNav() {
  const ruta = usePathname();
  const activo = (href: string) => (href === '/admin' ? ruta === '/admin' || ruta.startsWith('/admin/dia') : ruta.startsWith(href));
  return (
    <nav className="adm-nav" aria-label="Panel">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} aria-current={activo(l.href) ? 'page' : undefined}>{l.texto}</Link>
      ))}
    </nav>
  );
}
