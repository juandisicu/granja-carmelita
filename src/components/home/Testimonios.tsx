import type { TestimonioPublico } from '@/content/sitio';
import { Star } from '../icons';
import { TestimonioForm } from '../TestimonioForm';

const ORIGEN = { google: 'Google', instagram: 'Instagram', web: 'Sitio web' };

export function Testimonios({ testimonios }: { testimonios: TestimonioPublico[] }) {
  return (
    <section id="testimonios" className="section section--alt" aria-labelledby="testimonios-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">lo que dicen</span>
          <h2 id="testimonios-titulo">Reseñas</h2>
        </header>
        <div className="reviews">
          {testimonios.map((t, i) => (
            <figure key={t.id} className="review" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <div className="stars" aria-label={`${t.estrellas} de 5 estrellas`}>
                {Array.from({ length: t.estrellas }, (_, i) => <Star key={i} />)}
              </div>
              <blockquote>“{t.texto}”</blockquote>
              <footer>
                <strong>{t.nombre}</strong>
                <span>{ORIGEN[t.origen]}</span>
              </footer>
            </figure>
          ))}
        </div>
        <details className="panel" style={{ marginTop: 28, maxWidth: 640 }}>
          <summary style={{ cursor: 'pointer', fontWeight: 700 }}>¿Ya nos visitaste? Deja tu reseña</summary>
          <div style={{ marginTop: 18 }}>
            <TestimonioForm />
          </div>
        </details>
      </div>
    </section>
  );
}
