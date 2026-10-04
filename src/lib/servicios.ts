// Formato de los paquetes; sin dependencias de servidor (cliente y servidor).
import type { ExtraPublico, ServicioPublico } from '@/content/sitio';

export const pesos = (n: number) => `$${n.toLocaleString('es-MX')}`;

// "$3,500", o "Desde $3,500" si el paquete tiene varias opciones (Bellota).
export function precioTexto(s: Pick<ServicioPublico, 'precioBase' | 'precios'>) {
  if (!(s.precioBase > 0)) return '[Precio pendiente]';
  return s.precios.length > 1 ? `Desde ${pesos(s.precioBase)}` : pesos(s.precioBase);
}

export function capacidadTexto(s: Pick<ServicioPublico, 'capacidadMin' | 'capacidadMax' | 'capacidadDetalle'>) {
  if (s.capacidadDetalle) return s.capacidadDetalle;
  if (!s.capacidadMax) return null;
  return s.capacidadMin ? `${s.capacidadMin}–${s.capacidadMax} personas` : `Hasta ${s.capacidadMax} personas`;
}

// "$250 por hora" · "Costo adicional" (si aún no tiene precio).
export function extraTexto(e: ExtraPublico) {
  if (e.monto == null) return 'costo adicional';
  const unidad = { hora: 'por hora', persona: 'por persona', pieza: 'cada una' }[e.unidad] ?? `por ${e.unidad}`;
  return `${pesos(e.monto)} ${unidad}`;
}

// Chips del slider: los que se cargaron en /admin o, si no hay, cupo · duración · precio.
export function chipsDe(s: ServicioPublico) {
  if (s.chips.length) return s.chips;
  return [capacidadTexto(s), s.duracion, s.precioBase > 0 ? precioTexto(s) : null].filter(Boolean) as string[];
}

// "01", "02"… según el orden en que se muestran.
export const numeroPaquete = (i: number) => String(i + 1).padStart(2, '0');
