import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { COOKIE_SESION, DURACION_SESION_S, firmarSesion, verificarSesion, type Sesion } from './sesion';

export async function crearSesion(s: Sesion) {
  (await cookies()).set(COOKIE_SESION, await firmarSesion(s), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: DURACION_SESION_S,
  });
}

export async function cerrarSesion() {
  (await cookies()).delete(COOKIE_SESION);
}

export const leerSesion = cache(async () => verificarSesion((await cookies()).get(COOKIE_SESION)?.value));

// Verificación real (proxy.ts solo hace una revisión optimista).
export async function requireAdmin() {
  const s = await leerSesion();
  if (!s) redirect('/admin/login');
  return s;
}
