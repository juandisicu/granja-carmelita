'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import type { FotoGaleria, VideoGaleria } from '@/content/sitio';
import DriftWall from '../DriftWall';
import { Lightbox } from '../Lightbox';

type Pestana = 'fotos' | 'videos';

// Galería en dos pestañas para que el visitante elija qué ver. Solo se monta la
// pestaña activa: el muro de fotos no anima y los videos no se descargan
// mientras no se están viendo.
export function GaleriaPestanas({ fotos, videos }: { fotos: FotoGaleria[]; videos: VideoGaleria[] }) {
  const [activa, setActiva] = useState<Pestana>('fotos');
  const [abierta, setAbierta] = useState<number | null>(null);
  const [pausaManual, setPausaManual] = useState(false);
  const botones = useRef<Record<Pestana, HTMLButtonElement | null>>({ fotos: null, videos: null });
  const orden: Pestana[] = ['fotos', 'videos'];

  // Flechas izquierda/derecha cambian de pestaña (patrón ARIA de tabs).
  const teclas = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const sig = orden[(orden.indexOf(activa) + (e.key === 'ArrowRight' ? 1 : orden.length - 1)) % orden.length];
    setActiva(sig);
    botones.current[sig]?.focus();
  };

  const pestana = (id: Pestana, texto: string, cuantos: number) => (
    <button
      ref={(el) => {
        botones.current[id] = el;
      }}
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={activa === id}
      aria-controls={`panel-${id}`}
      tabIndex={activa === id ? 0 : -1}
      className="gallery-tab"
      onClick={() => setActiva(id)}
    >
      {texto} <span className="gallery-tab-n">{cuantos}</span>
    </button>
  );

  return (
    <>
      <div className="wrap">
        <div className="gallery-bar">
          <div className="gallery-tabs" role="tablist" aria-label="Qué quieres ver" onKeyDown={teclas}>
            {pestana('fotos', 'Fotos', fotos.length)}
            {pestana('videos', 'Videos', videos.length)}
          </div>
          {activa === 'fotos' && (
            <div className="gallery-tools">
              <p className="gallery-hint">Toca una foto para verla en grande.</p>
              {/* WCAG 2.2.2: todo movimiento de más de 5 s debe poder pausarse. */}
              <button type="button" className="gallery-pausa" aria-pressed={pausaManual} onClick={() => setPausaManual((p) => !p)}>
                {pausaManual ? '▶ Reanudar movimiento' : '❚❚ Pausar movimiento'}
              </button>
            </div>
          )}
        </div>
      </div>

      {activa === 'fotos' ? (
        <div id="panel-fotos" role="tabpanel" aria-labelledby="tab-fotos" className="gallery-wall">
          <DriftWall
            items={fotos}
            dim={0.8}
            ariaLabel="Fotos de Granja Carmelita"
            paused={pausaManual || abierta !== null}
            onTileClick={setAbierta}
          />
          <Lightbox fotos={fotos} indice={abierta} onCambiar={setAbierta} onCerrar={() => setAbierta(null)} />
        </div>
      ) : (
        <div id="panel-videos" role="tabpanel" aria-labelledby="tab-videos" className="wrap">
          <div className="gallery-videos">
            {videos.map((v) => (
              <figure key={v.src} className="gallery-video">
                <video src={v.src} poster={v.poster} controls muted playsInline preload="metadata" aria-label={v.titulo} />
                <figcaption>
                  <strong>{v.titulo}</strong>
                  <span>{v.descripcion}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
