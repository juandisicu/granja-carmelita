import 'server-only';
import { NextResponse } from 'next/server';
import type { ZodError } from 'zod';

// IP del visitante. En Cloudflare viene en cf-connecting-ip, que Cloudflare
// reescribe siempre. Si no está, se toma la ÚLTIMA de x-forwarded-for: la agrega
// el proxy y el visitante no la puede inventar (la primera sí, y con eso se
// saltaba el límite de envíos). x-real-ip no se usa: lo puede mandar el cliente.
export function ipDeHeaders(h: Headers) {
  const cf = h.get('cf-connecting-ip')?.trim();
  if (cf) return cf;
  const cadena = h.get('x-forwarded-for')?.split(',').map((s) => s.trim()).filter(Boolean);
  return cadena?.at(-1) || 'sin-ip';
}

export function ipDe(req: Request) {
  return ipDeHeaders(req.headers);
}

// Límite simple en memoria por IP (suficiente para un solo servidor en Hostinger).
// Se limpia solo: cada minuto borra las claves sin intentos recientes, y si aun
// así pasa de MAX_CLAVES (IPs inventadas) se descartan las más viejas.
const hits = new Map<string, number[]>();
const VENTANA_MAX_MS = 60 * 60_000;
const MAX_CLAVES = 10_000;
let ultimaLimpieza = 0;

function limpiar(ahora: number) {
  if (ahora - ultimaLimpieza < 60_000 && hits.size < MAX_CLAVES) return;
  ultimaLimpieza = ahora;
  for (const [clave, lista] of hits) {
    if (!lista.length || ahora - lista[lista.length - 1] > VENTANA_MAX_MS) hits.delete(clave);
  }
  for (const clave of hits.keys()) {
    if (hits.size < MAX_CLAVES) break;
    hits.delete(clave);
  }
}

function recientes(clave: string, ventanaMs: number, ahora: number) {
  return (hits.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
}

export function limitar(clave: string, max = 5, ventanaMs = 10 * 60_000) {
  const ahora = Date.now();
  limpiar(ahora);
  const lista = recientes(clave, ventanaMs, ahora);
  lista.push(ahora);
  hits.set(clave, lista);
  return lista.length > max;
}

// Para contar solo fallos (login por correo): bloqueado() pregunta sin sumar y
// registrarFallo() suma. Así un acierto no gasta intentos.
// Van en su propio mapa, que solo pierde claves vencidas: inundar `hits` con
// IPs inventadas no puede borrar un bloqueo de login. Su tamaño ya lo frena el
// límite por IP, que se revisa antes en cada intento.
const fallos = new Map<string, number[]>();
let ultimaLimpiezaFallos = 0;

function fallosRecientes(clave: string, ventanaMs: number, ahora: number) {
  return (fallos.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
}

export function bloqueado(clave: string, max: number, ventanaMs: number) {
  return fallosRecientes(clave, ventanaMs, Date.now()).length >= max;
}

export function registrarFallo(clave: string, ventanaMs: number) {
  const ahora = Date.now();
  if (ahora - ultimaLimpiezaFallos > 60_000) {
    ultimaLimpiezaFallos = ahora;
    for (const [k, lista] of fallos) if (ahora - lista[lista.length - 1] > VENTANA_MAX_MS) fallos.delete(k);
  }
  fallos.set(clave, [...fallosRecientes(clave, ventanaMs, ahora), ahora]);
}

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

export function errorValidacion(err: ZodError) {
  const campos: Record<string, string> = {};
  for (const issue of err.issues) campos[issue.path.join('.')] ??= issue.message;
  return json({ ok: false, error: 'Revisa los campos marcados.', campos }, 422);
}

// Solo se acepta JSON. Un formulario de otro sitio solo puede mandar
// text/plain o form-data sin permiso del navegador (CORS); así no puede
// crear solicitudes falsas a nombre de un visitante (CSRF).
export async function leerJson(req: Request) {
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return null;
  try {
    return await req.json();
  } catch {
    return null;
  }
}
