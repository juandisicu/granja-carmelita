import { Foto } from '../Foto';

// PENDIENTE (cliente): la historia real de Carmelita y su foto (está en el Wix).
export function Historia() {
  return (
    <section id="historia" className="section" aria-labelledby="historia-titulo">
      <div className="wrap story">
        <div data-reveal>
          <Foto etiqueta="Foto de Carmelita" alt2 />
        </div>
        <div className="story-text" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <span className="script" style={{ color: 'var(--accent)' }}>quién es Carmelita</span>
          <h2 id="historia-titulo">Nuestra historia</h2>
          <p>[Cómo empezó la granja: quién es Carmelita, desde cuándo está la familia en El Charco y por qué decidieron abrirla a los visitantes.]</p>
          <p>[Qué hace especial el lugar: los nogales, los animales, la casa blanca y la manera en que reciben a cada familia.]</p>
          <p className="story-firma">[Firma]</p>
        </div>
      </div>
    </section>
  );
}
