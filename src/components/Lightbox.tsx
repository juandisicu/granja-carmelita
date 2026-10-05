'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from './icons';

export type FotoLightbox = { image: string; title: string; video?: string };

// Visor de fotos a pantalla completa. No sabe nada del muro de la galería:
// recibe la lista de fotos ÚNICAS y el índice abierto (null = cerrado).
// - <dialog> nativo: atrapa el foco, Esc y devuelve el foco al cerrar.
// - Entrada en el historial: el botón “atrás” del celular (y del navegador
//   de Instagram) cierra la foto en vez de sacar al visitante del sitio.
// - Flechas, deslizar con el dedo y contador “3 de 11”.
export function Lightbox({
  fotos,
  indice,
  onCambiar,
  onCerrar,
}: {
  fotos: FotoLightbox[];
  indice: number | null;
  onCambiar: (i: number) => void;
  onCerrar: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const [verVideo, setVerVideo] = useState(false);
  const abierto = indice !== null;
  const foto = indice !== null ? fotos[indice] : null;
  const total = fotos.length;

  const cerrarYa = useCallback(() => {
    ref.current?.close();
    document.documentElement.style.overflow = '';
    onCerrar();
  }, [onCerrar]);

  const pedirCierre = useCallback(() => {
    if (history.state?.gcFoto) history.back(); // popstate cierra
    else cerrarYa();
  }, [cerrarYa]);

  // Abrir / cerrar el <dialog> según el índice.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
      history.pushState({ ...history.state, gcFoto: true }, '');
    }
  }, [abierto]);

  useEffect(() => {
    const alVolver = () => {
      if (ref.current?.open) cerrarYa();
    };
    window.addEventListener('popstate', alVolver);
    return () => window.removeEventListener('popstate', alVolver);
  }, [cerrarYa]);

  // Al cambiar de foto: vuelve a la imagen y precarga las vecinas.
  useEffect(() => {
    setVerVideo(false);
    if (indice === null) return;
    for (const d of [-1, 1]) new Image().src = fotos[(indice + d + total) % total].image;
  }, [indice, fotos, total]);

  const mover = (d: number) => indice !== null && onCambiar((indice + d + total) % total);

  const soltar = (e: PointerEvent) => {
    const t = toque.current;
    toque.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={foto ? `Foto ${indice! + 1} de ${total}: ${foto.title}` : 'Foto'}
      onCancel={(e) => {
        e.preventDefault();
        pedirCierre();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) pedirCierre(); // toque en el fondo
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') mover(1);
        if (e.key === 'ArrowLeft') mover(-1);
      }}
    >
      {foto && (
        <>
          <div className="lightbox-bar">
            <span className="lightbox-n" aria-live="polite">{indice! + 1} de {total}</span>
            <button type="button" className="lightbox-cerrar" onClick={pedirCierre} aria-label="Cerrar foto">
              <span aria-hidden>×</span> Cerrar
            </button>
          </div>

          <figure
            className="lightbox-fig"
            onPointerDown={(e) => {
              toque.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={soltar}
            onPointerCancel={() => {
              toque.current = null;
            }}
          >
            {verVideo && foto.video ? (
              <video key={foto.video} src={foto.video} controls autoPlay playsInline className="lightbox-media" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={foto.image} src={foto.image} alt={foto.title} className="lightbox-media" draggable={false} />
            )}
            <figcaption>
              <span>{foto.title}</span>
              {foto.video && !verVideo && (
                <button type="button" className="btn btn--light btn--sm" onClick={() => setVerVideo(true)}>
                  ▶ Ver el video
                </button>
              )}
            </figcaption>
          </figure>

          {total > 1 && (
            <>
              <button type="button" className="lightbox-nav lightbox-nav--prev" onClick={() => mover(-1)} aria-label="Foto anterior">
                <ChevronLeft />
              </button>
              <button type="button" className="lightbox-nav lightbox-nav--next" onClick={() => mover(1)} aria-label="Foto siguiente">
                <ChevronRight />
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
