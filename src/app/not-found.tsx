import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className="section">
        <div className="wrap" style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
          <span className="script" style={{ color: 'var(--accent)' }}>uy…</span>
          <h2>Esta página no existe</h2>
          <p className="lead">Puede que el enlace haya cambiado.</p>
          <Link href="/" className="btn btn--primary">Volver al inicio</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
