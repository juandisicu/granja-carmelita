import { INSTAGRAM } from '@/lib/public';
import DriftWall, { type DriftItem } from '../DriftWall';
import { Instagram } from '../icons';

// Por ahora solo las fotos de los paquetes; sumar aquí las fotos de la granja
// en cuanto el cliente las mande (public/galeria/…).
const FOTOS: DriftItem[] = [
  { image: '/paquetes/nogal.webp', title: 'Paquete Nogal' },
  { image: '/paquetes/bellota.webp', title: 'Paquete Bellota' },
  { image: '/paquetes/camping.webp', title: 'Camping entre nogales' },
  { image: '/paquetes/carmelita-fest.webp', title: 'Carmelita Fest' },
];

export function Galeria() {
  return (
    <section id="galeria" className="section" aria-labelledby="galeria-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">así se vive</span>
          <h2 id="galeria-titulo">Galería</h2>
        </header>
      </div>
      <div className="gallery-wall" data-reveal>
        <DriftWall items={FOTOS} dim={0.8} ariaLabel="Fotos de Granja Carmelita" />
      </div>
      <div className="wrap">
        <div className="gallery-cta">
          <p className="lead">Más fotos y videos de cada reunión en nuestro Instagram.</p>
          <a className="btn btn--primary" href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener noreferrer">
            <Instagram /> @{INSTAGRAM}
          </a>
        </div>
      </div>
    </section>
  );
}
