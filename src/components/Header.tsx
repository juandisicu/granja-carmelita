import Link from 'next/link';
import { Emblem } from './icons';
import { MenuOverlay } from './MenuOverlay';

// Navbar inspirado en lunadrekiweddings.ca: barra sólida, logo centrado
// (a la izquierda en celular) y solo el botón de menú, que abre un panel
// de pantalla completa con los links alineados a la derecha.
export const LINKS = [
  { href: '/', texto: 'Inicio' },
  { href: '/#historia', texto: 'Nuestra historia' },
  { href: '/#servicios', texto: 'Paquetes' },
  { href: '/#disponibilidad', texto: 'Fechas disponibles' },
  { href: '/#galeria', texto: 'Galería' },
  { href: '/#testimonios', texto: 'Reseñas' },
  { href: '/#preguntas', texto: 'Preguntas frecuentes' },
  { href: '/#como-llegar', texto: 'Cómo llegar' },
  { href: '/#contacto', texto: 'Contacto' },
];

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-bar">
        <Link href="/" className="brand" aria-label="Granja Carmelita, inicio">
          <Emblem className="brand-mark" />
          <span className="brand-text">
            <span className="brand-name">Granja Carmelita</span>
            <span className="brand-sub">El Charco · Chihuahua</span>
          </span>
        </Link>
        <MenuOverlay links={LINKS} />
      </div>
    </header>
  );
}
