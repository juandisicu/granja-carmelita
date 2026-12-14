import 'server-only';
import { NextResponse } from 'next/server';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import type { ZodError } from 'zod';

// IP del visitante.
// En Vercel (process.env.VERCEL) se usa x-real-ip, que Vercel pone con la IP
// real del visitante. Si faltara, la primera de x-forwarded-for: Vercel
// sobrescribe ese encabezado (no agrega a lo que mande el visitante), así que
// ahí la primera también es la suya.
// Fuera de Vercel (tu PC, Cloudflare) se mantiene lo de antes: cf-connecting-ip,
// que Cloudflare reescribe siempre, o la ÚLTIMA de x-forwarded-for, que agrega
// el proxy; la primera y x-real-ip las puede inventar el visitante.
export function ipDeHeaders(h: Headers) {
  const cadena = h.get('x-forwarded-for')?.split(',').map((s) => s.trim()).filter(Boolean);
  if (process.env.VERCEL) {
    return h.get('x-real-ip')?.trim() || cadena?.[0] || 'sin-ip';
  }
  const cf = h.get('cf-connecting-ip')?.trim();
  if (cf) return cf;
  return cadena?.at(-1) || 'sin-ip';
}

export function ipDe(req: Request) {
  return ipDeHeaders(req.headers);
}

// ── Límites de intentos ───────────────────────────────────────────────
// En Vercel cada visita puede caer en una instancia distinta, así que un mapa
// en memoria no frena a nadie. Con UPSTASH_REDIS_REST_URL y _TOKEN los
// contadores viven en Upstash Redis y valen para todas las instancias.
// Sin esas variables (desarrollo en tu PC) se usa la memoria, como antes.
// Si Redis falla o tarda más de ESPERA_REDIS_MS, también se cae a la memoria
// en vez de dejar pasar todo sin límite.
const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN })
    : null;

// En Vercel sin Upstash, el límite en memoria casi no frena a nadie: que quede
// a la vista en los logs (y `npm run env:check` lo marca como FALTA).
if (process.env.VERCEL && !redis) {
  console.error('FALTA UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN: el límite de intentos solo vale por instancia.');
}

// Ojo: al vencer su `timeout`, @upstash/ratelimit NO lanza error, responde
// success: true con reason "timeout" (dejaría pasar todo). Por eso se revisa
// `reason` y se trata como una falla.
const ESPERA_REDIS_MS = 2000;

function conEspera<T>(promesa: Promise<T>): Promise<T> {
  let id: ReturnType<typeof setTimeout> | undefined;
  const vencida = new Promise<never>((_, rechazar) => {
    id = setTimeout(() => rechazar(new Error('Upstash tardó demasiado')), ESPERA_REDIS_MS);
  });
  return Promise.race([promesa, vencida]).finally(() => clearTimeout(id));
}

const limitadores = new Map<string, Ratelimit>();
function limitador(tipo: 'hits' | 'fallos', max: number, ventanaMs: number) {
  const clave = `${tipo}:${max}:${ventanaMs}`;
  let rl = limitadores.get(clave);
  if (!rl && redis) {
    rl = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(max, `${ventanaMs} ms`),
      prefix: `gc:${tipo}:${max}:${ventanaMs}`,
      timeout: ESPERA_REDIS_MS,
    });
    limitadores.set(clave, rl);
  }
  return rl;
}

// Respaldo en memoria (un solo servidor). Se limpia solo: cada minuto borra
// las claves sin intentos recientes, y si aun así pasa de MAX_CLAVES (IPs
// inventadas) se descartan las más viejas.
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

function limitarEnMemoria(clave: string, max: number, ventanaMs: number) {
  const ahora = Date.now();
  limpiar(ahora);
  const lista = recientes(clave, ventanaMs, ahora);
  lista.push(ahora);
  hits.set(clave, lista);
  return lista.length > max;
}

// Suma un intento y responde true si ya se pasó del límite.
export async function limitar(clave: string, max = 5, ventanaMs = 10 * 60_000) {
  const rl = limitador('hits', max, ventanaMs);
  if (rl) {
    try {
      const { success, reason } = await rl.limit(clave);
      if (reason === 'timeout') throw new Error('Upstash tardó demasiado');
      return !success;
    } catch (err) {
      console.error('Upstash no respondió; se usa el límite en memoria.', err);
    }
  }
  return limitarEnMemoria(clave, max, ventanaMs);
}

// Para contar solo fallos (login por correo): bloqueado() pregunta sin sumar y
// registrarFallo() suma. Así un acierto no gasta intentos. Los dos deben
// recibir el mismo max y la misma ventana.
// En memoria van en su propio mapa, que solo pierde claves vencidas: inundar
// `hits` con IPs inventadas no puede borrar un bloqueo de login. Su tamaño ya
// lo frena el límite por IP, que se revisa antes en cada intento.
const fallos = new Map<string, number[]>();
let ultimaLimpiezaFallos = 0;

function fallosRecientes(clave: string, ventanaMs: number, ahora: number) {
  return (fallos.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
}

export async function bloqueado(clave: string, max: number, ventanaMs: number) {
  const rl = limitador('fallos', max, ventanaMs);
  if (rl) {
    try {
      const { remaining } = await conEspera(rl.getRemaining(clave));
      return remaining <= 0;
    } catch (err) {
      console.error('Upstash no respondió; se usa el límite en memoria.', err);
    }
  }
  return fallosRecientes(clave, ventanaMs, Date.now()).length >= max;
}

export async function registrarFallo(clave: string, max: number, ventanaMs: number) {
  const ahora = Date.now();
  // La memoria se anota siempre: si Redis se cae después, el respaldo ya sabe
  // de los fallos recientes.
  if (ahora - ultimaLimpiezaFallos > 60_000) {
    ultimaLimpiezaFallos = ahora;
    for (const [k, lista] of fallos) if (ahora - lista[lista.length - 1] > VENTANA_MAX_MS) fallos.delete(k);
  }
  fallos.set(clave, [...fallosRecientes(clave, ventanaMs, ahora), ahora]);

  const rl = limitador('fallos', max, ventanaMs);
  if (rl) {
    try {
      const { reason } = await rl.limit(clave);
      if (reason === 'timeout') throw new Error('Upstash tardó demasiado');
    } catch (err) {
      console.error('Upstash no respondió al registrar un fallo.', err);
    }
  }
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
