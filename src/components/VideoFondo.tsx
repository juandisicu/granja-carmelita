'use client';

import { useEffect, useRef, useState } from 'react';

// Video decorativo en bucle (sin sonido). Se muestra primero el poster, que es
// liviano; el video solo se descarga si el visitante no pidió “reducir
// movimiento” ni “ahorro de datos”, y se pausa cuando sale de pantalla.
export function VideoFondo({
  src,
  srcMovil,
  poster,
  className = '',
  etiqueta,
}: {
  src: string;
  /** Versión más ligera para pantallas angostas (opcional). */
  srcMovil?: string;
  poster: string;
  className?: string;
  /** Descripción para lectores de pantalla; sin ella el video es decorativo. */
  etiqueta?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [cargar, setCargar] = useState(false);

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!quieto && !ahorro) setCargar(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!cargar || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [cargar]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={cargar}
      preload={cargar ? 'auto' : 'none'}
      aria-label={etiqueta}
      aria-hidden={etiqueta ? undefined : true}
    >
      {cargar && srcMovil && <source src={srcMovil} type="video/mp4" media="(max-width: 700px)" />}
      {cargar && <source src={src} type="video/mp4" />}
    </video>
  );
}
