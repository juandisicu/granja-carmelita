'use client';

import { useState } from 'react';
import type { ServicioPublico } from '@/content/sitio';
import { Calendario } from './Calendario';

// Calendario oculto por defecto en la página del servicio. Se monta (y por
// tanto pide /api/disponibilidad) solo la primera vez que el usuario lo abre.
export function DisponibilidadToggle({ servicio, hoy }: { servicio: ServicioPublico; hoy: string }) {
  const [abierto, setAbierto] = useState(false);
  const [cargado, setCargado] = useState(false);

  return (
    <>
      <div className="ficha-reveal">
        <p>¿Te interesa? Consulta las fechas libres.</p>
        <button
          type="button"
          className="btn btn--ghost"
          aria-expanded={abierto}
          aria-controls="disponibilidad-servicio"
          onClick={() => {
            setAbierto(!abierto);
            setCargado(true);
          }}
        >
          {abierto ? 'Ocultar calendario' : 'Ver disponibilidad'}
        </button>
      </div>
      <div id="disponibilidad-servicio" className={`cal-wrap ${abierto ? 'is-open' : ''}`} inert={!abierto}>
        <div className="cal-inner">
          {cargado && (
            <div className="cal-box">
              <Calendario servicios={[servicio]} servicioInicial={servicio.slug} mesInicial={hoy.slice(0, 7)} hoy={hoy} embebido />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
