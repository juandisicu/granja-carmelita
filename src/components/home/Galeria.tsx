import { INSTAGRAM } from '@/lib/public';
import { Foto } from '../Foto';
import { Instagram } from '../icons';

// Placeholders hasta recibir las fotos. El feed en vivo de Instagram requiere
// conectar la API de Instagram (cuenta de empresa + token): pendiente.
const FOTOS = [
  { etiqueta: 'Casa blanca', clase: 'tall' },
  { etiqueta: 'Nogales', clase: '' },
  { etiqueta: 'Caballos', clase: '' },
  { etiqueta: 'Reunión familiar', clase: 'wide' },
  { etiqueta: 'Atardecer', clase: 'tall' },
  { etiqueta: 'Asador', clase: '' },
  { etiqueta: 'Toma aérea', clase: 'wide' },
];

export function Galeria() {
  return (
    <section id="galeria" className="section" aria-labelledby="galeria-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">así se vive</span>
          <h2 id="galeria-titulo">Galería</h2>
        </header>
        <div className="gallery">
          {FOTOS.map((f, i) => (
            <div key={f.etiqueta} className={f.clase} data-reveal="down" style={{ '--i': i % 4, display: 'grid' } as React.CSSProperties}><Foto etiqueta={f.etiqueta} alt2={i % 3 === 1} /></div>
          ))}
        </div>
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
