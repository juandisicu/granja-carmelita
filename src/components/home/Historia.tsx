import type { CSSProperties } from 'react';
import { Foto } from '../Foto';

export function Historia() {
  return (
    <section id="historia" className="section" aria-labelledby="historia-titulo">
      <div className="wrap story">
        <div data-reveal="right">
          <Foto etiqueta="Foto de Doña Carmen" alt2 />
        </div>
        <div className="story-text" data-reveal="left" style={{ '--i': 1 } as CSSProperties}>
          <span className="script" style={{ color: 'var(--accent)' }}>desde 2017</span>
          <h2 id="historia-titulo">Nuestra historia</h2>
          <p>
            Granja Carmelita nació del profundo cariño por la tierra de <strong>Doña Carmen</strong>, matriarca de nuestra familia, y
            por el pueblo que la vio crecer.
          </p>
          <p>
            Inspirados por su amor a este lugar, decidimos construir aquí un pedacito de nuestro hogar y convertirlo en un espacio
            para compartir, disfrutar de la naturaleza y crear nuevos recuerdos juntos.
          </p>
          <p className="story-firma">Hugo y Edgar Ortega</p>
          <p className="story-rol">Fundadores</p>
        </div>
      </div>
    </section>
  );
}
