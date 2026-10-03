import type { CSSProperties } from 'react';
import { Foto } from '../Foto';

const LEMA = ['Naturaleza', 'Convivencia', 'Armonía'];
const retraso = (ms: number) => ({ '--d': ms }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-media">
        <Foto etiqueta="Foto hero · nogales al atardecer" priority className="hero-ph" />
      </div>
      <div className="wrap hero-content">
        <p className="hero-loc" aria-label={LEMA.join(', ')}>
          {LEMA.map((w, i) => (
            <span key={w} aria-hidden>
              {i > 0 && ' • '}
              <span className="word" style={retraso(i * 80)}>{w}</span>
            </span>
          ))}
        </p>
        <h1 id="hero-titulo">
          <span className="line" style={retraso(200)}>Granja</span>
          <span className="line" style={retraso(320)}>Carmelita</span>
          <span className="line script" style={retraso(440)}>un día en el campo, a tu manera</span>
        </h1>
        <p style={retraso(560)}>Desconéctate y aprovecha lo que la naturaleza te puede ofrecer. Eventos, cabaña y camping entre nogales en El Charco, Chihuahua.</p>
        <div className="hero-ctas" style={retraso(680)}>
          <a href="#disponibilidad" className="btn btn--primary">Ver fechas disponibles</a>
          <a href="#servicios" className="btn btn--light">Conocer los paquetes</a>
        </div>
      </div>
    </section>
  );
}
