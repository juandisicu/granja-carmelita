'use client';

// <Noise /> de React Bits (https://reactbits.dev), adaptado.
// El original redibuja un canvas de 1024×1024 píxeles cada 2 cuadros (pesado
// en celulares). Aquí se generan unos pocos cuadros de grano chicos una sola
// vez y se alternan como fondo repetido a ~12 fps. Con “reducir movimiento”
// el grano queda fijo; con la pestaña oculta, se detiene.

import { useEffect, useRef } from 'react';
import './Noise.css';

type Props = {
  /** Lado de cada cuadro de grano, en px (se repite en mosaico). */
  patternSize?: number;
  /** Cuántos cuadros distintos se alternan. */
  frames?: number;
  /** Cuadros por segundo. */
  fps?: number;
  /** Opacidad de cada grano, 0–255. */
  patternAlpha?: number;
};

export default function Noise({ patternSize = 160, frames = 6, fps = 12, patternAlpha = 14 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = patternSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const urls: string[] = [];
    for (let f = 0; f < frames; f++) {
      const img = ctx.createImageData(patternSize, patternSize);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = patternAlpha;
      }
      ctx.putImageData(img, 0, 0);
      urls.push(`url(${canvas.toDataURL('image/png')})`);
    }

    let i = 0;
    el.style.backgroundImage = urls[0];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % urls.length;
      el.style.backgroundImage = urls[i];
    }, 1000 / fps);
    return () => window.clearInterval(id);
  }, [patternSize, frames, fps, patternAlpha]);

  return <div ref={ref} className="noise-overlay" aria-hidden="true" style={{ backgroundSize: `${patternSize}px` }} />;
}
