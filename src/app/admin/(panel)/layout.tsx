import type { Metadata } from 'next';
import { LogoGranja } from '@/components/LogoGranja';
import { requireAdmin } from '@/lib/auth';
import { logout, logoutOlvidar } from '../actions';
import { AdminNav } from './AdminNav';
import '../admin.css';

export const metadata: Metadata = { title: 'Panel', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const sesion = await requireAdmin();
  return (
    <div className="adm">
      <header className="adm-top">
        <div className="wrap">
          <a href="/admin" className="brand"><LogoGranja /><span className="brand-name">Panel</span></a>
          <AdminNav />
          <div className="adm-user">
            <span>{sesion.nombre}</span>
            <form action={logout}><button>Salir</button></form>
            <form action={logoutOlvidar}>
              <button title="Para computadoras prestadas: este navegador deja de contar como de confianza">Salir y olvidar equipo</button>
            </form>
          </div>
        </div>
      </header>
      <main className="adm-main"><div className="wrap">{children}</div></main>
    </div>
  );
}
