import type { ContenidoSitio } from '@/content/sitio';
import { MAP_LAT as LAT, MAP_LNG as LNG } from '@/lib/public';
import { CopyButton } from '../CopyButton';
import { MapEmbed } from '../MapEmbed';
import { VideoFondo } from '../VideoFondo';

const destino = LAT && LNG ? `${LAT},${LNG}` : 'El Charco, Chihuahua';

const embed = `https://www.google.com/maps?q=${encodeURIComponent(destino)}&z=14&output=embed`;
const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`;
const waze = LAT && LNG ? `https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes` : `https://waze.com/ul?q=${encodeURIComponent(destino)}&navigate=yes`;

export function ComoLlegar({ llegada }: { llegada: ContenidoSitio['llegada'] }) {
  const { direccion: DIRECCION, rutas: RUTAS, notas: NOTAS_LLEGADA } = llegada;
  return (
    <section id="como-llegar" className="section section--alt" aria-labelledby="llegar-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">te esperamos</span>
          <h2 id="llegar-titulo">Cómo llegar</h2>
        </header>
        <div className="address">
          <code>{DIRECCION}</code>
          <CopyButton texto={DIRECCION} />
        </div>
        <div className="route">
          <div data-reveal="right"><MapEmbed src={embed} /></div>
          <div className="routes" data-reveal="left">
            <figure className="arrival-video">
              <VideoFondo src="/video/llegada.mp4" poster="/video/llegada.webp" etiqueta="Video: llegada en carro y estacionamiento entre nogales" />
              <figcaption>Así se ve la llegada: estacionas entre los nogales.</figcaption>
            </figure>
            {RUTAS.map((r, i) => (
              <div key={i} className="route-card">
                <strong>Desde {r.desde}</strong>
                <span>{r.tiempo} · {r.via}</span>
                <span>{r.referencia}</span>
              </div>
            ))}
            <div className="nav-btns">
              <a className="btn btn--primary" href={gmaps} target="_blank" rel="noopener noreferrer">Google Maps</a>
              <a className="btn btn--ghost" href={waze} target="_blank" rel="noopener noreferrer">Waze</a>
            </div>
            <ul className="notes">
              {NOTAS_LLEGADA.map((n, i) => <li key={i}>· {n}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
