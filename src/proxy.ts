import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE_SESION, verificarSesion } from './lib/sesion';

// Revisión optimista: sin sesión válida, /admin redirige al login.
// Cada página y acción del panel vuelve a verificar con requireAdmin().
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === '/admin/login') return NextResponse.next();

  let sesion = null;
  try {
    sesion = await verificarSesion(req.cookies.get(COOKIE_SESION)?.value);
  } catch {
    // AUTH_SECRET sin configurar: nadie entra.
  }
  if (!sesion) return NextResponse.redirect(new URL('/admin/login', req.nextUrl));
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
