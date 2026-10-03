import type { Metadata } from 'next';
import { Emblem } from '@/components/icons';
import { requireAdmin } from '@/lib/auth';
import { logout } from '../actions';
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
          <a href="/admin" className="brand"><Emblem className="brand-mark" /><span className="brand-name">Panel</span></a>
          <AdminNav />
          <div className="adm-user">
            <span>{sesion.nombre}</span>
            <form action={logout}><button>Salir</button></form>
          </div>
        </div>
      </header>
      <main className="adm-main"><div className="wrap">{children}</div></main>
    </div>
  );
}
