import { TIMEZONE } from './public';

// "Hoy" en America/Mexico_City como YYYY-MM-DD (BASE_DATOS_Y_HOSTING.md §3).
export function hoyMx(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

export function mesActualMx(): string {
  return hoyMx().slice(0, 7);
}

// Columnas @db.Date: se guardan como medianoche UTC del día local.
export const isoADate = (iso: string) => new Date(`${iso}T00:00:00.000Z`);
export const dateAIso = (d: Date) => d.toISOString().slice(0, 10);

export function diasDelMes(mes: string): string[] {
  const [y, m] = mes.split('-').map(Number);
  const total = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: total }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`);
}

export function sumarMeses(mes: string, n: number): string {
  const [y, m] = mes.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.toISOString().slice(0, 7);
}

export function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(isoADate(iso));
}

export function fechaCorta(iso: string): string {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}

export const esMes = (s: string) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
// Además del formato, el día debe existir (rechaza 2026-02-31).
export const esFecha = (s: string) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s)) return false;
  const [a, m, d] = s.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d)).getUTCDate() === d;
};
