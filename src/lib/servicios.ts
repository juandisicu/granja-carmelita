// Formato de los paquetes; sin dependencias de servidor (cliente y servidor).
import type { ServicioPublico } from '@/content/sitio';

export function precioTexto(s: Pick<ServicioPublico, 'precioBase'>) {
  return s.precioBase > 0 ? `$${s.precioBase.toLocaleString('es-MX')}` : '[$X]';
}

export function capacidadTexto(s: Pick<ServicioPublico, 'capacidadMin' | 'capacidadMax'>) {
  return s.capacidadMin ? `${s.capacidadMin}–${s.capacidadMax} personas` : `Hasta ${s.capacidadMax} personas`;
}

// Chips del slider: los que se cargaron en /admin o, si no hay, cupo · duración · precio.
export function chipsDe(s: ServicioPublico) {
  if (s.chips.length) return s.chips;
  return [capacidadTexto(s), s.duracion, s.precioBase > 0 ? `Desde ${precioTexto(s)}` : null].filter(Boolean) as string[];
}

// "01", "02"… según el orden en que se muestran.
export const numeroPaquete = (i: number) => String(i + 1).padStart(2, '0');
