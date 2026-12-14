import type { TestimonioPublico } from '@/content/sitio';
import PeekRating from '../PeekRating';
import SpotlightCard from '../SpotlightCard';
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
        {testimonios.length > 0 && (
        <div className="reviews">
          {testimonios.map((t, i) => (
            <SpotlightCard as="figure" key={t.id} className="review" data-reveal="" style={{ '--i': i } as React.CSSProperties}>
              <PeekRating value={t.estrellas} readOnly size={20} lift={0} />
              <blockquote>“{t.texto}”</blockquote>
              <footer>
                <strong>{t.nombre}</strong>
                <span>{ORIGEN[t.origen]}</span>
              </footer>
            </SpotlightCard>
          ))}
        </div>
        )}
        <details className="panel review-form">
          <summary style={{ cursor: 'pointer', fontWeight: 700 }}>¿Ya nos visitaste? Deja tu reseña</summary>
          <div className="review-form-body">
            <TestimonioForm />
          </div>
        </details>
      </div>
    </section>
  );
}
