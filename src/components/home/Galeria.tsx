import { INSTAGRAM } from '@/lib/public';
import { VIDEOS_GALERIA, type FotoGaleria } from '@/content/sitio';
import { GaleriaPestanas } from './GaleriaPestanas';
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
      </div>
      <div data-reveal>
        <GaleriaPestanas fotos={fotos} videos={VIDEOS_GALERIA} />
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
