// Firma y verificación del token de sesión del /admin (sin dependencias de
// servidor: también se usa desde proxy.ts).
import { jwtVerify, SignJWT } from 'jose';

export const COOKIE_SESION = 'gc_admin';
export const DURACION_SESION_S = 60 * 60 * 8; // 8 horas

export type Sesion = { adminId: number; nombre: string };

const clave = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('AUTH_SECRET falta o es muy corta (mínimo 32 caracteres).');
  return new TextEncoder().encode(s);
};

// Cada token lleva su "audiencia" para que el de dispositivo no sirva como sesión.
const AUD_SESION = 'gc-sesion';
const AUD_DISPOSITIVO = 'gc-dispositivo';

export async function firmarSesion(s: Sesion) {
  return new SignJWT({ nombre: s.nombre })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(s.adminId))
    .setAudience(AUD_SESION)
    .setIssuedAt()
    .setExpirationTime(`${DURACION_SESION_S}s`)
    .sign(clave());
}

export async function verificarSesion(token: string | undefined): Promise<Sesion | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, clave(), { algorithms: ['HS256'], audience: AUD_SESION });
    return { adminId: Number(payload.sub), nombre: String(payload.nombre ?? '') };
  } catch {
    return null;
  }
}

// Dispositivo de confianza: el navegador donde el admin ya entró bien. Con él,
// el bloqueo por correo no aplica, así nadie puede dejar al admin afuera
// fallando contraseñas a propósito.
export const COOKIE_DISPOSITIVO = 'gc_dispositivo';
export const DURACION_DISPOSITIVO_S = 60 * 60 * 24 * 90; // 90 días

export async function firmarDispositivo(email: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setAudience(AUD_DISPOSITIVO)
    .setIssuedAt()
    .setExpirationTime(`${DURACION_DISPOSITIVO_S}s`)
    .sign(clave());
}

export async function dispositivoDe(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, clave(), { algorithms: ['HS256'], audience: AUD_DISPOSITIVO });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}
