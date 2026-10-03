import Link from 'next/link';
import { Emblem } from './icons';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { href: '/#servicios', texto: 'Paquetes' },
  { href: '/#historia', texto: 'Historia' },
  { href: '/#galeria', texto: 'Galería' },
  { href: '/#testimonios', texto: 'Reseñas' },
  { href: '/#disponibilidad', texto: 'Fechas' },
  { href: '/#como-llegar', texto: 'Cómo llegar' },
  { href: '/#contacto', texto: 'Contacto' },
];

export function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Granja Carmelita, inicio">
          <Emblem className="brand-mark" />
          <span className="brand-name">Granja Carmelita</span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.texto}</a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a href="/#disponibilidad" className="btn btn--primary">Reservar</a>
        </div>
      </div>
    </header>
  );
}
