import { NUMEROS } from '@/content/sitio';
import { Contador } from '../Contador';

export function Numeros() {
  return (
    <section className="section section--nature" aria-labelledby="numeros-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 id="numeros-titulo">Por qué Carmelita</h2>
          <p className="lead">Espacio, sombra de nogal y la granja solo para tu grupo.</p>
        </header>
        <div className="stats">
          {NUMEROS.map((n, i) => (
            <div key={n.texto} className="stat" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <div className="stat-value"><Contador valor={n.valor} /><small>{n.unidad}</small></div>
              <p>{n.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
