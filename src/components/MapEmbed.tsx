'use client';

import { useEffect, useState } from 'react';
import { EVENTO_COOKIES, guardarPreferencia, leerPreferencia } from './CookieBanner';
import { Pin } from './icons';

// El iframe de Google pone cookies de terceros: solo se carga si el visitante
// aceptó cookies o si toca "Ver mapa" (REFERENCIAS_WEB.md, "Cómo llegar").
export function MapEmbed({ src }: { src: string }) {
  const [cargar, setCargar] = useState(false);

  useEffect(() => {
    const revisar = () => setCargar((c) => c || leerPreferencia() === 'todas');
    revisar();
    window.addEventListener(EVENTO_COOKIES, revisar);
    return () => window.removeEventListener(EVENTO_COOKIES, revisar);
  }, []);

  return (
    <div className="map">
      {cargar ? (
        <iframe src={src} title="Mapa de ubicación de Granja Carmelita" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="ph">
          <Pin width={40} height={40} />
          <button type="button" className="btn btn--light" onClick={() => { guardarPreferencia('todas'); setCargar(true); }}>
            Ver mapa
          </button>
          <span style={{ fontSize: 13, opacity: .9 }}>Al abrirlo, Google Maps puede usar cookies.</span>
        </div>
      )}
    </div>
  );
}
