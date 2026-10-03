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

export async function firmarSesion(s: Sesion) {
  return new SignJWT({ nombre: s.nombre })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(s.adminId))
    .setIssuedAt()
    .setExpirationTime(`${DURACION_SESION_S}s`)
    .sign(clave());
}

export async function verificarSesion(token: string | undefined): Promise<Sesion | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, clave(), { algorithms: ['HS256'] });
    return { adminId: Number(payload.sub), nombre: String(payload.nombre ?? '') };
  } catch {
    return null;
  }
}
