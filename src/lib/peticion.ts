import 'server-only';
import { NextResponse } from 'next/server';
import type { ZodError } from 'zod';

export function ipDe(req: Request) {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || null;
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

export async function leerJson(req: Request) {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
