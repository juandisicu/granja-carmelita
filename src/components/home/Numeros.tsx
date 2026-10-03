import { NUMEROS } from '@/content/sitio';

export function Numeros() {
  return (
    <section className="section section--nature" aria-labelledby="numeros-titulo">
      <div className="wrap">
        <header className="section-head">
          <h2 id="numeros-titulo">Por qué Carmelita</h2>
          <p className="lead">Espacio, sombra de nogal y la granja solo para tu grupo.</p>
        </header>
        <div className="stats">
          {NUMEROS.map((n) => (
            <div key={n.texto} className="stat">
              <div className="stat-value">{n.valor}<small>{n.unidad}</small></div>
              <p>{n.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
