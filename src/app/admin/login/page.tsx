import type { Metadata } from 'next';
import { Emblem } from '@/components/icons';
import { hasDatabase } from '@/lib/env';
import { login } from '../actions';
import { FormAccion } from '../FormAccion';
import '../admin.css';

export const metadata: Metadata = { title: 'Entrar al panel', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default function LoginPage() {
  return (
    <main className="login">
      <div className="panel">
        <div className="brand" style={{ color: 'var(--heading)' }}>
          <Emblem className="brand-mark" />
          <span className="brand-name">Panel Carmelita</span>
        </div>
        {hasDatabase() ? (
          <FormAccion action={login} boton="Entrar">
            <div className="field">
              <label htmlFor="email">Correo</label>
              <input id="email" name="email" type="email" autoComplete="username" required />
            </div>
            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required />
            </div>
          </FormAccion>
        ) : (
          <p className="notice">
            Falta configurar <code>DATABASE_URL</code> y <code>AUTH_SECRET</code> en <code>.env.local</code>. Después crea un
            administrador con <code>npm run admin:create</code>.
          </p>
        )}
      </div>
    </main>
  );
}
