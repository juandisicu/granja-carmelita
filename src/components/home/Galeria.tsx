import { INSTAGRAM } from '@/lib/public';
import type { FotoGaleria } from '@/content/sitio';
import DriftWall from '../DriftWall';
import { VideoFondo } from '../VideoFondo';
import { Instagram } from '../icons';

// Fotos editables en /admin/galeria (respaldo: GALERIA_DEMO).
export function Galeria({ fotos }: { fotos: FotoGaleria[] }) {
  return (
    <section id="galeria" className="section" aria-labelledby="galeria-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">así se vive</span>
          <h2 id="galeria-titulo">Galería</h2>
        </header>
        <figure className="gallery-feature" data-reveal>
          <VideoFondo
            src="/video/palapa-asador.mp4"
            poster="/video/palapa-asador.webp"
            etiqueta="Video: la familia comiendo bajo la palapa, junto al asador"
          />
          <figcaption>
            <span className="script">la palapa</span>
            Mesas, asador y sombra de nogal para tu reunión
          </figcaption>
        </figure>
      </div>
      <div className="gallery-wall" data-reveal>
        <DriftWall items={fotos} dim={0.8} ariaLabel="Fotos de Granja Carmelita" />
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
