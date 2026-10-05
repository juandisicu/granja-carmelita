import type { CSSProperties } from 'react';
import type { ContenidoSitio } from '@/content/sitio';
import { VideoFondo } from '../VideoFondo';
import StarBorder from '../StarBorder';

const retraso = (ms: number) => ({ '--d': ms }) as CSSProperties;

export function Hero({ hero }: { hero: ContenidoSitio['hero'] }) {
  const LEMA = hero.lema;
  const palabras = hero.titulo.split(/\s+/).filter(Boolean);
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-media">
        <VideoFondo src="/video/hero-cuatrimoto.mp4" srcMovil="/video/hero-cuatrimoto-movil.mp4" poster="/video/hero-cuatrimoto.webp" className="hero-video" />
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
          {palabras.map((p, i) => (
            <span key={i} className="line" style={retraso(200 + i * 120)}>{p}</span>
          ))}
          <span className="line script" style={retraso(200 + palabras.length * 120)}>{hero.subtitulo}</span>
        </h1>
        <p style={retraso(560)}>{hero.texto}</p>
        <div className="hero-ctas" style={retraso(680)}>
          <StarBorder href="/reservas">Ver fechas disponibles</StarBorder>
          <a href="#servicios" className="btn btn--light">Conocer los paquetes</a>
        </div>
      </div>
    </section>
  );
}
