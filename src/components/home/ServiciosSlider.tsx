'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ServicioPublico } from '@/content/sitio';
import { chipsDe, numeroPaquete } from '@/lib/servicios';
import GlareHover from '../GlareHover';
import { LogoServicio, tieneLogo } from '../LogoServicio';
import { ChevronLeft, ChevronRight } from '../icons';

// Slider de servicios (SLIDER_SERVICIOS_PROTOTIPO.html): un paquete por slide,
// estilo ficha del Wix. Swipe con scroll-snap, flechas, puntos y ←/→.
// Sin autoplay a propósito.
export function ServiciosSlider({ paquetes }: { paquetes: ServicioPublico[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);

  const ir = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const destino = Math.max(0, Math.min(i, paquetes.length - 1));
    el.scrollTo({ left: destino * el.clientWidth });
  }, [paquetes.length]);

  // El índice sale del scroll, así también se actualiza con el swipe.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const sync = () => {
      clearTimeout(t);
      t = setTimeout(() => setActual(Math.round(el.scrollLeft / el.clientWidth)), 60);
    };
    el.addEventListener('scroll', sync, { passive: true });
    return () => { el.removeEventListener('scroll', sync); clearTimeout(t); };
  }, []);

  return (
    <section id="servicios" className="section" aria-roledescription="carrusel" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <div className="slider-head" data-reveal>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="script">elige tu día</span>
            <h2 id="servicios-titulo">Nuestros servicios</h2>
          </div>
          <div className="slider-ctrls">
            <button type="button" className="icon-btn" aria-label="Servicio anterior" disabled={actual === 0} onClick={() => ir(actual - 1)}>
              <ChevronLeft />
            </button>
            <button type="button" className="icon-btn" aria-label="Servicio siguiente" disabled={actual >= paquetes.length - 1} onClick={() => ir(actual + 1)}>
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="slider-frame" data-reveal>
          <div
            ref={track}
            className="slider-track"
            tabIndex={0}
            aria-label="Servicios: usa las flechas del teclado para avanzar"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); }
              if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); }
            }}
          >
            {paquetes.map((s, i) => (
              <article key={s.slug} className="slide" role="group" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${paquetes.length}: ${s.nombre}`}>
                <div className="slide-top">
                  <span className="slide-num">{numeroPaquete(i)}</span>
                  <h3 className="slide-name">{s.nombre}</h3>
                </div>
                <div className="slide-img">
                  {tieneLogo(s.slug) ? (
                    <LogoServicio slug={s.slug} nombre={s.nombre} className="slide-logo" />
                  ) : s.imagenUrl || s.animalImg ? (
                    <GlareHover>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={(s.imagenUrl ?? s.animalImg)!} alt={`${s.nombre}: ilustración y qué incluye`} loading={i === 0 ? 'eager' : 'lazy'} />
                    </GlareHover>
                  ) : (
                    <div className="slide-blob" role="img" aria-label={`Espacio para ilustración: ${s.animal ?? s.nombre}`}>
                      Ilustración {s.animal?.toLowerCase() ?? s.nombre}
                      <br />(placeholder)
                    </div>
                  )}
                </div>
                <div className="slide-body">
                  <p className="slide-desc">{s.descripcion}</p>
                  {s.historiaCorta && <p className="slide-story">{s.historiaCorta}</p>}
                  <ul className="chips" aria-label="Datos del paquete">
                    {chipsDe(s).map((c) => <li key={c} className="chip">{c}</li>)}
                  </ul>
                  <Link href={`/servicios/${s.slug}`} className="btn btn--primary slide-btn">
                    Ver paquete <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="slider-dots" aria-label="Elegir servicio">
          {paquetes.map((s, i) => (
            <button key={s.slug} type="button" className="dot" aria-label={s.nombre} aria-current={i === actual} onClick={() => ir(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
