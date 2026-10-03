// Datos públicos (NEXT_PUBLIC_*): se pueden usar en cliente y servidor.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '';
export const INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM || 'granja_carmelita_chco';
export const AVISO_VERSION = '2026-10';
export const TIMEZONE = 'America/Mexico_City';

export function whatsappLink(mensaje: string) {
  const base = WHATSAPP ? `https://wa.me/${WHATSAPP}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}
