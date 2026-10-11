import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import {
  COOKIE_DISPOSITIVO,
  COOKIE_SESION,
  DURACION_DISPOSITIVO_S,
  DURACION_SESION_S,
  dispositivoDe,
  firmarDispositivo,
  firmarSesion,
  verificarSesion,
  type Sesion,
} from './sesion';

export async function recordarDispositivo(email: string) {
  (await cookies()).set(COOKIE_DISPOSITIVO, await firmarDispositivo(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: DURACION_DISPOSITIVO_S,
  });
}

// ¿Este navegador ya entró antes con este correo?
export async function esDispositivoDe(email: string) {
  return (await dispositivoDe((await cookies()).get(COOKIE_DISPOSITIVO)?.value)) === email;
}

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
