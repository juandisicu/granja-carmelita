import 'server-only';
import { NextResponse } from 'next/server';
import type { ZodError } from 'zod';

// IP del visitante. Se toma la ÚLTIMA de x-forwarded-for: la agrega el proxy
// de Hostinger y el visitante no la puede inventar (la primera sí, y con eso
// se saltaba el límite de envíos).
export function ipDe(req: Request) {
  const cadena = req.headers.get('x-forwarded-for')?.split(',').map((s) => s.trim()).filter(Boolean);
  return cadena?.at(-1) || req.headers.get('x-real-ip') || 'sin-ip';
}

// Límite simple en memoria por IP (suficiente para un solo servidor en Hostinger).
const hits = new Map<string, number[]>();
export function limitar(clave: string, max = 5, ventanaMs = 10 * 60_000) {
  const ahora = Date.now();
  const lista = (hits.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
  lista.push(ahora);
  hits.set(clave, lista);
  return lista.length > max;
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
