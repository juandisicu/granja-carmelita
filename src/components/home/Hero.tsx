import { Foto } from '../Foto';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-media">
        <Foto etiqueta="Foto hero · nogales al atardecer" priority className="hero-ph" />
      </div>
      <div className="wrap hero-content">
        <p className="hero-loc">Naturaleza • Convivencia • Armonía</p>
        <h1 id="hero-titulo">
          Granja Carmelita
          <span className="script">un día en el campo, a tu manera</span>
        </h1>
        <p>Desconéctate y aprovecha lo que la naturaleza te puede ofrecer. Eventos, cabaña y camping entre nogales en El Charco, Chihuahua.</p>
        <div className="hero-ctas">
          <a href="#disponibilidad" className="btn btn--primary">Ver fechas disponibles</a>
          <a href="#servicios" className="btn btn--light">Conocer los paquetes</a>
        </div>
      </div>
    </section>
  );
}
