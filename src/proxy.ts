import { NextResponse, type NextRequest } from 'next/server';
import { csp } from './lib/csp';
import { COOKIE_SESION, verificarSesion } from './lib/sesion';

// 1) CSP con nonce nuevo en cada visita, en todas las páginas (ver lib/csp.ts).
// 2) Revisión optimista del panel: sin sesión válida, /admin redirige al login.
//    Cada página y acción del panel vuelve a verificar con requireAdmin().
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    let sesion = null;
    try {
      sesion = await verificarSesion(req.cookies.get(COOKIE_SESION)?.value);
    } catch {
      // AUTH_SECRET sin configurar: nadie entra.
    }
    if (!sesion) return NextResponse.redirect(new URL('/admin/login', req.nextUrl));
  }

  // Next lee el nonce de la cabecera CSP de la petición y lo pone en sus scripts;
  // layout.tsx lo toma de x-nonce para los propios.
  const nonce = btoa(crypto.randomUUID());
  const politica = csp(nonce);
  const cabeceras = new Headers(req.headers);
  cabeceras.set('x-nonce', nonce);
  cabeceras.set('Content-Security-Policy', politica);
  const res = NextResponse.next({ request: { headers: cabeceras } });
  res.headers.set('Content-Security-Policy', politica);
  return res;
}

export const config = {
  // Todo menos la API, los archivos de Next y los de /public (llevan punto).
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
