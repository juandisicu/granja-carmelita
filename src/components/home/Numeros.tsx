import type { ContenidoSitio } from '@/content/sitio';
import { Contador } from '../Contador';

export function Numeros({ numeros }: { numeros: ContenidoSitio['numeros'] }) {
  return (
    <section className="section section--nature" aria-labelledby="numeros-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 id="numeros-titulo">Por qué Carmelita</h2>
          <p className="lead">Espacio, sombra de nogal y la granja solo para tu grupo.</p>
        </header>
        <div className="stats">
          {numeros.map((n, i) => (
            <div key={i} className="stat" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <div className="stat-value"><Contador valor={n.valor} /><small>{n.unidad}</small></div>
              <p>{n.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
